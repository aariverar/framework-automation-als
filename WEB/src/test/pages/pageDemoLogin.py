from playwright.sync_api import TimeoutError as PlaywrightTimeoutError
from src.test.library.util_web import UTIL_WEB
import src.test.library.word_generate as generateWord
import src.test.pages.Objects.excelObjects as excelObjects
from src.test.library.excel_reader import data


class demoLogin:

    screenshot_counter = 0
    
    def __init__(self, context):
        self.context = context
       
    def get_data(self):
        return data(excelObjects.nombreExcel,excelObjects.nombreLogin)
    
    def inicializarWord(self, datos):
        nombre = None
        apellido = None
        correo = self.get_data()[int(datos)-1][excelObjects.columnCorreo]
        telefono = None
        generateWord.generate_word_from_table(nombre,apellido,correo,telefono)

    def lecturaexcel(self, datos):
        ejecucion = self.get_data()[int(datos)-1][excelObjects.columnEjecucion]
        return ejecucion

    def lecturaexcel_escenario(self, datos):
        nameEscenario = self.get_data()[int(datos)-1][excelObjects.columnEscenario]
        return nameEscenario

    def abrir_URL(self, datos):
        URL = self.get_data()[int(datos)-1][excelObjects.columnURL]
        self.context.page.goto(URL)
        generateWord.send_text("Se ingresa a la URL")
        img_name = generateWord.add_image_to_word(self.context.page)
        self.context.nameImg.append(img_name)
        print("Se abre correctamente la URL: "+URL)
    
    def click_Login(self):
        try:
            boton = UTIL_WEB.resaltar(self.context.page.locator("input[type='submit'][value='Login']"))
            generateWord.send_text("Se da click a Login")
            img_name = generateWord.add_image_to_word(self.context.page)
            self.context.nameImg.append(img_name)
            boton.click()
        except PlaywrightTimeoutError:
            print("No se encontró el elemento necesario para realizar la verificación.")
            self.context.page.close()

    def ingresaEmail(self, datos):
            try:
                correo = self.get_data()[int(datos)-1][excelObjects.columnCorreo]
                UTIL_WEB.resaltar(self.context.page.locator("#input-email")).fill(correo)
                generateWord.send_text("Se ingresa email")
                img_name = generateWord.add_image_to_word(self.context.page)
                self.context.nameImg.append(img_name)
                print("Se escribe correctamente el correo: "+correo)
            except PlaywrightTimeoutError:
                print("No se encontró el elemento necesario para realizar la verificación.")
    
    def ingresaClave(self, datos):
        try:
            password = self.get_data()[int(datos)-1][excelObjects.columnPassword]            
            UTIL_WEB.resaltar(self.context.page.locator("#input-password")).fill(password)  
            generateWord.send_text("Se ingresa Clave")
            img_name = generateWord.add_image_to_word(self.context.page)
            self.context.nameImg.append(img_name)
        except PlaywrightTimeoutError:
            print("No se encontró el elemento necesario para realizar la verificación.")
    
    def verificarLogueo(self):
        try:
            label = self.context.page.locator("xpath=//*[@id='content']/h2[1]")
            label.wait_for(state="attached", timeout=10000)
            textoOutput = label.inner_text()
            UTIL_WEB.resaltar(label)
            textoEsperado = "My Account"
            assert textoOutput == textoEsperado
            generateWord.send_text("Se logueo correctamente!")
            img_name = generateWord.add_image_to_word(self.context.page)
            self.context.nameImg.append(img_name)
        except AssertionError:
            print("La verificación falló: el texto obtenido no coincide con el texto esperado.")
            generateWord.send_text("NO se logueo correctamente!")
            img_name = generateWord.add_image_to_word(self.context.page)
            self.context.nameImg.append(img_name)
            raise AssertionError("La verificación falló: el texto obtenido no coincide con el texto esperado.")   
        except PlaywrightTimeoutError:
            print("No se encontró el elemento necesario para realizar la verificación.")
            generateWord.send_text("NO se logueo correctamente!")
            img_name = generateWord.add_image_to_word(self.context.page)
            self.context.nameImg.append(img_name)
            raise AssertionError("La verificación falló: el texto obtenido no coincide con el texto esperado.")   
        except Exception as e:
            print(f"Ocurrió un error inesperado: {str(e)}")