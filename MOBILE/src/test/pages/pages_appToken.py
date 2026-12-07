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

class APP_TOKEN:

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

    def validar_tyc_token(self):
            try:
                objeto="Validacion Pantalla Activacion de tu Token digital"
                WebDriverWait(self.context.mdriver, 10).until(
                    EC.presence_of_element_located((AppiumBy.XPATH,'//android.widget.TextView[@resource-id="idTextPrimary" and @text="Token Digital"]'))
                )

                objeto="Validacion texto Activación de tu Token Digital ..."
                self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Activación de tu Token Digital"]')            
                objeto="Validacion imagen token"
                self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.ImageView[@content-desc="imagen_phone_key"]')
                objeto="Validacion texto Ahora podrás validar tus operaciones ..."
                self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Ahora podrás validar tus operaciones de manera simple, rápida y segura desde tu celular."]')            

                
                generateWord.send_text(f"Se valida correctamente Pantalla Activa tu Token digital en agencia")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)

            except TimeoutException:
                print(f"[Error] No se encontró Pantalla Activa tu Token digital en agencia")
                generateWord.send_text(f"[Error] No se encontró Pantalla Activa tu Token digital en agencia")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError(f"[Error] No se encontró Pantalla Activa tu Token digital en agencia")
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
            
    def click_tyc_token(self):
            try:
                objeto="chbox"
                chk_tyc = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.CheckBox')
                chk_tyc.click()

                WebDriverWait(self.context.mdriver, 10).until(
                    EC.presence_of_element_located((AppiumBy.XPATH,'//android.widget.TextView[@text="Términos y condiciones"]'))
                )

                objeto="Validacion descripcion terminos y condiciones"
                self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[contains(@text,"1) DESCRIPCIÓN: \n\nPara mayor mayores funcionalidades como modo FULL Ahorro, loguee su cuenta a www.ayuda.com.pe.\n\n. El uso del Token Digital en el App Móvil o a través de nuestra Banca por Internet")]')
                    
                generateWord.send_text(f"Se valida correctamente modal terminos y condiciones de token digital")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            except TimeoutException:
                print(f"[Error] No cargo el modal de TyC")
                generateWord.send_text(f"[Error] No cargo el modal de TyC")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError(f"[Error] No cargo el modal de TyC")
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
            
    def acepto_tyc(self):
        try:
            btn_Aceptar = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@resource-id="DialogTermCondition_button-accept_tyc"]')
            display = btn_Aceptar.get_attribute("enabled")
            start_time = time.time()
            timeout = 60  # Tiempo máximo en segundos
            while (display=="false"):
                if time.time() - start_time > timeout:
                    raise Exception("[ERROR] Tiempo de espera agotado. Botón no se habilitó.")
                scrollMobile(self.context.mdriver)
                print(f"[LOG] Estado del elemento acepto {display}")
                btn_Aceptar = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@resource-id="DialogTermCondition_button-accept_tyc"]')
                display = btn_Aceptar.get_attribute("enabled")
            # for _ in range(30):
            #     scrollMobile(self.context.mdriver)
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            btn_Aceptar.click()
            time.sleep(1)
            generateWord.send_text("Se da tap a acepto TyC de activacion de token")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            
        except TimeoutException:
            generateWord.send_text("[Error] No levanto la pantalla de TyC")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No levanto la pantalla de TyC")
        except NoSuchElementException:
            generateWord.send_text("[Error] No se encontró el elemento boton Acepto")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontró el elemento boton Acepto")
        except Exception as e:
            print(f"Ocurrio un error inesperado {e}")
            generateWord.send_text(f"Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")
            
    def click_activa_ahora_token(self):
        try: 
            btn_activa_token = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Activa ahora mi token digital"]')    
            btn_activa_token.click()      
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")  
    
    def validar_felicitaciones_token_activo(self):
        try:
            objeto="Validacion Pantalla Activacion de tu Token digital"
            WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH,'//android.widget.TextView[@text="¡Felicitaciones!"]'))
            )

            objeto="Validacion texto Tu Token Digital ha sido activado"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Tu Token Digital ha sido activado"]')            
            objeto="Validacion texto Ahora puedes realizar tus operaciones..."
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Ahora puedes realizar tus operaciones de manera rápida y segura en App Mibanco móvil y Mibanco por Internet."]')            

            
            generateWord.send_text(f"Se valida correctamente Pantalla felicitaciones token activado")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)


        except TimeoutException:
            print(f"[Error] No se encontró  Pantalla felicitaciones token activado")
            generateWord.send_text(f"[Error] No se encontró  Pantalla felicitaciones token activado")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] No se encontró Pantalla felicitaciones token activado")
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

    def clic_ir_al_inicio(self):
        try: 
            btn_ir_al_inicio = scroll_until_element_visible(self.context.mdriver,(AppiumBy.XPATH,'//android.widget.TextView[@text="Ir al inicio"]'))
            btn_ir_al_inicio.click()      
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")  

    
    def verificar_pantalla_visualizar_token(self):
        try:
            objeto="Validacion Pantalla Visualizacion de tu Token digital"
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH,'//android.widget.ImageView[@content-desc="logoMenu"]'))
            )

            objeto="Validacion texto Por tu seguridad, ..."
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Por tu seguridad,\nno compartas esta \nclave con nadie."]')            
            objeto="Validacion texto tu token digital es"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Tu Token Digital es"]')            
            objeto="Validacion texto Esta clave cambiará en "
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Esta clave cambiará en "]')   
            objeto="Validacion logo del Hombre"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.ImageView[@content-desc="adn_hombre_explamacion"]')           
            objeto="Validacion texto Esta clave es solo para confirmar tus ..."
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[contains(@text,"Esta clave es solo para confirmar tus operaciones en la App Mibanco móvil y Mibanco por Internet.")]')   

            generateWord.send_text(f"Se valida correctamente Pantalla felicitaciones token activado")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            print(f"[Error] No se encontró  Pantalla felicitaciones token activado")
            generateWord.send_text(f"[Error] No se encontró  Pantalla felicitaciones token activado")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] No se encontró Pantalla felicitaciones token activado")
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
        

       
    def validacion_animacion_token(self):
        try:
            objeto="Validacion animacion Token digital"
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH,'//android.widget.TextView[contains(@text,"Esta operación está siendo confirmada")]'))
            )
            generateWord.send_text(f"Se valida correctamente animacion Token digital")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            print(f"[Error] No se encontró animacion Token digital")
            #generateWord.send_text(f"[Error] No se encontró animacion Token digital")
            #img_name = generateWord.add_image_to_word(self.context.mdriver)
            #self.context.nameImg.append(img_name)
            #raise AssertionError(f"[Error] No se encontró animacion Token digital")
        except NoSuchElementException:
            print(f"[Error] Se encontro un error en {objeto}")
            #generateWord.send_text(f"[Error] Se encontro un error en {objeto}")
            #img_name = generateWord.add_image_to_word(self.context.mdriver)
            #self.context.nameImg.append(img_name)
            #raise AssertionError(f"[Error] Se encontro un error en {objeto}")


