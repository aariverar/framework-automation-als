from appium.webdriver.common.appiumby import AppiumBy
from selenium.webdriver.support.ui import WebDriverWait
from selenium.common.exceptions import NoSuchElementException
from selenium.common.exceptions import TimeoutException
from selenium.webdriver.support import expected_conditions as EC
import src.test.library.word_generate as generateWord
from src.test.library.excel_reader import data
import src.test.pages.Objects.excelObjects as excelObjects
from selenium.webdriver.common.by import By
import os
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.chrome.service import Service as ServiceChrome
from selenium import webdriver
import time
import undetected_chromedriver as uc

class GMAIL_OTP:

    screenshot_counter = 0
    
    def __init__(self, context):
        self.context = context
        #APP_LOGIN.screenshot_counter += 1
    
    def get_data(self):
        return data(self.context.excel,self.context.hoja)


    def inicializar_driver_chrome(self):
        try:
            ruta_proyecto = os.getcwd()+"/src/test/resources/drivers/chrome"
            ruta_proyecto = ruta_proyecto+"/chromedriver.exe"
            self.context.driver = uc.Chrome(driver_executable_path=ruta_proyecto)
            self.context.driver.maximize_window()

        except Exception as e:
                print(f"Error al abrir driver chrome: {e}")

    def abrir_gmail(self): 
        self.context.driver.get('https://accounts.google.com/ServiceLogin?hl=es&service=mail')
        # generateWord.send_text("Se ingresa al correo")
        # img_name = generateWord.add_image_to_word(self.context.driver)
        # self.context.nameImg.append(img_name)
        print("Se abre correctamente la URL: https://accounts.google.com/ServiceLogin?hl=es&service=mail/")

    
    def obtener_tipo_correo(self,datos):
        email = self.get_data()[int(datos)-1][excelObjects.columnCorreo]
        if "@gmail.com" in email:
            return "GMAIL"
        else:
            return "OUTLOOK"

    def input_email(self,datos):
        try:
            email = self.get_data()[int(datos)-1][excelObjects.columnCorreo]
            input_email=WebDriverWait(self.context.driver, 30).until(
                EC.presence_of_element_located((By.XPATH, '//input[@type="email"]')) 
            )
            
            input_email.send_keys(email)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")

    def click_siguiente(self):
        try:
            btn_siguiente = WebDriverWait(self.context.driver, 30).until(
                EC.presence_of_element_located((By.XPATH, '//span[contains(text(),"Siguiente")]')) 
            )
            btn_siguiente.click()
            print("Se da click en el botón Siguiente.")
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")

    def input_password(self,datos):
        try:
            password = self.get_data()[int(datos)-1][excelObjects.columnContraOutlook]
            input_passwd= WebDriverWait(self.context.driver, 30).until(
                EC.visibility_of_element_located((By.XPATH, '//input[@type="password"]')) 
            )
            input_passwd.send_keys(password)
            # generateWord.send_text("Se inputa el correo")
            # img_name = generateWord.add_image_to_word(self.context.driver)
            # self.context.nameImg.append(img_name)

        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")



    def click_ultimocorreo(self):
        try:
            #ultimo_correo = self.context.driver.find_element(By.XPATH, '//div[@class="EeHm8"]/div[@tabindex="0"]')
            #ultimo_correo.click()
            lblTituloCorreo= WebDriverWait(self.context.driver,30).until(EC.element_to_be_clickable((By.XPATH, '(//span[@email="Mibanco_digital_qa@mibanco.com.pe"])[2]')))
            lblTituloCorreo.click()
        except TimeoutException:
            print("No se encontró el elemento necesario para realizar la verificación.click_ultimocorreo - gmail")   

    def extraerOTP_Login(self,logWord=True):
        try:
            time.sleep(5)
            etiquetaOtp = WebDriverWait(self.context.driver,30).until(EC.element_to_be_clickable((By.XPATH,'(//*[*/*/*/*/p[contains(text(),"Código de verificación")]]/following-sibling::table/*/*/*/*/*)[last()]')))
            codigoOtp = etiquetaOtp.text
            self.context.otp = codigoOtp #guardar el valor de otp
            time.sleep(2)
            if logWord:
                generateWord.send_text("Se ingresa al correo outlook, se da click en el último correo recibido y se extrae otp: " + codigoOtp)
                img_name = generateWord.add_image_to_word_web(self.context.driver)
                self.context.nameImg.append(img_name)
            print("Se ingresa al correo outlook, se da click en el último correo recibido y se extrae otp: "+ codigoOtp)  
 
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")
    
    def seleccionarCorreoDesembolso(self):
        try: 
            tiempoTotal = 120
            intervaloRefresh = 10
            finTiempo = time.time() + tiempoTotal
       
            while time.time() < finTiempo:
                try:
                    lblTituloCorreo = WebDriverWait(self.context.driver, 15).until(EC.element_to_be_clickable((By.XPATH, f'(//span/span[contains(text(),"¡Desembolso exitoso! Tu dinero ya está disponible en tu cuenta")])')))
                    lblTituloCorreo.click()
                    print("[LOG] Correo encontrado y clickeado.")
                    WebDriverWait(self.context.driver, 5).until(
                        EC.presence_of_element_located((By.XPATH, f'//p[contains(text(), "{self.context.nrooperacion}")]')) 
                    )
                    print("[LOG] Se encontro el correo de desembolso por el numero de operacion")
                    time.sleep(1)
                    return
 
                except TimeoutException:
                    self.context.driver.refresh()
                    time.sleep(intervaloRefresh)  
            print("No se encontró el correo en el tiempo especificado.")
            generateWord.send_text("[Error] No se encontró el correo de desembolso")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            print(f"No se encontró el correo de desembolso: {self.context.nrooperacion}")
            generateWord.send_text(f"No se encontró el correo de desembolso: {self.context.nrooperacion}")
            img_name = generateWord.add_image_to_word_web(self.context.driver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"No se encontró el elemento necesario para realizar la verificación. Texto obtenido: {self.context.nrooperacion}")
        
    def validacion_constancia_desembolso(self):
        try:
            Log="-"
            #VALIDACION DE MONTO
            WebDriverWait(self.context.driver, 30).until(
                EC.presence_of_element_located((By.XPATH, f'//p[contains(text(), "{self.context.monto_formateado}")]')) 
            )
            Log+="Validacion de monto\n"

            #VALIDACION TIPO DE PLAZOS
            WebDriverWait(self.context.driver, 30).until(
                EC.presence_of_element_located((By.XPATH, f'//p[contains(text(), "{self.context.cuotas} cuotas")]')) 
            )
            Log+="Validacion de las cuotas\n"

            #VALIDACION DE NUMERO DE OPERACION
            WebDriverWait(self.context.driver, 30).until(
                EC.presence_of_element_located((By.XPATH, f'//p[contains(text(), "{self.context.nrooperacion}")]')) 
            )
            Log+="Validacion de numero de operacion\n"

            #VALIDACION DE CUENTA DESTINO
            WebDriverWait(self.context.driver, 30).until(
                EC.presence_of_element_located((By.XPATH, f'//p[contains(text(), "{self.context.cuenta_a_desembolsar}")]')) 
            )
            Log+="Validacion de cuenta DESTINO\n"

            #VALIDACION DIA A PAGAR
            WebDriverWait(self.context.driver, 30).until(
                EC.presence_of_element_located((By.XPATH, f'//p[contains(text(), "{self.context.dias} de cada mes")]'))
            )
            Log+="Exito validacion DIA A PAGAR\n"

            #VALIDACION DE CANAL
            WebDriverWait(self.context.driver, 30).until(
                EC.presence_of_element_located((By.XPATH, f'//p[contains(text(), "App Mibanco Móvil")]')) 
            )
            Log+="Validacion de cuenta canal\n"

            time.sleep(2)
            generateWord.send_text("Se valida la constancia de desembolso")
            img_name = generateWord.add_image_to_word_web(self.context.driver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print(f"No se encontró el elemento necesario para realizar la verificación. validacion_constancia_desembolso() \n {Log}")
        except TimeoutException:
            print(f"No Se visualiza el envio de constancia al correo")
            generateWord.send_text(f"[ERROR] Error al validar el correo del desembolso {Log}")
            img_name = generateWord.add_image_to_word_web(self.context.driver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[ERROR] Error al validar el correo del desembolso {Log}")   

    def validacion_constancia_desembolso_urpi(self):
        try:
            Log="-"
            #VALIDACION DE NUMERO DE OPERACION
            WebDriverWait(self.context.driver, 30).until(
                EC.presence_of_element_located((By.XPATH, f'//p[contains(text(), "{self.context.nrooperacion}")]')) 
            )
            Log+="Validacion de numero de operacion\n"

            #VALIDACION DE CUENTA DESTINO
            WebDriverWait(self.context.driver, 30).until(
                EC.presence_of_element_located((By.XPATH, f'//p[contains(text(), "{self.context.cuenta_a_desembolsar}")]')) 
            )
            Log+="Validacion de cuenta DESTINO\n"

            #VALIDACION DE CANAL
            WebDriverWait(self.context.driver, 30).until(
                EC.presence_of_element_located((By.XPATH, f'//p[contains(text(), "App Mibanco Móvil")]')) 
            )
            Log+="Validacion de cuenta canal\n"

            time.sleep(2)
            generateWord.send_text("Se valida la constancia de desembolso")
            img_name = generateWord.add_image_to_word_web(self.context.driver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print(f"No se encontró el elemento necesario para realizar la verificación. validacion_constancia_desembolso() \n {Log}")
        except TimeoutException:
            print(f"No Se visualiza el envio de constancia al correo")
            generateWord.send_text(f"[ERROR] Error al validar el correo del desembolso {Log}")
            img_name = generateWord.add_image_to_word_web(self.context.driver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[ERROR] Error al validar el correo del desembolso {Log}")          

    
    def seleccionarCorreoPagoPrestamo(self):
        try: 
            tiempoTotal = 120
            intervaloRefresh = 10
            finTiempo = time.time() + tiempoTotal
       
            while time.time() < finTiempo:
                try:
                    lblTituloCorreo = WebDriverWait(self.context.driver, 15).until(EC.element_to_be_clickable((By.XPATH, f"//span[contains(text(),'¡Listo! La cuota de tu préstamo se pagó con éxito')]")))
                    lblTituloCorreo.click()
                    print("Correo encontrado y clickeado.")
                    WebDriverWait(self.context.driver, 10).until(
                        EC.presence_of_element_located((By.XPATH, f'//p[contains(text(), "{self.context.nrooperacion}")]')) 
                    )
                    time.sleep(1)
                    return
 
                except TimeoutException:
                    self.context.driver.refresh()
                    time.sleep(intervaloRefresh)  
            print("No se encontró el correo en el tiempo especificado.")
            generateWord.send_text("[Error] No se encontró el correo de pago de prestamo")
            img_name = generateWord.add_image_to_word(self.context.driver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontró el correo de pago de prestamo")
        except TimeoutException:
            print(f"No se encontró el correo de desembolso: {self.context.nrooperacion}")
            generateWord.send_text(f"No se encontró el correo de desembolso: {self.context.nrooperacion}")
            img_name = generateWord.add_image_to_word_web(self.context.driver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"No se encontró el elemento necesario para realizar la verificación. Texto obtenido: {self.context.nrooperacion}")
        except Exception as e:
            print(f"Ocurrio un error inesperado {e}")
            generateWord.send_text(f"Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.driver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")   
    
    def validacion_constancia_pago_prestamo(self):
        try:
            Log="Validacion de numero de operacion\n"
            #VALIDACION DE NUMERO DE OPERACION
            WebDriverWait(self.context.driver, 30).until(
                EC.presence_of_element_located((By.XPATH, f'//p[contains(text(), "{self.context.nrooperacion}")]')) 
            )
            generateWord.send_text("Se valida la constancia de pago de prestamo")
            img_name = generateWord.add_image_to_word_web(self.context.driver)
            self.context.nameImg.append(img_name)


            Log="Validacion de cuenta Origen\n"
            #VALIDACION DE CUENTA DESTINO
            WebDriverWait(self.context.driver, 1).until(
                EC.presence_of_element_located((By.XPATH, f'//p[contains(text(), "{self.context.nombreCuenta}")]')) 
            )
            
            Log="Validacion de cuenta canal\n"
            #VALIDACION DE CANAL
            txtAppMiBanco=WebDriverWait(self.context.driver, 1).until(
                EC.presence_of_element_located((By.XPATH, f'//p[contains(text(), "App Mibanco Móvil")]')) 
            )
            self.context.driver.execute_script("arguments[0].scrollIntoView(true);",txtAppMiBanco)
            img_name = generateWord.add_image_to_word_web(self.context.driver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print(f"No se encontró el elemento necesario para realizar la verificación. validacion_constancia_desembolso() \n {Log}")
        except TimeoutException:
            print(f"No Se visualiza el envio de constancia al correo")
            generateWord.send_text(f"[ERROR] Error al validar el correo del desembolso {Log}")
            img_name = generateWord.add_image_to_word_web(self.context.driver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[ERROR] Error al validar el correo del desembolso {Log}")     