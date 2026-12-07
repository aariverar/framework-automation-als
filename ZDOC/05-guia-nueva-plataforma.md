# 5. Guía paso a paso para un automatizador nuevo

> Todo lo que aparece en la sección C (plataforma nueva) y en el ejemplo WEB de la sección B.2 **fue construido y ejecutado**
> en carpetas temporales para validar que funciona (aprobado, fallado y omitido; Word con variables; reporte TSOFT).
> El ejemplo MOBILE (B.3) sigue los patrones reales del código, pero **no se ejecutó** porque requiere Appium y un dispositivo.

## 0. Antes de empezar

### 0.1 Vocabulario mínimo

| Término | Significado en este proyecto |
|---|---|
| **Feature** | Archivo `.feature`: describe *qué* se prueba en español (Gherkin). |
| **Step** | Función Python decorada con `@given/@when/@then` que enlaza una frase del feature con código. |
| **Page Object** | Clase que sabe *cómo* interactuar con una pantalla/servicio (localizadores + acciones + evidencia). |
| **Library** | Utilidades comunes (Excel, Word, reportes, adaptadores). |
| **`"<datos>"`** | Número de **fila** del Excel (1 = primera fila de datos, justo debajo del encabezado). |
| **Evidencia** | Texto + captura que se guardan en el Word y se enlazan al paso en el reporte. |

### 0.2 Requisitos del equipo

1. **Python 3.12** (`py -0` para verlo) y **VS Code** (recomendado: extensiones *Python* y *Cucumber/Gherkin*).
2. **Git** (opcional) y acceso a la aplicación bajo prueba.
3. Por plataforma: API → nada extra; WEB → navegadores de Playwright; MOBILE → Appium 2, Android SDK/`adb`, emulador o celular.

### 0.3 Preparar el entorno de una plataforma existente

```powershell
cd E:\FW
py -m venv WEB\.venv
WEB\.venv\Scripts\python.exe -m pip install -r WEB\requirements.txt
WEB\.venv\Scripts\python.exe -m playwright install chromium firefox webkit   # solo WEB
.\run-tests.ps1 -Framework WEB -Tags Login                                    # prueba de humo
```

Si la prueba de humo pasa y se genera `WEB\src\test\reports\report-<fecha>\`, el entorno está listo.

---

## A. ¿Qué quiero hacer?

| Quiero… | Ir a |
|---|---|
| Probar **otro endpoint / otro caso** de un servicio | **B.1 API** |
| Probar **otra pantalla o flujo web** | **B.2 WEB** |
| Probar **otra pantalla o flujo de la app móvil** | **B.3 MOBILE** |
| Automatizar una **plataforma que no existe aquí** (escritorio, SAP, mainframe, otro tipo de cliente) | **C. Plataforma nueva** |
| Entender por qué falla algo | **D. Solución de problemas** |

---

## B. Agregar casos a una plataforma existente

### B.1 API – nuevo caso o nuevo servicio (solo datos, sin código)

1. Abrir `API\src\test\resources\data\excel\test_data.xlsx`, hoja `Hoja1`.
2. Agregar **una fila al final** (no dejar filas vacías en medio):

   | Ejecucion | Iteracion | Api | Escenario | Endpoint | Headers | Params | Request Type | Body | Expected Status Code | Expected Content_1 |
   |---|---|---|---|---|---|---|---|---|---|---|
   | SI | 1 | Api Usuarios | 7 | `https://reqres.in/api/users` | `Content-Type: application/json` | | POST | `{"name":"ana","job":"qa"}` | 201 | `ana` |

   - `Iteracion = 1` solo en la **primera** fila de cada `Api` (crea la portada del Word); las demás filas del mismo `Api` usan 2, 3, …
   - `Headers` y `Params`: una línea por par con formato `Clave: Valor`.
   - `Body` JSON o XML (si empieza con `<` se envía como XML).
3. Agregar el número de la fila en `API\src\test\features\api_test.feature`:

   ```gherkin
   Examples:
     | datos |
     |     1 |
     ...
     |     7 |      ← la fila nueva (7.ª fila de datos)
   ```
4. Ejecutar y revisar:

   ```powershell
   .\run-tests.ps1 -Framework API -Tags Prueba
   ```
   Resultado: `API\src\test\reports\report-<fecha>\overview-features.html` y `Evidencias\Api Usuarios.docx`.

Para cambiar el **comportamiento** (verbo DELETE, token previo, validación por JSONPath) hay que tocar `api_steps.py` (ver documento 2, sección 2.9).

### B.2 WEB – nuevo flujo (ejemplo real y probado: búsqueda en OpenCart)

