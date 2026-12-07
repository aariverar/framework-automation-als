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

class APP_TRANSFERENCIASOTROSBANCOSCCI3:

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

    def verificacion_page_constancia_cci(self):
            try:
                
                #VERIFICACION BANNER CONSTANCIA
                label = WebDriverWait(self.context.mdriver, 60).until(                                                                         
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Monto transferido"] | //android.widget.TextView[@text="¡Ups!"]')) 
                )
                text_validacion = label.text
                if text_validacion=="¡Ups!":
                    return False
                else:
                    return True

            except TimeoutException:
                print(f"Error en la verificacion de la cosntancia de la transferencia cci . verificacion_page_constancia_cci()\n")
                generateWord.send_text("Error en la verificacion de la constancia de la transferencia cci . verificacion_page_constancia_cci()")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError("Error en la verificacion de la constancia de la transferencia cci . verificacion_page_constancia_cci()")
            except Exception as e:
                print(f"[ERROR] Ocurrio un error inesperado {str(e)}")
                generateWord.send_text(f"Error inesperado {str(e)}")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")

    def guardar_numero_operacion(self,logWord=True):
        try:
            text_nro_operacion=scroll_until_element_visible(self.context.mdriver,(By.XPATH, '//android.widget.TextView[contains(@text,"Número de operación")]/following-sibling::android.widget.TextView[1]'))
            self.context.nrooperacion=text_nro_operacion.get_attribute("text")
            if logWord:
                generateWord.send_text(f"El numero de operacion es: {self.context.nrooperacion}")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            
        except TimeoutException:
            print(f"No se se encontro el numero de operacion")
            generateWord.send_text(f"No se se encontro el numero de operacion")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"No se se encontro el numero de operacion")
        except Exception as e:
                print(f"[ERROR] Ocurrio un error inesperado {str(e)}")
                generateWord.send_text(f"Error inesperado {str(e)}")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")

    def verifica_constancia_cci(self,datos,logWord=True):
        try:
            
            Log="-"
            #VERIFICACION TIPO TRANSFERENCIA
            print("[LOG] Se validara el lbl tipo transferencia")
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((By.XPATH, '//android.widget.TextView[contains(@text, "A cuenta de otros bancos - Inmediata")]')) 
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
            cuenta_origen_texto = self.context.cuenta_origen
            monto = self.context.monto
            
            if "Soles" in cuenta_origen_texto:
                simbolo_moneda = "S/"
            elif "Dólares" in cuenta_origen_texto:
                simbolo_moneda = "$"
            else:
                raise ValueError(f"No se reconoce la moneda en:{cuenta_origen_texto}")

            self.context.monto_formateado  = f"{simbolo_moneda} {float(monto):,.2f}"            
            Log+=f"Se esta validando monto: {self.context.monto_formateado}"
            print(f"LOG] el monto a buscar es:{self.context.monto_formateado}")
            WebDriverWait(self.context.mdriver, 3).until(
                 EC.presence_of_element_located((By.XPATH, f'//android.widget.TextView[contains(@text, "{self.context.monto_formateado}")]')) 
             )
            Log+="Exito validacion monto\n"

            #VERFICACION CCI DESTINO      
            print("[LOG] Se validara CCI DESTINO")
            cci_destino = WebDriverWait(self.context.mdriver, 3).until(
                EC.presence_of_element_located((By.XPATH, f'//android.widget.TextView[@text="Enviado a" or @text="Mi cuenta de destino"]/following-sibling::android.widget.TextView[3]')) 
            )
            txt_cci_destino=cci_destino.text
            print(f"[LOG] Se obtiene el CCI destino del APP: {txt_cci_destino}")
            txt_cci_destino=txt_cci_destino.replace(" ", "")
            print(f"[LOG] Se quita los espacios en blanco del CCI destino del APP: {txt_cci_destino}")
            print(f"[LOG] El CCI destino obtenido del excel es: {self.context.nro_cci}")
            if txt_cci_destino.strip() == self.context.nro_cci:
                if logWord:
                    generateWord.send_text("Se verifica la informacion de la transferencia a otros bancos CCI")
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
    
    def compartir_constancia_cci(self,logWord=True):
        try:
            btn_compartir_constancia=scroll_until_element_visible(self.context.mdriver, (AppiumBy.XPATH, '//android.view.View[@content-desc="Ícono de Compartir"]'))
            btn_compartir_constancia.click()
            time.sleep(2)
            if logWord:
                generateWord.send_text(f"Se da click a compartir constancia")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            self.context.mdriver.execute_script("mobile: shell", {
                'command': 'input', 
                'args': ['keyevent', '4']
            })
        except NoSuchElementException:
            print(f"No se encontro el boton compartir")
            generateWord.send_text(f"No se encontro el boton compartir")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"No se encontro el boton compartir")
        except Exception as e:
            print(f"[Error] Ocurrió un error inesperado {e}")
            generateWord.send_text(f"[Error] Ocurrió un error inesperado {e}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Ocurrió un error inesperado {e}")
        
    def boton_ir_inicio_cci(self,logWord=True):
        try:
            btn_ir_inicio=scroll_until_element_visible(self.context.mdriver, (AppiumBy.XPATH, '//android.view.View[@content-desc="Ícono de Ir a Inicio"]'))
            btn_ir_inicio.click()
            time.sleep(5)
            if logWord:
                generateWord.send_text(f"Se da click al boton ir a inicio")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
           
        except NoSuchElementException:
            print(f"No se encontro el boton ir a inicio")
            generateWord.send_text(f"No se encontro el boton ir a inicio")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"No se encontro el boton ir a inicio")
        except Exception as e:
            print(f"[Error] Ocurrió un error inesperado {e}")
            generateWord.send_text(f"[Error] Ocurrió un error inesperado {e}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Ocurrió un error inesperado {e}")