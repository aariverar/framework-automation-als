from selenium.webdriver.support.ui import WebDriverWait
from selenium.common.exceptions import NoSuchElementException
from selenium.common.exceptions import TimeoutException
from selenium.webdriver.support import expected_conditions as EC
import src.test.library.word_generate as generateWord
from src.test.library.excel_reader import data
import src.test.pages.Objects.excelObjects as excelObjects
from selenium.webdriver.common.by import By
from selenium.webdriver.common.action_chains import ActionChains
import time
from appium.webdriver.extensions.android.nativekey import AndroidKey
from appium.webdriver.common.appiumby import AppiumBy  # Actualización para MobileBy
from appium.webdriver.extensions.android.nativekey import AndroidKey
from selenium.common.exceptions import WebDriverException
from src.test.library.util_mobile import *
import string
import random

class APP_LOGIN:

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
        APP_LOGIN.screenshot_counter += 1
    
    def get_data(self):
        return data(self.context.excel,self.context.hoja)

    def lecturaexcel(self, datos):
        ejecucion = self.get_data()[int(datos)-1][excelObjects.columnEjecucion]
        self.context.nameEscenario = f"{self.get_data()[int(datos)-1][excelObjects.columnEscenario]}-{datos}"
        return ejecucion

    def inicializarWord(self, datos):
        if self.get_data()[int(datos)-1][excelObjects.columnCP]:
            self.context.CasoPrueba = self.get_data()[int(datos)-1][excelObjects.columnCP]
        self.context.Precondiciones = self.get_data()[int(datos)-1][excelObjects.columnPrecondiciones]
        self.context.ResultadoEsperado = self.get_data()[int(datos)-1][excelObjects.columnResultadoEsperado]
        generateWord.crear_tabla_inicio(self.context.nameEscenario,self.context.Precondiciones,self.context.ResultadoEsperado,self.context)

    def abrir_appMiBanco(self):
        try:
            #Dado que al iniciar la aplicacion existe dos escenarios exitosos posibles que se visualice la pantalla de bienvenida o el login, 
            #Hacemos la busqueda de uno u otro haci evitaremos esos 25 de espera buscando solo "Nos renovamos" 
            time.sleep(5) 
            obj_Inicial = WebDriverWait(self.context.mdriver, 120).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="¡Nos renovamos!"] | //android.widget.TextView[@text="¿Olvidaste tu clave?"]')) 
                    #EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="¡Nos renovamos!"]'))
            )
            #Si el objeto es del mensaje de bienvenida, se valida si no, se salta
            if obj_Inicial.text == "¡Nos renovamos!":
                self.context.flag=True
                btn_continuar=WebDriverWait(self.context.mdriver, 15).until(
                    EC.presence_of_element_located((By.XPATH, '//android.widget.TextView[@text="Continuar"]')) 
                )
                generateWord.send_text("Se valida pantalla inicial de APP")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                btn_continuar.click()
            else:
                self.context.flag=False
                print("[Log] No aparecio la primera pantalla ¡Nos Renovamos!")

        except TimeoutException:
            self.context.flag=False
            print("[Log] No cargo el aplicativo")
    
    def click_ingresar(self):
        try:
            if self.context.flag:
                btn_ingresar = WebDriverWait(self.context.mdriver, 15).until(
                        EC.presence_of_element_located((By.XPATH,'//android.widget.TextView[@text="Ingresa aquí"]')) 
                )
                btn_ingresar.click()
            # generateWord.send_text("Se da click al boton ingresar")
            # img_name = generateWord.add_image_to_word(self.context.mdriver)
            # self.context.nameImg.append(img_name)
        except TimeoutException:
            print("No se encontró el elemento necesario para realizar la verificación. click_ingresar")

    def validacion_login_primera_vez(self):
        try:
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((By.XPATH, '//android.widget.TextView[@text="¡Bienvenido!"]'))
            )
            generateWord.send_text("Se valida la pantalla del primer Login")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            generateWord.send_text("[ERROR] No se encontro la pantalla del primer Login")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se encontro la pantalla del primer Login")
        except Exception as e:
            generateWord.send_text(f"[ERROR] Ocurrio un error inesperado {e}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[ERROR] Ocurrio un error inesperado {e}")

    def ingresar_nro_doc(self, datos,logWord=True):
        try:
            nroDoc = self.get_data()[int(datos)-1][excelObjects.columnNroDoc]
            wait = WebDriverWait(self.context.mdriver, 5)
            input_doc = wait.until(EC.element_to_be_clickable((AppiumBy.XPATH, '//android.widget.EditText[@resource-id="entersinginscreen_enterdata_user"]')))
            input_doc.click()
            input_doc.send_keys(nroDoc)
            if logWord:
                generateWord.send_text("Se ingresa numero de Documento")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            #generateWord.send_text("Se ingresa nroDoc ")
            #generateWord.add_image_to_word(self.context.mdriver)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")
        except TimeoutException:
            print("[ERROR] No se encontró el input nro documento")

    def ingresar_password(self, datos,noHappy="False",logWord=True):
        try:
            if noHappy.lower()=="incorrecto":
                password = self.get_data()[int(datos)-1][excelObjects.columnPassword]
                ultimo_caracter = password[-1]
    
                # Generar un nuevo carácter aleatorio diferente al último
                caracteres_posibles = string.ascii_letters + string.digits  # Letras y números
                nuevo_caracter = random.choice([c for c in caracteres_posibles if c != ultimo_caracter])
                
                # Reemplazar el último carácter por el nuevo
                password = password[:-1] + nuevo_caracter
            
            elif noHappy.lower()=="menor":
                password = self.get_data()[int(datos)-1][excelObjects.columnPassword]
                password=password[:-1]
            else:
                password = self.get_data()[int(datos)-1][excelObjects.columnPassword]
            wait = WebDriverWait(self.context.mdriver, 5)
            input_pass = wait.until(EC.element_to_be_clickable((AppiumBy.XPATH, '//android.widget.TextView[@text="Ingresa tu clave de internet"]/following-sibling::android.widget.EditText')))
            input_pass.click()
            input_pass.send_keys(password)
            if logWord:
                generateWord.send_text("Se ingresa password")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            #generateWord.send_text("Se ingresa nroDoc ")
            #generateWord.add_image_to_word(self.context.mdriver)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"No se encontró el elemento necesario para realizar la verificación.")

    def click_clave_internet(self):
        try:
            wait = WebDriverWait(self.context.mdriver, 5)
            input_pass = wait.until(EC.element_to_be_clickable((AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="icon_lock_check"]/following-sibling::android.widget.EditText')))
            input_pass.click()
            generateWord.send_text("Se da click al input clave de internet")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            #generateWord.send_text("Se ingresa nroDoc ")
            #generateWord.add_image_to_word(self.context.mdriver)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")

    def click_ojo(self):
        try:
            # Crea una cadena de acciones
            acciones = ActionChains(self.context.mdriver)
            elemento = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@content-desc="icon_card"]/following-sibling::android.widget.Button')
            
            # Mantén presionado el botón
            acciones.click_and_hold(elemento).perform()
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)            
          
            # Suelta el botón
            acciones.release(elemento).perform()
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")

    def click_ingresar2(self,logWord=True):
        try:
            if self.context.mdriver.is_keyboard_shown():
                self.context.mdriver.hide_keyboard()
            btn_ingresar = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Ingresar"]')
            btn_ingresar.click()
            if logWord:
                generateWord.send_text("Se da click a ingresar")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")

    def click_valida_identidad_correo(self):
        try:
            WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((By.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Valida tu identidad con correo electrónico"]')) 
            )
            btn_validar = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Valida tu identidad con correo electrónico"]')
            generateWord.send_text("Se da click a Valida tu identidad con correo electrónico")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            btn_validar.click()
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")

    def esperar_casillas_otp_login(self):
        try:
            
            WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@resource-id="dynamickeycard_textprimary_newcode"]/preceding-sibling::android.view.View[5]'))
            )
        except TimeoutException:
            generateWord.send_text("Error en la carga de ingreso OTP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error en la carga del ingreso al otp")

    def ingresa_otp_login(self):
        try:
            
            WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@resource-id="dynamickeycard_textprimary_newcode"]/preceding-sibling::android.view.View[5]'))
            )
            input_otp = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@resource-id="dynamickeycard_textprimary_newcode"]/preceding-sibling::android.view.View[5]')
            input_otp.click()
            for char in self.context.otp:
                #input_otp.send_keys(nroDoc)
                time.sleep(1)
                self.context.mdriver.press_keycode(APP_LOGIN.digit_map[char])
                print(char)

            generateWord.send_text("Se ingresa el numero de OTP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            if self.context.mdriver.is_keyboard_shown():
                self.context.mdriver.hide_keyboard()
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")
        except TimeoutException:
            generateWord.send_text("Error en la carga de ingreso OTP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Error en la carga del ingreso al otp")
        except WebDriverException as e:
            for char in self.context.otp:
                #input_otp.send_keys(nroDoc)
                time.sleep(1)
                self.context.mdriver.execute_script("mobile: shell", {
                'command': 'input', 
                'args': ['text', f'{char}']
                })
                print(char)
            generateWord.send_text("Se ingresa el numero de OTP")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            if self.context.mdriver.is_keyboard_shown():
                self.context.mdriver.hide_keyboard()
            
    def click_siguiente(self):
        try:
            btn_siguiente = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Siguiente"]')
            btn_siguiente.click()
            generateWord.send_text("Se da click al boton Siguiente")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación. click_siguiente()")

    
    def click_olvide_mi_clave(self):
        try:
            WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Olvidé mi clave de internet"] | //android.widget.TextView[@resource-id="idTextPrimary" and @text="¿Olvidaste tu clave?"]'))
            )
            btn_olvide = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Olvidé mi clave de internet"] | //android.widget.TextView[@resource-id="idTextPrimary" and @text="¿Olvidaste tu clave?"]')
            btn_olvide.click()
            generateWord.send_text("Se da click al boton Olvide Mi Clave de Internet")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            #generateWord.send_text("Se da tap a siguiente")
            #generateWord.add_image_to_word(self.context.mdriver)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación. click_olvide_mi_clave()")

    def click_registrate_aqui(self):
        try:
            WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Regístrate aquí"]'))
            )
            btn_olvide = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@text="Regístrate aquí"]')
            btn_olvide.click()
            generateWord.send_text("Se da click al boton Registrate Aqui")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            #generateWord.send_text("Se da tap a siguiente")
            #generateWord.add_image_to_word(self.context.mdriver)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación. click_olvide_mi_clave()")    

    
    def mensaje_error_uy_informacion_incorrecta(self):
        try:
            objeto="Validacion Modal De Informacion Incorrecta"
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@resource-id="Dialog_incorrect_entered_information"]'))
            )
            objeto="Validacion logo del Hombre"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.ImageView[@content-desc="adn_hombre"]')
            objeto="Validacion texto 'Uy La información ingresada es incorrecta'"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="¡Uy! La información ingresada es incorrecta"]')
            objeto="Validacion texto 'Recuerda que luedo de 3 intentos ...'"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Recuerda que luego de 3 intentos fallidos tu acceso se bloqueará temporalmente. Por favor intenta nuevamente o comunícate al (01) 319-9999."]')
            objeto="Validacion boton Entiendo"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Entiendo"]')
            
            generateWord.send_text(f"Se valida correctamente el Modal '¡Uy! La información ingresada es incorrecta'")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            print(f"[Error] No se encontró el modal Información Incorrecta")
            generateWord.send_text(f"[Error] No se encontró el modal Información Incorrecta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] No se encontró el modal Información Incorrecta")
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
    
    def mensaje_error_informacion_ingresada_incorrecta(self):
        try:
            objeto="Validacion Modal Información Ingresada es Incorrecta"
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@resource-id="alert_dialogue_information_incorrect"]'))
            )

            objeto="Validacion texto 'Uy La información ingresada es incorrecta'"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="La información ingresada es incorrecta"]')

            objeto="Validacion texto 'Por favor , verifica las credenciales ingresadas...'"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Por favor, verifica las credenciales ingresadas o llama a nuestra Banca por teléfono (01) 319-9999."]')
            objeto="Validacion boton Entiendo"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Entiendo"]')
            
            generateWord.send_text(f"Se valida correctamente el Modal 'La información ingresada es incorrecta'")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            print(f"[Error] No se encontró el modal Información Ingresada es Incorrecta")
            generateWord.send_text(f"[Error] No se encontró el modal Información Ingresada es Incorrecta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] No se encontró el modal Información Ingresada es Incorrecta")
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
    
    def mensaje_error_superaste_maximo_intentos(self):
        try:
            objeto="Validacion Modal De Superaste maximo de intentos"
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@resource-id="Dialog_incorrect_entered_information"]'))
            )
            objeto="Validacion logo del Hombre"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.ImageView[@content-desc="adn_hombre"]')
            objeto="Validacion texto 'Superaste los intentos maximos para ingresar'"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Superaste los intentos máximos para ingresar"]')
            objeto="Validacion texto 'Texto Por tu seguridad , el acceso al app ...'"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Por tu seguridad, el acceso al app Mibanco móvil y Mibanco por internet han sido bloqueados por el resto del día. Intenta nuevamente mañana."]')
            objeto="Validacion boton Entiendo"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Entiendo"]')
            
            generateWord.send_text(f"Se valida correctamente el Modal 'Superaste los intentos maximos para ingresar'")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            print(f"[Error] No se encontró el Modal De Superaste maximo de intentos")
            generateWord.send_text(f"[Error] No se encontró el Modal De Superaste maximo de intentos")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] No se encontró el Modal De Superaste maximo de intentos")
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

    def click_btn_entiendo(self):
        try:
            btnEntiendo=self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Entiendo"]')
            btnEntiendo.click()
        except NoSuchElementException:
            print(f"[Error] Error al encontrar el boton entiendo")
            generateWord.send_text(f"[Error] Error al encontrar el boton entiendo")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Error al encontrar el boton entiendo")
        except Exception as e:
            print(f"[Error] Ocurrió un error inesperado {e}")
            generateWord.send_text(f"[Error] Ocurrió un error inesperado {e}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Ocurrió un error inesperado {e}")

    def validacion_pantalla_login(self):
        try:
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.EditText[@resource-id="entersinginscreen_enterdata_user"] | //android.widget.TextView[@text="Repórtalo"]'))
            )

            generateWord.send_text(f"Se valida pantalla login")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            print(f"[Error] No se encontró la pantalla de Login")
            generateWord.send_text(f"[Error] No se encontró la pantalla de Login")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] No se encontró la pantalla de Login")
        except Exception as e:
            print(f"[Error] Ocurrió un error inesperado {e}")
            generateWord.send_text(f"[Error] Ocurrió un error inesperado {e}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Ocurrió un error inesperado {e}")        

    def validacion_pantalla_dervicacion_agencia(self):
        try:
            objeto="Validacion txt Lo sentimos,..."
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Lo sentimos,")]'))
            )
            objeto="Validacion txt Para hacerlo te recomendamos ..."
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[contains(@text,"Para hacerlo te recomendamos")]')
            objeto="Validacion texto 'Asegúrate de tener actualizado tu correo electrónico.'"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Asegúrate de tener actualizado tu correo electrónico."]')
            objeto="Validacion texto 'Llama a nuestra Banca por teléfono (01) 319-9999.'"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Llama a nuestra Banca por teléfono (01) 319-9999."]')
            objeto="Validacion texto 'Acércate a cualquiera de nuestras agencias'"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Acércate a cualquiera de nuestras agencias"]')
            objeto="Validacion boton Entiendo"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Entiendo"]')
            
            generateWord.send_text(f"Se valida correctamente la pantalla de derivación a agencia")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            print(f"[Error] No se encontró la pantalla de derivación a agencia")
            generateWord.send_text(f"[Error] No se encontró la pantalla de derivación a agencia")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] No se encontró la pantalla de derivación a agencia")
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

    
    def validacion_msj_error_clave_menor_digitos(self):
        try:
            WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="La clave de internet debe ser mayor a 8 dígitos de largo"]'))
            )
            generateWord.send_text(f"Se valida correctamente el mensaje de error 'clave de internet menor a 8 digitos'")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            print(f"[Error] No se encontró el mensaje de error 'clave de internet menor a 8 digitos'")
            generateWord.send_text(f"[Error] No se encontró el mensaje de error 'clave de internet menor a 8 digitos'")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] No se encontró el mensaje de error 'clave de internet menor a 8 digitos'")     
        except Exception as e:
            print(f"[Error] Ocurrió un error inesperado {e}")
            generateWord.send_text(f"[Error] Ocurrió un error inesperado {e}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Ocurrió un error inesperado {e}")

    def validacion_msj_error_clave_vacia(self):
        try:
            WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Debe ingresar su clave de internet"]'))
            )
            generateWord.send_text(f"Se valida correctamente el mensaje de error 'Debe ingresar su clave de internet'")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            print(f"[Error] No se encontró el mensaje de error 'clave de internet menor a 8 digitos'")
            generateWord.send_text(f"[Error] No se encontró el mensaje de error 'Debe ingresar su clave de internet'")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] No se encontró el mensaje de error 'Debe ingresar su clave de internet'")     
        except Exception as e:
            print(f"[Error] Ocurrió un error inesperado {e}")
            generateWord.send_text(f"[Error] Ocurrió un error inesperado {e}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Ocurrió un error inesperado {e}")
    
    def validacion_msj_error_documento_vacio(self):
        try:
            WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Debe ingresar su documento"]'))
            )
            generateWord.send_text(f"Se valida correctamente el mensaje de error 'Debe ingresar su documento'")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            print(f"[Error] No se encontró el mensaje de error 'Debe ingresar su documento'")
            generateWord.send_text(f"[Error] No se encontró el mensaje de error 'Debe ingresar su documento'")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] No se encontró el mensaje de error 'Debe ingresar su cdocumento'")     
        except Exception as e:
            print(f"[Error] Ocurrió un error inesperado {e}")
            generateWord.send_text(f"[Error] Ocurrió un error inesperado {e}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Ocurrió un error inesperado {e}")

    def validacion_msj_error_documento_menor_digitos(self):
        try:
            WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="El documento debe tener entre 8 y 15 caracteres"]'))
            )
            generateWord.send_text(f"Se valida correctamente el mensaje de error 'El documento debe tener entre 8 y 15 caracteres'")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            print(f"[Error] No se encontró el mensaje de error 'El documento debe tener entre 8 y 15 caracteres'")
            generateWord.send_text(f"[Error] No se encontró el mensaje de error 'El documento debe tener entre 8 y 15 caracteres'")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] No se encontró el mensaje de error 'El documento debe tener entre 8 y 15 caracteres'")     
        except Exception as e:
            print(f"[Error] Ocurrió un error inesperado {e}")
            generateWord.send_text(f"[Error] Ocurrió un error inesperado {e}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Ocurrió un error inesperado {e}")
        
    ##Nuevo añadido Druns
    def click_icono_contactanos(self):
        try:
            generateWord.send_text("Se da click al icono de contactanos")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            icono_contacnos = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.ScrollView/android.view.View[1]')
            icono_contacnos.click()
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")
    
    def captura_llamada(self):
        try:
            time.sleep(3)
            generateWord.send_text("Se redirecciona la llamada al número 01 3199999")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            #Logica que al redireccionar a otra area externa a la aplicación al regresar no debe visualizarse ningun modal abierto
            while True:
                try:
                    self.context.mdriver.press_keycode(AndroidKey.BACK)
                    # Regresar hasta el app mibanco
                    WebDriverWait(self.context.mdriver, 2).until(
                        EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ScrollView/android.view.View[1]'))
                    )
                    break
                except:
                    print("Elemento no encontrado, reintentando...")
            # Verificar que no existe el modal de reportalo en caso se haya activado
            if not self.context.mdriver.find_elements(AppiumBy.XPATH, '//android.view.View[@resource-id="Dialog_incorrect_entered_information"]'):
                generateWord.send_text("Se regresa correctamente al app Mibanco movil")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")
            generateWord.send_text("No se encontró el elemento necesario para realizar la verificación.")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("No se encontró el elemento necesario para realizar la verificación.")
        
    def validacion_login_segunda_vez(self):
        try:
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((By.XPATH, '//android.widget.TextView[@text="Repórtalo"]')) 
            )
            generateWord.send_text("Se valida la pantalla del segundo Login")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            generateWord.send_text("[ERROR] No se encontro la pantalla del segundo Login")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se encontro la pantalla del segundo Login")
        except Exception as e:
            generateWord.send_text(f"[ERROR] Ocurrio un error inesperado {e}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[ERROR] Ocurrio un error inesperado {e}")
        
    def click_opcion_reportalo(self):
        try:
            stc_reportalo = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@text="Repórtalo"]')
            stc_reportalo.click()
            generateWord.send_text("Se da click en la opcion reportalo")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")
    
    def verificar_modal_no_eres_tu(self):
        try:
            objeto="Validacion Modal No eres Tu"
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@resource-id="Dialog_incorrect_entered_information"]'))
            )
            objeto="Validacion logo del Hombre"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.ImageView[@content-desc="adn_hombre"]')
            objeto="Validacion texto 'No eres tu'"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@resource-id="idTextPrimary" and @text="¿No eres tú?"]')
            objeto="Validacion texto 'Comunicate con banca telefonica o ...'"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@resource-id="idTextPrimary" and @text="Comunícate con banca telefónica o dirígete a la agencia más cercana."]')
            objeto="Validacion boton Llamar"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Llamar"]')
            
            generateWord.send_text(f"Se valida correctamente el Modal '¿No eres tú?'")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            print(f"[Error] No se encontró el modal Información Incorrecta")
            generateWord.send_text(f"[Error] No se encontró el modal Información Incorrecta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] No se encontró el modal Información Incorrecta")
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

    def click_btn_llamar(self):
        try:
            btn_llamar = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@text="Llamar"]')
            btn_llamar.click()
            generateWord.send_text("Se da click al boton llamar")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")
    
    def click_mi_token(self):
        try:
            mi_token = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@text="Mi Token"]')
            mi_token.click()
            generateWord.send_text("Se da click a la opción Mi Token")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")    
    

    def verificar_pantalla_inf_activacion_token_app(self):
        try:
            objeto="Validacion Pantalla Activa tu Token digital ingresando a la App Mibanco"
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH,'//android.widget.TextView[@text="Activa tu Token digital \ningresando a la App Mibanco \nMóvil."]'))
            )
            objeto="Validacion imagen APP Mibanco"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.ImageView[@content-desc="phone_token"]')
            objeto="Validacion boton Entiendo"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Entiendo"]')
            
            generateWord.send_text(f"Se valida correctamente Pantalla Activa tu Token digital ingresando a la App Mibanco")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            print(f"[Error] No se encontró Pantalla Activa tu Token digital ingresando a la App Mibanco")
            generateWord.send_text(f"[Error] No se encontró Pantalla Activa tu Token digital ingresando a la App Mibanco")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] No se encontró Pantalla Activa tu Token digital ingresando a la App Mibanco")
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
        
    def verificar_pantalla_blck_activacion_token_agencia(self):
        try:
            objeto="Validacion Pantalla Activa tu Token digital en agencia"
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH,'//android.widget.TextView[@resource-id="idTextPrimary" and @text="Token Digital"]'))
            )
            objeto="Validacion logo de la mujer"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.ImageView[@content-desc="adn_woman_senalando_confetti"]')
            objeto="Validacion texto para activar tu tokem digital ..."
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Para activar tu token digital, por favor acércate a la agencia más cercana"]')            
            objeto="Validacion boton Entiendo"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Entiendo"]')
            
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


    def click_transferiri_a_celular(self):
        try:
            transferir_celular = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@text="Transferir a\ncelular"]')
            transferir_celular.click()
            generateWord.send_text("Se da click a la opción Transferir a celular")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            generateWord.send_text(f"[Error] Se encontro un error en la opción Transferir a celular")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Se encontro un error en la opción Transferir a celular")


    def validar_primera_pantalla_bienvenida(self):
            try:
                objeto = "Validar texto Nos renovamos"
                WebDriverWait(self.context.mdriver, 25).until(
                        EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="¡Nos renovamos!"] | //android.widget.TextView[@text="¿Olvidaste tu clave?"]')) 
                        #EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="¡Nos renovamos!"]'))
                )
                objeto = "Validar texto Activa tu Token Digital"
                
                WebDriverWait(self.context.mdriver, 10).until(
                        EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Activa tu Token Digital"]'))) 
                objeto = "Validar texto Obtén tu préstamo por la App"    
                WebDriverWait(self.context.mdriver, 19).until(
                        EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Obtén tu préstamo por la App"]'))) 
                
                objeto = "Validar texto Abre tu cuenta Full Ahorro"
                WebDriverWait(self.context.mdriver, 19).until(
                        EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Abre tu cuenta Full Ahorro"]'))) 
            
            
                objeto = "Validar logo Mibanco movil"
                self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="logo_style2"]')
                
                objeto = "Validar imagen señora"
                self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="adn_women_screen"]')
                
                generateWord.send_text("Se valida pantalla inicial de APP")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)

            except TimeoutException:
                print(f"[Error] Se encontro un error en {objeto}")
                generateWord.send_text(f"[Error] Se encontro un error en {objeto}")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError(f"[Error] Se encontro un error en {objeto}")
            
            except NoSuchElementException:
                print(f"[Error] Se encontro un error en {objeto}")
                generateWord.send_text(f"[Error] Se encontro un error en {objeto}")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError(f"[Error] Se encontro un error en {objeto}")

    def click_btn_continuar(self):
            try:
                
                btn_continuar= self.context.mdriver.find_element(By.XPATH, '//android.widget.TextView[@text="Continuar"]')
                btn_continuar.click()
    
            except NoSuchElementException:
                print(f"[Error] Ocurrió un error inesperado abrir_appMiBanco2")
                generateWord.send_text(f"[Error] Ocurrió un error inesperado abrir_appMiBanco2")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError(f"[Error] Ocurrió un error inesperado abrir_appMiBanco2")
            
    def validar_segunda_pantalla_bienvenida(self):
            try:
                objeto = "Validar texto Regístrate nuevamente para ingresar"
                WebDriverWait(self.context.mdriver, 25).until(
                        EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Regístrate nuevamente para ingresar"]')) 
                )

                objeto = "Validar saludo ¡Hola!"
                self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@text="¡Hola!"]')

                objeto = "Validar logo Mibanco movil"
                self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="logo_style2"]')
                
                objeto = "Validar boton Actualizar con DNI"
                self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@text="Regístrate con DNI"]')
            
                objeto = "Validar boton Actualizar con Tarjeta"
                self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@text="Regístrate con Tarjeta"]')
                objeto = "Validar texto ¿Ya estás registrado?"
                self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@resource-id="idTextPrimary" and @text="¿Ya estás registrado? "]')
                
                generateWord.send_text("Se valida segunda pantalla de bienvenida")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)

            except TimeoutException:
                print(f"[Error] Se encontro un error en {objeto}")
                generateWord.send_text(f"[Error] Se encontro un error en {objeto}")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError(f"[Error] Se encontro un error en {objeto}")
            
            except NoSuchElementException:
                print(f"[Error] Se encontro un error en {objeto}")
                generateWord.send_text(f"[Error] Se encontro un error en {objeto}")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
                raise AssertionError(f"[Error] Se encontro un error en {objeto}")    

