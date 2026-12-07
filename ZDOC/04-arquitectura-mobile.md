# 4. Arquitectura del framework MOBILE

Automatiza la **app móvil Android de banca** con **Appium 2 + UiAutomator2** (Appium-Python-Client). Es el framework
más grande: **26 features, 26 archivos de steps y 41 Page Objects**, organizados por flujo de negocio
(login, registro, transferencias, desembolsos, etc.), con variantes *Happy* y *No Happy*.

## 4.1 Estructura

```
MOBILE\
├── behave.ini                       paths · steps_dirs · format = json.pretty · color = yes
├── mobile.properties                dispositivo · aplicacion · log · proyecto
├── database.properties              Oracle: Ejecutar · puerto · hostname · service_name · credenciales
├── requirements.txt
├── README.md                        instalación de Appium, Android SDK y emulador
└── src\test\
    ├── features\
    │   ├── app<Flujo>.feature / app<Flujo>NoHappy.feature   (26)
    │   ├── environment.py           hooks, fixture del driver, reporte
    │   └── steps\steps_appMiBanco<Flujo>.py                 (26) + steps_utilitarios.py
    ├── pages\
    │   ├── pages_appBasePage.py     BASE_PAGE: acciones comunes (tutorial, menú, cuentas, banners…)
    │   ├── pages_appLogin.py        APP_LOGIN, etc.   (un archivo por flujo; sufijos 2/3/4 = etapas del flujo)
    │   ├── pages_outlookOTP.py · pages_gmailOTP.py      lectura del OTP desde el correo (navegador Chrome)
    │   └── Objects\excelObjects.py  nombres de columnas Excel
    ├── library\
    │   ├── config_mobile.py         AppConfig: capabilities por dispositivo (local y Kobiton)
    │   ├── util_mobile.py           scroll, long press, validación por regex, capturas
    │   ├── word_generate.py         Word por escenario (docxtpl + python-docx)
    │   ├── utils.py                 reporte HTML, JUnit, fusión de imágenes
    │   ├── variables.py             rutas y diccionario de expresiones regulares
    │   ├── excel_reader.py          data(excel, hoja)
    │   ├── db_connection.py         Oracle (oracledb): consulta de clientes
    │   ├── storage_connection.py    Azure Table Storage: registro de resultados
    │   ├── encryptar.py             hash/verificación de contraseñas
    │   └── convertir a pdf.py       utilitario: Word → PDF
    └── resources\
        ├── data\excel\              Data.xlsx · Data_Regresion.xlsx · DataNoHappy.xlsx · Data-v2.xlsx · Clientes para uso.xlsx
        ├── template\Plantilla2.docx plantilla de evidencias TSOFT (variante MOBILE)
        ├── template_html\           HTML/CSS/JS/logo/icono del reporte
        └── drivers\chrome\          chromedriver (solo para leer OTP en el navegador)
```

## 4.2 Componentes y relación

```mermaid
flowchart LR
    FE["app*.feature<br/>tags @xc-… @pg-…"] --> ST["steps_appMiBanco*.py"]
    ST --> PG["pages_app*.py (Page Objects)"]
    PG -->|AppiumBy + WebDriverWait| DV[("Dispositivo / emulador Android<br/>Appium :4723 o Kobiton")]
    PG -->|get_data| XL["Data*.xlsx (hoja = @pg-)"]
    PG --> OTP["pages_outlookOTP / gmailOTP → Chrome"]
    PG --> WD["word_generate.py"]
    PG --> UM["util_mobile.py"]
    ENV["environment.py"] -->|ini_mobile fixture| DV
    ENV --> CFG["config_mobile.AppConfig + mobile.properties"]
    ENV --> AT[("Azure Table (log=true)")]
    PG --> OR[("Oracle (database.properties)")]
    ENV --> UT["utils.py → reports\report-*"]
```

## 4.3 Configuración

### `mobile.properties`

