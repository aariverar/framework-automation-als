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

class APP_TRANSFERENCIASOTROSBANCOSCCI:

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
    
    def validacionAotrosBancos(self,logWord=True):
        try:
            WebDriverWait(self.context.mdriver, 60).until(
                    EC.presence_of_element_located((By.XPATH,'//android.widget.ScrollView/android.widget.TextView[@text="A otros bancos"]')) 
            )
            if logWord:
                generateWord.send_text("Se valida el ingreso a Transferencias A otros bancos")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
        except TimeoutException:
            print("[ERROR] No cargo el Paso 1 de Transferencias a otros bancos")
            generateWord.send_text("[ERROR] No cargo el Paso 1 de Transferencias a otros bancos")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No cargo el Paso 1 de Transferencias a otros bancos")
        except Exception as e:
            print(f"[ERROR] Ocurrio un error inesperado: {str(e)}")
            generateWord.send_text(f"[ERROR] Ocurrio un error inesperado: {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[ERROR] Ocurrio un error inesperado: {str(e)}")

    def ingresar_cci(self, datos,logWord=True):
        try:
            self.context.nro_cci = self.get_data()[int(datos)-1][excelObjects.columnCCI]
            input_cci=WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((By.XPATH, '//android.widget.TextView[@text="¿Cuál es el código de cuenta interbancario de destino (CCI)?"]/following-sibling::android.widget.EditText[1]')) 
            )
            input_cci.click()
            input_cci.clear()
            input_cci.send_keys(self.context.nro_cci)
            if logWord:
                generateWord.send_text(f"Se ingresa el numero de CCI Destino {self.context.nro_cci}")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
        
            if self.context.mdriver.is_keyboard_shown():
                self.context.mdriver.hide_keyboard()

        except TimeoutException:
            print("No se encontro el input CCI DESTINO")
            generateWord.send_text("Error - No se encontro el input CCI DESTINO")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error - No se encontro el input CCI DESTINO")
        except Exception as e:
            print(f"[ERROR] Ocurrio un error inesperado: {str(e)}")
            generateWord.send_text(f"[ERROR] Ocurrio un error inesperado: {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[ERROR] Ocurrio un error inesperado: {str(e)}")


    def click_transferencia_inmediata(self,logWord=True):
        try:
            checkbox_transferencia_inmediata=scroll_until_element_visible(self.context.mdriver,(By.XPATH, '(//android.widget.TextView[@text="Transferencia inmediata"]/preceding-sibling::android.widget.CheckBox)[last()]'))

            checkbox_transferencia_inmediata.click()
            if logWord:
                generateWord.send_text("Se da click transferencia inmediata")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)

        except Exception as e:
            print(f"[ERROR] Ocurrio un error inesperado: {str(e)}")
            generateWord.send_text(f"[ERROR] Ocurrio un error inesperado: {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[ERROR] Ocurrio un error inesperado: {str(e)}")
    
    def validacion_label_transferencia_inmediata(self,logWord=True):
        try:
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((By.XPATH, '//android.widget.TextView[contains(@text,"Puedes realizar transferencias inmediatas a otros bancos")]')) 
                                                            )
            if logWord:
                generateWord.send_text("Se valida el label de transferencia inmediata")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
        except TimeoutException:
            print("No se encontro el label de transferencia inmediata")
            generateWord.send_text("Error - No se encontro el label de transferencia inmediata")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error - No se encontro el label de transferencia inmediata")
        except Exception as e:
            print(f"[ERROR] Ocurrio un error inesperado: {str(e)}")
            generateWord.send_text(f"[ERROR] Ocurrio un error inesperado: {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[ERROR] Ocurrio un error inesperado: {str(e)}")
        
    def ingresar_monto(self, datos,logWord=True,montoEnDuro=0):
            try:
                if montoEnDuro==0:
                    monto = self.get_data()[int(datos)-1][excelObjects.columnMonto]
                else:
                    monto= str(montoEnDuro)
                self.context.monto=monto
                # Verificar si la variable contiene un punto
                if '.' in monto:
                    # Eliminar el punto y convertir a entero multiplicando según la cantidad de decimales
                    parte_entera, parte_decimal = monto.split('.')
    
                    # Verificar la longitud de la parte decimal
                    if len(parte_decimal) == 1:
                        # Si solo hay un dígito decimal, multiplicar por 100
                        monto_convertido = str(int(float(monto) * 100))
                    else:
                        # Si hay más de un dígito, eliminar el punto
                        monto_convertido = monto.replace('.', '')
                elif monto == "0":
                    monto_convertido=monto
                else:
                    # Multiplicar por 100 si no contiene punto
                    monto_convertido = str(int(monto) * 100)
                
                input_monto =  scroll_until_element_visible(self.context.mdriver,(AppiumBy.XPATH, '//android.widget.EditText[@resource-id="transmymibancos1screen_enterdatamoney_amount"]'))
                input_monto.click()
                input_monto.clear()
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
    
    #VALIDACION MENSAJES DE ERROR
    def validacion_monto_minimo(self, logWord=True):
        try:
            label_monto_min=WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((By.XPATH, '//android.widget.TextView[contains(@text,"El monto debe ser mayor o igual a")]')))
            
            txt_label_monto_min = label_monto_min.text
            if logWord:
                generateWord.send_text(f'Se valida mensaje de error: "{txt_label_monto_min}"')
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
        except TimeoutException:
            print('[ERROR] No se encontro mensaje de error: "El monto debe ser mayor o igual a"')
            generateWord.send_text('[ERROR] No se encontro mensaje de error: "El monto debe ser mayor o igual a"')
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError('[ERROR] No se encontro mensaje de error: "El monto debe ser mayor o igual a"')
        except Exception as e:
            print(f"[ERROR] Ocurrio un error inesperado: {str(e)}")
            generateWord.send_text(f"[ERROR] Ocurrio un error inesperado: {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[ERROR] Ocurrio un error inesperado: {str(e)}")
    
    def validacion_monto_maximo(self, logWord=True):
        try:
            label_monto_max=WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((By.XPATH, '//android.widget.TextView[contains(@text,"El monto debe ser menor o igual a")]')))
            
            txt_label_monto_max = label_monto_max.text
            if logWord:
                generateWord.send_text(f'Se valida mensaje de error: "{txt_label_monto_max}"')
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
        except TimeoutException:
            print('[ERROR] No se encontro mensaje de error: "El monto debe ser menor o igual a"')
            generateWord.send_text('[ERROR] No se encontro mensaje de error: "El monto debe ser menor o igual a"')
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError('[ERROR] No se encontro mensaje de error: "El monto debe ser menor o igual a"')
        except Exception as e:
            print(f"[ERROR] Ocurrio un error inesperado: {str(e)}")
            generateWord.send_text(f"[ERROR] Ocurrio un error inesperado validacion_monto_maximo(): {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[ERROR] Ocurrio un error inesperado validacion_monto_maximo(): {str(e)}")