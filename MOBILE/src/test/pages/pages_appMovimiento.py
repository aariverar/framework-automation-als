from selenium.webdriver.support.ui import WebDriverWait
from selenium.common.exceptions import NoSuchElementException
from selenium.common.exceptions import TimeoutException
from selenium.common.exceptions import StaleElementReferenceException
from selenium.webdriver.support import expected_conditions as EC
import src.test.library.word_generate as generateWord
from src.test.library.excel_reader import data
import src.test.pages.Objects.excelObjects as excelObjects
from selenium.webdriver.common.by import By
import time
from appium.webdriver.extensions.android.nativekey import AndroidKey
from appium.webdriver.common.appiumby import AppiumBy  # Actualización para MobileBy
from selenium.common.exceptions import WebDriverException
from src.test.library.util_mobile import *

class APP_MOVIMIENTO:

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

    def lecturaexcel(self, datos):
        ejecucion = self.get_data()[int(datos)-1][excelObjects.columnEjecucion]
        self.context.nameEscenario = f"{self.get_data()[int(datos)-1][excelObjects.columnEscenario]}-{datos}"
        return ejecucion

    def inicializarWord(self, datos):
        #self.context.Escenario = self.get_data()[int(datos)-1][excelObjects.columnEscenario]
        self.context.Precondiciones = self.get_data()[int(datos)-1][excelObjects.columnPrecondiciones]
        self.context.ResultadoEsperado = self.get_data()[int(datos)-1][excelObjects.columnResultadoEsperado]
        generateWord.crear_tabla_inicio(self.context.nameEscenario,self.context.Precondiciones,self.context.ResultadoEsperado,self.context)

    def modificar_nombre_mov(self,datos):
        try:
            self.context.aliasMov = self.get_data()[int(datos)-1][excelObjects.columnAliasOperacion]
            btn_modificar_nombre_mov = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.EditText[@resource-id="detailconsultmovementscreen_edit_text_click_edit_movement"]')
            btn_modificar_nombre_mov.click()
            btn_modificar_nombre_mov.clear()
            btn_modificar_nombre_mov.send_keys(self.context.aliasMov)
            if self.context.mdriver.is_keyboard_shown():
                    self.context.mdriver.hide_keyboard()
            generateWord.send_text("Se ingresa el alias del movimiento")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print("[Error] No se pudo interactuar con el boton modificar")
            generateWord.send_text("[Error] No se pudo interactuar con el boton modificar")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se pudo interactuar con el boton modificar")    
    
    def boton_guardar(self):
        try:
            btn_guardar = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.view.View[@resource-id="detailconsultmovementscreen_buttom_save_movement"]')
            btn_guardar.click()
        except NoSuchElementException:
            print("[Error] No se pudo interactuar con el boton Guardar")
            generateWord.send_text("[Error] No se pudo interactuar con el boton Guardar")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se pudo interactuar con el boton Guardar") 
    
    def validacion_nuevo_alias(self):
        try:
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="La nota fue guardada con éxito"]')) 
            )
            generateWord.send_text("Se valida mensaje La nota fue guardada con exito")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            print("[Error] No se apareció mensaje La nota fue guardada con exito")
            generateWord.send_text("[Error] No se apareció mensaje La nota fue guardada con exito")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se apareció mensaje La nota fue guardada con exito")
    
    def borrar_alias_mov(self, logWord = True):
        try:
            btn_editar_nombre= WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.EditText[@resource-id="detailconsultmovementscreen_edit_text_click_edit_movement"]')) 
            )
            
            lblDescripcion=WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Descripción"]/following-sibling::android.widget.TextView[1]')) 
            )
            self.context.aliasMov = lblDescripcion.get_attribute("text")

            btn_editar_nombre.click()
            btn_editar_nombre.clear()

            if logWord:
                generateWord.send_text("Se borra el alías de movimiento")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)

            if self.context.mdriver.is_keyboard_shown():
                    self.context.mdriver.hide_keyboard()
            btn_guardar = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.view.View[@resource-id="detailconsultmovementscreen_buttom_save_movement"]')
            btn_guardar.click()
            #WebDriverWait(self.context.mdriver, 15).until(
            #    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="La nota fue guardada con éxito"]')) 
            #)
            
        except NoSuchElementException:
            print("[Error] Error al borrar el alias NoSuchElementException")
        except TimeoutException:
            print("[Error] Error al borrar el alias TimeOutException")


    def validacion_detalle_movimiento(self):
        try:
            generateWord.send_text("Se valida detalle del movimiento")
            lblFechayHora=WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Fecha y hora"]/following-sibling::android.widget.TextView[contains(@text,":")]')) 
            )
            self.context.fecha=lblFechayHora.text
            generateWord.send_text(f"Detalle Fecha y Hora: {self.context.fecha}")
            lblDescripcion=WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Descripción"]/following-sibling::android.widget.TextView[1]')) 
            )
            self.context.descripcion=lblDescripcion.text
            generateWord.send_text(f"Detalle Descripción: {self.context.descripcion}")
            #generateWord.send_text(f"Detalle Numero Operacion: {self.context.numeroMovimiento}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            print("[Error] No se apareció mensaje La nota fue guardada con exito")
            generateWord.send_text("[Error] No se apareció mensaje La nota fue guardada con exito")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se apareció mensaje La nota fue guardada con exito")

    def boton_compartir(self):
        try:
            btn_compartir = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.ImageView[@resource-id="detailconsultmovementscreen_item_click_share_movement"]')
            btn_compartir.click()
            time.sleep(3)
            generateWord.send_text("Se valida boton compartir")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

            self.context.mdriver.execute_script("mobile: shell", {
                'command': 'input', 
                'args': ['keyevent', '4']
            })
        except NoSuchElementException:
            print("[Error] No se pudo interactuar con el boton Compartir")
            generateWord.send_text("[Error] No se pudo interactuar con el boton Compartir")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se pudo interactuar con el boton Compartir") 
    
    def validacion_detalle_movimiento_compartir(self):
        try:
            lblFechayHora=WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Fecha y hora"]/following-sibling::android.widget.TextView[contains(@text,":")]')) 
            )
            numeroMovimiento = WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Número de operación"]/following-sibling::android.widget.TextView[1]'))
            )
            lblDescripcion=WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Descripción"]/following-sibling::android.widget.TextView[1]')) 
            )
            textDescripcion=lblDescripcion.text
            textNroMov = numeroMovimiento.get_attribute("text")

            fechayHora=lblFechayHora.text
            if self.context.fecha==fechayHora and self.context.numeroMovimiento == textNroMov and self.context.descripcion==textDescripcion:
                generateWord.send_text("Se valida el detalle del movimiento a compartir")
                generateWord.send_text(f"Detalle Descripción: {textDescripcion}")
                generateWord.send_text(f"Detalle Numero Movimiento: {textNroMov}")
                generateWord.send_text(f"Detalle Fecha y Hora: {fechayHora}")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            else:
                generateWord.send_text("[Error] No coincide un campo detalle del movimiento")
                generateWord.send_text(f"Detalle Descripción: {textDescripcion}")
                generateWord.send_text(f"Detalle Numero Movimiento: {textNroMov}")
                generateWord.send_text(f"Detalle Fecha y Hora: {fechayHora}")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError("[Error] No coincide un campo detalle del movimiento")
        except TimeoutException:
            print("[Error] No se validó correctamente el detalle movimiento compartir")
            generateWord.send_text("[Error] No se validó correctamente el detalle movimiento compartir")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se validó correctamente el detalle movimiento compartir")