**Paso 1 – Datos.** En `WEB\src\test\resources\data\excel\Data.xlsx` crear la hoja `Busqueda`:

| Ejecutar | Escenario | url | termino | resultado_esperado |
|---|---|---|---|---|
| SI | Buscar iPhone | https://opencart.abstracta.us/ | iPhone | Search - iPhone |
| NO | Buscar Mac (omitido) | https://opencart.abstracta.us/ | Mac | Search - Mac |

**Paso 2 – Constantes.** En `src\test\pages\Objects\excelObjects.py` agregar (un solo lugar para los nombres del Excel):

```python
#HOJA BUSQUEDA
nombreBusqueda = "Busqueda"
columnTermino = "termino"
columnResultado = "resultado_esperado"
```
(`nombreExcel`, `columnEjecucion`, `columnEscenario` y `columnURL` ya existen.)

**Paso 3 – Page Object.** Crear `src\test\pages\pageDemoBusqueda.py`:

```python
from playwright.sync_api import TimeoutError as PlaywrightTimeoutError

import src.test.library.word_generate as generateWord
import src.test.pages.Objects.excelObjects as excelObjects
from src.test.library.excel_reader import data
from src.test.library.util_web import UTIL_WEB


class demoBusqueda:

    def __init__(self, context):
        self.context = context

    def get_data(self):
        return data(excelObjects.nombreExcel, excelObjects.nombreBusqueda)

    def lecturaexcel(self, datos):
        fila = self.get_data()[int(datos) - 1]
        self.context.nameEscenario = fila[excelObjects.columnEscenario]   # nombre que verá el reporte
        return fila[excelObjects.columnEjecucion]                         # "SI" / "NO"

    def inicializarWord(self, datos):
        # La plantilla WEB tiene 4 datos de prueba: nombre, apellido, correo, telefono
        generateWord.generate_word_from_table(self.get_data()[int(datos) - 1][excelObjects.columnTermino], None, None, None)

    def abrir_URL(self, datos):
        URL = self.get_data()[int(datos) - 1][excelObjects.columnURL]
        self.context.page.goto(URL)
        generateWord.send_text("Se ingresa a la URL")
        self.context.nameImg.append(generateWord.add_image_to_word(self.context.page))

    def buscar(self, datos):
        termino = self.get_data()[int(datos) - 1][excelObjects.columnTermino]
        pagina = self.context.page
        UTIL_WEB.resaltar(pagina.locator("input[name='search']")).fill(termino)   # resalta en verde y escribe
        boton = UTIL_WEB.resaltar(pagina.locator("#search button"))
        generateWord.send_text(f"Se busca '{termino}'")
        self.context.nameImg.append(generateWord.add_image_to_word(pagina))        # captura ANTES del clic
        boton.click()

    def verificar_resultado(self, datos):
        esperado = self.get_data()[int(datos) - 1][excelObjects.columnResultado]
        titulo = self.context.page.locator("#content h1")
        try:
            titulo.wait_for(state="visible", timeout=10000)
            UTIL_WEB.resaltar(titulo)
            actual = titulo.inner_text()
            generateWord.send_text(f"Se valida el titulo: {actual}")
            self.context.nameImg.append(generateWord.add_image_to_word(self.context.page))
            assert actual == esperado, f"Se esperaba '{esperado}' y se obtuvo '{actual}'"
        except PlaywrightTimeoutError:
            generateWord.send_text("NO se encontro el titulo de resultados")
            self.context.nameImg.append(generateWord.add_image_to_word(self.context.page))
            raise AssertionError("No se encontro el titulo de resultados")   # las verificaciones SÍ deben fallar el paso
```

**Paso 4 – Steps.** Crear `src\test\features\steps\steps_busqueda.py`:

```python
from behave import given, when, then

from src.test.pages.pageDemoBusqueda import demoBusqueda


@given('Usuario ingresa a la tienda para buscar "{datos}"')
def step_impl(context, datos):
    context.pageBusqueda = demoBusqueda(context)
    context.ejecutar = context.pageBusqueda.lecturaexcel(datos)
    if context.ejecutar == "SI":
        context.state = None
        context.pageBusqueda.inicializarWord(datos)
        context.pageBusqueda.abrir_URL(datos)
    else:
        context.state = "NO-EXECUTED"            # ← OBLIGATORIO en la rama NO (si no, el escenario falla)


@when('Usuario busca el producto "{datos}"')
def step_impl(context, datos):
    if context.ejecutar == "SI":
        context.pageBusqueda.buscar(datos)


@then('Se verifica el resultado de la busqueda "{datos}"')
def step_impl(context, datos):
    if context.ejecutar == "SI":
        context.pageBusqueda.verificar_resultado(datos)
```

