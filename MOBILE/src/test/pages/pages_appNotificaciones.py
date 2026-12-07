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

class APP_NOTIFICACIONES:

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
    
    def dar_click_notificaciones(self):
        try:
            btn_notificaciones =WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@resource-id="menuhamburguer_item_click_notification"]')) 
            )
            generateWord.send_text("Se da tap a boton Notificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            btn_notificaciones.click()
        except NoSuchElementException:
            generateWord.send_text("[ERROR] No se visualiza la opcion Notificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se visualiza la opcion Notificaciones")
        except TimeoutException:
            print("[ERROR] No se visualiza la opcion Notificaciones")
            generateWord.send_text("[ERROR] No se visualiza la opcion Notificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se visualiza la opcion Notificaciones")
    


    def verificar_pantalla_notificacion(self):
        try:
            objeto = "Validar switch encendido / apagado"
            WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@content-desc="Activar"] | //android.view.View[@content-desc="Desactivar"]')) 
            )
            objeto = "Validar texto Por Correo"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Por Correo"]')
            objeto = "Validar A otros bancos por celuar"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="A otros bancos con celular"]')


            generateWord.send_text("Se visualiza pantalla notificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            print(f"[Error] No se encontró la pantalla de cliente no afiliado")
            generateWord.send_text(f"[Error] No se encontró la pantalla de cliente no afiliado")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] No se encontró la pantalla de cliente no afiliado")
        except NoSuchElementException:
            print(f"[Error] Se encontro un error en {objeto}")
            generateWord.send_text(f"[Error] Se encontro un error en {objeto}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Se encontro un error en {objeto}")

    def clickdesactivarnotificaciones(self):
        try:
            #Primero se visualiza el switch Encendido
            switch_ON =WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@content-desc="Activar"]')) 
            )
        
            generateWord.send_text("Se da tap a desactivar notificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            switch_ON.click()
        except NoSuchElementException:
            generateWord.send_text("[ERROR] No se visualiza clickdesactivarnotificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se visualiza clickdesactivarnotificaciones")
        except TimeoutException:
            print("[ERROR] No se visualiza clickdesactivarnotificaciones")
            generateWord.send_text("[ERROR] No se visualiza clickdesactivarnotificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se visualiza clickdesactivarnotificaciones")
        
    
    def clickactivarnotificaciones(self):
        try:
            #Primero se visualiza el switch Apagado
            switch_ON =WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@content-desc="Desactivar"]')) 
            )
            generateWord.send_text("Se da tap a activar notificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            switch_ON.click()
        except NoSuchElementException:
            generateWord.send_text("[ERROR] No se visualiza clickactivarnotificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se visualiza clickactivarnotificaciones")
        except TimeoutException:
            print("[ERROR] No se visualiza clickactivarnotificaciones")
            generateWord.send_text("[ERROR] No se visualiza clickactivarnotificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se visualiza clickactivarnotificaciones")
        
    def clickConfirmarApagarNotificaciones(self):
        try:
            btn_confirmar =WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Desactivar mis notificaciones"]')) 
            )
            generateWord.send_text("Se confirma la eleccion de desactivar notificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            btn_confirmar.click()
        except NoSuchElementException:
            generateWord.send_text("[ERROR] No se visualiza clickConfirmarApagarNotificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se visualiza clickConfirmarApagarNotificaciones")
        except TimeoutException:
            print("[ERROR] No se visualiza clickConfirmarApagarNotificaciones")
            generateWord.send_text("[ERROR] No se visualiza clickConfirmarApagarNotificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se visualiza clickConfirmarApagarNotificaciones")

    def visualizabtnenviocorreodesactivado(self):
        try:
            WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@content-desc="Desactivar"]')) 
            )
            generateWord.send_text("Se valida la opcion de notificaciones desactivada")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            generateWord.send_text("[ERROR] No se visualiza visualizabtnenviocorreodesactivado")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se visualiza visualizabtnenviocorreodesactivado")
        except TimeoutException:
            print("[ERROR] No se visualiza visualizabtnenviocorreodesactivado")
            generateWord.send_text("[ERROR] No se visualiza visualizabtnenviocorreodesactivado")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se visualiza visualizabtnenviocorreodesactivado")
        
        
    def visualizarbtnenviocorreoactivado(self):
        try:
            WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@content-desc="Activar"]')) 
            )
            generateWord.send_text("Se valida la opcion de notificaciones activada")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            generateWord.send_text("[ERROR] No se visualiza visualizarbtnenviocorreoactivado")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se visualiza visualizarbtnenviocorreoactivado")
        except TimeoutException:
            print("[ERROR] No se visualiza visualizarbtnenviocorreoactivado")
            generateWord.send_text("[ERROR] No se visualiza visualizarbtnenviocorreoactivado")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se visualiza visualizarbtnenviocorreoactivado")


    def click_continuar_recibiendo_notificaciones(self):
        try:
            btn_recibir_notificaciones =WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Continuar recibiendo notificaciones"]')) 
            )
            generateWord.send_text("Se confirma la eleccion de desactivar notificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            btn_recibir_notificaciones.click()

        except NoSuchElementException:
            generateWord.send_text("[ERROR] No se visualiza click_continuar_recibiendo_notificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se visualiza click_continuar_recibiendo_notificaciones")
        except TimeoutException:
            print("[ERROR] No se visualiza click_continuar_recibiendo_notificaciones")
            generateWord.send_text("[ERROR] No se visualiza click_continuar_recibiendo_notificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se visualiza click_continuar_recibiendo_notificaciones")
        

    def validar_pantalla_no_afiliado(self):
        try:
            #//android.widget.ImageView[@content-desc="adn_hombre_lentes_banderines"]
            #//android.widget.TextView[@text="Recuerda que debes afiliar tu número de celular para enviar dinero y recibir notificaciones."]
            WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="adn_hombre_lentes_banderines"]')) 
            )
            WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Recuerda que debes afiliar tu número de celular para enviar dinero y recibir notificaciones."]')) 
            )
            generateWord.send_text("Se valida la pantalla para cliente no afiliado")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except NoSuchElementException:
            generateWord.send_text("[ERROR] No se visualiza click_continuar_recibiendo_notificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se visualiza click_continuar_recibiendo_notificaciones")
        except TimeoutException:
            print("[ERROR] No se visualiza click_continuar_recibiendo_notificaciones")
            generateWord.send_text("[ERROR] No se visualiza click_continuar_recibiendo_notificaciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se visualiza click_continuar_recibiendo_notificaciones")
        
    def validar_etiqueta_nuevo(self, isVisible = "true"):
        try:
            if isVisible.lower == "false":
                wait_time = 5
            else: 
                wait_time = 20    
                
            WebDriverWait(self.context.mdriver, wait_time).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@resource-id="menuhamburguer_item_click_notification"]//android.widget.TextView[@text="Nuevo"]')) 
            )
        
            generateWord.send_text("Se valida la existencia de la etiqueta nuevo")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
           
        except TimeoutException:
            if isVisible.lower() == "false":
                generateWord.send_text("Se valida que ya no aparece la etiqueta nuevo")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            else:
                print("[ERROR] No se visualiza la opcion Notificaciones")
                generateWord.send_text("[ERROR] No se visualiza la opcion Notificaciones")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError("[ERROR] No se visualiza la opcion Notificaciones")