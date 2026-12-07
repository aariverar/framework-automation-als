# 1. Arquitectura del Framework

## 1.1 Visión general

El proyecto es un **monorepo de tres frameworks de automatización** que comparten el mismo patrón de
diseño pero **no comparten código en tiempo de ejecución**. Cada uno puede copiarse, versionarse y
ejecutarse por separado.

```
E:\FW
├── ZDOC\                      ← esta documentación
├── API\                       ← pruebas de servicios REST/SOAP (requests)
├── WEB\                       ← pruebas de aplicaciones web (Playwright)
├── MOBILE\                    ← pruebas de app Android (Appium)
├── run-tests.ps1              ← lanzador único (elige framework y etiqueta)
├── README.md                  ← guía rápida
└── .gitignore
```

### Estructura interna de cada framework

Los tres siguen el mismo esqueleto (algunas carpetas solo existen donde se necesitan):

```
<PLATAFORMA>\
├── behave.ini                 ← configuración de Behave (rutas, formato, tags por defecto)
├── requirements.txt           ← dependencias propias
├── azure-pipelines.yml        ← CI (API y WEB)
├── *.properties / *.ini       ← configuración de ejecución (navegador, dispositivo, BD…)
└── src\test\
    ├── features\
    │   ├── *.feature          ← escenarios Gherkin (qué se prueba)
    │   ├── environment.py     ← hooks de Behave (ciclo de vida de la ejecución)
    │   └── steps\*.py         ← definición de pasos (traduce Gherkin → llamadas a pages)
    ├── pages\                 ← Page Objects (cómo se interactúa con la plataforma)  [WEB, MOBILE]
    │   └── Objects\           ← nombres de columnas/hojas Excel y variables de Word
    ├── library\               ← utilidades transversales (Excel, Word, reportes, BD, drivers)
    └── resources\
        ├── data\excel\        ← datos de prueba (.xlsx)
        ├── template(_html)\   ← plantillas HTML del reporte + Plantilla2.docx de evidencias
        └── log\log.xlsx       ← bitácora local de ejecuciones (API; WEB/MOBILE si log=true usan BD)
```

> Nota: en API la plantilla HTML y la de Word están en `resources\template\`; en WEB y MOBILE el HTML
> está en `resources\template_html\` y el Word en `resources\template\`.

## 1.2 Stack tecnológico

| Aspecto | API | WEB | MOBILE |
|---|---|---|---|
| Runner BDD | Behave 1.2.6 | Behave 1.2.6 | Behave 1.2.6 |
| Motor de interacción | `requests` | **Playwright 1.51** (API síncrona) | **Appium-Python-Client** + UiAutomator2 (Selenium por debajo) |
| Datos de prueba | `test_data.xlsx` (hoja `Hoja1`) | `Data.xlsx` (hojas `Registro`, `Login`) | `Data.xlsx` y `Data_Regresion.xlsx` (una hoja por flujo) |
| Lectura de Excel | `openpyxl` vía `excel_reader.data()` | igual | igual |
| Configuración de ejecución | `behave.ini` | `behave.ini`, `browser.properties`, `database.ini` | `behave.ini`, `mobile.properties`, `database.properties` |
| Evidencia | 1 Word por API (`Evidencias\<Api>.docx`) | 1 Word por escenario + capturas | 1 Word por escenario + capturas |
| Registro de resultados | `resources\log\log.xlsx` | SQL Server (si `log=true`) | Azure Table Storage (si `log=true`) |
| Consulta de datos de negocio | — | — | Oracle (`database.properties`, `Ejecutar=true`) |
| CI | `azure-pipelines.yml` (tag `Prueba`) | `azure-pipelines.yml` (tag `Login`) | no tiene |

Python recomendado: **3.12** (el que usan los pipelines).

## 1.3 Arquitectura por capas

```mermaid
flowchart TB
    subgraph L1["Capa de especificación (qué)"]
        F["*.feature (Gherkin)<br/>Scenario Outline + Examples datos = nº de fila"]
    end
    subgraph L2["Capa de orquestación (cuándo)"]
        E["environment.py<br/>before_all · before_scenario · after_step · after_scenario · after_all"]
    end
    subgraph L3["Capa de pasos (traducción)"]
        S["steps\*.py<br/>@given / @when / @then"]
    end
    subgraph L4["Capa de interacción (cómo)"]
        P["pages\*.py (Page Objects)<br/>[API: lógica dentro de los steps]"]
    end
    subgraph L5["Capa transversal (library)"]
        X["excel_reader · word_generate · utils (reportes/JUnit)<br/>util_web / util_mobile / util_api · db_connection · variables"]
    end
    subgraph L6["Recursos y datos"]
        R["data\excel · template(_html) · log"]
    end
    subgraph L7["Plataforma bajo prueba"]
        T["Servicios REST · Navegador (Playwright) · Dispositivo (Appium)"]
    end
    F --> S
    E -. hooks .-> S
    S --> P
    P --> X
    S --> X
    P --> T
    X --> R
    E --> X
