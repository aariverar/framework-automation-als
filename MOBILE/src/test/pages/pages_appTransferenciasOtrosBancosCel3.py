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

class APP_TRANSFERENCIASOTROSBANCOSCEL3:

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
    
    def validacion_paso_3(self):
        try:
            label = WebDriverWait(self.context.mdriver, 60).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Monto a transferir"] | //android.widget.TextView[@text="¡Ups!"]')) 
            )
            text_validacion = label.text
            if text_validacion=="¡Ups!":
                return False
            else:
                return True
        except TimeoutException:
            generateWord.send_text("[Error] No cargo el paso 3 de transferencia")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No cargo el paso 3 de transferencia")
        except Exception as e:
            generateWord.send_text(f"Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")
        
    def click_aceptar_Ups(self):
        btn_aceptar=self.context.mdriver.find_element(By.XPATH,'//android.widget.TextView[@text="Aceptar"]')
        btn_aceptar.click()

    def verificacion_informacion(self,datos,logWord=True):
        try:
            
            Log="-"
            #VERIFICACION TIPO TRANSFERENCIA
            WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text, "A otros bancos con celular")]')) 
            )
            Log+="Exito validacion de tipo de transferencia\n"
            
            #VALIDACION CUENTA ORIGEN
            self.context.cuenta_origen=self.get_data()[int(datos)-1][excelObjects.columnCuentaOrigen]
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, f'//android.widget.TextView[contains(@text,"{self.context.cuenta_origen}")]')) #
            )
            Log+="Exito validacion cuenta origen\n"
            #VALIDACION NRO CONTACTO
            contactoVal= f"{self.context.contacto[:3]} {self.context.contacto[3:6]} {self.context.contacto[6:]}"
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, f'//android.widget.TextView[contains(@text,"{contactoVal}")]'))
            )
            Log+="Exito validacion nro contacto\n"

            #VERIFICACION MONTO
            monto = self.context.monto
            self.context.monto_formateado  = f"S/ {float(monto):,.2f}"            
            Log+=f"Se esta validando monto: {self.context.monto_formateado}"
            WebDriverWait(self.context.mdriver, 3).until(
                EC.presence_of_element_located((AppiumBy.XPATH, f'//android.widget.TextView[contains(@text, "{self.context.monto_formateado}")]')) 
            )
            Log+="Exito validacion monto\n"
            if logWord:
                generateWord.send_text("Se verifica la informacion de la transferencia")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            scrollMobile(self.context.mdriver)
        except NoSuchElementException:
                print(f"No se encontró el elemento necesario para realizar la verificación. verificacion_informacion() \n")     
        except TimeoutException:
            print(f"Error en la verificacion de informacion de la transferencia .verificacion_informacion()\n{Log}")
            generateWord.send_text("Error en la verificacion de informacion de la transferencia - TimeOutException")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error en la verificacion de informacion de la transferencia")
        except Exception as e:
            generateWord.send_text(f"Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")

    def rbtn_acepto_TYC(self):
        try:
            acepto_tyc=scroll_until_element_visible(self.context.mdriver,(AppiumBy.XPATH, '//android.widget.CheckBox[@resource-id="S3ValidationTyC_RadioButton_TyC"]'))
            acepto_tyc.click()
        except Exception as e:
            generateWord.send_text(f"[Error] Ocurrio un error inesperado - Radio button acepto TyC {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")
    
    def click_btn_acepto_tyc(self, logWord=True):
        try:
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Términos y condiciones")]')) 
            )
            # for _ in range(10):
            #     scrollMobile(self.context.mdriver)
            print("SE ACABO EL SCROLL FIJO")
            btn_Aceptar=scroll_until_element_enabled(self.context.mdriver,(AppiumBy.XPATH, '//android.view.View[@resource-id="DialogTermCondition_button-accept_tyc"]'))
            if logWord:               
                generateWord.send_text("Se da tap a acepto TyC del seguro")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            time.sleep(1)
            btn_Aceptar.click()
            
        except NoSuchElementException:
            generateWord.send_text("[Error] No se encontró elemento TyC")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontró elemento TyC")
        except TimeoutException:
            generateWord.send_text("[Error] No se levanto el banner de acepto TyC")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se levanto el banner de acepto TyC")
        except Exception as e:
            generateWord.send_text(f"[Error] Ocurrio un error inesperado - Radio button acepto TyC {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")
        
    def click_transferir(self,logWord=True):
        try:
            btn_siguiente = scroll_until_element_visible(self.context.mdriver,(By.XPATH, '//android.widget.TextView[@text="Transferir"]'))
            if logWord:
                generateWord.send_text("Se da click a boton siguiente")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            btn_siguiente.click()
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.click_siguiente()")    


    def esperarPantallaOTP_TransfCel(self):
        try:
            labelValidacion=WebDriverWait(self.context.mdriver, 60).until(
                        EC.presence_of_element_located((By.XPATH, '//android.view.View[@resource-id="dynamickeycard_textprimary_newcode"]/preceding-sibling::android.view.View[2] | //android.widget.TextView[@text="¡Ups!"]')) 
            )
            txt_validacion = labelValidacion.text
            print(f"[LOG] El texto obtenido es: {txt_validacion}")
            if txt_validacion == "¡Ups!":
                return False
            else:
                return True
        except TimeoutException:
            print(f"Error en la carga de pantalla OTP.esperarPantallaOTP_Transf()\n")
            generateWord.send_text("Error en la carga de pantalla OTP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error en la carga de pantalla OTP")