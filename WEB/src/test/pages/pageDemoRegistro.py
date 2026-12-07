from playwright.sync_api import TimeoutError as PlaywrightTimeoutError
from src.test.library.excel_reader import data
from src.test.library.util_web import UTIL_WEB
import src.test.pages.Objects.excelObjects as excelObjects
import src.test.library.word_generate as generateWord

class demoRegistro:

    screenshot_counter = 0
    
    def __init__(self, context):
        self.context = context
    
    def get_data(self):
        return data(excelObjects.nombreExcel,excelObjects.nombreHoja)
    
    def lecturaexcel(self, datos):
        ejecucion = self.get_data()[int(datos)-1][excelObjects.columnEjecucion]
        return ejecucion


    def inicializarWord(self, datos):
        nombre = self.get_data()[int(datos)-1][excelObjects.columnNombre]
        apellido = self.get_data()[int(datos)-1][excelObjects.columnApellido]
        correo = self.get_data()[int(datos)-1][excelObjects.columnCorreo]
        telefono = self.get_data()[int(datos)-1][excelObjects.columnTelefono]
        generateWord.generate_word_from_table(nombre,apellido,correo,telefono)
        
    def abrir_URL(self, datos):
        URL = self.get_data()[int(datos)-1][excelObjects.columnURL]
        self.context.page.goto(URL)
        generateWord.send_text("Se ingresa a la URL")
        img_name = generateWord.add_image_to_word(self.context.page)
        self.context.nameImg.append(img_name)
        print("Se abre correctamente la URL: "+URL)

    def ingresaNombre(self, datos):
        try:
            
            nombre = self.get_data()[int(datos)-1][excelObjects.columnNombre]
            UTIL_WEB.resaltar(self.context.page.locator("#input-firstname")).fill(nombre)
            print("Se escribe correctamente el nombre: "+nombre)
        except PlaywrightTimeoutError:
            print("No se encontró el elemento necesario para realizar la verificación.")


    def ingresaApellido(self, datos):
        try:
            apellido = self.get_data()[int(datos)-1][excelObjects.columnApellido]
            UTIL_WEB.resaltar(self.context.page.locator("#input-lastname")).fill(apellido)
            print("Se escribe correctamente el apellido: "+apellido)
        except PlaywrightTimeoutError:
            print("No se encontró el elemento necesario para realizar la verificación.")

    
    def ingresaEmail(self, datos):
        try:
            correo = self.get_data()[int(datos)-1][excelObjects.columnCorreo]
            UTIL_WEB.resaltar(self.context.page.locator("#input-email")).fill(correo)
            print("Se escribe correctamente el correo: "+correo)
        except PlaywrightTimeoutError:
            print("No se encontró el elemento necesario para realizar la verificación.")

    
    def ingresaTelefono(self, datos):
        try:
            telefono = self.get_data()[int(datos)-1][excelObjects.columnTelefono]
            UTIL_WEB.resaltar(self.context.page.locator("#input-telephone")).fill(str(telefono))
            generateWord.send_text("Se ingresa los datos")
            img_name = generateWord.add_image_to_word(self.context.page)
            self.context.nameImg.append(img_name)
            print("Se escribe correctamente el telefono: "+telefono)
        except PlaywrightTimeoutError:
            print("No se encontró el elemento necesario para realizar la verificación.")


    def click_MyAccount(self):
        try:
            boton = UTIL_WEB.resaltar(self.context.page.locator("a.dropdown-toggle", has_text="My Account"))
            generateWord.send_text("Se de click a MyAccount")
            img_name = generateWord.add_image_to_word(self.context.page)
            self.context.nameImg.append(img_name)
            boton.click()
            print("Se da click a MyAccount ")
        except PlaywrightTimeoutError:
            print("No se encontró el elemento necesario para realizar la verificación.")


    def click_Register(self):
        try:
            boton = UTIL_WEB.resaltar(self.context.page.get_by_role("link", name="Login", exact=True))
            generateWord.send_text("Se de click a Register")
            img_name = generateWord.add_image_to_word(self.context.page)
            self.context.nameImg.append(img_name)
            boton.click()
            print("Se da click a Register ")
        except PlaywrightTimeoutError:
            print("No se encontró el elemento necesario para realizar la verificación.")


    def click_Continue(self):
        try:
            boton = UTIL_WEB.resaltar(self.context.page.get_by_role("link", name="Continue", exact=True))
            generateWord.send_text("Se de click a Continue")
            img_name = generateWord.add_image_to_word(self.context.page)
            self.context.nameImg.append(img_name)
            boton.click()
            print("Se da click a Continue ")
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

    def ingresaConfirmación(self, datos):
        try:            
            password = self.get_data()[int(datos)-1][excelObjects.columnPassword]    
            UTIL_WEB.resaltar(self.context.page.locator("#input-confirm")).fill(password)
            generateWord.send_text("Se ingresa Confirmacion Clave")
            img_name = generateWord.add_image_to_word(self.context.page)
            self.context.nameImg.append(img_name)

        except PlaywrightTimeoutError:
            print("No se encontró el elemento necesario para realizar la verificación.")

    def click_Privacidad(self):
        try:
            checkbox = UTIL_WEB.resaltar(self.context.page.locator("[name='agree']"))
            checkbox.click()
            generateWord.send_text("Se da click Privacidad")
            img_name = generateWord.add_image_to_word(self.context.page)
            self.context.nameImg.append(img_name)
        except PlaywrightTimeoutError:
            print("No se encontró el elemento necesario para realizar la verificación.")

    def click_Continuar(self):
        try:
            boton = UTIL_WEB.resaltar(self.context.page.locator("input[class='btn btn-primary']"))
            generateWord.send_text("Se da click a Submit")
            img_name = generateWord.add_image_to_word(self.context.page)
            self.context.nameImg.append(img_name)
            boton.click()
        except PlaywrightTimeoutError:
            print("No se encontró el elemento necesario para realizar la verificación.")


    def verificarRegistro(self):
        try:
            label = self.context.page.locator("xpath=//*[@id='content']/p[1]")
            label.wait_for(state="attached", timeout=10000)
            textoOutput = label.inner_text()
            UTIL_WEB.resaltar(label)
            textoEsperado = "Congratulations! Your new account has been successfully created!"
            assert textoOutput == textoEsperado
            generateWord.send_text("Se verifica el registro")
            img_name = generateWord.add_image_to_word(self.context.page)
            self.context.nameImg.append(img_name)
        except AssertionError:
            print("La verificación falló: el texto obtenido no coincide con el texto esperado.")
            generateWord.send_text("NO se registró correctamente!")
            img_name = generateWord.add_image_to_word(self.context.page)
            self.context.nameImg.append(img_name)
            raise AssertionError("La verificación falló: el texto obtenido no coincide con el texto esperado.")   
        except PlaywrightTimeoutError:
            print("No se encontró el elemento necesario para realizar la verificación.")
            generateWord.send_text("NO se registró correctamente!")
            img_name = generateWord.add_image_to_word(self.context.page)
            self.context.nameImg.append(img_name)
            raise AssertionError("La verificación falló: el texto obtenido no coincide con el texto esperado.")
        except Exception as e:
            print(f"Ocurrió un error inesperado: {str(e)}")
            generateWord.send_text(f"Ocurrió un error inesperado: {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.page)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")
