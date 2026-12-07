from appium import webdriver
from appium.webdriver.common.appiumby import AppiumBy
from appium.options.android import UiAutomator2Options
from selenium.webdriver.remote.webelement import WebElement
from selenium.common.exceptions import NoSuchElementException
import os
import time
from openpyxl import Workbook, load_workbook
import re
from src.test.library.variables import *
import src.test.library.word_generate as generateWord

def get_tag_value(tags, prefix):    
    #Busca un tag que comience con el prefijo y extrae su valor.
    return next((re.sub(f"^{prefix}", "", tag) for tag in tags if tag.startswith(prefix)), None)

def scrollMobile(mdriver):
    print("[LOG]Se da Scroll")
    mdriver.execute_script("mobile: shell", {
                    'command': 'input', 
                    'args': ['swipe', '500', '700', '500', '200','300']  # Ajusta estas coordenadas según el tamaño de tu dispositivo
                })
    time.sleep(0.5)

def long_press_action(mdriver, elem: WebElement):
    mdriver.execute_script("mobile: longClickGesture", {
        "elementId": elem.id,
        "duration": 2000  # Duración del long press en milisegundos
    })

def scroll_until_element_visible(driver, element_locator, max_scrolls=10):
    scroll_count = 0
    while scroll_count < max_scrolls:
        try:
            element = driver.find_element(*element_locator)
            if element.is_displayed():
                return element  # El elemento se ha encontrado y es visible
        except NoSuchElementException:
            pass
        scrollMobile(driver)
        scroll_count += 1

    raise Exception("El elemento no se encontró después de hacer scroll - funcion scroll_until_element_visible ")

def scroll_until_element_not_visible(driver, element_locator, max_scrolls=10):
    scroll_count = 0
    while scroll_count < max_scrolls:
        try:
            element = driver.find_element(*element_locator)
            if not element.is_displayed():
                return  # El elemento ya no está visible
        except NoSuchElementException:
            return  # El elemento ya no existe en el DOM, lo consideramos "no visible"

        scrollMobile(driver)
        scroll_count += 1

    raise AssertionError("El elemento aún es visible después de hacer scroll - función scroll_until_element_not_visible")


def scroll_until_element_enabled(driver,element_locator,max_try=20):
    count = 0
    while count < max_try:
        try:
            element = driver.find_element(*element_locator)
            display = element.get_attribute("enabled")
            if display == "true":
                return element
            else:
                scrollMobile(driver)
                scrollMobile(driver)
                count+=1
        except NoSuchElementException:
            raise Exception("[ERROR] No se encontró el elemento a buscar")
    raise Exception(f"[ERROR] El elemento no cambia a estado enabled - Max Try {max_try}")

def validar_formato_dato(llave, texto_a_validar):
    """
    Valida un texto basado en una expresión regular del diccionario.

    variable_general diccionario_regex: Diccionario con llaves y expresiones regulares.
    
    :param llave: Llave para obtener la expresión regular del diccionario.
    :param texto_a_validar: Texto que se quiere validar.
    :return: True si el texto cumple con la expresión regular, False en caso contrario.
    """
    if llave not in diccionario_regex:
        raise ValueError(f"La llave '{llave}' no existe en el diccionario.")
    
    # Obtener la expresión regular correspondiente
    regex = diccionario_regex[llave]
    
    # Validar el texto
    return bool(re.fullmatch(regex, texto_a_validar))

def capture_image(driver, nameImg, txtWord):
    generateWord.send_text(f"{txtWord}")
    img_name = generateWord.add_image_to_word(driver)
    nameImg.append(img_name)

def get_element_height(element):
    height = element.size['height']
    print(f"altura texto: {height}")
    return height

def get_viewport_height(driver):
    viewport_size = driver.get_window_size()
    height = viewport_size['height']
    print(f"altura view: {height}")
    return height

def scroll_and_capture_v2(context, element, max_scroll_attempts = 15):
    # Inicializar variables para la lógica de scroll
    scroll_attempts = 0
    found_final_text = False

    viewport_height = get_viewport_height(context.mdriver)
    start_y = viewport_height * 0.8  # Punto de inicio del scroll (80% de la altura)
    end_y = viewport_height * 0.2  # Punto final del scroll (20% de la altura)
    start_x = context.mdriver.get_window_size()['width'] / 2  # Centrar el desplazamiento en el eje x
    # Realizar desplazamiento con Appium
    
    while scroll_attempts < max_scroll_attempts and not found_final_text:
        try:  
            context.mdriver.swipe(start_x, start_y, start_x, end_y, 1000)
            time.sleep(2)  # Esperar un momento después del desplazamiento
            capture_image(context.mdriver, context.nameImg ,f" Validar pantalla sección: {str(scroll_attempts+1)}")
            scroll_attempts += 1
        except Exception as e:
            print(f"Error al realizar scroll y validar: {e}")
            break