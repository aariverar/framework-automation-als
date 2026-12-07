/* Contenido curado (explicaciones). Los hechos sobre archivos vienen de data.js (generado desde el código). */
window.ARCH_CONTENT = {

  frameworks: {
    API:    {motor:"requests",                    runner:"Behave 1.2.6", datos:"test_data.xlsx · hoja Hoja1", evidencia:"1 Word por API",              log:"log.xlsx",            ci:"azure-pipelines.yml (tag Prueba)",
             plataforma:"Servicios REST / SOAP", resumen:"Un único outline para todos los endpoints: cada fila del Excel es una petición con su validación. Sin Page Objects."},
    WEB:    {motor:"Playwright 1.51 (sync)",      runner:"Behave 1.2.6", datos:"Data.xlsx · hojas Registro, Login", evidencia:"1 Word por escenario + capturas", log:"SQL Server (log=true)", ci:"azure-pipelines.yml (tag Login)",
             plataforma:"Navegador (Chromium · Chrome · Edge · Firefox · WebKit)", resumen:"Page Objects sobre Playwright con resaltado verde del elemento en cada captura. Navegador nuevo por escenario."},
    MOBILE: {motor:"Appium 2 + UiAutomator2",     runner:"Behave 1.2.6", datos:"Data*.xlsx · una hoja por flujo (@xc-, @pg-)", evidencia:"1 Word por escenario + capturas", log:"Azure Table (log=true) · Oracle", ci:"— (sin pipeline)",
             plataforma:"Dispositivo / emulador Android (local o Kobiton)", resumen:"Un driver global para toda la ejecución, 41 Page Objects por flujo de negocio y lectura de OTP desde el correo."}
  },

  capas: [
    {id:"feature",  n:1, titulo:"Especificación — qué se prueba", desc:"Archivos .feature (Gherkin). El número de fila del Excel entra como &lt;datos&gt;.",
     debe:"Describir comportamiento en lenguaje de negocio.", nodebe:"Contener datos reales ni detalles técnicos."},
    {id:"hooks",    n:2, titulo:"Orquestación — cuándo", desc:"environment.py: abre/cierra el driver, crea el Word, acumula datos y genera el reporte.",
     debe:"Gestionar el ciclo de vida (before/after all, scenario, step).", nodebe:"Contener lógica de negocio."},
    {id:"steps",    n:3, titulo:"Pasos — traducción", desc:"@given / @when / @then enlazan cada frase Gherkin con código. Deciden si el caso se ejecuta (SI/NO).",
     debe:"Llamar a Page Objects y propagar context.ejecutar / context.state.", nodebe:"Usar selectores o el driver directamente (excepto API)."},
    {id:"pages",    n:4, titulo:"Page Objects — cómo se interactúa", desc:"Localizadores, acciones, validaciones y evidencia (texto + captura) por pantalla o flujo.",
     debe:"Encapsular la interacción y dejar evidencia en cada acción.", nodebe:"Conocer reglas de otros flujos."},
    {id:"objects",  n:4, titulo:"Objects — constantes de datos", desc:"excelObjects.py (hojas y columnas del Excel) y wordObjects.py. Un solo lugar para los nombres.",
     debe:"Centralizar nombres de hoja/columna.", nodebe:"Tener lógica."},
    {id:"library",  n:5, titulo:"Library — utilidades transversales", desc:"Lectura de Excel, Word, reportes HTML/JUnit, adaptadores de plataforma, BD y variables.",
     debe:"Ser reutilizable y sin estado de negocio.", nodebe:"Depender de una página concreta."},
    {id:"resources",n:6, titulo:"Recursos y datos", desc:"Excel de datos, plantillas HTML del reporte, Plantilla2.docx (TSOFT) y bitácora log.xlsx.",
     debe:"Contener datos y plantillas versionadas.", nodebe:"Contener credenciales reales."},
    {id:"config",   n:0, titulo:"Configuración (raíz)", desc:"behave.ini, *.properties, *.ini, requirements.txt y azure-pipelines.yml.",
     debe:"Parametrizar la ejecución.", nodebe:"Guardar secretos."}
  ],

  ciclo: {
    comun: [
      {hook:"before_all",       ambito:"una vez",     titulo:"Inicio de la ejecución"},
      {hook:"before_scenario",  ambito:"escenario",   titulo:"Inicio de cada escenario"},
      {hook:"before_step",      ambito:"paso",        titulo:"Antes de cada paso"},
      {hook:"step",             ambito:"paso",        titulo:"Ejecución del paso (steps → pages)"},
      {hook:"after_step",       ambito:"paso",        titulo:"Después de cada paso"},
      {hook:"after_scenario",   ambito:"escenario",   titulo:"Cierre de cada escenario"},
      {hook:"after_all",        ambito:"una vez",     titulo:"Cierre y reportes"}
    ],
    detalle: {
      API: {
        before_all:["Inicializa step_messages y newNames.","Guarda hostname y la fecha de ejecución."],
        before_scenario:["context.state = None; marca la hora de inicio."],
        before_step:["(sin acción)"],
        step:["1) Lee la fila del Excel (endpoint, headers, params, body, esperados).","2) Envía el request con requests (verify=False).","3) Valida status code.","4) Valida que cada Expected Content esté en el JSON.","Cada paso escribe context.custom_message y tablas en el Word."],
        after_step:["Si ejecutar == NO → paso skipped + mensaje NO-EXECUTED.","Guarda {step_name, message} para inyectarlo en el reporte."],
        after_scenario:["Omitido → Escenario Skipeado.","Ejecutado → fila en resources\\log\\log.xlsx (id, escenario, fecha, hora, duración, estado, Framework-API, host).","Renombra el escenario con la columna Escenario."],
        after_all:["Cierra el JSON (]) y fusiona mensajes y nombres → New.pretty.output.","Genera HTML por feature + overview, JUnit output.xml.","Copia Evidencias a la carpeta del reporte y la borra."]
      },
      WEB: {
        before_all:["Inicia Playwright una sola vez (context.playwright).","Si log=true abre la conexión SQL (Key Vault)."],
        before_scenario:["Fixture navegador: lanza Chrome/Edge/Firefox/WebKit según browser.properties.","Contexto nuevo (ignore_https_errors, timeouts 10 s / 30 s) y context.page.","Crea el Word desde Plantilla2.docx."],
        before_step:["context.nameImg = [] (imágenes del paso)."],
        step:["Page Object: resalta en verde el elemento, actúa (fill/click), send_text + captura al Word.","Clics: captura ANTES de hacer clic.","Verificaciones lanzan AssertionError."],
        after_step:["Guarda {escenario, paso, imágenes} para el reporte HTML."],
        after_scenario:["La fixture cierra contexto y navegador.","Omitido → borra Word, skipped.","Ejecutado → renombra Word con -PASSED/-FAILED; si log=true inserta fila en SQL Server."],
        after_all:["modify_json_behave → New.pretty.output con imágenes por paso.","Carpeta report-<fecha>: HTML, screenshots, Evidencias; JUnit.","Borra screenshots\\ y Evidencias\\; detiene Playwright."]
      },
      MOBILE: {
        before_all:["Lee mobile.properties y elige el dispositivo de AppConfig.","Crea UN driver Appium global (local :4723 o Kobiton).","Si log=true abre el cliente de Azure Table."],
        before_scenario:["A partir del 2.º escenario: adb shell pm clear + activate_app (app limpia sin reiniciar sesión).","Lee database.properties (Oracle) y abre la conexión si Ejecutar=true.","Crea el Word desde Plantilla2.docx."],
        before_step:["context.nameImg = []."],
        step:["Given: asigna context.excel / context.hoja desde los tags @xc- / @pg-; lee Ejecutar; crea portada del Word (rellena la plantilla una vez).","When/Then: Page Objects con AppiumBy + WebDriverWait; OTP desde Outlook/Gmail en Chrome.","Cada acción: send_text + captura vertical."],
        after_step:["Guarda {escenario, paso, imágenes}."],
        after_scenario:["Escribe PASSED/FAILED en la tabla QA Agile y renombra el Word con el Caso de Prueba.","Si log=true guarda en Azure Table; cierra Oracle; terminate_app."],
        after_all:["New.pretty.output + reporte HTML/JUnit; borra Evidencias y screenshots.","mdriver.quit()."]
      }
    },
    artefactos: {
      before_all:["context.newNames","context.step_img"],
      before_scenario:["Evidencias\\<escenario>-<ts>.docx"],
      before_step:["context.nameImg"],
      step:["texto + captura en Word","screenshots\\*.png"],
      after_step:["context.step_img[]"],
      after_scenario:["Word …-PASSED/-FAILED.docx","fila de log"],
      after_all:["json.pretty.output","New.pretty.output","output.xml","reports\\report-<fecha>\\"]
    }
  },

  pipeline: [
    {id:"excel",   i:"📊", t:"Excel de datos",      s:"Data*.xlsx / test_data.xlsx", c:"#34d399",
     d:["Una fila = un caso. La columna Ejecutar (SI/NO) decide si corre.","El Examples del .feature solo trae el número de fila: \"<datos>\" = 1 es la primera fila de datos."],
     arch:["excel_reader.py","excelObjects.py",".xlsx"]},
    {id:"reader",  i:"🔎", t:"excel_reader.data()", s:"lista de dicts",            c:"#2dd4bf",
     d:["Abre resources\\data\\excel\\<archivo>, usa la fila 1 como encabezados y devuelve [{columna: valor}].","Todos los valores llegan como str; las celdas vacías como \"\"."],
     arch:["excel_reader.py"]},
    {id:"page",    i:"🧩", t:"Step → Page Object",  s:"get_data()[datos-1][col]",  c:"#4aa3ff",
     d:["El step recibe \"<datos>\", instancia el Page Object y este lee la fila.","Interactúa con la plataforma y verifica resultados."],
     arch:["steps","pages"]},
    {id:"evid",    i:"📸", t:"Evidencia",           s:"send_text + captura",       c:"#f5a623",
     d:["Cada acción llama send_text(...) y add_image_to_word(driver).","El nombre de la imagen se agrega a context.nameImg para enlazarla al paso en el reporte.","WEB resalta en verde el elemento con el que se interactúa."],
     arch:["word_generate.py","util_web.py","util_mobile.py"]},
    {id:"word",    i:"📝", t:"Word de evidencias",  s:"Plantilla2.docx → Evidencias", c:"#a970ff",
     d:["La plantilla TSOFT se rellena con docxtpl ({{variables}}) y luego se le añaden líneas e imágenes con python-docx.","Termina como …-PASSED.docx / …-FAILED.docx.","Variables comunes: hostname, username, os_info, cpu_info, cpu_cores, total_memory, timezone_info, current_datetimex."],
     arch:["word_generate.py","Plantilla2.docx"]},
    {id:"json",    i:"🧾", t:"Salida de Behave",    s:"json.pretty.output",        c:"#94a3b8",
     d:["behave --format json.pretty deja el JSON sin cerrar; after_all agrega \"]\".","Obligatorio: sin este formato no hay reporte."],
     arch:["behave.ini","environment.py"]},
    {id:"merge",   i:"🧬", t:"Enriquecimiento",     s:"New.pretty.output",         c:"#f472b6",
     d:["modify_json_behave (WEB/MOBILE) añade las imágenes por paso; API añade el mensaje por paso (modify_json_with_message).","También renombra escenarios (columna Escenario / Escenario Skipeado)."],
     arch:["utils.py"]},
    {id:"report",  i:"📈", t:"Reporte HTML + JUnit", s:"report-<fecha>\\ + output.xml", c:"#ff4d3d",
     d:["Jinja2 renderiza overview-features.html y report-feature-N.html (título: Reporte de Automatización - TSOFT).","json_to_junit genera output.xml para Azure DevOps.","create_report_folder copia logo/CSS/JS, screenshots y Evidencias."],
     arch:["utils.py","variables.py","overview-features.html","report-feature.html"]}
  ],

  wordVars: {
    comunes: ["hostname","username","os_info","cpu_info","cpu_cores","total_memory","timezone_info","current_datetimex"],
    API:["framework","api","tipo_prueba","herramienta","python_version"],
    WEB:["browser","nombre","apellido","correo","telefono"],
    MOBILE:["dispositivo","escenario","aplicacion","android","proyecto"]
  },

  riesgos: [
    {s:"Alta",  t:"Credenciales de Kobiton dentro de la URL", d:"MOBILE\\src\\test\\library\\config_mobile.py contiene usuario/token en la URL de Kobiton.", r:"Rotar el token y moverlo a variable de entorno o Key Vault.", fw:"MOBILE"},
    {s:"Alta",  t:"Contraseñas en archivos del repositorio", d:"credentials.json (WEB) y los Excel de datos incluyen claves de prueba.", r:"Usar datos no productivos o un gestor de secretos.", fw:"WEB MOBILE"},
    {s:"Media", t:"WEB: Registro con Ejecutar = NO falla", d:"steps_registro.py no asigna context.state en la rama NO; el escenario falla y after_all puede lanzar error (reproducido).", r:"Añadir else: context.state = \"NO-EXECUTED\" (patrón de steps_login.py).", fw:"WEB"},
    {s:"Media", t:"after_all falla si no hay capturas", d:"delete_screenshots_folder lanza error cuando todo se omite y no existe screenshots\\.", r:"Proteger con os.path.exists.", fw:"WEB MOBILE"},
    {s:"Media", t:"MOBILE: log=true incompleto", d:"storage_connection.py usa account_name, account_key y table_name que no están definidos.", r:"Definirlos o leerlos de Key Vault antes de activar log.", fw:"MOBILE"},
    {s:"Media", t:"WEB: acciones no fallan ante timeout", d:"Las acciones capturan PlaywrightTimeoutError y solo imprimen.", r:"Relanzar AssertionError en acciones críticas; las verificaciones ya lo hacen.", fw:"WEB"},
    {s:"Baja",  t:"API valida contenido solo en JSON", d:"step_then_response_contains_expected_content asume respuesta JSON.", r:"Ampliar para XML/texto.", fw:"API"},
    {s:"Baja",  t:"Rutas dependientes del directorio actual", d:"Todo usa os.getcwd().", r:"Ejecutar siempre con run-tests.ps1 o desde la carpeta de la plataforma.", fw:"API WEB MOBILE"},
    {s:"Baja",  t:"Código heredado en MOBILE", d:"generate_word_from_table lee browser.properties (no existe en MOBILE).", r:"No usar; el Word se rellena en crear_tabla_inicio.", fw:"MOBILE"},
    {s:"Baja",  t:"Dependencias de API incompletas (corregido)", d:"python-docx, docxtpl y psutil no estaban en requirements.txt.", r:"Ya agregados; mantener sincronizado.", fw:"API"}
  ],

  guia: {
    pasos: [
      {t:"Crear la carpeta partiendo de WEB", s:"Copiar y limpiar lo propio de WEB",
       d:["Se conservan: excel_reader.py, utils.py, variables.py, report_html.py, template_html\\* y environment.py (se reescribe en el paso 5)."],
       code:"cd E:\\FW\nCopy-Item WEB DESKTOP -Recurse\ncd DESKTOP\nRemove-Item browser.properties, database.ini, azure-pipelines.yml, README.md -Force\nRemove-Item src\\test\\features\\demoWeb.feature, src\\test\\features\\steps\\*.py, src\\test\\pages\\pageDemo*.py -Force\nRemove-Item src\\test\\pages\\Objects\\wordObjects.py, src\\test\\library\\util_web.py, src\\test\\library\\db_connection.py -Force\nRemove-Item src\\test\\resources\\data\\json, src\\test\\resources\\data\\excel\\Data.xlsx, src\\test\\resources\\log\\log.xlsx -Recurse -Force"},
      {t:"behave.ini", s:"format = json.pretty es obligatorio",
       d:["Sin json.pretty no se puede construir el reporte HTML ni el JUnit."],
       code:"[behave]\ndefault_tags = ~@skip\npaths = src/test/features\nsteps_dirs = src/test/features/steps\nformat = json.pretty"},
      {t:"requirements.txt y entorno virtual", s:"Dependencias mínimas + el driver de la plataforma",
       d:["Un entorno virtual por plataforma evita conflictos de versiones."],
       code:"behave==1.2.6\nopenpyxl==3.1.2\njinja2==3.1.4\npillow==10.3.0\npython-docx==1.1.0\ndocxtpl==0.16.8\npsutil==5.9.8\n# + el driver de tu plataforma, p. ej. pywinauto==0.6.8\n\npy -m venv .venv\n.venv\\Scripts\\python.exe -m pip install -r requirements.txt"},
      {t:"Archivo de configuración", s:"desktop.properties",
       d:["Rutas del ejecutable, URL del entorno, usuario de pruebas. Nunca contraseñas reales."],
       code:"[General]\naplicacion=Calculadora"},
      {t:"Adaptador de plataforma + hooks", s:"util_desktop.py y environment.py",
       d:["Contrato mínimo del adaptador: screenshot_png() → bytes y cerrar().","before_scenario debe asignar context.state = None y abrir la sesión con use_fixture; after_all debe proteger el borrado de screenshots."],
       code:"class AplicacionSimulada:\n    def screenshot_png(self): ...   # bytes PNG\n    def cerrar(self): ...\n\n# environment.py (resumen)\n@fixture\ndef sesion(context):\n    context.app = AplicacionSimulada()   # aquí se abre la app/driver real\n    yield context.app\n    context.app.cerrar()\n\ndef before_scenario(context, scenario):\n    context.state = None\n    use_fixture(sesion, context)\n    generateWord.start_up_word(scenario.name)\n    context.name_scenario = scenario.name"},
      {t:"Adaptar word_generate.py (2 funciones)", s:"generate_word_from_table y add_image_to_word",
       d:["generate_word_from_table(**variables) recibe las variables propias; render con autoescape=True.","add_image_to_word(app) toma la captura con app.screenshot_png()."],
       code:"def generate_word_from_table(**variables):\n    ...\n    context.update(variables)\n    doc = DocxTemplate(temp_word_file)\n    doc.render(context, autoescape=True)   # evita que '&' o '<' rompan el XML\n    doc.save(temp_word_file)\n\n-def add_image_to_word(page):\n+def add_image_to_word(app):\n-    screenshot = page.screenshot()\n+    screenshot = app.screenshot_png()"},
      {t:"Plantilla Word de la plataforma", s:"Script incluido, sin abrir Word",
       d:["Genera Plantilla2.docx cambiando el bloque superior y las 4 columnas de la tabla de datos."],
       code:"cd E:\\FW\npython ZDOC\\tools\\crear_plantilla_word.py `\n    --destino DESKTOP\\src\\test\\resources\\template\\Plantilla2.docx `\n    --bloque \"Aplicación=aplicacion\" `\n    --columnas \"Caso=caso,Valor A=valor_a,Valor B=valor_b,Esperado=esperado\""},
      {t:"Datos de prueba (Excel) + excelObjects.py", s:"Hoja Suma · nombres en un solo lugar",
       d:["Incluye una fila con Ejecutar = NO para verificar el skip, y una que falle para ver el rojo."],
       code:"nombreExcel = \"Data.xlsx\"\nnombreHoja = \"Suma\"\n\ncolumnEjecucion = \"Ejecutar\"\ncolumnEscenario = \"Escenario\"\ncolumnA = \"valor_a\"\ncolumnB = \"valor_b\"\ncolumnEsperado = \"esperado\""},
      {t:"Page Object", s:"pageSuma.py",
       d:["Cada acción: actuar → send_text → add_image_to_word → nameImg.append(...).","Las verificaciones deben lanzar AssertionError."],
       code:"class PaginaSuma:\n    def __init__(self, context): self.context = context\n    def get_data(self): return data(excelObjects.nombreExcel, excelObjects.nombreHoja)\n    def fila(self, datos): return self.get_data()[int(datos) - 1]\n\n    def lecturaexcel(self, datos):\n        fila = self.fila(datos)\n        self.context.nameEscenario = fila[excelObjects.columnEscenario]\n        return fila[excelObjects.columnEjecucion]          # SI / NO\n\n    def sumar(self):\n        self.context.app.sumar()\n        generateWord.send_text(\"Se presiona Sumar\")\n        self.context.nameImg.append(generateWord.add_image_to_word(self.context.app))"},
      {t:"Steps", s:"steps_suma.py",
       d:["El Given asigna context.state en AMBAS ramas (SI y NO). El resto de steps se protegen con if context.ejecutar == \"SI\"."],
       code:"@given('Usuario abre la calculadora \"{datos}\"')\ndef step_impl(context, datos):\n    context.pageSuma = PaginaSuma(context)\n    context.ejecutar = context.pageSuma.lecturaexcel(datos)\n    if context.ejecutar == \"SI\":\n        context.state = None\n        context.pageSuma.inicializarWord(datos)\n    else:\n        context.state = \"NO-EXECUTED\"\n\n@when('Usuario presiona sumar')\ndef step_impl(context):\n    if context.ejecutar == \"SI\":\n        context.pageSuma.sumar()"},
      {t:"Feature", s:"suma.feature",
       d:["Un Scenario Outline por flujo; Examples solo con el número de fila."],
       code:"Feature: Calculadora de escritorio\n\n  @Suma @Smoke\n  Scenario Outline: Suma de dos numeros\n    Given Usuario abre la calculadora \"<datos>\"\n    When Usuario ingresa los valores \"<datos>\"\n    And Usuario presiona sumar\n    Then Se verifica el resultado \"<datos>\"\n\n    Examples:\n      | datos |\n      |     1 |\n      |     2 |\n      |     3 |"},
      {t:"Ejecutar y verificar", s:"dry-run + ejecución",
       d:["Resultado probado: 1 passed, 1 failed (intencional), 1 skipped; 11 steps passed, 1 failed.","Se genera report-<fecha>\\ con HTML, capturas y Word -PASSED / -FAILED."],
       code:"cd E:\\FW\\DESKTOP\n.venv\\Scripts\\python.exe -m behave --dry-run     # detecta steps sin definir\n.venv\\Scripts\\python.exe -m behave --tags=Suma"},
      {t:"Integrar en el monorepo", s:"run-tests.ps1, README, CI y docs",
       d:["Agregar la plataforma al ValidateSet de run-tests.ps1.","Copiar azure-pipelines.yml de WEB (cambiar TAG_NAME).","Documentar en ZDOC\\06-arquitectura-desktop.md.","Ningún secreto real en propiedades ni Excel."],
       code:"[ValidateSet('API', 'WEB', 'MOBILE', 'DESKTOP')]\n\n.\\run-tests.ps1 -Framework DESKTOP -Tags Suma"},
      {t:"Pasar de la simulación a la plataforma real", s:"Solo cambia el adaptador y los Page Objects",
       d:["Abrir/cerrar la app: fixture sesion.","Capturas reales: screenshot_png() (p. ej. pyautogui.screenshot() → bytes).","Localizadores: siempre en Page Objects."],
       code:""}
    ],
    casos: {
      API:[
        "Abrir resources\\data\\excel\\test_data.xlsx (hoja Hoja1).",
        "Agregar una fila al final: Ejecucion, Iteracion (1 en la primera fila de cada Api), Api, Escenario, Endpoint, Headers (Clave: Valor por línea), Params, Request Type, Body, Expected Status Code, Expected Content_1..6.",
        "Agregar el número de la fila en Examples de api_test.feature.",
        ".\\run-tests.ps1 -Framework API -Tags Prueba"],
      WEB:[
        "Excel: nueva hoja en Data.xlsx con Ejecutar + columnas del flujo.",
        "excelObjects.py: constantes de hoja y columnas.",
        "Page Object nuevo (pageXxx.py) usando UTIL_WEB.resaltar y generateWord.",
        "Steps nuevos (Given asigna context.state en ambas ramas).",
        "Feature con @Etiqueta y Examples con números de fila.",
        ".\\run-tests.ps1 -Framework WEB -Tags Etiqueta"],
      MOBILE:[
        "Excel: nueva hoja con las columnas comunes (Ejecutar, Caso de Prueba, Escenario, Precondiciones, Resultado Esperado, Nro Doc, password) + propias.",
        "excelObjects.py: constantes de columnas propias.",
        "pages_appXxx.py con clase APP_XXX (reutilizar BASE_PAGE / APP_LOGIN).",
        "steps_appMiBancoXxx.py; reutilizar el Given 'Usuario se encuentra en la APP MiBanco \"<datos>\"'.",
        "Feature con tags @xc-<Excel> y @pg-<Hoja> (obligatorios), @HP o @NHP y @NCD_<Flujo>.",
        "adb devices · appium · .\\run-tests.ps1 -Framework MOBILE -Tags NCD_Xxx"]
    }
  }
};
