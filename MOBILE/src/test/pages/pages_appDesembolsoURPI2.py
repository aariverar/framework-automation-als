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
class APP_DESEMBOLSOURPI2:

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
    
    def validacion_page2_urpi(self):
        try:
            WebDriverWait(self.context.mdriver, 45).until(
                    EC.presence_of_element_located((By.XPATH,'//android.widget.TextView[contains(@text,"¡Solo falta 1 paso!")]')) 
            )
            generateWord.send_text("Se valida el ingreso a Paso 2 Del Desembolso")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            generateWord.send_text("[Error] No cargó la page 2 a Desembolsar")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No cargó la page 2 a Desembolsar")
    
    def btn_acepto_TYC(self):
        i=0
        while (i<8):
            try:
                scrollMobile(self.context.mdriver)
                acepto_tyc=self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Acepto los términos y condiciones de la contratación del préstamo")]')
                acepto_tyc.click()
                return
            except NoSuchElementException:
                print(f"No se encontro elemto TyC {i}")
                i=i+1
        generateWord.send_text("[Error] No se encontró elemento TyC")
        img_name = generateWord.add_image_to_word(self.context.mdriver)
        self.context.nameImg.append(img_name)
        raise AssertionError("[Error] No se encontró elemento TyC")
    
    def acepto_tyc(self):
        try:
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ScrollView/android.widget.TextView[@text="Términos y condiciones"]')) 
            )
            for _ in range(15):
                scrollMobile(self.context.mdriver)
            print("SE ACABO EL SCROLL FIJO")
            btn_Aceptar = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[android.widget.TextView[@resource-id="idTextPrimary" and @text="Acepto"]]')
            display = btn_Aceptar.get_attribute("enabled")
            while (display=="false"):
                scrollMobile(self.context.mdriver)
                scrollMobile(self.context.mdriver)
                btn_Aceptar = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[android.widget.TextView[@resource-id="idTextPrimary" and @text="Acepto"]]')
                display = btn_Aceptar.get_attribute("enabled")
                
                            
            generateWord.send_text("Se da tap a acepto TyC")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            btn_Aceptar.click()
            time.sleep(1)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación. acepto_tyc_seguro()")
    
    def btn_acepto_TYC_seguro(self):
        i=0
        while (i<8):
            try:
                scrollMobile(self.context.mdriver)
                acepto_tyc=self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Acepto los términos y condiciones y autorizo el envío del certificado y comunicaciones de mi seguro")]')
                acepto_tyc.click()
                return
            except NoSuchElementException:
                print(f"No se encontro elemto TyC {i} del seguro")
                i=i+1
        generateWord.send_text("[Error] No se encontró elemento TyC del seguro")
        img_name = generateWord.add_image_to_word(self.context.mdriver)
        self.context.nameImg.append(img_name)
        raise AssertionError("[Error] No se encontró elemento TyC del seguro")
    
    def acepto_tyc_seguro(self):
        try:
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ScrollView/android.widget.TextView[@text="Términos y condiciones de mi seguro"]')) 
            )
            for _ in range(15):
                scrollMobile(self.context.mdriver)
            print("SE ACABO EL SCROLL FIJO")
            btn_Aceptar = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[android.widget.TextView[@resource-id="idTextPrimary" and @text="Acepto"]]')
            display = btn_Aceptar.get_attribute("enabled")
            while (display=="false"):
                btn_Aceptar = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[android.widget.TextView[@resource-id="idTextPrimary" and @text="Acepto"]]')
                display = btn_Aceptar.get_attribute("enabled")
                scrollMobile(self.context.mdriver)
                scrollMobile(self.context.mdriver)
                            
            generateWord.send_text("Se da tap a acepto TyC del seguro")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            btn_Aceptar.click()
            time.sleep(1)
        except NoSuchElementException:
            generateWord.send_text("[Error] No se encontró elemento TyC del seguro")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontró elemento TyC del seguro")
        except TimeoutException:
            generateWord.send_text("[Error] No se encontró elemento TyC del seguro")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontró elemento TyC del seguro")
        
    def boton_desembolsar(self):
        i=0
        while (i<8):
            try:
                scrollMobile(self.context.mdriver)
                btn_desembolsar=self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@text="Desembolsar préstamo a mi cuenta"]')
                btn_desembolsar.click()
                generateWord.send_text("Se da tap a desembolsar")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                return
            except NoSuchElementException:
                print(f"No se encontro boton desembolsar {i}")
                i=i+1
        generateWord.send_text("[Error] No se encontró boton desembolsar")
        img_name = generateWord.add_image_to_word(self.context.mdriver)
        self.context.nameImg.append(img_name)
        raise AssertionError("[Error] No se encontró boton desembolsar")
    