```ini
[mobile]
dispositivo=TSOFT_DISPOSITIVO_SAUL     # nombre de un atributo de la clase AppConfig
aplicacion=-                           # Test | Urpi | MiBanco  (elige paquete/actividad o app de Kobiton)
log=false                              # true = guarda resultados en Azure Table
proyecto=Proyecto Nuevos Canales Digitales
```

### `library\config_mobile.py` → `AppConfig`

Cada atributo es un diccionario de *capabilities* de Appium:

| Tipo | Claves principales |
|---|---|
| **Local** (emulador/USB) | `platformName`, `deviceName`, `platformVersion`, `udid`, `appPackage`, `appActivity`, `automationName=UiAutomator2` |
| **Kobiton** (nube) | `app` (`kobiton-store:<id>`), `kobiton_server_url`, `sessionName`, `deviceGroup`, `udid`… |

La fixture detecta el tipo por la presencia de `kobiton_server_url`. Con `aplicacion` completa `appPackage/appActivity`
(local) o el `app` del *store* (Kobiton). Para **agregar un dispositivo**: copiar un diccionario en `AppConfig`, ajustar
`deviceName`, `platformVersion`, `udid` y poner el nombre del atributo en `mobile.properties → dispositivo`.

## 4.4 Ciclo de vida del driver (diferencia clave con WEB)

- Se crea **un único driver para toda la ejecución** en `before_all` (`use_fixture(ini_mobile, …)` → `webdriver.Remote`
  a `http://127.0.0.1:4723` o a la URL de Kobiton). Guarda `context.mdriver`, `deviceName`, `udid`, `versionAndroid`.
- **Entre escenarios** (`before_scenario`, a partir del segundo): `adb shell pm clear <paquete>` + `activate_app`, para
  arrancar la app limpia sin reiniciar la sesión (en Kobiton usa el `app` del store).
- `after_scenario`: `terminate_app`. `after_all`: `mdriver.quit()`.

## 4.5 Cómo se enlaza el feature con el Excel (tags)

Dos tags determinan **qué archivo y hoja** lee el caso (función `get_tag_value` de `util_mobile.py`):

| Tag | Efecto | Ejemplo |
|---|---|---|
| `@xc-<Excel>` | `context.excel = "<Excel>.xlsx"` | `@xc-Data_Regresion` → `Data_Regresion.xlsx` |
| `@pg-<Hoja>` | `context.hoja = "<Hoja>"` | `@pg-Login` → hoja `Login` |

Otros tags frecuentes: `@HP` (happy path), `@NHP` (no happy), `@NCD_<Flujo>` (agrupa por flujo/proyecto),
`@SquadLannister` (equipo), `@Test`, `@prueba`, y tags de caso (`@ClaveIncorrecta`, `@BloqueadoClavePIN`…).

Cada `Page` obtiene datos con `data(self.context.excel, self.context.hoja)[int(datos)-1][columna]`.
Las columnas comunes de todas las hojas son: `Ejecutar`, `Caso de Prueba`, `Escenario`, `Precondiciones`, `Resultado Esperado`,
`Nro Doc`, `password`, y luego las propias del flujo (`correo`, `Cuenta Origen`, `Monto`, `tipoCuenta`, …).

## 4.6 Flujo detallado: Login correcto

```gherkin
@NCD_Login @HP @xc-Data_Regresion @pg-Login
Scenario Outline: Login Correcto APP MiBanco
  Given Usuario se encuentra en la APP MiBanco "<datos>"
  When  Usuario ingresa su documento "<datos>"
  And   Usuario ingresa password "<datos>"
  And   da click en ingresar
  And   valida identidad por correo electronico "<datos>"
  Then  Se verifica el login al APP MiBanco correcto "<datos>"
```

