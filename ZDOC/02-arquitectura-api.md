# 2. Arquitectura del framework API

Automatiza **servicios REST/SOAP** leyendo cada petición y su validación desde un Excel.
Es el más pequeño de los tres: **no tiene Page Objects**, toda la lógica está en los *steps*.

## 2.1 Estructura

```
API\
├── behave.ini                         paths = src/test/features · format = json.pretty · default_tags = ~@skip
├── requirements.txt
├── azure-pipelines.yml                tag por defecto: Prueba
└── src\test\
    ├── config\delete_folders.py       utilitario manual: borra screenshots\ y Evidencias\
    ├── features\
    │   ├── api_test.feature           1 Scenario Outline con 4 pasos
    │   ├── environment.py             hooks (log.xlsx, nombres de escenario, reporte)
    │   └── steps\api_steps.py         lógica completa: lee Excel, llama al API, valida, escribe Word
    ├── library\
    │   ├── excel_reader.py            data(excel, hoja) → lista de dicts
    │   ├── util_api.py                guardar/obtener ID en log.xlsx (clase UTIL_API)
    │   ├── word_generate.py           Word por API (tablas de request/response/validación)
    │   ├── utils.py                   reportes HTML, JUnit, fusión de mensajes en el JSON
    │   ├── report_html.py             script para regenerar el reporte a mano
    │   └── variables.py               rutas de plantillas y carpetas
    └── resources\
        ├── data\excel\test_data.xlsx  casos (hoja Hoja1)
        ├── log\log.xlsx               bitácora de ejecuciones
        ├── Plantilla.docx             plantilla base de respaldo
        └── template\                  HTML del reporte + Plantilla2.docx (TSOFT)
```

## 2.2 Componentes y relación

```mermaid
flowchart LR
    FE["api_test.feature"] --> ST["api_steps.py"]
    ST -->|get_data| XL["test_data.xlsx"]
    ST -->|requests| SV[("Servicio bajo prueba")]
    ST -->|crear_tabla_*| WD["word_generate.py"]
    WD --> TP["template\Plantilla2.docx"]
    ENV["environment.py"] --> UA["util_api.py → log.xlsx"]
    ENV --> UT["utils.py"]
    UT --> RP["reports\report-*"]
```

## 2.3 El `.feature`

```gherkin
@test1 @Prueba
Scenario Outline: Api Test "<datos>"
  Given se lee el endpoint y lo headers del excel "<datos>"
  When cuando envio un request al endpoint "<datos>"
  Then se valida el estado del response con el esperado del excel "<datos>"
  And el response debe contener el contenido esperado del excel "<datos>"

  Examples:
    | datos |
    |     1 |
    ...
```

Un único outline sirve para **todos** los endpoints: cada fila del Excel es un caso distinto.
Para agregar un caso solo se añade una fila al Excel y un número a `Examples`.

## 2.4 Datos de entrada (`test_data.xlsx`, hoja `Hoja1`)

| Columna | Obligatoria | Descripción |
|---|---|---|
| `Ejecucion` | sí | `SI` ejecuta; `NO` omite el caso. |
| `Iteracion` | sí | Contador dentro de un mismo API. **`1` crea la tabla de portada del Word.** |
| `Api` | sí | Nombre del servicio; define el nombre del Word `Evidencias\<Api>.docx` (varias filas con el mismo `Api` van al mismo documento). |
| `Escenario` | sí | Nombre que reemplazará al del escenario en el reporte. |
| `Endpoint` | sí | URL completa. |
| `Headers` | no | Una línea por header con formato `Clave: Valor` (separador `: `). |
| `Params` | no | Query params, una línea por par `Clave: Valor`. |
| `Request Type` | sí | `GET`, `POST` o `PUT`. |
| `Body` | no | JSON (se envía con `json=`) o XML (si empieza con `<`, se envía como `data=`). |
| `Expected Status Code` | sí | Código HTTP esperado. |
| `Expected Content_1 … Expected Content_6` | no | Textos que **deben aparecer** en la respuesta JSON; se evalúan en orden y se detiene en el primero vacío. |

## 2.5 Flujo detallado paso a paso

### Paso 1 – `se lee el endpoint y lo headers del excel "<datos>"`
1. Carga la fila `datos-1` y guarda `context.ejecutar`.
2. Si es `SI`: desactiva las advertencias TLS, carga `endpoint`, `nameEscenario`, `iteracion`, `nameApi`.
3. Convierte `Headers` y `Params` en diccionarios (`Clave: Valor` por línea).
4. Calcula `context.rutaEvidencia = Evidencias\<Api>.docx` y abre/crea el Word con `start_up_word()`.
5. Si `Iteracion == '1'` escribe la tabla de portada (`crear_tabla_inicio`).
6. Deja en `context.custom_message` un texto que aparecerá en el reporte HTML para ese paso.

