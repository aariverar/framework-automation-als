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

class APP_PAGOPRESTAMOS:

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
    
    def validacion_pago_prestamos(self):
        try:
            label_validar=WebDriverWait(self.context.mdriver, 30).until(
                    EC.element_to_be_clickable((By.XPATH,'(//android.widget.TextView[@text="Elegir"])[1] | //android.widget.TextView[@text="Mis opciones de pago"]')) 
            )
            if label_validar.text == "Elegir":
                label_validar.click()

            generateWord.send_text("Se valida pantalla de pago prestamos - paso 1")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            print("[Error] No se encontró el elemento Elegir prestamo o Pantalla paso 1")
            generateWord.send_text("[Error] No se encontró el elemento Elegir prestamo o Pantalla paso ")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontró el elemento Elegir prestamo o Pantalla paso ")
        except Exception as e:
            print(f"[Error] Ocurrio un error inesperado: {e}")
            generateWord.send_text(f"[Error] Ocurrio un error inesperado: {e}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Ocurrio un error inesperado: {e}")

    def seleccionar_opcion_pago(self,datos):
        try:
            self.context.opcionpago = self.get_data()[int(datos)-1][excelObjects.columnOpcionPago]
            if self.context.opcionpago== "CUOTA DEL MES":
                xpath='//android.widget.TextView[contains(@text,"Pagar la cuota")]/preceding-sibling::android.widget.CheckBox[last()]'
            elif self.context.opcionpago== "CUOTAS VENCIDAS":
                xpath='//android.widget.TextView[contains(@text,"Solo las cuotas vencidas")]/preceding-sibling::android.widget.CheckBox[last()]'
            elif self.context.opcionpago== "CUOTAS VENCIAS + MES":
                xpath='//android.widget.TextView[contains(@text,"más cuota del")]/preceding-sibling::android.widget.CheckBox[last()]'
                #xpath='//android.widget.TextView[contains(@text,"más la cuota de")]/preceding-sibling::android.widget.CheckBox[last()]'
            elif self.context.opcionpago=="OTRO MONTO":
                xpath='//android.widget.TextView[contains(@text,"Otro monto")]/preceding-sibling::android.widget.CheckBox[last()]'
            elif self.context.opcionpago=='TOTAL':
                xpath='//android.widget.TextView[contains(@text,"Cancelar el total")]/preceding-sibling::android.widget.CheckBox[last()]'
            
            rbnOpcionPago = scroll_until_element_visible(self.context.mdriver, (AppiumBy.XPATH, xpath))
            rbnOpcionPago.click()
            time.sleep(1)
            generateWord.send_text("Se selecciona la opcion de Pago")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

            if self.context.opcionpago=='OTRO MONTO':
                monto = self.get_data()[int(datos)-1][excelObjects.columnOtroMonto]
                if '.' in monto:
                    parte_entera, parte_decimal = monto.split('.')
                    if len(parte_decimal) == 1:
                        monto_convertido = str(int(float(monto) * 100))
                    else:
                        monto_convertido = monto.replace('.', '')
                elif monto == "0":
                    monto_convertido=monto
                else:
                    monto_convertido = str(int(monto) * 100)
                inputOtroMonto = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.EditText[@resource-id="idEnterDataMoney"]')
                inputOtroMonto.click()
                for char in monto_convertido:
                    #time.sleep(0.2)
                    self.context.mdriver.execute_script("mobile: shell", {
                    'command': 'input', 
                    'args': ['text', f'{char}']
                    })
                    print(char)
                if self.context.mdriver.is_keyboard_shown():
                    self.context.mdriver.hide_keyboard()
                generateWord.send_text("Se ingresa el monto a pagar")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
        except TimeoutException:
            print("[Error] No se encontro un elemento en la funcion seleccionar_opcion_pago")
            generateWord.send_text("[Error] No se encontro un elemento en la funcion seleccionar_opcion_pago")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontro un elemento en la funcion seleccionar_opcion_pago")
        except NoSuchElementException:
            print("[Error] No se encontro un elemento en la funcion seleccionar_opcion_pago")
            generateWord.send_text("[Error] No se encontro un elemento en la funcion seleccionar_opcion_pago")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontro un elemento en la funcion seleccionar_opcion_pago")
        except Exception as e:
            print(f"[Error] Ocurrio un error inesperado: {e}")
            generateWord.send_text(f"[Error] Ocurrio un error inesperado: {e}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Ocurrio un error inesperado: {e}")


    def click_seleccionarCuenta(self):
        try:                                                                               #'//android.widget.TextView[@text="¿Con qué cuenta deseas pagar?"]/following-sibling::android.view.View//android.widget.TextView[1]'
            selec_cuenta=scroll_until_element_visible(self.context.mdriver,(AppiumBy.XPATH,'//android.widget.TextView[@text="¿Con qué cuenta deseas pagar?"]/following-sibling::android.view.View//android.widget.TextView[1]'))
            
            text_cuenta = selec_cuenta.get_attribute("text")
            print(f"EL TEXTO DEL ELEMENTO ES: {text_cuenta}")
            if text_cuenta=="Seleccionar una cuenta":       
                selec_cuenta.click()
                return True
            else:
                self.context.nombreCuenta=text_cuenta
                generateWord.send_text("Cliente solo tiene una cuenta para pagar")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                return False
        except Exception as e:
            print(f"[Error] Ocurrio un error inesperado: {e}")
            generateWord.send_text(f"[Error] Ocurrio un error inesperado: {e}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Ocurrio un error inesperado: {e}")
    
    
    def click_siguiente(self):
        try:
            btn_siguiente=scroll_until_element_visible(self.context.mdriver,(AppiumBy.XPATH,'//android.widget.TextView[@text="Siguiente"]'))
            
            generateWord.send_text("Se da click a boton siguiente")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            btn_siguiente.click()
            time.sleep(5)
        except Exception as e:
            print(f"[Error] Ocurrio un error inesperado: {e}")
            generateWord.send_text(f"[Error] Ocurrio un error inesperado: {e}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Ocurrio un error inesperado: {e}")

    