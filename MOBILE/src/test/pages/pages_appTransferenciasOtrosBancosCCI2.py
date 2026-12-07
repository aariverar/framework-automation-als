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

class APP_TRANSFERENCIASOTROSBANCOSCCI2:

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
    
    def validacion_paso2(self,logWord=True):
        try:
            label_validacion = WebDriverWait(self.context.mdriver, 90).until(
                    EC.presence_of_element_located((By.XPATH,'//android.widget.TextView[@text="Verifica la información"] | //android.widget.TextView[@text="¡Ups!"] | //android.widget.TextView[@text="La entidad destino no está disponible"]')) 
            )
            txt_label_validacion = label_validacion.text
            if txt_label_validacion == "Verifica la información":    
                if logWord:
                    generateWord.send_text("Se valida el ingreso a Transferencias A otros bancos Paso 2")
                    img_name = generateWord.add_image_to_word(self.context.mdriver)
                    self.context.nameImg.append(img_name)
            else:
                generateWord.send_text("[ERROR] No cargo el paso 2, aparecio mensaje de error")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError("[ERROR] No cargo el paso 2, aparecio mensaje de error")

        except TimeoutException:
            print("[ERROR] No cargo el Paso 2 de Transferencias a otros bancos")
            generateWord.send_text("[ERROR] No cargo el Paso 2 de Transferencias a otros bancos")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No cargo el Paso 2 de Transferencias a otros bancos")
        except Exception as e:
            print(f"[ERROR] Ocurrio un error inesperado: {str(e)}")
            generateWord.send_text(f"[ERROR] Ocurrio un error inesperado: {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[ERROR] Ocurrio un error inesperado: {str(e)}")

    def verifica_informacion_transferencia_cci(self,datos,logWord=True):
        try:
            
            Log="-"
            #VERIFICACION TIPO TRANSFERENCIA
            print("[LOG] Se validara el lbl tipo transferencia")
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((By.XPATH, '//android.widget.TextView[contains(@text, "A cuenta de otros bancos")]')) 
            )
            Log+="Exito validacion de tipo de transferencia\n"
            
            #VALIDACION CUENTA ORIGEN
            print("[LOG] Se validara cuenta origen")
            self.context.cuenta_origen=self.get_data()[int(datos)-1][excelObjects.columnCuentaOrigen]
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((By.XPATH, f'//android.widget.TextView[contains(@text,"{self.context.cuenta_origen}")]')) #
            )
            Log+="Exito validacion cuenta origen\n"
            
            #VERIFICACION MONTO
            print("[LOG] Se validara monto")
            # monto = self.context.monto
            # self.context.monto_formateado  = f"S/ {float(monto):,.2f}"            
            # Log+=f"Se esta validando monto: {self.context.monto_formateado}"
            # WebDriverWait(self.context.mdriver, 3).until(
            #     EC.presence_of_element_located((By.XPATH, f'//android.widget.TextView[contains(@text, "{self.context.monto_formateado}")]')) 
            # )
            # Log+="Exito validacion monto\n"

            #VERFICACION CCI DESTINO      
            print("[LOG] Se validara CCI DESTINO")
            cci_destino = WebDriverWait(self.context.mdriver, 3).until(
                EC.presence_of_element_located((By.XPATH, f'//android.widget.TextView[@text="Cuenta de destino" or @text="Mi cuenta de destino"]/following-sibling::android.widget.TextView[2]')) 
            )
            txt_cci_destino=cci_destino.text
            print(f"[LOG] Se obtiene el CCI destino del APP: {txt_cci_destino}")
            txt_cci_destino=txt_cci_destino.replace(" ", "")
            print(f"[LOG] Se quita los espacios en blanco del CCI destino del APP: {txt_cci_destino}")
            print(f"[LOG] El CCI destino obtenido del excel es: {self.context.nro_cci}")
            if txt_cci_destino.strip() == self.context.nro_cci:
                if logWord:
                    generateWord.send_text("Se verifica la informacion de la transferencia a otras bancos")
                    img_name = generateWord.add_image_to_word(self.context.mdriver)
                    self.context.nameImg.append(img_name)
            else:
                generateWord.send_text(f"[ERROR] No coincide el CCI destino con el inputado\nCCI del APP: {txt_cci_destino} \nCCI del EXCEL: {self.context.nro_cci}")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError("[ERROR] No coincide el CCI destino con el inputado")
            
        except NoSuchElementException:
                print(f"No se encontró el elemento necesario para realizar la verificación. verificacion_informacion() \n")     
        except TimeoutException:
            print(f"Error en la verificacion de informacion de la transferencia .verificacion_informacion()\n{Log}")
            generateWord.send_text("[ERROR] en la verificacion de informacion de la transferencia - TimeOutException")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error en la verificacion de informacion de la transferencia")
        except Exception as e:
            generateWord.send_text(f"Error inesperado en verifica_informacion_transferencia_cci(){str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")

    def boton_menos_informacion(self):
        try:
            btn_menos_info=scroll_until_element_visible(self.context.mdriver,(AppiumBy.XPATH, '//android.widget.TextView[@text="Menos información"]'))
            btn_menos_info.click()
        except Exception as e:
            generateWord.send_text(f"Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")
    
    def click_acepto_terminos_y_condiciones(self):
        try:
            btn_acepto_tyc=scroll_until_element_visible(self.context.mdriver,(AppiumBy.XPATH, '//android.widget.TextView[@text="Acepto los términos y condiciones."]'))
            btn_acepto_tyc.click()
        except Exception as e:
            generateWord.send_text(f"Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")
    
    def aceptar_tyc(self,logWord=True):
        try:
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, f'//android.widget.TextView[@text="Términos y condiciones"]')) 
            )

            btn_aceptar_tyc=scroll_until_element_enabled(self.context.mdriver,(AppiumBy.XPATH, '//android.view.View[@resource-id="DialogTermCondition_button-accept_tyc"]'))
            btn_aceptar_tyc.click()
            time.sleep(1)
            if logWord:
                generateWord.send_text("Se acepta terminos y Condiciones")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
        except TimeoutException:
            print(f"[ERROR] No levanto los Terminos y Condiciones")
            generateWord.send_text("[ERROR] No levanto los Terminos y Condiciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No levanto los Terminos y Condiciones")
        except Exception as e:
            generateWord.send_text(f"Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")    