**Paso 5 – Feature.** Crear `src\test\features\busqueda.feature`:

```gherkin
Feature: Busqueda de productos OpenCart

  @Busqueda
  Scenario Outline: Busqueda de producto
    Given Usuario ingresa a la tienda para buscar "<datos>"
    When Usuario busca el producto "<datos>"
    Then Se verifica el resultado de la busqueda "<datos>"

    Examples:
      | datos |
      |     1 |
      |     2 |
```

**Paso 6 – Ejecutar.**

```powershell
.\run-tests.ps1 -Framework WEB -Tags Busqueda
```
Resultado esperado (probado): 1 escenario *passed* (`Buscar iPhone`), 1 *skipped* (`NO`), Word `Buscar iPhone -...-PASSED.docx`
con los campos resaltados en verde, y reporte en `WEB\src\test\reports\report-<fecha>\`.

**Reglas de oro WEB:**
1. Siempre `UTIL_WEB.resaltar(locator)` antes de interactuar (fill/click) y antes de verificar.
2. En clics: resaltar → `send_text` → `add_image_to_word` → **luego** `click()`.
3. Acciones de apoyo pueden solo imprimir el error; **las verificaciones deben lanzar `AssertionError`**.
4. Nunca usar `time.sleep`; usar `wait_for(...)` / el *auto-wait* de Playwright.
5. Preferir `get_by_role`, `get_by_label` y `data-testid` sobre XPath largo.

### B.3 MOBILE – nuevo flujo (sigue los patrones reales; no ejecutado aquí)

**Paso 1 – Datos.** En `MOBILE\src\test\resources\data\excel\Data.xlsx` (y en `Data_Regresion.xlsx`/`DataNoHappy.xlsx` si aplica) crear la hoja
`MiFlujo` con las columnas comunes **más** las propias:

`Ejecutar | Caso de Prueba | Escenario | Precondiciones | Resultado Esperado | Nro Doc | password | <columnas propias>`

**Paso 2 – Constantes.** En `src\test\pages\Objects\excelObjects.py` agregar las columnas propias:

```python
#NOMBRE DE COLUMNAS MI FLUJO
columnMiCampo = "miCampo"
```

**Paso 3 – Page Object.** Crear `src\test\pages\pages_appMiFlujo.py` (reutilizar `BASE_PAGE`/`APP_LOGIN` para login y navegación):

```python
import time
from appium.webdriver.common.appiumby import AppiumBy
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait
from selenium.common.exceptions import TimeoutException

import src.test.library.word_generate as generateWord
import src.test.pages.Objects.excelObjects as excelObjects
from src.test.library.excel_reader import data
from src.test.library.util_mobile import *


class APP_MIFLUJO:

    def __init__(self, context):
        self.context = context

    def get_data(self):
        # context.excel y context.hoja los asignan los tags @xc- y @pg- (ver Paso 5)
        return data(self.context.excel, self.context.hoja)

    def lecturaexcel(self, datos):
        self.context.nameEscenario = f"{self.get_data()[int(datos)-1][excelObjects.columnEscenario]}-{datos}"
        return self.get_data()[int(datos)-1][excelObjects.columnEjecucion]

    def inicializarWord(self, datos):
        self.context.CasoPrueba = self.get_data()[int(datos)-1][excelObjects.columnCP]
        self.context.Precondiciones = self.get_data()[int(datos)-1][excelObjects.columnPrecondiciones]
        self.context.ResultadoEsperado = self.get_data()[int(datos)-1][excelObjects.columnResultadoEsperado]
        generateWord.crear_tabla_inicio(self.context.nameEscenario, self.context.Precondiciones,
                                        self.context.ResultadoEsperado, self.context)

    def click_mi_boton(self):
        try:
            boton = WebDriverWait(self.context.mdriver, 25).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Mi botón"]')))
            boton.click()
            capture_image(self.context.mdriver, self.context.nameImg, "Se da tap a Mi botón")  # texto + captura + vínculo al step
        except TimeoutException:
            capture_image(self.context.mdriver, self.context.nameImg, "[Error] No se encontró el botón")
            raise AssertionError("[Error] No se encontró el botón 'Mi botón'")
```

**Paso 4 – Steps.** Crear `src\test\features\steps\steps_appMiBancoMiFlujo.py`:

```python
from behave import *
from src.test.pages.pages_appMiFlujo import APP_MIFLUJO


