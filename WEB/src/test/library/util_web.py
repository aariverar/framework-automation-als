import os
import json
from openpyxl import Workbook, load_workbook
from playwright.sync_api import Error as PlaywrightError

COLOR_RESALTADO = "#00C853"

class UTIL_WEB:

    @staticmethod
    def resaltar(locator):
        """Resalta en verde el elemento con el que se interactúa; el resaltado
        permanece hasta que la página navegue, para que salga en el screenshot."""
        elemento = locator.first
        elemento.wait_for(state="visible")
        try:
            elemento.scroll_into_view_if_needed()
            elemento.evaluate(
                """(el, color) => {
                    el.style.setProperty('outline', '3px solid ' + color, 'important');
                    el.style.setProperty('outline-offset', '2px', 'important');
                    el.style.setProperty('box-shadow', '0 0 10px 3px ' + color, 'important');
                }""",
                COLOR_RESALTADO,
            )
        except PlaywrightError:
            pass
        return elemento


    @staticmethod
    def capture_screenshot(page, filename, directory='screenshots'):
        if not os.path.exists(directory):
            os.makedirs(directory)
        filepath = os.path.join(directory, filename)
        page.screenshot(path=filepath)

    @staticmethod
    def obtener_contraseña_desde_json(ruta_json):
        with open(ruta_json, 'r') as archivo_json:
            datos = json.load(archivo_json)
            return datos["credentials"]["password"]
        
    @staticmethod
    def obtener_confirmacion_desde_json(ruta_json):
        with open(ruta_json, 'r') as archivo_json:
            datos = json.load(archivo_json)
            return datos["credentials"]["confirm_password"]
    
    
    @staticmethod
    def obtener_confirmacion_desde_json_3(ruta_json):
        with open(ruta_json, 'r') as archivo_json:
            datos = json.load(archivo_json)
            return datos["credentials_3"]["password_3"]
        
        
    @staticmethod
    def save_excel_locally(file_path, row_data):
        if not os.path.exists(file_path):
            workbook = Workbook()
            sheet = workbook.active
            sheet.append(["ID", "SCENARIO", "FECHA", "HORA", "TIMER", "ESTADO", "FRAMEWORK", "HOSTNAME"])
        else:
            workbook = load_workbook(file_path)
            sheet = workbook.active
        
        sheet.append(row_data)
        workbook.save(filename=file_path)

    @staticmethod
    def get_next_id(file_path):
        if not os.path.exists(file_path):
            return 1  # Si el archivo no existe, empezamos desde el ID 1
        
        workbook = load_workbook(file_path)
        sheet = workbook.active
        return sheet.max_row  # El próximo ID es el número total de filas + 1
        
    
    