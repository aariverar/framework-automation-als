from selenium.webdriver.support.ui import WebDriverWait
from selenium.common.exceptions import NoSuchElementException
from selenium.common.exceptions import TimeoutException
from selenium.webdriver.support import expected_conditions as EC
import src.test.library.word_generate as generateWord
from src.test.library.excel_reader import data
import src.test.pages.Objects.excelObjects as excelObjects
from selenium.webdriver.common.by import By
 
import time
from appium.webdriver.extensions.android.nativekey import AndroidKey
from appium.webdriver.common.appiumby import AppiumBy  # Actualización para MobileBy
from appium.webdriver.extensions.android.nativekey import AndroidKey
from selenium.common.exceptions import WebDriverException
from src.test.library.util_mobile import *
class APP_DESEMBOLSOURPI3:

    screenshot_counter = 0
    digit_map = {
    '0': AndroidKey.DIGIT_0,
    '1': AndroidKey.DIGIT_1,
    '2': AndroidKey.DIGIT_2,
    '3': AndroidKey.DIGIT_3,
    '4': AndroidKey.DIGIT_4,
    '5': AndroidKey.DIGIT_5,
    '6': AndroidKey.DIGIT_6,
    '7': AndroidKey.DIGIT_7,
    '8': AndroidKey.DIGIT_8,
    '9': AndroidKey.DIGIT_9
    }
    def __init__(self, context):
        self.context = context
    
    def get_data(self):
        return data(self.context.excel,self.context.hoja)
    
    def validacion_page3_urpi(self):
        try:
            WebDriverWait(self.context.mdriver, 45).until(
                    EC.presence_of_element_located((By.XPATH,'//android.widget.TextView[@text="Hemos depositado tu préstamo en tu cuenta de ahorros."]')) 
            )
            generateWord.send_text("Se valida Page Constancia de Desembolso")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            generateWord.send_text("[Error] No cargó la page constancia a Desembolsar")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No cargó la page constancia a Desembolsar")
    
    def boton_más_informacion(self):
        i=0
        while (i<8):
            try:
                btn_mas_informacion=self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@text="Más información"]')
                btn_mas_informacion.click()
                return
            except NoSuchElementException:
                scrollMobile(self.context.mdriver)
                print(f"No se encontro boton mas informacion {i}")
                i=i+1
        generateWord.send_text("[Error] No se encontro boton mas informacion")
        img_name = generateWord.add_image_to_word(self.context.mdriver)
        self.context.nameImg.append(img_name)
        raise AssertionError("[Error] No se encontro boton mas informacion")

    def verifica_informacion_desembolso(self):
        try:
            Log="-"   
            #VALIDACION CUENTA DESTINO
            WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, f'//android.widget.TextView[contains(@text,"{self.context.cuenta_a_desembolsar}")]')) #
            )
            Log+="Exito validacion cuenta DESTINO\n"

            generateWord.send_text("Se verifica la informacion del desembolso")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            scrollMobile(self.context.mdriver)
        except NoSuchElementException:
                print(f"No se encontró el elemento necesario para realizar la verificación. verifica_informacion_desembolso() \n")     
        except TimeoutException:
            print(f"Error en la verificacion de informacion de la transferencia .verifica_informacion_desembolso()\n{Log}")
            generateWord.send_text(f"Error en la verificacion de informacion del desembolso {Log}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error en la verificacion de informacion del desembolso")
        except Exception as e:
            print(f"No se realizó correctamente el cambio de confirmacion")
            generateWord.send_text(f"Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")
    
    def guardar_numero_operacion(self):
        i=0
        while (i<8):
            try:
                lbl_operacion=self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Número de operación")]/following-sibling::android.widget.TextView[1]')
                self.context.nrooperacion=lbl_operacion.get_attribute("text")
                generateWord.send_text(f"El numero de operacion es: {self.context.nrooperacion}")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                return
            except NoSuchElementException:
                print(f"No se encontro numero de operacion {i}")
                i=i+1
                scrollMobile(self.context.mdriver)
        generateWord.send_text("[Error] No se encontró numero de operacion")
        img_name = generateWord.add_image_to_word(self.context.mdriver)
        self.context.nameImg.append(img_name)
        raise AssertionError("[Error] No se encontró numero de operacion")
    
    def ver_mis_prestamos(self):
        i=0

        while (i<15):
            try:
                scrollMobile(self.context.mdriver)
                scrollMobile(self.context.mdriver)
                btn_ver_mis_prestamos=self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Ver mis préstamos")]')
                generateWord.send_text("Se da tap a ver mis prestamos")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                btn_ver_mis_prestamos.click()
                return
            except NoSuchElementException:
                print(f"No se encontro boton ver mis prestamos {i}")
                i=i+1
        generateWord.send_text("[Error] No se encontro boton ver mis prestamos")
        img_name = generateWord.add_image_to_word(self.context.mdriver)
        self.context.nameImg.append(img_name)
        raise AssertionError("[Error] No se encontro boton ver mis prestamos")


