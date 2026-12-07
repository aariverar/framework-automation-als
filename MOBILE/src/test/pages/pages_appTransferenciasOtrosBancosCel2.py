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
class APP_TRANSFERENCIASOTROSBANCOSCEL2:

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
            label = WebDriverWait(self.context.mdriver, 60).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//*[@text="¿Cuánto dinero deseas transferir?"] | //android.widget.TextView[@text="¡Ups!"]')) 
            )
            text_validacion = label.text
            print(f"[LOG] Se obtuvo el texto {text_validacion}")
            if text_validacion=="¡Ups!":
                print("[LOG] Se encontro UPS")
                return False
            else:
                print("[LOG] NO se encontro UPS")
                return True
            
        except TimeoutException:
            generateWord.send_text("[Error] No cargo el paso 2 de transferencia")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No cargo el paso 2 de transferencia")
        except Exception as e:
            generateWord.send_text(f"Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")
        
        
    def validacion_carga_celular(self,logWord=True):
        try:
            #for _ in range(5):
                #time.sleep(1)
                lbl_celular = WebDriverWait(self.context.mdriver, 20).until(
                    EC.presence_of_element_located((By.XPATH, '//*[@text="¿Cuánto dinero deseas transferir?"]/preceding-sibling::android.widget.TextView')) 
                )
                
                txt_celular = lbl_celular.text
                txt_celular = txt_celular.replace(" ", "")
                if txt_celular == self.context.contacto:
                    if logWord:
                        generateWord.send_text(f"Se valida que el contacto es valido")
                        img_name = generateWord.add_image_to_word(self.context.mdriver)
                        self.context.nameImg.append(img_name)
                else:
                    generateWord.send_text(f"[ERROR] No se valido el numero ingresado {txt_celular}")
                    img_name = generateWord.add_image_to_word(self.context.mdriver)
                    self.context.nameImg.append(img_name)
                    raise AssertionError(f"[ERROR] No se valido el numero ingresado")   

        except TimeoutException:
            generateWord.send_text("[Error] No se encontro el label del numero ingresado")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontro el label del numero ingresado")
        except Exception as e:
            generateWord.send_text(f"[Error] Ocurrio un Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")
        
    def ingresar_monto(self, datos,logWord=True,montoEnDuro=0):
            try:
                if montoEnDuro==0:
                    monto = self.get_data()[int(datos)-1][excelObjects.columnMonto]
                else:
                    monto=str(montoEnDuro)
                self.context.monto=monto
                # Verificar si la variable contiene un punto
                if '.' in monto:
                    # Eliminar el punto y convertir a entero multiplicando según la cantidad de decimales
                    parte_entera, parte_decimal = monto.split('.')
    
                    # Verificar la longitud de la parte decimal
                    if len(parte_decimal) == 1:
                        # Si solo hay un dígito decimal, multiplicar por 10
                        monto_convertido = str(int(float(monto) * 100))
                    else:
                        # Si hay más de un dígito, eliminar el punto
                        monto_convertido = monto.replace('.', '')
                elif monto == "0":
                    monto_convertido=monto
                else:
                    # Multiplicar por 100 si no contiene punto
                    monto_convertido = str(int(monto) * 100)
                time.sleep(2)
                wait = WebDriverWait(self.context.mdriver, 5)
                input_monto = wait.until(EC.element_to_be_clickable((AppiumBy.XPATH, '//android.widget.EditText[@resource-id="S2EnterAmount_Destion_Input_Account"]')))
                input_monto.click()
                time.sleep(1)
                for char in monto_convertido:
                    #input_otp.send_keys(nroDoc)
                    time.sleep(0.3)
                    self.context.mdriver.execute_script("mobile: shell", {
                    'command': 'input', 
                    'args': ['text', f'{char}']
                    })
                    print(char)
                #input_monto.send_keys(monto_convertido)
                if self.context.mdriver.is_keyboard_shown():
                    self.context.mdriver.hide_keyboard()
                if logWord:
                    generateWord.send_text("Se ingresa el monto")
                    img_name = generateWord.add_image_to_word(self.context.mdriver)
                    self.context.nameImg.append(img_name)
            except TimeoutException:
                generateWord.send_text("[Error] No se encontro el input monto")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError("[Error] No se encontro el input monto")
            except Exception as e:
                generateWord.send_text(f"[Error] Ocurrio un Error inesperado {str(e)}")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")

    def click_opcion_transferir(self):
        try:
            opcion_transferir=WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((By.XPATH, '//android.view.View[@resource-id="S2EnterAmount_Destion_Button_Destination"]')) 
            )
            opcion_transferir.click()
        except TimeoutException:
            generateWord.send_text("[Error] No se encontro el boton para escoger la opcion a transferir")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontro el boton para escoger la opcion a transferir")
        except Exception as e:
            generateWord.send_text(f"[Error] Ocurrio un Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")
        
    def seleccionar_opcion_transferir(self,logWord=True):
        try:
            selec_opc_trasnferir=WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((By.XPATH, '(//android.view.View[@resource-id="DialogBillfold_Item_Contact"])[1]')) 
            )
            if logWord:
                generateWord.send_text("Se seleccionar la primera opcion para transferir")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            selec_opc_trasnferir.click()
        except TimeoutException:
            generateWord.send_text("[Error] No se encontro el opciones para transferir")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontro el opciones para transferir")
        except Exception as e:
            generateWord.send_text(f"[Error] Ocurrio un Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")
        
    def validacion_monto_max_diario(self):
        try:
            WebDriverWait(self.context.mdriver, 60).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Alcanzaste el monto máximo diario de transferencias"]')) 
            )
            generateWord.send_text(f"Se valida el pop up Alcanzaste el monto máximo diario de transferencias")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            
        except TimeoutException:
            generateWord.send_text("[Error] No apareció el pop up Alcanzaste el monto máximo diario de transferencias")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No apareció el pop up Alcanzaste el monto máximo diario de transferencias")
        except Exception as e:
            generateWord.send_text(f"Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")

    