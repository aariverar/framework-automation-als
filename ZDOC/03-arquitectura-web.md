# 3. Arquitectura del framework WEB

Automatiza aplicaciones web con **Playwright (Python, API síncrona)**. El proyecto de ejemplo prueba
[OpenCart](https://opencart.abstracta.us/) (registro y login), pero la estructura es la base para cualquier sitio.

## 3.1 Estructura

```
WEB\
├── behave.ini                    paths · steps_dirs · format = json.pretty · default_tags = Login
├── browser.properties            browser · headless · log
├── database.ini                  conexión a SQL Server (secretos en Azure Key Vault)
├── requirements.txt              behave, playwright, openpyxl, docxtpl, python-docx, sqlalchemy, azure-*…
├── azure-pipelines.yml           tag por defecto: Login (instala chromium de Playwright)
└── src\test\
    ├── features\
    │   ├── demoWeb.feature       2 outlines: Registro Exitoso (@PruebaExcel1) y Login Exitoso (@PruebaExcel2 @Login)
    │   ├── environment.py        hooks + fixture del navegador
    │   └── steps\
    │       ├── steps_registro.py
    │       └── steps_login.py
    ├── pages\
    │   ├── pageDemoLogin.py      Page Object de login
    │   ├── pageDemoRegistro.py   Page Object de registro
    │   └── Objects\
    │       ├── excelObjects.py   nombre del Excel, hojas y columnas
    │       └── wordObjects.py    nombres de variables del Word
    ├── library\
    │   ├── excel_reader.py       data(excel, hoja)
    │   ├── util_web.py           UTIL_WEB: resaltado verde, captura, credenciales JSON, log.xlsx
    │   ├── word_generate.py      Word por escenario (docxtpl + python-docx)
    │   ├── db_connection.py      registro de resultados en SQL Server (Key Vault)
    │   ├── utils.py              reporte HTML, JUnit, fusión de imágenes en el JSON
    │   └── variables.py          rutas de plantillas y carpetas
    └── resources\
        ├── data\excel\Data.xlsx  hojas Registro y Login
        ├── data\json\credentials.json
        ├── log\log.xlsx
        ├── template\Plantilla2.docx   plantilla de evidencias TSOFT
        └── template_html\        HTML/CSS/JS/logo/icono del reporte
```

## 3.2 Componentes y relación

```mermaid
flowchart LR
    FE["demoWeb.feature"] --> ST["steps_login.py / steps_registro.py"]
    ST --> PG["pageDemoLogin / pageDemoRegistro"]
    PG -->|Playwright page| BR[("Chromium · Chrome · Edge · Firefox · WebKit")]
    PG --> UW["UTIL_WEB.resaltar()"]
    PG --> WD["word_generate.py"]
    PG -->|get_data| XL["Data.xlsx"]
    ENV["environment.py"] -->|fixture navegador| BR
    ENV --> DB[("SQL Server (log=true)")]
    ENV --> UT["utils.py → reports\report-*"]
```

## 3.3 Configuración (`browser.properties`)

```ini
[General]
browser=Chrome     # Chrome | Edge | Firefox | Safari
headless=false     # true = sin ventana
log=false          # true = guarda cada escenario en SQL Server
```

Equivalencia de navegadores en la fixture:

| `browser` | Motor Playwright | Binario |
|---|---|---|
| Chrome | chromium | Chrome instalado (`channel="chrome"`); si no está, Chromium de Playwright |
| Edge | chromium | Edge instalado (`channel="msedge"`); si no está, Chromium de Playwright |
| Firefox | firefox | Firefox de Playwright |
| Safari | webkit | WebKit de Playwright |

Instalación de navegadores (una vez): `python -m playwright install chromium firefox webkit`.
Ya no se usan *chromedriver*, *geckodriver* ni *msedgedriver* ni la versión del navegador.

## 3.4 La fixture del navegador (`environment.py`)

Por **cada escenario**:

1. Lee `browser.properties` y elige motor/canal.
2. `engine.launch(headless=…)`; si no es headless y es Chromium: `--start-maximized` y `no_viewport=True`; en headless usa viewport 1920×1080.
3. `new_context(ignore_https_errors=True)`, timeout por defecto **10 s** y de navegación **30 s**.
4. Crea `context.page` (la pestaña que usan los Page Objects).
5. Al terminar el escenario cierra contexto y navegador (aislamiento total entre escenarios).

`before_all` crea **una sola vez** el proceso de Playwright (`context.playwright`) y `after_all` lo detiene.

## 3.5 Datos (`Data.xlsx`)

| Hoja | Columnas |
|---|---|
| `Registro` | `Ejecutar`, `url`, `nombre`, `apellido`, `correo`, `telefono`, `contraseña` |
| `Login` | `Ejecutar`, `Escenario`, `url`, `correo`, `contraseña` |

`pages\Objects\excelObjects.py` centraliza los nombres: `nombreExcel="Data.xlsx"`, `nombreHoja="Registro"`,
`nombreLogin="Login"` y las constantes `columnCorreo`, `columnPassword`, etc.
Si cambia un encabezado del Excel, **solo** se modifica este archivo.

## 3.6 Flujo detallado: escenario de Login

```gherkin
@PruebaExcel2 @Login
Scenario Outline: Login Exitoso
  Given Usuario ingresa nuevamente a la web de OpenCart "<datos>"
  When  Usuario da click en la opcion Login
  And   Usuario ingesa su correo "<datos>"
  And   Usuario ingresa su contraseña "<datos>"
  Then  Se verifica el Login correcto
```

| Paso | Step (`steps_login.py`) | Método de la página | Qué hace |
|---|---|---|---|
| Given | `step_impl(context, datos)` | `lecturaexcel`, `inicializarWord`, `abrir_URL` | Lee `Ejecutar`; si es `SI`: `state=None`, rellena el Word y navega a la URL del Excel. Si es `NO`: `state="NO-EXECUTED"`. |
| When | clic en Login | `click_MyAccount`, `click_Register` | Abre el menú *My Account* del encabezado y elige *Login*. |
| And | correo | `ingresaEmail` | Resalta y llena `#input-email`. |
| And | contraseña | `ingresaClave` | Resalta y llena `#input-password`. |
| Then | verificar | `click_Login`, `verificarLogueo` | Clic en el botón *Login* y valida que `//*[@id='content']/h2[1]` diga **"My Account"**. |

Los steps usan una variable global `ejecutar` (leída en el `Given`) para decidir si ejecutan el resto.

## 3.7 Page Objects y evidencia

Patrón de cada acción de una página (ejemplo real):

```python
def ingresaEmail(self, datos):
    try:
        correo = self.get_data()[int(datos)-1][excelObjects.columnCorreo]
        UTIL_WEB.resaltar(self.context.page.locator("#input-email")).fill(correo)   # 1) resalta + actúa
        generateWord.send_text("Se ingresa email")                                  # 2) texto en el Word
        img_name = generateWord.add_image_to_word(self.context.page)                # 3) captura al Word
        self.context.nameImg.append(img_name)                                       # 4) vincula la imagen al step
    except PlaywrightTimeoutError:
        print("No se encontró el elemento ...")
```

- **Resaltado verde (`UTIL_WEB.resaltar`)**: espera que el elemento sea visible, hace *scroll* y le aplica `outline` y `box-shadow`
  verdes (`#00C853`) para que la captura muestre con qué elemento se interactuó. Permanece hasta que la página navega.
- **Clics:** se resalta, se toma la captura **antes** de hacer clic (si no, al navegar se perdería el resaltado) y luego se hace clic.
- **Verificaciones:** se resalta el mensaje validado antes del `assert`.
- **Localizadores usados:** `locator("#id")`, `get_by_role("link", name=…)`, `locator("a.dropdown-toggle", has_text=…)`, CSS y XPath (`xpath=`).
  Preferir `get_by_role`/`get_by_label` cuando el sitio lo permita.
- `context.nameImg` se reinicia en `before_step`; `after_step` guarda `{scenario, step, imagen[]}` para que el reporte HTML muestre las capturas por paso.

## 3.8 Word de evidencias

1. `before_scenario` → `start_up_word(nombre_escenario)` copia `template\Plantilla2.docx` a `Evidencias\<escenario>-<timestamp>.docx`.
2. El `Given` llama a `inicializarWord`, que rellena con `docxtpl`: datos del equipo, `browser`, `nombre`, `apellido`, `correo`, `telefono`.
3. Cada acción añade texto (`send_text`) e imagen (`add_image_to_word`, 6" de ancho).
4. `after_scenario` → `end_to_word(estado)` renombra a `...-PASSED.docx` / `...-FAILED.docx`; si se omitió, `borrar_word()`.

## 3.9 Registro en base de datos (opcional, `log=true`)

`db_connection.py`: lee `database.ini`, obtiene usuario/clave de **Azure Key Vault** (`DefaultAzureCredential`), arma una conexión
`mssql+pyodbc` (ODBC Driver 18) con SQLAlchemy y, en `after_scenario`, inserta `{Escenario, Fecha, Hora, Duración, Estado, Framework="Web", Hostname}`
en la tabla configurada. Requiere haber iniciado sesión en Azure (`az login`) y el driver ODBC instalado.

## 3.10 Hooks (resumen)

| Hook | Acción |
|---|---|
| `before_all` | `newNames=[]`, `step_img=[]`, inicia Playwright, abre BD si `log=true`. |
| `before_scenario` | `use_fixture(navegador)`, `start_up_word`, `name_scenario`. |
| `before_step` / `after_step` | Reinicia/guarda las imágenes del paso. |
| `after_scenario` | Si omitido: `borrar_word`, estado *skipped*, nombre "Escenario Skipeado". Si ejecutado: renombra Word con estado y (opcional) BD. |
| `after_all` | `modify_json_behave` → `New.pretty.output`; carpeta de reporte; HTML por feature; JUnit; borra `screenshots\` y `Evidencias\`; `playwright.stop()`. |

## 3.11 Cómo se ejecuta

```powershell
.\run-tests.ps1 -Framework WEB                     # usa default_tags = Login
.\run-tests.ps1 -Framework WEB -Tags PruebaExcel1  # registro
```

`default_tags = Login` en `behave.ini` hace que, sin `-Tags`, solo corran los escenarios con `@Login`.

## 3.12 Extensión rápida

| Necesito… | Dónde |
|---|---|
| Otro navegador | `browser.properties` → `browser=Firefox` (o Edge/Safari). |
| Probar sin ventana | `headless=true`. |
| Nuevo flujo en el mismo sitio | Nueva hoja en `Data.xlsx` + constantes en `excelObjects.py` + método en una página + step + escenario. |
| Otro sitio | Nuevo Page Object + steps + feature (ver la guía del documento 5). |
| Esperas más largas | `set_default_timeout` en la fixture o `wait_for(timeout=…)` puntual. |

> **Trampa conocida:** todo `Given` debe asignar `context.state` en **ambas** ramas (`SI` y `NO`); `steps_registro.py`
> no lo hace en `NO` (ver riesgo #3 del documento 1).