```

Responsabilidades (regla de oro: **cada capa solo conoce a la de abajo**):

| Capa | Responsabilidad | Qué NO debe hacer |
|---|---|---|
| `.feature` | Describir el comportamiento en lenguaje de negocio. El número de fila del Excel entra como parámetro `"<datos>"`. | Contener datos reales ni detalles técnicos. |
| `environment.py` | Abrir/cerrar el driver, crear/cerrar Word, acumular datos para el reporte, registrar resultados. | Contener lógica de negocio. |
| `steps` | Enlazar cada frase Gherkin con métodos de la página; decidir si el caso se ejecuta (`Ejecutar = SI/NO`). | Usar selectores o llamadas directas al driver (excepto en API). |
| `pages` | Localizar elementos, interactuar, validar, escribir evidencia (texto + captura). | Leer reglas de negocio de otros flujos. |
| `library` | Utilidades reutilizables y sin estado de negocio. | Depender de una página concreta. |

## 1.4 Ciclo de ejecución (común a los tres)

```mermaid
sequenceDiagram
    autonumber
    participant CLI as run-tests.ps1 / behave
    participant ENV as environment.py
    participant ST as steps
    participant PG as pages
    participant LIB as library
    participant OUT as Salidas

    CLI->>ENV: before_all (inicializa listas, host, driver global en MOBILE, Playwright en WEB)
    loop por cada Scenario del Outline
        CLI->>ENV: before_scenario (abre navegador/app, crea Word)
        loop por cada Step
            CLI->>ENV: before_step (limpia nameImg)
            CLI->>ST: ejecuta el step
            ST->>LIB: lee fila Excel (datos = nº de fila)
            ST->>PG: ejecuta acciones
            PG->>LIB: send_text + add_image_to_word (evidencia)
            CLI->>ENV: after_step (asocia capturas al step)
        end
        CLI->>ENV: after_scenario (cierra driver, renombra Word con estado, registra resultado)
    end
    CLI->>ENV: after_all
    ENV->>OUT: New.pretty.output (JSON enriquecido)
    ENV->>OUT: src\test\reports\report-<fecha>\ (HTML + capturas + Evidencias)
    ENV->>OUT: output.xml (JUnit)
    ENV->>OUT: borra Evidencias\ y screenshots\ temporales
```

### Detalle de los hooks

| Hook | API | WEB | MOBILE |
|---|---|---|---|
| `before_all` | Inicializa listas de mensajes y nombres; guarda `hostname`. | Inicia Playwright, lee `browser.properties`, si `log=true` abre conexión SQL. | Lee `mobile.properties`, crea **un único driver Appium** para toda la ejecución. |
| `before_scenario` | `state=None`, hora de inicio. | Abre navegador (`use_fixture(navegador)`) y crea el Word. | Si no es el primer escenario, limpia (`adb shell pm clear`) y relanza la app; crea el Word. |
| `before_step` | — | `nameImg = []` | `nameImg = []` |
| `after_step` | Si `ejecutar == "NO"` marca el step como *skipped* y guarda el mensaje del step. | Guarda `{escenario, step, imágenes}`. | Igual que WEB. |
| `after_scenario` | Escribe fila en `log.xlsx`; renombra el escenario con el valor de la columna `Escenario`. | Cierra contexto/navegador; renombra Word con estado; guarda en BD si `log=true`. | Renombra Word con estado; guarda en Azure Table si `log=true`; cierra la app. |
| `after_all` | Cierra el JSON, fusiona mensajes, genera HTML + JUnit, borra `Evidencias`. | Cierra JSON, fusiona imágenes, genera HTML + JUnit, borra `Evidencias` y `screenshots`; detiene Playwright. | Igual que WEB; además `mdriver.quit()`. |

## 1.5 Modelo de datos: Excel guiado por número de fila

Todos los frameworks son *data-driven*. El `Examples` del `.feature` no lleva datos, solo un **índice**:

```gherkin
Scenario Outline: Login Exitoso
  Given Usuario ingresa nuevamente a la web de OpenCart "<datos>"
  ...
  Examples:
    | datos |
    |     1 |     ← fila 1 de datos del Excel (la fila 2 de la hoja; la 1 es el encabezado)
    |     2 |
