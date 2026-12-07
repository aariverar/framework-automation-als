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
class APP_DESEMBOLSOURPI:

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
        
    def validacion_urpi_paso1(self):
        try:
            WebDriverWait(self.context.mdriver, 45).until(
                    EC.presence_of_element_located((By.XPATH,'//android.widget.TextView[contains(@text,"Termina de desembolsar tu préstamo solicitado de")]')) 
            )
            WebDriverWait(self.context.mdriver, 45).until(
                    EC.presence_of_element_located((By.XPATH,'//android.widget.TextView[contains(@text,"de cada mes")]')) 
            )
            generateWord.send_text("Se valida el ingreso a Paso 1 Del Desembolso")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            generateWord.send_text("[Error] No cargó la page a Desembolsar")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No cargó la page a Desembolsar")
    
    def seleccionSeguroURPI(self,datos):
        try:
            btn_seguro=WebDriverWait(self.context.mdriver, 5).until(
                    EC.presence_of_element_located((By.XPATH,'//android.widget.CheckBox[following-sibling::android.widget.TextView[@text="Seguro"]]')) 
            )

            self.context.opcion_seguro=self.get_data()[int(datos)-1][excelObjects.columnSeguro]
            if self.context.opcion_seguro.lower()=="no":
                btn_seguro.click()
                btn_quitar=WebDriverWait(self.context.mdriver, 10).until(
                    EC.presence_of_element_located((By.XPATH,'//android.widget.TextView[@text="Quitar"]')) 
                )
                btn_quitar.click()
                time.sleep(2)
                generateWord.send_text("Se quita el seguro")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)

        except TimeoutException:
            generateWord.send_text("Desembolso Urpi no cuenta con Segurp")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            self.context.opcion_seguro="NoHaySeguro"