@when('Usuario da tap en mi boton')
def step_impl(context):
    context.pageMiFlujo = APP_MIFLUJO(context)
    if context.ejecutar == "SI":
        context.pageMiFlujo.click_mi_boton()
    else:
        context.state = "NO-EXECUTED"
```

El `Given` de entrada ya existe: `Usuario se encuentra en la APP MiBanco "<datos>"` (en `steps_utilitarios.py`) abre la app,
lee Excel/hoja desde los tags, llena `context.ejecutar` y crea la portada del Word. Reutilizarlo en lugar de crear uno nuevo,
o usar uno propio que asigne `context.excel`, `context.hoja`, `context.ejecutar` y `context.state`.

**Paso 5 – Feature.** Crear `src\test\features\appMiFlujo.feature` (los tags `@xc-`/`@pg-` son obligatorios):

```gherkin
Feature: Flujos Happy - Mi Flujo APP

  @NCD_MiFlujo @HP @SquadLannister @xc-Data @pg-MiFlujo
  Scenario Outline: Mi flujo correcto
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    And Usuario da tap en mi boton
    Then Se verifica el login al APP MiBanco correcto "<datos>"

    Examples:
      | datos |
      |     1 |
```

**Paso 6 – Ejecutar.**

```powershell
adb devices                                         # el dispositivo debe aparecer como "device"
appium                                              # terminal aparte, puerto 4723
.\run-tests.ps1 -Framework MOBILE -Tags NCD_MiFlujo
```

**Cómo encontrar localizadores:** abrir **Appium Inspector** (v2024.3.4), conectar con las mismas *capabilities* del `AppConfig`
y copiar `resource-id` o `text` del elemento. Preferir `@resource-id`; si no hay, `@text` exacto.

**Reglas de oro MOBILE:**
1. Todo step empieza con `if context.ejecutar == "SI":` y el `else` marca `context.state = "NO-EXECUTED"`.
2. Cada acción deja evidencia con `capture_image(...)` o `send_text` + `add_image_to_word`.
3. Reutilizar `BASE_PAGE` y las páginas de otros flujos antes de duplicar métodos.
4. Esperas con `WebDriverWait`, nunca `sleep` largo (solo `time.sleep` cortos tras gestos).
5. Si un flujo crece, dividir la página en `…2`, `…3` por etapas (convención actual).

---

## C. Automatizar una plataforma nueva (ejemplo probado: `DESKTOP`)

**Qué cambia entre plataformas:** solo el *adaptador* (cómo se abre la aplicación y cómo se toma una captura) y los Page Objects.
Datos Excel, Word, reportes, hooks y estructura se reutilizan tal cual.

El ejemplo crea la plataforma `DESKTOP` con una calculadora simulada; al terminar, sustituye `AplicacionSimulada` por tu driver real
(pywinauto, pyautogui, SAP GUI Scripting, Selenium Grid, etc.).

### Paso 1 – Crear la carpeta partiendo de WEB

```powershell
cd E:\FW
Copy-Item WEB DESKTOP -Recurse
cd DESKTOP
# Quitar lo propio de WEB
Remove-Item browser.properties, database.ini, azure-pipelines.yml, README.md -Force
Remove-Item src\test\features\demoWeb.feature, src\test\features\steps\*.py, src\test\pages\pageDemo*.py -Force
Remove-Item src\test\pages\Objects\wordObjects.py, src\test\library\util_web.py, src\test\library\db_connection.py -Force
Remove-Item src\test\resources\data\json, src\test\resources\data\excel\Data.xlsx, src\test\resources\log\log.xlsx -Recurse -Force
Remove-Item .venv, src\test\reports, Evidencias, screenshots, json.pretty.output, New.pretty.output, output.xml -Recurse -Force -ErrorAction SilentlyContinue
```

Se **conservan** sin cambios: `library\excel_reader.py`, `library\utils.py`, `library\variables.py`, `library\report_html.py`,
`resources\template_html\*` (reporte TSOFT) y `src\test\features\environment.py` (se reescribe en el paso 5).

### Paso 2 – `behave.ini`

```ini
[behave]
default_tags = ~@skip
paths = src/test/features
steps_dirs = src/test/features/steps
format = json.pretty
```
`format = json.pretty` es **obligatorio**: el reporte HTML y el JUnit se construyen a partir de esa salida.

### Paso 3 – `requirements.txt` y entorno

```text
behave==1.2.6
openpyxl==3.1.2
jinja2==3.1.4
pillow==10.3.0
python-docx==1.1.0
docxtpl==0.16.8
psutil==5.9.8
# + el driver de tu plataforma, p. ej. pywinauto==0.6.8
```

```powershell
py -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
```

### Paso 4 – Configuración de la plataforma (`desktop.properties`)

```ini
[General]
aplicacion=Calculadora
```
Aquí van rutas de ejecutables, URL del entorno, usuario de pruebas, etc. (**sin** contraseñas reales; usar variables de entorno o Key Vault).

### Paso 5 – Adaptador de plataforma + hooks

**5.1 Adaptador** `src\test\library\util_desktop.py`. Contrato mínimo que exige el resto del framework:
`screenshot_png() -> bytes` y `cerrar()`.

```python
import io
import os