| Paso | Qué ocurre |
|---|---|
| **Given** (`steps_utilitarios.py`) | Asigna `context.excel` y `context.hoja` desde los tags; `lecturaexcel(datos)` guarda `context.ejecutar` y `context.nameEscenario`. Si es `SI`: `state=None`, `inicializarWord(datos)` (lee Caso de Prueba/Precondiciones/Resultado Esperado y crea la tabla de portada del Word), `abrir_appMiBanco()` y `click_ingresar()`. Si es `NO`: `state="NO-EXECUTED"`. |
| **When** documento/password | `APP_LOGIN.ingresar_nro_doc`, `ingresar_password` + `click_ojo` (teclado Android por `AndroidKey`). |
| **And** ingresar | `click_ingresar2`. |
| **And** valida identidad | Pulsa "validar identidad por correo", abre **Outlook/Gmail en Chrome** (Selenium) con las credenciales de la fila, lee el **OTP** del último correo, lo cierra y lo digita en la app. |
| **Then** | Omite el tutorial, confirma correo y valida la pantalla de cuentas (`BASE_PAGE.validacion_Login`). Si `NO`: `state="NO-EXECUTED"`. |

Todos los steps están protegidos con `if context.ejecutar == "SI":`.

## 4.7 Page Objects: convenciones

- **Una clase por flujo** (`APP_LOGIN`, `APP_MIPERFIL`, `APP_TOKEN`, `BASE_PAGE`…), instanciada en cada step con `Clase(context)`.
- **`BASE_PAGE`** concentra acciones compartidas (omitir tutorial, menú Opciones, Mi Perfil, cerrar sesión, selección de cuenta, banners…).
  `BASE_PAGE` e hijas heredan utilidades de `util_mobile`.
- **Sufijos `2`, `3`, `4`** (`pages_appDesembolsoEAT2.py`, …) son **etapas posteriores del mismo flujo**, separadas por tamaño.
- **Localizadores:** `AppiumBy.XPATH` sobre `android.widget.TextView` con `@text` / `@resource-id`; esperas con
  `WebDriverWait(self.context.mdriver, <segundos>).until(EC.presence_of_element_located(...))`.
- **Evidencia por acción:** `generateWord.send_text("…")` + `generateWord.add_image_to_word(self.context.mdriver)` y
  `self.context.nameImg.append(nombre)` (equivale al helper `capture_image` de `util_mobile.py`).
  Existe `add_image_to_word_web` (imagen más ancha) para pantallas de navegador.
- **Datos validados con regex:** `variables.diccionario_regex` (correo/teléfono ofuscado, fecha, monto, plazo) usado por `validar_formato_dato`.
- **Utilidades de gestos:** `scrollMobile`, `scroll_until_element_visible/not_visible/enabled`, `long_press_action`,
  `scroll_and_capture_v2` (captura de pantallas largas).

## 4.7.1 Mapa feature → steps → pages (resumen)

| Flujo (features `app…`) | Steps (`steps_appMiBanco…`) | Pages principales |
|---|---|---|
| Login / LoginNoHappy | `Login`, `LogiNoHappy`, `utilitarios` | `pages_appLogin`, `pages_appBasePage`, `pages_appToken`, `pages_outlookOTP`, `pages_gmailOTP` |
| Registro / RegistroNoHappy | `Registro`, `RegistroNoHappy` | `pages_appRegistro`, `…Registro3` |
| OlvideMiClave (+NoHappy) | `OlvideClave`, `OlvideClaveNoHappy` | `pages_appOlvideMiClave`, `…2`, `…3` |
| MiPerfil · ModoConfirmacion · Notificaciones | `MiPerfil`, `ModoConfirmacion`, `Notificación` | `pages_appMiPerfil`, `pages_appModoDeConfirmacion`, `pages_appNotificaciones` |
| ConsultaSaldosMovimientos | `ConsultaSaldosMovimientos` | `pages_appCuenta`, `pages_appMovimiento` |
| Apertura / Cancelación (+NoHappy) | `AperturaCta`, `CancelacionCta` | `pages_appAperturaCta`, `pages_appCancelarCta`, `…2` |
| Desembolso EAT / URPI | `DesembolsoEAT`, `DesembolsoURPI` | `pages_appDesembolsoEAT`, `…2`, `…3`, `pages_appDesembolsoURPI`, `…2`, `…3` |
| PagoPrestamos | `PagoPrestamos` | `pages_appBasePagos`, `pages_appPagoPrestamos`, `…2`, `…3` |
| Transferencias (propias, otras cuentas, otros bancos CCI / Celular, +NoHappy) | `TransfPropias`, `TransfOtrasCuentas`, `TransfOtrosBancosCCI`, `TransfOtrosBancosCel` | `pages_appBaseTransferencias`, `pages_appTransferencias…` (+ `2`, `3`, `4`) |

