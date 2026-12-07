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

class APP_MIPERFIL:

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
    
    def validacion_page_miperfil(self):
            try:
                #Validacion objeto Dudas o Consultas
                WebDriverWait(self.context.mdriver, 30).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="¿Dudas o consultas?"]')) 
                )

                #Validacion comunicate con nostros
                WebDriverWait(self.context.mdriver, 30).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Comunícate con nosotros al (01) 319-9999"]')) 
                )
                
                #Validacion de nombre ofuscado
                WebDriverWait(self.context.mdriver, 30).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"*** ")][1]')) 
                )
                generateWord.send_text("Se valida ingreso a correcto a MiPerfil")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            except TimeoutException:
                generateWord.send_text("Error al ingresar a MiPerfil")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError("Error al ingresar a mi Perfil")
            except NoSuchElementException:
                print(f"No se encontró el elemento necesario para realizar la verificación. validacion_pageModoConfirmacion() \n")      
    
    def click_quitar(self, logWord=True):
            try:
                WebDriverWait(self.context.mdriver, 30).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"***@")][1]')) 
                )
                
                btn_quitar = WebDriverWait(self.context.mdriver, 30).until(
                    EC.element_to_be_clickable((AppiumBy.XPATH, '//android.widget.TextView[@resource-id="profilescreen_cardicontextclicktext_text_primary_action_show_unrollingdialog"]')) 
                )
                if logWord:
                    generateWord.send_text("Se realiza el desenrolamiento")
                    img_name = generateWord.add_image_to_word(self.context.mdriver)
                    self.context.nameImg.append(img_name)
                btn_quitar.click()
            except NoSuchElementException:
                print("No se encontró el elemento necesario para realizar la verificación. click_quitar()")
            except Exception as e:
                print(f"[LOG] ERROR CON EL DESENROLAMIENTO {e}")

    def click_quitar2(self,logWord=True):
        try:
            time.sleep(1)
            btn_quitar = WebDriverWait(self.context.mdriver, 30).until(EC.element_to_be_clickable((AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Quitar"]')) )
            if logWord:
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            btn_quitar.click()
            time.sleep(5)
            if logWord:
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación. click_quitar2()")
        except Exception as e:
                print(f"[LOG] ERROR CON EL DESENROLAMIENTO {e}")

    def validar_autorizaste_recibir_informacion(self, NotHappy = "False"):
        try:
            if NotHappy.lower() == "sin_lpdp":
                if not self.context.mdriver.find_elements(AppiumBy.XPATH, '//android.widget.TextView[@text="Autorizaste recibir información sobre nuestras campañas y más"]'):
                    generateWord.send_text("Se valida correctamente que no se visualiza componente LPDP")
                    img_name = generateWord.add_image_to_word(self.context.mdriver)
                    self.context.nameImg.append(img_name)
            else:
                #validar texto Autorizaste recibir información
                WebDriverWait(self.context.mdriver, 10).until(
                        EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Autorizaste recibir información sobre nuestras campañas y más"]')) 
                )
                generateWord.send_text("Se valida seccion autorizaste recibir informacion ...")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
        except TimeoutException:
            generateWord.send_text("Error al validar seccion autorizaste recibir informacion ...")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error al validar seccion autorizaste recibir informacion ...")
        except NoSuchElementException:
            generateWord.send_text("Error al validar seccion autorizaste recibir informacion ...")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error al validar seccion autorizaste recibir informacion ...")
        except Exception as e:
                print(f"[LOG] al validar seccion autorizaste recibir informacion {e}")


    def tap_autorizaste_recibir_informacion(self):
        try:
            #validar texto Autorizaste recibir información
            btn_triangular = WebDriverWait(self.context.mdriver, 10).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="polygon2"]')) 
            )
            btn_triangular.click()
        except TimeoutException:
            generateWord.send_text("Error al validar componente informativo LPDP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error al validar componente informativo LPDP")
        except NoSuchElementException:
            generateWord.send_text("Error al validar componente informativo LPDP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error al validar componente informativo LPDP")
        
    def validar_modal_LPDP(self):
        try:
            content_locator = WebDriverWait(self.context.mdriver, 10).until(
                    #EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Autorizas que Mibanco")]')) 
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ScrollView')) 
            )   
            print(content_locator.size['height'])
            objeto="Validacion logo del hombre"
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH,'//android.widget.ImageView[@content-desc="adn_hombre_correo"]'))
            )
            objeto="Validacion texto ¡Conoce las campañas que tenemos para ti!"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="¡Conoce las campañas que tenemos para ti!"]')
            objeto="Validacion texto Autorizaste el uso de tus datos personales"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Autorizaste el uso de tus datos personales para recibir información sobre:"]')            
            objeto="Validacion boton Entiendo"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Entiendo"]')
            
            generateWord.send_text(f"Se valida correctamente modal informativo LPDP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            generateWord.send_text("Error al validar componente informativo LPDP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error al validar componente informativo LPDP")
        except NoSuchElementException:
            print(f"[Error] Se encontro un error en {objeto}")
            generateWord.send_text(f"[Error] Se encontro un error en {objeto}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Se encontro un error en {objeto}")
        
    def tap_conocer_mas(self):
        try:
            #validar boton triangular en conocer màs detalles
            stc_conocer_mas = WebDriverWait(self.context.mdriver, 10).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Conoce más detalles"]/following-sibling::android.view.View')) 
            )
            stc_conocer_mas.click()
            generateWord.send_text(f"Se da tap a conocer mas detalles")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            generateWord.send_text("Error al validar componente informativo LPDP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error al validar componente informativo LPDP")
        except NoSuchElementException:
            generateWord.send_text("Error al validar componente informativo LPDP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error al validar componente informativo LPDP")
        
    def scroll_LPDP(self):
        try: 
            #//android.widget.ScrollView//x.SK//android.widget.TextView

            content_locator = WebDriverWait(self.context.mdriver, 10).until(
                    #EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Autorizas que Mibanco")]')) 
                    #EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ScrollView')) 
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ScrollView//x.SK//android.widget.TextView')) 
            )

            # Dividir el texto en palabras
            texto_LPDP = content_locator.text.split()
            
            
            #scroll_and_capture(self.context.mdriver, content_locator, self.context.nameImg,"validar contenido en componente LPDP")

            generateWord.send_text("Se empieza validación de LPDP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            
            scroll_and_capture_v2(self.context,content_locator, 7)
        
            generateWord.send_text("Se termina validación de LPDP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            generateWord.send_text("Error al validar Scroll LPDP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error al validar Scroll LPDP")
        except NoSuchElementException:
            generateWord.send_text("Error al validar Scroll LPDP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error al validar Scroll LPDP")
        except Exception as e:
            print(f"[LOG] ERROR CON EL SCROLL {e}")
        
    def cerrar_LPDP(self):
        try:
            #validar boton cerrar modal LPDP
            btn_cerrar = WebDriverWait(self.context.mdriver, 10).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@content-desc="close popup"]')) 
            )
            btn_cerrar.click()
            generateWord.send_text(f"Se valida correctamente cerrar modal informativo LPDP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            generateWord.send_text("Error en boton cerrar")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error en boton cerrar")
        except NoSuchElementException:
            generateWord.send_text("Error en boton cerrar")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error en boton cerrar")
        
    def tap_dejar_recibir_informacion(self):
        try:
            #validar boton triangular en dejar de recibir informacion
            stc_dejar_recibir_informacion = WebDriverWait(self.context.mdriver, 10).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Quiero dejar de recibir información"]/following-sibling::android.view.View')) 
            )
            stc_dejar_recibir_informacion.click()
            generateWord.send_text(f"Se da tap a dejar de recibir informacion")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            generateWord.send_text("Error al validar componente informativo LPDP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error al validar componente informativo LPDP")
        except NoSuchElementException:
            generateWord.send_text("Error al validar componente informativo LPDP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error al validar componente informativo LPDP")
        
    def validar_correo_ofuscado(self):
        try:
            #validar correo ofuscado
            correo = WebDriverWait(self.context.mdriver, 5).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Correo electrónico"]/following-sibling::android.widget.TextView[contains(@text,"***")]')) 
            )
            txt_correo = correo.text
            if validar_formato_dato("correo_ofuscado",txt_correo):
                generateWord.send_text(f"Se valida correctamente el correo ofuscado {txt_correo}")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            else:   
                raise TypeError("NO es un correo ofuscado")      
              
        except TimeoutException:
            generateWord.send_text("Error al validar correo ofuscado")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error al validar correo ofuscado")
        except NoSuchElementException:
            generateWord.send_text("Error al validar correo ofuscado")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error al validar correo ofuscado")
        except TypeError as e:
            generateWord.send_text(f"'{txt_correo}' NO es un correo ofuscado válido.")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise e


    def validar_telefono_ofuscado(self):
        try:
            #validar correo ofuscado
            telefono = WebDriverWait(self.context.mdriver, 5).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Número de celular"]/following-sibling::android.widget.TextView[contains(@text,"***")]')) 
            )
            txt_telefono = telefono.text
            if validar_formato_dato("telefono_ofuscado",txt_telefono):
                generateWord.send_text(f"Se valida correctamente el correo ofuscado {txt_telefono}")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            else:   
                raise TypeError("NO es un numero de telofono ofuscado valido")      
              
        except TimeoutException:
            generateWord.send_text("Error en validar telefono ofuscado")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error en validar telefono ofuscado")
        except NoSuchElementException:
            generateWord.send_text("Error en validar telefono ofuscado")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error en validar telefono ofuscado")
        except TypeError as e:
            generateWord.send_text(f"'{txt_telefono}' NO es un nùmero telefonico ofuscado válido.")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise e
        
    def mensaje_sin_correo(self):
        try:
            objeto="Validacion texto texto Ingresa tu correo"
            WebDriverWait(self.context.mdriver, 5).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Correo electrónico"]/following-sibling::android.widget.TextView[@text="Ingresa tu correo electrónico"]')) 
            )
            objeto="Validacion boton Agregar"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@resource-id="profilescreen_boxdataclicktext_modifyemail"]')

            generateWord.send_text(f"Se valida mensaje Ingresa tu correo electronico")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
              
        except TimeoutException:
            generateWord.send_text("Error en mensaje Ingresa tu correo electronico")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error en mensaje Ingresa tu correo electronico")
        except NoSuchElementException:
            print(f"[Error] Se encontro un error en {objeto}")
            generateWord.send_text(f"[Error] Se encontro un error en {objeto}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Se encontro un error en {objeto}")
        
    def mensaje_sin_telefono(self):
        try:

            WebDriverWait(self.context.mdriver, 5).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Número de celular"]/following-sibling::android.widget.TextView[@text="Agrega tu número de celular en la agencia más cercana"]')) 
            )
            generateWord.send_text(f"Se valida mensaje Agrega tu numero de celular en agencia")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
              
        except TimeoutException:
            generateWord.send_text("Error en mensaje Agrega tu numero de celular en agencia")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error en mensaje Agrega tu numero de celular en agencia")
        except NoSuchElementException:
            generateWord.send_text("Error en mensaje Agrega tu numero de celular en agencia")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error en mensaje Agrega tu numero de celular en agencia")