```

Mecanismo (`library\excel_reader.py`):

1. `data(nombre_excel, nombre_hoja)` abre `src\test\resources\data\excel\<nombre_excel>`.
2. Lee la fila 1 como **encabezados** y devuelve una **lista de diccionarios** `{encabezado: valor}`; todos los valores son `str` y las celdas vacías (o `0`) llegan como `""`.
3. Las páginas hacen `self.get_data()[int(datos) - 1][columna]`.
4. Los nombres de columna viven en `pages\Objects\excelObjects.py` (WEB, MOBILE) o están escritos en el step (API).

Control de ejecución por fila:

| Columna | Valores | Efecto |
|---|---|---|
| `Ejecutar` (WEB/MOBILE) / `Ejecucion` (API) | `SI` / `NO` | `NO` ⇒ el escenario se marca *skipped* ("Escenario Skipeado") y no genera evidencia. |

El estado interno se comunica mediante `context.state`: `None` (se ejecuta) o `"NO-EXECUTED"` (se omite).
`after_scenario` lo consulta para decidir si borra el Word y marca el escenario como *skipped*.

## 1.6 Evidencias en Word

- **Plantilla TSOFT:** `resources\template\Plantilla2.docx` (una variante por plataforma). Se rellena con `docxtpl`
  (variables `{{...}}`) y luego se le añaden, con `python-docx`, líneas de texto y capturas.
- **Variables comunes:** `hostname`, `username`, `os_info`, `cpu_info`, `cpu_cores`, `total_memory`, `timezone_info`, `current_datetimex`.
- **Variables por plataforma:**

| Plataforma | Variables propias de la plantilla |
|---|---|
| WEB | `browser`, `nombre`, `apellido`, `correo`, `telefono` |
| MOBILE | `dispositivo`, `escenario`, `aplicacion`, `android`, `proyecto` |
| API | `framework`, `api`, `tipo_prueba`, `herramienta`, `python_version` |

- **Funciones clave (`library\word_generate.py`):** `start_up_word` (crea el documento), `send_text` (línea con fecha/hora),
  `add_image_to_word` (captura y la inserta), `end_to_word` (renombra con `-PASSED/-FAILED`) y `borrar_word` (si se omitió).
- **Dónde terminan:** durante la ejecución en `Evidencias\`; al finalizar se **copian** dentro del reporte
  (`src\test\reports\report-<fecha>\Evidencias\`) y la carpeta temporal se elimina.

## 1.7 Reportes

Pipeline de reporte (idéntico en los tres, implementado en `library\utils.py`):

```mermaid
flowchart LR
    A["behave --format json.pretty<br/>json.pretty.output (queda sin cerrar)"] --> B["after_all agrega ']'<br/>y enriquece el JSON"]
    B --> C["New.pretty.output<br/>+ imágenes por step (WEB/MOBILE)<br/>+ mensajes por step (API)<br/>+ nombre de escenario"]
    C --> D["process_data_json()<br/>count_total_scenarios_and_steps()"]
    D --> E["Jinja2 → overview-features.html<br/>+ report-feature-N.html"]
    A --> F["json_to_junit() → output.xml"]
    E --> G["src\test\reports\report-dd-mm-aa_hh-mm-ss\"]
```

- **HTML:** plantillas `overview-features.html` y `report-feature.html` + `style.css`, `main.js`, `icon.ico`, `logo_tsoft.png`
  (lista `source_files` en `library\variables.py`). El título es "Reporte de Automatización - TSOFT".
- **JUnit:** `output.xml`, consumido por la tarea *PublishTestResults* de Azure DevOps.
- **Carpeta final:** `src\test\reports\report-<dd-mm-aa_hh-mm-ss>\` con HTML, `Evidencias\` y (WEB/MOBILE) `screenshots\`.

## 1.8 Ejecución y CI

**Local** (siempre desde la carpeta de la plataforma, porque todas las rutas usan `os.getcwd()`):

```powershell
.\run-tests.ps1 -Framework WEB -Tags Login        # equivale a: cd WEB; python -m behave --tags=Login
```

`run-tests.ps1` usa el `python` del `.venv` de la plataforma si existe; si no, el `python` del `PATH`.

**Azure DevOps** (`API\azure-pipelines.yml`, `WEB\azure-pipelines.yml`):
`UsePythonVersion 3.12` → `pip install -r requirements.txt` (WEB además `playwright install chromium`) →
`behave --tags=@$(TAG_NAME)` → publica `src/test/reports` como artefacto, el HTML y los resultados JUnit (`output.xml`).
El paso de ejecución siempre termina con `exit 0` y la publicación JUnit usa `failTaskOnFailedTests: false`.

## 1.9 Configuración y secretos

| Archivo | Plataforma | Contenido |
|---|---|---|
| `behave.ini` | todas | `paths`, `steps_dirs` (WEB, MOBILE), `format = json.pretty`, `default_tags`. |
| `browser.properties` | WEB | `browser` (Chrome/Edge/Firefox/Safari), `headless`, `log`. |
| `database.ini` | WEB | Servidor/BD/tabla y **nombres** de los secretos en Azure Key Vault. |
| `mobile.properties` | MOBILE | `dispositivo` (nombre de atributo de `AppConfig`), `aplicacion` (Test/Urpi/MiBanco), `log`, `proyecto`. |
| `database.properties` | MOBILE | `Ejecutar` (true/false) y datos de conexión Oracle. |
| `library\config_mobile.py` | MOBILE | Catálogo `AppConfig` con las *capabilities* de cada dispositivo (local y Kobiton). |
| `resources\data\json\credentials.json` | WEB | Credenciales de apoyo para pruebas. |

## 1.10 Riesgos y deuda técnica conocida

| # | Hallazgo | Impacto | Recomendación |
|---|---|---|---|
| 1 | `MOBILE\src\test\library\config_mobile.py` contiene credenciales/token de Kobiton dentro de la URL. | Fuga de secretos al versionar. | Rotar el token y moverlo a variable de entorno o Key Vault. |
| 2 | Contraseñas en `credentials.json` (WEB) y en los Excel de MOBILE/WEB. | Datos sensibles en el repositorio. | Usar datos de prueba no productivos o un gestor de secretos. |
| 3 | WEB, paso *"Usuario ingresa a la web de OpenCart2"* (`steps_registro.py`): no asigna `context.state` cuando `Ejecutar = NO`. | El escenario falla (en vez de omitirse) y `after_all` puede lanzar error. Reproducido. | Añadir `else: context.state = "NO-EXECUTED"` (patrón de `steps_login.py`). |
| 4 | WEB/MOBILE `delete_screenshots_folder` falla si no existe `screenshots\` (p. ej. todo omitido). | `HOOK-ERROR in after_all`. | Proteger con `os.path.exists`. |
| 5 | MOBILE `log=true` usa `account_name`, `account_key`, `table_name` que no están definidos en `variables.py`. | `NameError` al activar el registro en Azure Table. | Definirlos (o leerlos de Key Vault) antes de activar `log`. |
| 6 | Acciones WEB capturan `PlaywrightTimeoutError` y solo hacen `print`. | Un paso puede pasar aunque el elemento no exista; el fallo aparece en la verificación. | Relanzar como `AssertionError` en las acciones críticas. |
| 7 | API valida contenido solo si la respuesta es JSON. | Respuestas XML/texto no se validan por contenido. | Ampliar `step_then_response_contains_expected_content`. |
| 8 | API no listaba `python-docx`, `docxtpl` y `psutil` en `requirements.txt` (ya agregados). | Instalación limpia fallaba. | Mantener `requirements.txt` sincronizado. |
| 9 | Código heredado: `generate_word_from_table` en MOBILE lee `browser.properties` (no existe en MOBILE). | Llamarla lanza error. | No usar; el Word de MOBILE se rellena desde `crear_tabla_inicio`. |
| 10 | Se usa `os.getcwd()` en todas las rutas. | Ejecutar desde otra carpeta rompe rutas. | Ejecutar siempre con `run-tests.ps1` o `cd <plataforma>`. |