from PIL import Image, ImageDraw


class AplicacionSimulada:
    """Adaptador de la plataforma. Un adaptador real (pywinauto, pyautogui, SAP, etc.)
    debe exponer lo mismo: screenshot_png() y cerrar()."""

    def __init__(self):
        self.campos = {}
        self.resultado = ""

    def escribir(self, campo, valor):
        self.campos[campo] = valor

    def sumar(self):
        self.resultado = str(int(self.campos["a"]) + int(self.campos["b"]))

    def screenshot_png(self):
        img = Image.new("RGB", (640, 360), "white")
        ImageDraw.Draw(img).text((20, 20), f"{self.campos} = {self.resultado}", fill="black")
        buffer = io.BytesIO()
        img.save(buffer, "PNG")
        return buffer.getvalue()

    def cerrar(self):
        pass
```

**5.2 Hooks** `src\test\features\environment.py` (reemplaza el de WEB):

```python
import configparser
import os
import shutil
from datetime import datetime

from behave import fixture, use_fixture

import src.test.library.word_generate as generateWord
from src.test.library.util_desktop import AplicacionSimulada
from src.test.library.utils import (
    count_total_scenarios_and_steps,
    create_report_folder,
    delete_screenshots_folder,
    generate_html_for_all_features,
    generate_html_for_each_feature,
    json_to_junit,
    modify_json_behave,
    process_data_json,
)
from src.test.library.variables import *


def before_all(context):
    context.newNames = []
    context.step_img = []
    context.hostname = os.environ.get('COMPUTERNAME', '')
    config = configparser.ConfigParser()
    config.read('desktop.properties')
    context.aplicacion = config.get('General', 'aplicacion')


@fixture
def sesion(context):
    # Aquí se abre la aplicación/driver de la plataforma. Ejemplo: pywinauto.Application().start(...)
    context.app = AplicacionSimulada()
    yield context.app
    context.app.cerrar()


def before_scenario(context, scenario):
    context.state = None          # imprescindible: after_scenario/after_step lo leen siempre
    context.start_time = datetime.now()
    use_fixture(sesion, context)  # se cierra solo al terminar el escenario
    generateWord.start_up_word(scenario.name)
    context.name_scenario = scenario.name


def before_step(context, step):
    context.nameImg = []


def after_step(context, step):
    context.step_img.append({
        'scenario_name': context.name_scenario,
        'step_name': step.name,
        'imagen': context.nameImg,
    })


def after_scenario(context, scenario):
    if context.state is not None:
        generateWord.borrar_word()
        scenario.set_status("skipped")
        context.newNames.append({'scenario_name': scenario.name, 'scenario_new_name': "Escenario Skipeado"})
    else:
        if hasattr(context, 'nameEscenario'):
            context.newNames.append({'scenario_name': scenario.name, 'scenario_new_name': context.nameEscenario})
        generateWord.end_to_word(scenario.status.name)


def after_all(context):
    modify_json_behave(context.step_img, json_behave_path, json_new_path, context.newNames)

    data = process_data_json(json_new_path)
    total_scenarios, total_steps, scenarios_information = count_total_scenarios_and_steps(data)
    report_folder = create_report_folder(template_folder_path, report_folder_path, source_files,
                                         source_directories, source_dir_path, word_path1)

    if os.path.exists(os.path.join(os.getcwd(), "screenshots")):      # evita error si todo se omitió
        delete_screenshots_folder(source_directories)

    generate_html_for_all_features(html_features_template, report_folder, data, total_scenarios, total_steps, scenarios_information)
    generate_html_for_each_feature(html_for_each_feature_template, report_folder, data)
    json_to_junit('json.pretty.output', 'output.xml')

    if os.path.exists(word_path1):
        shutil.rmtree(word_path1)
