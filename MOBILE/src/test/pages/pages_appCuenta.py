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
from appium.webdriver.extensions.android.nativekey import AndroidKey
from selenium.common.exceptions import WebDriverException
from src.test.library.util_mobile import *

class APP_CUENTA:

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

    def obtener_nombre_cuenta(self):
        try:
            lbl_alias_cuenta = WebDriverWait(self.context.mdriver, 5).until(
            EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ScrollView/android.view.View[1]/android.widget.TextView[1]')) 
            )
            self.context.nombreCuenta = lbl_alias_cuenta.text
            print(f"[LOG] Se guarda el nombre de la cuenta : {self.context.nombreCuenta}")
        except TimeoutException:
            print("[Error] No se pudo guardar el nombre de la cuenta")
            raise AssertionError("[Error] No se pudo guardar el nombre de la cuenta")  

    def click_mas_opciones(self):
        try:
            scroll_until_element_visible(self.context.mdriver, (AppiumBy.XPATH, '//android.widget.TextView[@text="Más opciones"]'))
            # for _ in range(5):
            #     scrollMobile(self.context.mdriver)

            # WebDriverWait(self.context.mdriver, 20).until(
            #     EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Más opciones"]')) 
            # )
            btn_mas_opciones = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@text="Más opciones"]')
            btn_mas_opciones.click()
            generateWord.send_text("Se da tap a mas opciones")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            generateWord.send_text("No se encontró el elemento necesario para realizar la verificación.click_mas_opciones()")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("No se encontró el elemento necesario para realizar la verificación.click_mas_opciones()")
            raise AssertionError("ENo se encontró el elemento necesario para realizar la verificación.click_mas_opciones()")  
        except TimeoutException:
            generateWord.send_text("No se encontró el elemento necesario para realizar la verificación.click_mas_opciones()")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("No se encontró el elemento necesario para realizar la verificación.click_mas_opciones()")
            raise AssertionError("ENo se encontró el elemento necesario para realizar la verificación.click_mas_opciones()")  

    def click_cancelar_cuenta(self):
        try:
            WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Cancelar cuenta"]')) 
            )
            btn_cancelar_cuenta = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@text="Cancelar cuenta"]')
            btn_cancelar_cuenta.click()
            generateWord.send_text("Se da tap a cancelar cuenta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")
        except TimeoutException:
            generateWord.send_text("No se encontró el elemento necesario para realizar la verificación.click_cancelar_cuenta()")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("No se encontró el elemento necesario para realizar la verificación.click_cancelar_cuenta()")
            raise AssertionError("ENo se encontró el elemento necesario para realizar la verificación.click_cancelar_cuenta()")                          

    def validarModalEstasSeguro(self):
        try:
            WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="¿Estás seguro de cancelar esta cuenta?"]')) 
            )
            generateWord.send_text("Se valida modal estas seguro?")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")
        except TimeoutException:
            generateWord.send_text("No se encontró el elemento necesario para realizar la verificación.validarModalEstasSeguro()")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("No se encontró el elemento necesario para realizar la verificación.validarModalEstasSeguro()")
            raise AssertionError("ENo se encontró el elemento necesario para realizar la verificación.validarModalEstasSeguro()")  

    def click_si_cancelar(self):
        try:
            WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Sí, cancelar"]')) 
            )
            btn_cancelar_cuenta = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@text="Sí, cancelar"]')
            btn_cancelar_cuenta.click()
            generateWord.send_text("Se da tap a Si cancelar cuenta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")
        except TimeoutException:
            generateWord.send_text("No se encontró el elemento necesario para realizar la verificación.click_si_cancelar()")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("No se encontró el elemento necesario para realizar la verificación.click_si_cancelar()")
            raise AssertionError("ENo se encontró el elemento necesario para realizar la verificación.click_si_cancelar()")   

    def click_editar_nombre(self):
        try:
            #btn_editar_nombre = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.view.View[@resource-id="detailconsultsavingscreen_button_edit_alias_account"]')
            btn_editar_nombre = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Editar"]')
            btn_editar_nombre.click()
        except NoSuchElementException:
            print("[Error] No se pudo interactuar con el boton")
            generateWord.send_text("[Error] No se pudo interactuar con el boton")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se pudo interactuar con el boton")   

    def input_alias_cuenta(self,datos):
        try:
            input_alias_cuenta = WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.EditText')) 
            )
            self.context.aliasCuenta = self.get_data()[int(datos)-1][excelObjects.columnAliasCuenta]
            input_alias_cuenta.click()
            input_alias_cuenta.clear()
            #input_alias_cuenta.send_keys(self.context.aliasCuenta)
            for char in str(self.context.aliasCuenta):
                time.sleep(0.3)
                if char == " ":
                    char = "\\ "
                self.context.mdriver.execute_script("mobile: shell", {
                'command': 'input',
                'args': ['text', f'{char}']
                })
                print(char)
            generateWord.send_text("Se ingresa el nuevo alias a la cuenta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            print("[Error] No se pudo interactuar con el input alias cuenta")
            generateWord.send_text("[Error] No se pudo interactuar con el input alias cuenta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se pudo interactuar con el input alias cuenta")   
    
    def boton_guardar(self):
        try:
            btn_guardar = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Guardar"]')
            btn_guardar.click()
            time.sleep(5)
        except NoSuchElementException:
            print("[Error] No se pudo interactuar con el boton Guardar")
            generateWord.send_text("[Error] No se pudo interactuar con el boton Guardar")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se pudo interactuar con el boton Guardar") 
    
    def validacion_nuevo_alias(self):
        try:
            i=0
            while(i<15):
                
                lbl_alias_cuenta = WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ScrollView/android.view.View[1]/android.widget.TextView[1]')) 
                )
                text_alias_cuenta = lbl_alias_cuenta.text
                print(f"Intento {i} de comparar el alias de la cuenta {text_alias_cuenta}")
                if(self.context.aliasCuenta in text_alias_cuenta):
                    generateWord.send_text(f"Se valida el nuevo nombre de la cuenta {self.context.aliasCuenta}")
                    img_name = generateWord.add_image_to_word(self.context.mdriver)
                    self.context.nameImg.append(img_name)
                    return
                i=i+1
                time.sleep(1)
            generateWord.send_text(f"[Error] No se cambio el nombre de la cuenta a {self.context.aliasCuenta}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] No se cambio el nombre de la cuenta a {self.context.aliasCuenta}") 
        except TimeoutException:
            print("[Error] No se pudo encontrar el elemento del nombre de la cuenta")
            generateWord.send_text("[Error] No se pudo encontrar el elemento del nombre de la cuenta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se pudo encontrar el elemento del nombre de la cuenta") 

    def boton_back(self):
        try:
            botonAtras=self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@content-desc="icon_back"]')
            botonAtras.click()
        except NoSuchElementException:
            print("[Error] No se pudo interactuar con el boton Back")
            generateWord.send_text("[Error] No se pudo interactuar con el boton Back")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se pudo interactuar con el boton Back")

    def borrar_alias(self, logWord=True):
        try:
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, f'//android.widget.TextView[contains(@text,"{self.context.nroCuentaData}")]')) 
            )
            
            lblNombreCuenta=WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"(") and contains(@text,")")]')) 
            )
            self.context.aliasCuenta = lblNombreCuenta.get_attribute("text")

            #btn_editar_nombre = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.view.View[@resource-id="detailconsultsavingscreen_button_edit_alias_account"]')
            btn_editar_nombre = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Editar"]')
            btn_editar_nombre.click()
            input_alias_cuenta = WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.EditText')) 
            )
            input_alias_cuenta.click()
            input_alias_cuenta.clear()
            
            if logWord:
                generateWord.send_text("Se borra el alías de movimiento")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)

            btn_guardar = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Guardar"]')
            btn_guardar.click()
            time.sleep(5)
        except NoSuchElementException:
            print("[Error] Error al borrar el alias NoSuchElementException")
        except TimeoutException:
            print("[Error] Error al borrar el alias TimeOutException")
    
    def seleccionar_movimiento(self,datos):
        try:
            scrollMobile(self.context.mdriver)
            time.sleep(1)
            for o in range(3):
                movimientos = WebDriverWait(self.context.mdriver, 30).until(
                    EC.presence_of_all_elements_located((AppiumBy.XPATH, '//android.view.View[android.view.View[@content-desc="circulo"]]'))
                )
                print("Se captura Lista de Movimientos")
                numeroDeMovimientos=len(movimientos)
                for i in range(numeroDeMovimientos):
                    try:
                        print(f"Ingresa al for movimientos {i}")
                        movimiento = movimientos[i]
                        movimiento.click()
                        print("Se da click al primer movimiento")
                        numeroMovimiento = WebDriverWait(self.context.mdriver, 30).until(
                            EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Número de operación"]/following-sibling::android.widget.TextView[1]'))
                        )
                        self.context.numeroMovimiento = self.get_data()[int(datos)-1][excelObjects.columnOperacion]
                        textNroMov = numeroMovimiento.get_attribute("text")
                        if self.context.numeroMovimiento == textNroMov:
                            print("Se valida numero de movimiento")
                            generateWord.send_text(f"Se selecciona el movimiento {self.context.numeroMovimiento}")
                            img_name = generateWord.add_image_to_word(self.context.mdriver)
                            self.context.nameImg.append(img_name)
                            return "True"
                        else:
                            print(f"No coincide el numero de movimiento \nEncontrado:{textNroMov}\nBuscado:{self.context.numeroMovimiento}")
                            botonAtras=self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@content-desc="icon_back"]')
                            botonAtras.click()
                            movimientos = WebDriverWait(self.context.mdriver, 30).until(
                                EC.presence_of_all_elements_located((AppiumBy.XPATH, '//android.view.View[android.view.View[@content-desc="circulo"]]'))
                            )
                    except StaleElementReferenceException:
                        print(f"Elemento obsoleto en el movimiento {i + 1}, volviendo a intentar")
                        movimientos = WebDriverWait(self.context.mdriver, 30).until(
                            EC.presence_of_all_elements_located((AppiumBy.XPATH, '//android.view.View[android.view.View[@content-desc="circulo"]]'))
                        )
                scrollMobile(self.context.mdriver)
                scrollMobile(self.context.mdriver)
            print("Error")
            raise Exception("No se encontró el movimiento buscado")
       
        except NoSuchElementException:
            print("[Error] No se encontro el movimiento a escoger NoSuchElementException")
            generateWord.send_text("[Error] No se encontro la cuenta a escoger")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except Exception as e:
            print(f"Error inesperado {str(e)}")
            generateWord.send_text(f"Error inesperado {str(e)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Error inesperado {str(e)}")
        
    def seleccionar_movimiento_alias(self):
        try:
            i=0
            while(i<3):
                try:
                    lbl_movimiento_alias=WebDriverWait(self.context.mdriver, 10).until(
                            EC.presence_of_element_located((AppiumBy.XPATH, f'//android.widget.TextView[contains(@text,"{self.context.aliasMov}")]'))
                    )
                    generateWord.send_text(f"Se encontró el movimiento con el alias {self.context.aliasMov}")
                    img_name = generateWord.add_image_to_word(self.context.mdriver)
                    self.context.nameImg.append(img_name)
                    lbl_movimiento_alias.click()
                    return
                except TimeoutException:
                    print("No se encontro el movimiento con el alias")
                    scrollMobile(self.context.mdriver)
                    i=i+1
            generateWord.send_text(f"[Error] No se encontró el movimiento con el alias {self.context.aliasMov}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontró el movimiento con el alias")
        except TimeoutException:
            generateWord.send_text("[Error] No se visualiza el listado de los movimientos")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se visualiza el listado de los movimientos")
        except Exception as e:
            print(f"No se encontro el movimiento {e}")
            generateWord.send_text("[Error] No se encontro el movimiento a escoger Exception")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontro el movimiento a escoger")
    
    def validacion_detalle_cuenta(self):
        try:
            objeto="Validacion texto CCI"
            cci_cuenta = WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"N° de cuenta interbancaria")]/following-sibling::android.widget.TextView[1]')) 
            )

            objeto="Validacion texto Saldo disponible"
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Saldo disponible"]')) 
            )
            
            objeto="Validacion texto Saldo contable"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Saldo contable"]')
            

            saldo_disponible = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Saldo disponible"]/following-sibling::android.widget.TextView[2]')
            saldo_contable = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Saldo contable"]/following-sibling::android.widget.TextView[2]')

            generateWord.send_text(f"Se valida el detalle de la cuenta - CCI:{str(cci_cuenta.text)}")
            generateWord.send_text(f"Se valida saldo disponible: {str(saldo_disponible.text)}")
            generateWord.send_text(f"Se valida saldo contable: {str(saldo_contable.text)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")
        except TimeoutException:
            generateWord.send_text("[Error] Error al realizar la validación del detalle de la cuenta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("[Error] Error al realizar la validación del detalle de la cuenta")
            raise AssertionError("[Error] Error al realizar la validación del detalle de la cuenta")    
        
    def boton_compartir_cuenta(self):
        try:
            btn_compartir = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.ImageView[@resource-id="detailconsultsavingscreen_item_click_share_account"] | //android.widget.ImageView[@resource-id="detailconsultctsscreen_item_click_share_account"] | // android.widget.ImageView[@resource-id="detailconsultdpfscreen_item_click_share_account"] | // android.widget.ImageView[@resource-id="detailconsultcheckingscreen_item_click_share_account"]')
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
    

    def validacion_cuenta_ahorro_facil(self):
        try:
            i=0
            while(i<10):
                
                lbl_alias_cuenta = WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ScrollView/android.view.View[1]/android.widget.TextView[1]')) 
                )
                text_nombre_cuenta = lbl_alias_cuenta.text
                print(f"Intento {i} de validacion de cuenta {text_nombre_cuenta}")
                if(text_nombre_cuenta=="Ahorro Fácil (Soles)"):
                    generateWord.send_text(f"Se valida que la cuenta es Ahorro Facil (Soles)")
                    img_name = generateWord.add_image_to_word(self.context.mdriver)
                    self.context.nameImg.append(img_name)
                    return
                i=i+1
                time.sleep(1)
            generateWord.send_text(f"[Error] La cuenta escogida no es una cuenta Ahorro Facil (Soles)")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] La cuenta escogida no es una cuenta Ahorro Facil (Soles)") 
        except TimeoutException:
            print("[Error] No se pudo encontrar el elemento del nombre de la cuenta")
            generateWord.send_text("[Error] No se pudo encontrar el elemento del nombre de la cuenta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se pudo encontrar el elemento del nombre de la cuenta") 
        
    def validacion_no_exista_mas_opciones(self):
        try:
            for _ in range(5):
                scrollMobile(self.context.mdriver)

            WebDriverWait(self.context.mdriver, 3).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Más opciones"]')) 
            )
            generateWord.send_text("[Error] Aparecio el boton más opciones cuando se esperaba que no apareciera")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Aparecio el boton más opciones cuando se esperaba que no apareciera")
        except TimeoutException:
            generateWord.send_text("Se valida que no se puede cancelar la cuenta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("Se valida que no se puede cancelar la cuenta") 

    def validacion_modal_cuenta_no_puede_ser_cancelada(self):
        try:
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Esta cuenta no puede ser cancelada"]')) 
            )

            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[contains(@text,"Para cancelar tu cuenta, el saldo debe ser")]')
            
            generateWord.send_text(f"Se valida el modal que tu cuenta no puede ser cancelada por el saldo")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except NoSuchElementException:
            generateWord.send_text("[Error] Error al realizar la validación del detalle de la cuenta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("[Error] Error al realizar la validación del detalle de la cuenta")
            raise AssertionError("[Error] Error al realizar la validación del detalle de la cuenta")        
        except TimeoutException:
            generateWord.send_text("[Error] Error al realizar la validación del detalle de la cuenta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("[Error] Error al realizar la validación del detalle de la cuenta")
            raise AssertionError("[Error] Error al realizar la validación del detalle de la cuenta")
        except Exception as e:
            generateWord.send_text(f"[Error] Ocurrio un error inesperado {e}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print(f"[Error] Ocurrio un error inesperado {e}")
            raise AssertionError(f"[Error] Ocurrio un error inesperado {e}")       
    
    def boton_entiendo(self):
        try:
            btn_entiendo=self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Entiendo"]')
            btn_entiendo.click()
        except NoSuchElementException:
            generateWord.send_text("[Error] Error al realizar al encontrar el boton entiendo")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("[Error] Error al realizar al encontrar el boton entiendo")
            raise AssertionError("[Error] Error al realizar al encontrar el boton entiendo")        
        
    def mensaje_sin_movimientos(self, CTS="False"):

        try:
            #Se valida el cuadro contenedor
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="movimientos vacios"]')) 
            )
            
            if (CTS == "CTS"):
                #Se valida el mensaje en CTS
                self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Aquí verás tus movimientos."]')
            else:
                #Se valida el mensaje en Ahorro/Corriente
                self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Realiza una transferencia o pago usando esta cuenta y verás los movimientos aquí."]')


            generateWord.send_text(f"Se valida el mensaje sin movimiento para cuenta Ahorro/Corriente")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)    

        except TimeoutException:
            generateWord.send_text("[Error] Error no se visualiza el mensaje para cuenta sin movimientos")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("[Error] Error no se visualiza el mensaje para cuenta sin movimientos")
        except NoSuchElementException:
            generateWord.send_text("[Error] Error no se visualiza el mensaje para cuenta sin movimientos")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("[Error] Error al realizar al encontrar el mensaje para cuenta sin movimientos")
            raise AssertionError("[Error] Error al realizar al encontrar el mensaje para cuenta sin movimientos")     
        

    def validacion_detalle_cuenta_DPF(self):
        try:
            objeto="Validacion texto Monto depositado"
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Monto depositado"]')) 
            )
            objeto="Validacion texto interes a ganar"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Interés a ganar"]')
            objeto="Validacion texto el plaz termina en"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="El plazo termina el"]')

            monto_depositado = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Monto depositado"]/following-sibling::android.widget.TextView[1]')
            interes = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Interés a ganar"]/following-sibling::android.widget.TextView[1]')
            plazo = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="El plazo termina el"]/following-sibling::android.widget.TextView[1]')

            generateWord.send_text(f"Se valida monto depositado: {str(monto_depositado.text)}")
            generateWord.send_text(f"Se valida interes a ganar: {str(interes.text)}")
            generateWord.send_text(f"Se valida plazo termina en: {str(plazo.text)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except NoSuchElementException:
            print(f"[Error] Se encontro un error en {objeto}")
            generateWord.send_text(f"[Error] Se encontro un error en {objeto}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Se encontro un error en {objeto}")
        except TimeoutException:
            generateWord.send_text("[Error] Error al realizar la validación del detalle de la cuenta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("[Error] Error al realizar la validación del detalle de la cuenta")
            raise AssertionError("[Error] Error al realizar la validación del detalle de la cuenta") 
        
    def tap_mas_informacion(self):
        try:

            btn_mas_informacion = WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Más información"]')) 
            )

            btn_mas_informacion.click()
        except NoSuchElementException:
            generateWord.send_text("[Error] Error al realizar tap en mas informacion")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("[Error] Error al realizar tap en mas informacion")
            raise AssertionError("[Error] Error al realizar tap en mas informacion") 
        except TimeoutException:
            generateWord.send_text("[Error] Error al realizar tap en mas informacion")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("[Error] Error al realizar tap en mas informacion")
            raise AssertionError("[Error] Error al realizar tap en mas informacion") 
        
    def tap_menos_informacion(self):
        try:

            btn_menos_informacion = WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Menos información"]')) 
            )

            btn_menos_informacion.click()

        except NoSuchElementException:
            generateWord.send_text("[Error] Error al realizar tap en menos informacion")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("[Error] Error al realizar tap en menos informacion")
            raise AssertionError("[Error] Error al realizar tap en menos informacion") 
        except TimeoutException:
            generateWord.send_text("[Error] Error al realizar tap en menos informacion")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("[Error] Error al realizar tap en menos informacion")
            raise AssertionError("[Error] Error al realizar tap en menos informacion") 
        
    def validar_mas_informacion(self):
        try:
            objeto="Validacion texto tasa de interes (TREA)"
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Tasa de interés (TREA)"]')) 
            )
            objeto="Validacion texto plazo en dias"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@resource-id="idTextPrimary" and @text="Plazo"]')
            objeto="Validacion texto se abrio el"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Se abrió el"]')
            objeto="Validacion texto descripcion DPF"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="El monto depositado y el interés ganado se depositarán en tu cuenta de ahorros al terminar el plazo."]')

            tasa_TREA = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Tasa de interés (TREA)"]/following-sibling::android.widget.TextView[3]')
            plazo_dias = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Plazo"]/following-sibling::android.widget.TextView[3]')
            abrio_el = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Se abrió el"]/following-sibling::android.widget.TextView[3]')

            generateWord.send_text(f"Se valida tasa de interes (TREA): {str(tasa_TREA.text)}")
            generateWord.send_text(f"Se valida plazo: {str(plazo_dias.text)}")
            generateWord.send_text(f"Se valida Se abrio el: {str(abrio_el.text)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except NoSuchElementException:
            print(f"[Error] Se encontro un error en {objeto}")
            generateWord.send_text(f"[Error] Se encontro un error en {objeto}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Se encontro un error en {objeto}")
        except TimeoutException:
            generateWord.send_text("[Error] Error al realizar la validación del detalle de la cuenta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("[Error] Error al realizar la validación del detalle de la cuenta")
            raise AssertionError("[Error] Error al realizar la validación del detalle de la cuenta") 
        
    
    def validacion_detalle_cuenta_CTS(self):
        try:
            objeto="Validacion texto Saldo disponible"
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Saldo disponible"]')) 
            )
            objeto="Validacion texto Saldo contable"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Saldo contable"]')
            objeto="Validacion texto tasa de interes"
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Tasa de interés"]')

            saldo_disponible = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Saldo disponible"]/following-sibling::android.widget.TextView[3]')
            saldo_contable = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Saldo contable"]/following-sibling::android.widget.TextView[3]')
            tasa_interes = self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Tasa de interés"]/following-sibling::android.widget.TextView[3]')

            generateWord.send_text(f"Se valida saldo disponible: {str(saldo_disponible.text)}")
            generateWord.send_text(f"Se valida saldo contable: {str(saldo_contable.text)}")
            generateWord.send_text(f"Se valida tasa interes: {str(tasa_interes.text)}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except NoSuchElementException:
            print(f"[Error] Se encontro un error en {objeto}")
            generateWord.send_text(f"[Error] Se encontro un error en {objeto}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Se encontro un error en {objeto}")
        except TimeoutException:
            generateWord.send_text("[Error] Error al realizar la validación del detalle de la cuenta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("[Error] Error al realizar la validación del detalle de la cuenta")
            raise AssertionError("[Error] Error al realizar la validación del detalle de la cuenta") 


    def validacion_mis_movimientos(self):
        try:
            objeto="Validacion texto mis ultimos movimientos"
            WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Mis últimos movimientos")]')) 
            )
            scrollMobile(self.context.mdriver)
            objeto="Validacion seccion mis movimientos"
            WebDriverWait(self.context.mdriver, 30).until(
                    EC.presence_of_all_elements_located((AppiumBy.XPATH, '//android.view.View[android.view.View[@content-desc="circulo"]]'))
            )

            generateWord.send_text(f"Se valida lista de movimientos")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except NoSuchElementException:
            print(f"[Error] Se encontro un error en {objeto}")
            generateWord.send_text(f"[Error] Se encontro un error en {objeto}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"[Error] Se encontro un error en {objeto}")
        except TimeoutException:
            generateWord.send_text("[Error] Error al realizar la validación del detalle de la cuenta")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            print("[Error] Error al realizar la validación del detalle de la cuenta")
            raise AssertionError("[Error] Error al realizar la validación del detalle de la cuenta")