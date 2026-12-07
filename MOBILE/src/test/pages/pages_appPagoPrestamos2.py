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
class APP_PAGOPRESTAMOS2:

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
    
    def validacion_paso2(self):
        try:
            
            objeto="Validacion objeto txt 'Estas a un paso ...'"
            WebDriverWait(self.context.mdriver, 30).until(                                                                         
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Estás a un paso")]')) 
            )
            objeto="Validacion cuenta origen"
            self.context.mdriver.find_element(AppiumBy.XPATH,f'//android.widget.TextView[contains(@text,"{self.context.nombreCuenta}")]')
            generateWord.send_text("Se valida la información del pago del prestamo")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print(f"[Error] Error en {objeto}")
            generateWord.send_text(f"Error en {objeto}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Error en {objeto}")  
        except TimeoutException:
            print(f"[Error]Error en {objeto}")
            generateWord.send_text(f"Error en {objeto}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Error en {objeto}")
        except Exception as e:
            print(f"Ocurrio un error inesperado {e}")
            generateWord.send_text(f"Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")

    def boton_más_informacion(self):
        try:
            btn_mas_informacion=scroll_until_element_visible(self.context.mdriver,(By.XPATH,'//android.widget.TextView[@text="Más información"]'))
            
            btn_mas_informacion.click()
            time.sleep(1)
            generateWord.send_text("Se da tap a mas informacion")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            generateWord.send_text("[Error] No se encontró el boton más informacion de la Page 2")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontró el boton más informacion de la Page 2")
        
        
    def btn_acepto_TYC(self):
        try:
            btn_tyc=scroll_until_element_visible(self.context.mdriver,(By.XPATH,'//android.widget.TextView[@text="Acepto los términos y condiciones."]'))
            btn_tyc.click()
            generateWord.send_text(f"Se da click a terminos y condiciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except Exception as e:
            print(f"Ocurrio un error inesperado {e}")
            generateWord.send_text(f"Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")

    def acepto_tyc(self):
        try:
            WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Términos y condiciones"]')) 
            )
            btn_Aceptar = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@resource-id="DialogTermCondition_button-accept_tyc"]')
            display = btn_Aceptar.get_attribute("enabled")
            start_time = time.time()
            timeout = 60  # Tiempo máximo en segundos
            while (display=="false"):
                if time.time() - start_time > timeout:
                    raise Exception("[ERROR] Tiempo de espera agotado. Botón no se habilitó.")
                scrollMobile(self.context.mdriver)
                print(f"[LOG] Estado del elemento acepto {display}")
                btn_Aceptar = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@resource-id="DialogTermCondition_button-accept_tyc"]')
                display = btn_Aceptar.get_attribute("enabled")
            # for _ in range(30):
            #     scrollMobile(self.context.mdriver)
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            btn_Aceptar.click()
            time.sleep(1)
            generateWord.send_text("Se da tap a acepto TyC Seguro")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            
        except TimeoutException:
            generateWord.send_text("[Error] No levanto la pantalla de TyC")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No levanto la pantalla de TyC")
        except NoSuchElementException:
            generateWord.send_text("[Error] No se encontró el elemento boton Acepto")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontró el elemento boton Acepto")
        except Exception as e:
            print(f"Ocurrio un error inesperado {e}")
            generateWord.send_text(f"Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")
        
    def btn_pagar_prestamo(self):
        try:
            btn_paga=scroll_until_element_visible(self.context.mdriver,(By.XPATH,'//android.widget.TextView[@text="Pagar préstamo"]'))
            btn_paga.click()
        except Exception as e:
            print(f"Ocurrio un error inesperado {e}")
            generateWord.send_text(f"Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")