```

Qué hace cada hook y por qué no se puede omitir está en el documento 1, sección 1.4.

### Paso 6 – Adaptar `library\word_generate.py` (2 funciones)

El archivo copiado de WEB asume Playwright. Cambiar **solo** estas dos funciones:

**a) `generate_word_from_table`: variables libres de la plataforma**

```python
def generate_word_from_table(**variables):
    """Rellena la plantilla con los datos del equipo + las variables propias de la plataforma."""
    try:
        username = psutil.users()[0].name
    except IndexError:
        username = os.environ.get('USERNAME', '')
    context = {
        'hostname': platform.node(),
        'username': username,
        'os_info': platform.platform(),
        'cpu_info': platform.processor(),
        'cpu_cores': psutil.cpu_count(logical=False),
        'total_memory': psutil.virtual_memory().total,
        'timezone_info': generar_hora(),
        'current_datetimex': generar_fecha(),
    }
    context.update(variables)
    doc = DocxTemplate(temp_word_file)
    doc.render(context, autoescape=True)      # autoescape: evita que '&' o '<' rompan el XML del Word
    doc.save(os.path.join(temp_word_file))
```

**b) `add_image_to_word`: usar el adaptador** (cambiar el parámetro y la línea de la captura):

```diff
-def add_image_to_word(page):
+def add_image_to_word(app):
     ...
-        screenshot = page.screenshot()
+        screenshot = app.screenshot_png()
```
Quitar también el `import configparser` si ya no se usa.

### Paso 7 – Plantilla Word de la plataforma

La plantilla tiene un bloque superior y una tabla de 4 columnas con variables `{{...}}`. Se genera con el script incluido
(`ZDOC\tools\crear_plantilla_word.py`), sin abrir Word:

```powershell
cd E:\FW
python ZDOC\tools\crear_plantilla_word.py `
    --destino DESKTOP\src\test\resources\template\Plantilla2.docx `
    --bloque "Aplicación=aplicacion" `
    --columnas "Caso=caso,Valor A=valor_a,Valor B=valor_b,Esperado=esperado"
```

Las variables que indiques (`aplicacion`, `caso`, `valor_a`, `valor_b`, `esperado`) son las que se pasan luego a
`generate_word_from_table(...)`. Las del equipo (`hostname`, `username`, …) ya las rellena la función.

### Paso 8 – Datos de prueba (Excel)

Crear `src\test\resources\data\excel\Data.xlsx` con la hoja `Suma`:

| Ejecutar | Escenario | valor_a | valor_b | esperado |
|---|---|---|---|---|
| SI | Suma simple | 2 | 3 | 5 |
| NO | Suma omitida | 1 | 1 | 2 |
| SI | Suma con fallo & \<prueba\> | 4 | 4 | 9 |

Registrar los nombres en `src\test\pages\Objects\excelObjects.py` (reemplazar su contenido):

```python
nombreExcel = "Data.xlsx"
nombreHoja = "Suma"

columnEjecucion = "Ejecutar"
columnEscenario = "Escenario"
columnA = "valor_a"
columnB = "valor_b"
columnEsperado = "esperado"
```

### Paso 9 – Page Object

`src\test\pages\pageSuma.py`:

```python
import src.test.library.word_generate as generateWord
import src.test.pages.Objects.excelObjects as excelObjects
from src.test.library.excel_reader import data


class PaginaSuma:

    def __init__(self, context):
        self.context = context

    def get_data(self):
        return data(excelObjects.nombreExcel, excelObjects.nombreHoja)

    def fila(self, datos):
        return self.get_data()[int(datos) - 1]

    def lecturaexcel(self, datos):
        # Guarda el nombre del escenario para el reporte y devuelve SI/NO
        fila = self.fila(datos)
        self.context.nameEscenario = fila[excelObjects.columnEscenario]
        return fila[excelObjects.columnEjecucion]

    def inicializarWord(self, datos):
        fila = self.fila(datos)
        generateWord.generate_word_from_table(
            aplicacion=self.context.aplicacion,
            caso=fila[excelObjects.columnEscenario],
            valor_a=fila[excelObjects.columnA],
            valor_b=fila[excelObjects.columnB],
            esperado=fila[excelObjects.columnEsperado],
        )

    def ingresar_valores(self, datos):
        fila = self.fila(datos)
        self.context.app.escribir("a", fila[excelObjects.columnA])
        self.context.app.escribir("b", fila[excelObjects.columnB])
        generateWord.send_text("Se ingresan los valores")
        self.context.nameImg.append(generateWord.add_image_to_word(self.context.app))

    def sumar(self):
        self.context.app.sumar()
        generateWord.send_text("Se presiona Sumar")
        self.context.nameImg.append(generateWord.add_image_to_word(self.context.app))

    def verificar_resultado(self, datos):
        esperado = self.fila(datos)[excelObjects.columnEsperado]
        actual = self.context.app.resultado
        generateWord.send_text(f"Resultado esperado {esperado} / actual {actual}")
        self.context.nameImg.append(generateWord.add_image_to_word(self.context.app))
        assert actual == esperado, f"Se esperaba {esperado} y se obtuvo {actual}"
```