> **Reutilización entre flujos:** los steps de casi todos los flujos importan además `pages_appLogin`, `pages_outlookOTP`,
> `pages_appBasePage`, `pages_appMiPerfil` y, según el caso, páginas de **otros flujos** (por ejemplo `pages_appOlvideMiClave2`,
> `pages_appModoDeConfirmacion` o `pages_appTransferenciasOtrasCuentas3`) para preparar el escenario (login, OTP, estado de la cuenta).
> Antes de crear una página nueva conviene revisar si ya existe el método en una de ellas.

## 4.8 Evidencia Word

1. `before_scenario` → `start_up_word(scenario.name)`: copia `template\Plantilla2.docx` a `Evidencias\<escenario>-<timestamp>.docx`.
2. `inicializarWord` → `crear_tabla_inicio(...)`: **rellena las variables de la plantilla una sola vez**
   (`dispositivo`, `escenario`, `aplicacion`, `android`, `proyecto` y datos del equipo; con `autoescape`), recarga el documento y
   añade la tabla **QA Agile** (caso de prueba, estado, precondiciones, entorno `dispositivo - Android <versión>`, resultado esperado).
3. Cada acción añade texto + captura (2" × 3.5", formato vertical de celular).
4. `end_to_word(estado, context)` busca la tabla **QA Agile** (no usa el índice 0, porque la plantilla trae tablas propias), escribe
   `PASSED/FAILED` con color y renombra el archivo con el **Caso de Prueba** (`context.CasoPrueba`) + estado.

## 4.9 Bases de datos y almacenamiento

| Recurso | Archivo | Uso |
|---|---|---|
| Oracle | `db_connection.py` + `database.properties` (`Ejecutar=true`) | `connectionBD()` en `before_scenario`; `consultaCliente(id, conexión)` obtiene datos del cliente. Requiere Oracle Instant Client (ruta fija en el código). |
| Azure Table Storage | `storage_connection.py` | Con `log=true`, `save_to_table` guarda `{Escenario, Fecha, Hora, Duración, Estado, Framework="Mobile", Hostname…}`. Falta definir `account_name/account_key/table_name` (riesgo #5). |
| Hash de contraseñas | `encryptar.py` | `hash_password` / `check_password`. |

## 4.10 Cómo se ejecuta

Requisitos previos: servidor **Appium 2.x** (`appium` en `127.0.0.1:4723`) con el driver UiAutomator2, Android SDK/`adb`, emulador o
dispositivo conectado (`adb devices`), Chrome + `chromedriver` si el flujo lee OTP.

```powershell
adb devices                                       # verificar dispositivo
appium                                            # en otra terminal
.\run-tests.ps1 -Framework MOBILE -Tags NCD_Login # por tag de flujo
.\run-tests.ps1 -Framework MOBILE -Tags HP        # todos los happy path
```

Pasos de instalación del SDK/emulador están en `MOBILE\README.md`.

## 4.11 Extensión rápida

| Necesito… | Dónde |
|---|---|
| Otro dispositivo o emulador | Nuevo atributo en `AppConfig` + `mobile.properties → dispositivo`. |
| Otra versión de la app | `mobile.properties → aplicacion` y/o paquete/actividad en `ini_mobile`. |
| Nuevo caso de un flujo existente | Fila en la hoja del Excel + número en `Examples`. |
| Nuevo flujo | Hoja nueva + constantes en `excelObjects.py` + Page + steps + feature con `@xc-` y `@pg-` (ver documento 5). |
| Nuevo caso No Happy | Feature `app<Flujo>NoHappy.feature` con `@xc-DataNoHappy`. |
