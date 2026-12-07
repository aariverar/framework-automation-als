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
class APP_TRANSFERENCIASOTROSBANCOSCEL:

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
    
    def verificar_paso1_interoperabilidad(self):
        try:
            objeto="Validacion Pantalla Paso 1 - interoperabilidad"
            WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH,'//android.widget.TextView[@resource-id="idTextPrimary" and @text="Transferencias"]'))
            )

            objeto="Validacion texto Las transferencias inmediatas a otros bancos están disponibles ..."
            WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH,'//android.widget.TextView[@text="Puedes realizar transferencias inmediatas a otros bancos todos\nlos días, incluidos feriados,\nentre 6:00 a.m. y 10:00 p.m."]'))
            )
            
            objeto="Validacion texto A otros bancos con celular"    
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="A otros bancos con celular"]')            
            objeto="Validacion texto ¿Cuál es la cuenta de origen?"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@resource-id="idTextPrimary" and @text="¿Cuál es la cuenta de origen?"]')   

            generateWord.send_text(f"Se valida correctamente Pantalla Paso 1 - interoperabilidad")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            print(f"[Error] No se encontró Pantalla Paso 1 - interoperabilidad")
            generateWord.send_text(f"[Error] No se encontró Pantalla Paso 1 - interoperabilidad")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] No se encontró Pantalla Paso 1 - interoperabilidad")
        except NoSuchElementException:
            print(f"[Error] Se encontro un error en {objeto}")
            generateWord.send_text(f"[Error] Se encontro un error en {objeto}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Se encontro un error en {objeto}")
        except Exception as e:
            print(f"[Error] Ocurrió un error inesperado {e}")
            generateWord.send_text(f"[Error] Ocurrió un error inesperado {e}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Ocurrió un error inesperado {e}")

    def validacionAotrosBancosCelular(self,logWord=False):
        try:
            WebDriverWait(self.context.mdriver, 60).until(
                    EC.presence_of_element_located((By.XPATH,'//android.widget.ScrollView/android.widget.TextView[@text="A otros bancos con celular"]')) 
            )
            if logWord:
                generateWord.send_text("Se valida el ingreso a Transferencias A otros bancos con celular")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
        except TimeoutException:
            print("No cargo opciones de pantalla de transferencias a otros bancos celular")
            generateWord.send_text("Error - No cargo opciones de pantalla de transferencias a otros bancos celular")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error - No cargo opciones de pantalla de transferencias a otros bancos celular")

    def click_busca_contacto(self,logWord=True):
        try:
            btn_busca_contacto=WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((By.XPATH, '//android.view.View[@resource-id="S1SelectAccount_Recipient_Button_Contact"]')) 
            )
            if logWord:
                generateWord.send_text("Se da click a buscar contacto")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            btn_busca_contacto.click()
        except TimeoutException:
            print("No cargo opciones boton busca contacto")
            generateWord.send_text("Error - No cargo opciones boton busca contacto")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error - No cargo opciones boton busca contacto")
    
    def click_permitir_contacto(self,logWord=True):
        try:
            btn_permitir_contacto=WebDriverWait(self.context.mdriver,5).until(
                EC.presence_of_element_located((By.XPATH, '//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_button"]')) 
            )
            if logWord:
                generateWord.send_text("Se da click a permitir contacto")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            btn_permitir_contacto.click()
        except TimeoutException:
            print("No aparecio la opcion para permitir contacto")

    def ingresar_contacto(self, datos,logWord=True):
        try:
            self.context.contacto = self.get_data()[int(datos)-1][excelObjects.columnContacto]
            input_contacto=WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((By.XPATH, '//android.widget.EditText[@resource-id="DialogContact_Input"]')) 
            )
            input_contacto.click()
            input_contacto.clear()
            input_contacto.send_keys(self.context.contacto)
            if logWord:
                generateWord.send_text(f"Se ingresa el numero de contacto {self.context.contacto}")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
        except TimeoutException:
            print("No se encontro el input contacto")
            generateWord.send_text("Error - No se encontro el input contacto")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error - No se encontro el input contacto")

    def elegir_celular_a_transferir(self):
        try:
            DialogContact_Item_Contact=WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((By.XPATH, '//android.view.View[@resource-id="DialogContact_Item_Contact"]')) 
            )
            DialogContact_Item_Contact.click()
        except TimeoutException:
            print("No aparecio la opcion para permitir contacto")
        
    