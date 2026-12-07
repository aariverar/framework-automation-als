## Este framework usa Playwright (Python) para la automatización web. Ya no se usan drivers de Selenium.

## Para instalar los navegadores de Playwright (una sola vez, después de instalar los requisitos):
`python -m playwright install chromium firefox webkit`

## Navegadores soportados en `browser.properties` (clave `browser`):
`Chrome` y `Edge` (usan el navegador instalado en el equipo; si no está, se usa Chromium de Playwright), `Firefox` y `Safari` (WebKit de Playwright).

## Para ejecutar los sctripts mediante los features:
`behave --tags=Prueba1`

## Para generar el reporte allure:
`allure generate`

## Para visualizar el reporte: 
`allure open`

## Puedes ejecutar todas las lineas en una sola:
`behave --tags=Prueba1 ; allure generate ; allure open`

## Server http para reporte en cualquier:
`python -m http.server 8000`


## Se agregan mas detalles a allure: 
`behave --tags=Prueba1 ; cp environment.properties allure-results/ ; allure generate ; allure open`

## Generar un archivo de requisitos que incluya todas las dependencias instaladas en tu entorno actual:
`pip freeze > requirements.txt`

## Para instalar todos los Prerequisitos:
`pip install -r requirements.txt` 

## Ejecutar con word:
`behave --tags=Prueba1; python ./src/test/library/generate_word_v2.py`

## Consideraciones de Mobile
Usar la versión de appium v.2.5.2
`npm install -g appium`
Instalar uautomator2:
`npm update -g appium appium-uiautomator2-driver`
Usar appium Inspector v.2024.3.4