### Paso 10 – Steps

`src\test\features\steps\steps_suma.py`:

```python
from behave import given, when, then

from src.test.pages.pageSuma import PaginaSuma


@given('Usuario abre la calculadora "{datos}"')
def step_impl(context, datos):
    context.pageSuma = PaginaSuma(context)
    context.ejecutar = context.pageSuma.lecturaexcel(datos)
    if context.ejecutar == "SI":
        context.state = None
        context.pageSuma.inicializarWord(datos)
    else:
        context.state = "NO-EXECUTED"


@when('Usuario ingresa los valores "{datos}"')
def step_impl(context, datos):
    if context.ejecutar == "SI":
        context.pageSuma.ingresar_valores(datos)


@when('Usuario presiona sumar')
def step_impl(context):
    if context.ejecutar == "SI":
        context.pageSuma.sumar()


@then('Se verifica el resultado "{datos}"')
def step_impl(context, datos):
    if context.ejecutar == "SI":
        context.pageSuma.verificar_resultado(datos)
```

### Paso 11 – Feature

`src\test\features\suma.feature`:

```gherkin
Feature: Calculadora de escritorio

  @Suma @Smoke
  Scenario Outline: Suma de dos numeros
    Given Usuario abre la calculadora "<datos>"
    When Usuario ingresa los valores "<datos>"
    And Usuario presiona sumar
    Then Se verifica el resultado "<datos>"

    Examples:
      | datos |
      |     1 |
      |     2 |
      |     3 |
```

### Paso 12 – Ejecutar y verificar

```powershell
cd E:\FW\DESKTOP
.venv\Scripts\python.exe -m behave --dry-run            # valida pasos sin ejecutar (detecta steps sin definir)
.venv\Scripts\python.exe -m behave --tags=Suma
```

Resultado esperado (probado):

```
1 scenario passed, 1 failed, 1 skipped
11 steps passed, 1 failed, 0 skipped, 0 undefined
```

