# ZDOC – Documentación de arquitectura del Framework de Automatización TSOFT

Esta carpeta describe cómo está construido y cómo funciona el proyecto `E:\FW`, que reúne tres
frameworks de automatización independientes (**API**, **WEB**, **MOBILE**) con la misma filosofía.

> El análisis se hizo leyendo directamente el código de los tres frameworks. En este entorno no existe
> una herramienta llamada "RepoArch", por lo que no se usó ninguna herramienta automática.

## Visor web interactivo (estilo RepoArch)

Abre **[web/index.html](./web/index.html)** con doble clic (funciona sin servidor ni internet):

| Pestaña | Qué muestra |
|---|---|
| Resumen | Números reales por framework (archivos, líneas, features, escenarios, pasos) y comparación |
| Arquitectura | Capas interactivas; clic en una capa para ver sus archivos |
| Grafo de dependencias | **Diagrama tipo BPM**: carriles por capa, flujo de izquierda a derecha, evento de inicio = feature, conectores ortogonales con los `import` reales |
| Explorador | Árbol de archivos con clases, funciones, pasos Gherkin, hojas Excel y relaciones |
| Ciclo de ejecución | Hooks de Behave animados por framework |
| Datos y reportes | Del Excel al reporte HTML, variables del Word y encabezados de los Excel |
| Nueva plataforma | Guía paso a paso con casillas de avance y código copiable |
| Riesgos | Hallazgos con severidad y recomendación |

Los datos del visor se regeneran leyendo el código con:

```powershell
python ZDOC\tools\generar_arch_web.py     # actualiza ZDOC\web\data.js
```

## Índice

| # | Documento | Para qué sirve |
|---|-----------|----------------|
| 1 | [01-arquitectura-framework.md](./01-arquitectura-framework.md) | Visión global: estructura del repositorio, capas, ciclo de ejecución, reportes, evidencias, CI, configuración y riesgos. |
| 2 | [02-arquitectura-api.md](./02-arquitectura-api.md) | Arquitectura y funcionamiento detallado del framework **API**. |
| 3 | [03-arquitectura-web.md](./03-arquitectura-web.md) | Arquitectura y funcionamiento detallado del framework **WEB** (Playwright). |
| 4 | [04-arquitectura-mobile.md](./04-arquitectura-mobile.md) | Arquitectura y funcionamiento detallado del framework **MOBILE** (Appium). |
| 5 | [05-guia-nueva-plataforma.md](./05-guia-nueva-plataforma.md) | Guía paso a paso para un automatizador nuevo: agregar casos a una plataforma existente o crear una plataforma nueva. |
| – | [tools/crear_plantilla_word.py](./tools/crear_plantilla_word.py) | Script que genera la plantilla Word TSOFT (`Plantilla2.docx`) para una plataforma nueva. |

## Resumen en 30 segundos

- **Estilo:** BDD con **Behave** (`.feature` en Gherkin) + **datos en Excel** + **Page Object** + evidencias en **Word** + reporte **HTML TSOFT** + **JUnit XML** para Azure DevOps.
- **Aislamiento:** cada plataforma es un proyecto Python autónomo (`API/`, `WEB/`, `MOBILE/`) con su propio `behave.ini`, `requirements.txt`, datos y recursos. Se ejecutan siempre desde su carpeta.
- **Motores:** API → `requests`; WEB → **Playwright** (sync); MOBILE → **Appium + UiAutomator2**.
- **Punto de entrada común:** `E:\FW\run-tests.ps1 -Framework API|WEB|MOBILE [-Tags <tag>]`.

## Cómo ejecutar (resumen)

```powershell
# Desde E:\FW (una sola vez por plataforma: crear su entorno virtual e instalar dependencias)
py -m venv WEB\.venv
WEB\.venv\Scripts\python.exe -m pip install -r WEB\requirements.txt
WEB\.venv\Scripts\python.exe -m playwright install chromium firefox webkit   # solo WEB

# Ejecutar
.\run-tests.ps1 -Framework API
.\run-tests.ps1 -Framework WEB -Tags Login
.\run-tests.ps1 -Framework MOBILE -Tags NCD_Login
```

## Convenciones de esta documentación

- Las rutas son relativas a `E:\FW`.
- Los diagramas usan [Mermaid](https://mermaid.js.org/); se visualizan en VS Code (con la extensión de Markdown Mermaid) y en GitHub/Azure DevOps.
- No se reproducen contraseñas, tokens ni nombres de secretos; solo se indica **dónde** viven (ver sección de riesgos en el documento 1).