### Paso 2 – `cuando envio un request al endpoint "<datos>"`
1. `GET` → `requests.get(...)`; `POST/PUT` → `requests.request(...)` con `json=` (JSON) o `data=` (XML). Siempre `verify=False`.
2. Construye el log **REQUEST/RESPONSE** (método, URL, headers, body, params, código, tiempo, cuerpo formateado) y lo guarda en `context.custom_message`.
3. Escribe en el Word la tabla de request/response (`crear_tabla_response`) y guarda el documento.
4. Cualquier excepción ⇒ `AssertionError` (el paso falla).

### Paso 3 – `se valida el estado del response con el esperado del excel "<datos>"`
- Compara `response.status_code` con `Expected Status Code`.
- Si coincide: escribe tabla de validación `PASSED`; si no: `FAILED` y falla el paso.
- Si el caso estaba en `NO`: `context.state = "NO-EXECUTED"`.

### Paso 4 – `el response debe contener el contenido esperado del excel "<datos>"`
- Recorre `Expected Content_1..6`; cada texto debe estar contenido en el JSON formateado de la respuesta.
- Si alguno falta, el paso falla; si no hay ninguno, el mensaje es "No hay validaciones".
- **Limitación:** solo se evalúa contenido cuando la respuesta es JSON.

## 2.6 Hooks (`environment.py`)

| Hook | Qué hace |
|---|---|
| `before_all` | Inicializa `step_messages`, `newNames`, `hostname`, fecha de ejecución. |
| `before_scenario` | `state = None`, marca hora de inicio. |
| `after_step` | Si `ejecutar == "NO"` ⇒ `custom_message = "NO-EXECUTED"` y el paso se marca *skipped*; guarda `{step_name, message}`. |
| `after_scenario` | Si se omitió ⇒ `skipped` con nombre "Escenario Skipeado". Si no ⇒ escribe una fila en `log.xlsx` (id, escenario, fecha, hora, duración, estado, `Framework-API`, host) y registra el nuevo nombre del escenario. |
| `after_all` | Cierra el JSON (`]`), fusiona mensajes y nombres → `New.pretty.output`, genera el HTML (`create_report_folder` + Jinja2), JUnit `output.xml` y borra `Evidencias\`. |

**Cómo llegan los logs al reporte:** cada paso guarda `context.custom_message`; `after_step` lo agrega a
`step_messages` indexado por el **nombre del paso** (único porque incluye el número de fila);
`modify_json_with_message()` lo inyecta en `result.message` del JSON antes de renderizar.

## 2.7 Evidencia Word (`word_generate.py`)

- `start_up_word(ruta)`: si el Word no existe lo crea desde `template\Plantilla2.docx` rellenando
  `framework`, `api`, `tipo_prueba`, `herramienta`, `python_version` y los datos del equipo; si existe lo abre (acumula iteraciones).
  Si falla el rellenado usa `resources\Plantilla.docx` como respaldo.
- `crear_tabla_inicio` (portada del API), `crear_tabla_response` (caso, método, endpoint, headers, body, response) y
  `crear_tabla_validacion` (esperado/real/estado con color).
- `guardarWord` persiste el documento después de cada tabla.

## 2.8 Cómo se ejecuta

```powershell
.\run-tests.ps1 -Framework API                    # todos los escenarios (excepto @skip)
.\run-tests.ps1 -Framework API -Tags Prueba       # por etiqueta
```

Salidas: `API\src\test\reports\report-<fecha>\` (HTML, `Evidencias\*.docx`), `New.pretty.output`, `output.xml`,
`resources\log\log.xlsx` (bitácora acumulativa).

## 2.9 Puntos de extensión

| Necesito… | Dónde |
|---|---|
| Nuevo caso de un API existente | Fila nueva en `test_data.xlsx` + número en `Examples`. |
| Nuevo API | Filas con otro valor en `Api` (con `Iteracion = 1` en la primera). |
| Otro verbo HTTP (DELETE, PATCH) | Ampliar el `if/elif` de `step_when_send_request`. |
| Validar campos concretos (JSONPath, esquemas) | Nuevos `Expected Content` o un paso nuevo en `api_steps.py`. |
| Autenticación dinámica (token previo) | Un paso `Given` adicional que guarde el token en `context` y lo inyecte en `headers`. |
| Saltar casos | Etiqueta `@skip` o `Ejecucion = NO`. |