y en `DESKTOP\src\test\reports\report-<fecha>\`: `overview-features.html`, `report-feature-1.html`, `screenshots\`,
`Evidencias\Suma de dos numeros -- @1.1 -...-PASSED.docx` y `...-FAILED.docx`. El Word lleva la tabla de datos
(Caso / Valor A / Valor B / Esperado) rellena y las capturas por paso.
El fallo (4+4 ≠ 9) es **intencional**: demuestra que un caso fallado queda en rojo.

### Paso 13 – Integrar en el monorepo

1. **`run-tests.ps1`**: agregar la plataforma al `ValidateSet`:
   ```powershell
   [ValidateSet('API', 'WEB', 'MOBILE', 'DESKTOP')]
   ```
   y luego `.\run-tests.ps1 -Framework DESKTOP -Tags Suma`.
2. **`README.md` raíz**: agregar los comandos de entorno de `DESKTOP` (venv + `pip install`).
3. **`.gitignore`**: ya ignora `**/.venv/`, `**/reports/`, `**/Evidencias/`, `**/screenshots/`, `**/*.pretty.output`, `output.xml`.
4. **CI**: copiar `WEB\azure-pipelines.yml` a `DESKTOP\`, cambiar `TAG_NAME` y quitar `playwright install`. Si el equipo de CI no tiene la
   plataforma (escritorio/SAP), usar un agente propio.
5. **Documentación**: crear `ZDOC\06-arquitectura-desktop.md` siguiendo el formato de los documentos 2–4.
6. **Secretos**: ningún usuario/clave real en `desktop.properties` ni en el Excel; usar variables de entorno o Key Vault.

### Paso 14 – Pasar de la simulación a la plataforma real

| Tarea | Dónde |
|---|---|
| Abrir/cerrar la aplicación real | Fixture `sesion` de `environment.py` y `cerrar()` del adaptador. |
| Capturas | `screenshot_png()` del adaptador (p. ej. `pyautogui.screenshot()` → PNG en bytes). |
| Acciones reales (clic, escribir) | Métodos del adaptador (`escribir`, `sumar`) o directamente en los Page Objects. |
| Localizadores | En los Page Objects, nunca en los steps ni en el `.feature`. |
| Resaltado de elementos (como en WEB) | Opcional: si la plataforma lo permite, dibujar un rectángulo sobre la captura antes de guardarla. |
| Credenciales/entornos | Propiedades + variables de entorno; una sección por entorno (QA, UAT). |

---

## D. Solución de problemas

| Síntoma | Causa probable | Solución |
|---|---|---|
| `ModuleNotFoundError: No module named 'src'` | Se ejecutó desde otra carpeta. | `cd <plataforma>` o usar `run-tests.ps1`. |
| `FileNotFoundError ... resources\data\excel\...` | Nombre de Excel mal escrito o ruta distinta. | Revisar `nombreExcel` en `excelObjects.py`; el archivo va en `src\test\resources\data\excel\`. |
| `KeyError: 'xxx'` al leer una fila | El encabezado del Excel no coincide con la constante. | Los encabezados distinguen espacios/mayúsculas; el lector aplica `strip()` pero no cambia mayúsculas. |
| `IndexError: list index out of range` | `"<datos>"` apunta a una fila que no existe. | `datos = 1` es la primera fila **de datos**. |
| `AttributeError: 'Context' object has no attribute 'state'` | Falta asignar `context.state` (rama `NO`). | `before_scenario` debe poner `context.state = None` y el `Given` asignar `"NO-EXECUTED"` en `NO`. |
| `HOOK-ERROR in after_all: ... 'screenshots'` | No hubo capturas (todo omitido). | Proteger `delete_screenshots_folder` con `os.path.exists` (ya está en el ejemplo del paso 5). |
| `Undefined step` | La frase del feature no coincide con el decorador. | `behave --dry-run`; los decoradores distinguen cada palabra y el texto entre comillas es el parámetro. |
| Word con `{{variable}}` sin reemplazar | Falta pasar esa variable a `generate_word_from_table`. | Comparar variables de la plantilla vs. las del diccionario. |
| Word falla con `&` o `<` en un nombre | Render sin `autoescape`. | `doc.render(context, autoescape=True)`. |
| El reporte no muestra capturas | No se agregó el nombre a `context.nameImg`. | `self.context.nameImg.append(generateWord.add_image_to_word(...))`. |
| Escenario omitido aparece como fallado | Falta `scenario.set_status("skipped")` en `after_scenario`. | Copiar el `after_scenario` del paso 5. |
| WEB: elemento no encontrado / timeouts | Localizador incorrecto o el sitio tardó. | Probar el selector en `playwright codegen <url>`; ajustar `wait_for`. |
| MOBILE: `Error al inicializar el controlador remoto` | Appium no está levantado o el `udid` es incorrecto. | `adb devices`, iniciar `appium`, revisar `AppConfig` y `mobile.properties`. |
| MOBILE: `El dispositivo especificado ... no existe en AppConfig` | `dispositivo` no coincide con un atributo de `AppConfig`. | Corregir el nombre en `mobile.properties`. |

---

## E. Convenciones de nombres y checklist final

| Elemento | Convención | Ejemplo |
|---|---|---|
| Feature | `app<Flujo>.feature` (MOBILE) · `<flujo>.feature` (WEB/otros) · `…NoHappy` para negativos | `appLogin.feature` |
| Steps | `steps_<flujo>.py` · MOBILE `steps_appMiBanco<Flujo>.py` | `steps_busqueda.py` |
| Page | `page<Flujo>.py` (WEB) · `pages_app<Flujo>.py` con clase en MAYÚSCULAS (MOBILE) | `pageDemoBusqueda.py` |
| Hoja Excel | Nombre del flujo, sin espacios | `Busqueda` |
| Tags | `@<Flujo>`, `@HP`/`@NHP`, `@NCD_<Flujo>`, `@xc-<Excel>`, `@pg-<Hoja>` (MOBILE) | `@NCD_Login @HP` |
| Frases Gherkin | Español, tercera persona, parámetro `"<datos>"` al final | `Usuario busca el producto "<datos>"` |

**Checklist antes de dar por terminado un caso:**

- [ ] El Excel tiene la fila con `Ejecutar = SI` y otra `NO` de prueba (verifica el *skip*).
- [ ] Los nombres de hoja/columna están solo en `excelObjects.py`.
- [ ] El `Given` asigna `context.state` en **ambas** ramas y llena `context.ejecutar`.
- [ ] Cada acción deja `send_text` + captura (y la captura se enlaza a `nameImg`).
- [ ] Las verificaciones lanzan `AssertionError` cuando no se cumple lo esperado.
- [ ] `behave --dry-run` no reporta pasos sin definir.
- [ ] La ejecución genera `report-<fecha>\` con HTML, capturas y Word `-PASSED/-FAILED`.
- [ ] No hay credenciales reales en el repositorio.
- [ ] Se agregó la plataforma a `run-tests.ps1`, README y a la carpeta `ZDOC` (si es nueva).
