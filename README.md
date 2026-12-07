# Framework de automatizacion MiBanco

Este espacio reúne los tres frameworks en un solo proyecto, manteniendo sus
archivos, configuraciones y dependencias separados:

- `API/`: pruebas de servicios API.
- `WEB/`: pruebas de la aplicación web.
- `MOBILE/`: pruebas de la aplicación móvil con Appium.
- `ZDOC/`: documentación de arquitectura y guía paso a paso para automatizar (empieza por `ZDOC/README.md`).

Cada framework conserva su propia carpeta `src/test`, `behave.ini` y
`requirements.txt`. Ejecuta los comandos desde `E:\FW`; el lanzador cambia al
directorio del framework seleccionado para que se mantengan las rutas
relativas que usa cada framework.

## Preparar el entorno

Usa un entorno virtual independiente para cada framework. Así se evitan
conflictos entre las versiones de dependencias de los proyectos.

```powershell
py -m venv API\.venv
API\.venv\Scripts\python.exe -m pip install -r API\requirements.txt

py -m venv WEB\.venv
WEB\.venv\Scripts\python.exe -m pip install -r WEB\requirements.txt

py -m venv MOBILE\.venv
MOBILE\.venv\Scripts\python.exe -m pip install -r MOBILE\requirements.txt
```

## Ejecutar pruebas

```powershell
.\run-tests.ps1 -Framework API
.\run-tests.ps1 -Framework WEB
.\run-tests.ps1 -Framework MOBILE
```

Para filtrar por etiqueta:

```powershell
.\run-tests.ps1 -Framework WEB -Tags Prueba1
```

Si todavía no existe un entorno virtual para el framework seleccionado, el
script usa `python` del `PATH`. En ese caso, activa primero el entorno virtual
correspondiente. También puedes ejecutar `python -m behave` directamente desde
la carpeta del framework.

Las pruebas pueden necesitar servicios externos, credenciales de prueba,
navegadores o un dispositivo/emulador configurado. WEB usa Playwright: después
de instalar sus requisitos ejecuta `WEB\.venv\Scripts\python.exe -m playwright
install chromium firefox webkit`. MOBILE también
requiere Appium y Android SDK; consulta `MOBILE\README.md` para sus pasos de
configuración.
