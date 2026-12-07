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
from src.test.library.util_mobile import *

class BASE_PAGE:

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
        BASE_PAGE.screenshot_counter += 1
    
    def get_data(self):
        return data(self.context.excel,self.context.hoja)

    def lecturaexcel(self, datos):
        ejecucion = self.get_data()[int(datos)-1][excelObjects.columnEjecucion]
        self.context.nameEscenario = f"{self.get_data()[int(datos)-1][excelObjects.columnEscenario]}-{datos}"
        return ejecucion

    def inicializarWord(self, datos):
        nombre = None
        correo = self.get_data()[int(datos)-1][excelObjects.columnCorreo]
        password = self.get_data()[int(datos)-1][excelObjects.columnPassword]
        generateWord.generate_word_from_table(nombre,correo,password)
    
    def click_omitir_tutorial(self, Happy="False"):
        try:
            #instancia una variable que me indique si se encontrara o no los elementos de la prelacion
            self.context.flag_skip = "False"
           
            btn_omitir = WebDriverWait(self.context.mdriver, 25).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Omitir"] | //android.widget.TextView[@resource-id="idTextPrimary" and @text="Si, ese es mi correo"] | //android.widget.TextView[@resource-id="idTextPrimary" and @text="Lo haré después"]'))
            )
            #En caso sea omitir que realice el flujo correspondiente
            #En caso no sea seguira su flujo, ya existe una funcion que valida la siguiente parte de la prelacion
            if btn_omitir.text == "Omitir":
                if Happy.lower()=="validar":
                    try:
                        WebDriverWait(self.context.mdriver, 10).until(
                            EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Ten el control de tus gastos")]'))
                        )
                        generateWord.send_text("Se da tap a Omitir")
                        img_name = generateWord.add_image_to_word(self.context.mdriver)
                        self.context.nameImg.append(img_name)
                    except TimeoutException:
                        generateWord.send_text("No aparecion el texto paso 1 tutorial")
                        img_name = generateWord.add_image_to_word(self.context.mdriver)
                        self.context.nameImg.append(img_name)
                        raise AssertionError(f"No aparecion el texto paso 1 tutorial")
                btn_omitir.click()
            else:
                print("No aparecion boton omitir tutorial")  
        except NoSuchElementException:
            #En caso falle significa que no hay prelacion al menos tutorial y de con/sin correo por lo que indicaremos la variable skip en true
            self.context.flag_skip = "True"
            print("No se encontró el elemento necesario para realizar la verificación. validacionLogin()")
        except TimeoutException:
            self.context.flag_skip = "True"
            print("No aparecion boton omitir tutorial")    

    def click_Si__ese_es_mi_correo(self):
        try:
            #print (f'{self.context.flag_skip}')
            #Dado que skip sea false significa que hay algo para validar por lo que se realiza la validacion c/s correo
            #Caso contrario skipeara toda esta funcion
            if self.context.flag_skip == "False":
                btn_modal = WebDriverWait(self.context.mdriver, 15).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Si, ese es mi correo"] | //android.widget.TextView[@resource-id="idTextPrimary" and @text="Lo haré después"]')) 
                )
                if btn_modal.text == "Si, ese es mi correo": 
                    btn_si = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Si, ese es mi correo"]')
                    btn_si.click()
                    WebDriverWait(self.context.mdriver, 30).until(
                        EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Listo"]')) 
                    )
                    btn_listo = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Listo"]')
                    btn_listo.click()
                elif btn_modal.text == "Lo haré después":
                    btn_lo_hare_desoues = WebDriverWait(self.context.mdriver, 15).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Lo haré después"]')) 
                    )
                    btn_lo_hare_desoues.click() 
                           
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación. click_Si__ese_es_mi_correo()")
        except TimeoutException:
            print("No aparecion boton si ese es mi correo")

    def validacion_Login(self,logWord=True):
        try:
            #VALIDACION OBJETO: QUE HAGO?
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="que hago"]')) 
            )
            Log="Exito validacion objeto: Que hago?\n"
            #VALIDACION LOGO MIBANCO  
            WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="logoLogin"]')) 
            )
            Log+="Exito validacion objeto logo MiBanco\n"
            #VALIDACION TASA DE CAMBIO COMPRA
            WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Compra")]/following-sibling::android.widget.TextView[contains(@text, "US$: S/")][1]')) #
            )
            Log+="Exito validacion objeto tasa de cambio compra\n"
            #VALIDACION TASA DE CAMBIO VENTA
            WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Venta")]')) #/following-sibling::android.widget.TextView[contains(@text, "US$: S/")][1]
            )
            if logWord:
                generateWord.send_text("Se valida el correcto Login")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            Log+="Exito validacion objeto tasa de cambio venta\n"
        except NoSuchElementException:
                print(f"No se encontró el elemento necesario para realizar la verificación. validacion_pageModoConfirmacion() \n")     
        except TimeoutException:
            print("No se encontró el elemento necesario para realizar la verificación.validacion_Login()")
            generateWord.send_text("No realizó correctamente el login")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Encontro el objeto. validacion_Login()")
        except Exception as e:
            print(f"No se realizó correctamente el cambio de confirmacion")
            generateWord.send_text("No se realizó correctamente el cambio de confirmacion")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")

    def click_Opciones(self,logWord=True):
        try:
            WebDriverWait(self.context.mdriver, 90).until(
                EC.element_to_be_clickable((AppiumBy.XPATH, '//android.view.View[@content-desc="menu sandwitch"]'))
            )
            btn_menu = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@content-desc="menu sandwitch"]')
            btn_menu.click()
            time.sleep(1)
            if logWord:
                generateWord.send_text("Se da tap a Opciones")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación. click_Opciones()")

    def click_MiPerfil(self):
        try:
            btn_miperfil = WebDriverWait(self.context.mdriver, 30).until(
                EC.element_to_be_clickable((AppiumBy.XPATH, '//android.view.View[@resource-id="menuhamburguer_item_click_my_profile"]')) 
            )
            btn_miperfil.click()
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.click_MiPerfil()")

    
    def click_ModoConfirmacion(self):
        try:
            btn_modoconfirmacion = WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@resource-id="menuhamburguer_item_click_confirmation_method"]')) 
            )
            btn_modoconfirmacion.click()
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.click_ModoConfirmacion()")

    def click_cerrar_sesion(self,logWord=True):
        try:
            if logWord:
                generateWord.send_text("Se da tap a cerrar sesion")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
            btn_cerrar_sesion = WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@resource-id="menuhamburguer_item_click_close_session"]')) 
            )
            btn_cerrar_sesion.click()
            WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((By.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Ingresar"]')) 
            )
            if logWord:
                generateWord.send_text("Se Valida Redireccionamiento del boton Cerrar Sesion")
                img_name = generateWord.add_image_to_word(self.context.mdriver)
                self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.click_ModoConfirmacion()")

    def click_transferencias(self):
        try:
            btn_quitar = WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Transferencias"]')) 
            )
            btn_quitar.click()
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación. click_transferencias()")
    
    def click_pagos(self):
        try:
            btn_pagos = WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Pagos"]')) 
            )
            btn_pagos.click()
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación. click_transferencias()")

    def seleccionar_Cuenta(self,datos):
        try:
            for o in range(2):
                cuentas = WebDriverWait(self.context.mdriver, 30).until(
                    EC.presence_of_all_elements_located((AppiumBy.XPATH, '//android.view.View[@resource-id="consultscreen_card_click_select_account"]/android.view.View/android.view.View'))
                )
                print(f"Se captura Lista de Cuentas {o}")
                numeroDeCuentas=len(cuentas)
                for i in range(numeroDeCuentas):
                    try:
                        print(f"Ingresa al for cuentas {i}")
                        cuenta = cuentas[i]
                        cuenta.click()
                        print("Se da click a la primera cuenta")
                        WebDriverWait(self.context.mdriver, 40).until(
                            EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Saldo disponible" or @text="Monto depositado"]'))
                        )
                        time.sleep(5)
                        numeroCuenta = WebDriverWait(self.context.mdriver, 30).until(
                            EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"N° de cuenta:")]/following-sibling::android.widget.TextView[1]'))
                        )
                        self.context.nroCuentaData = self.get_data()[int(datos)-1][excelObjects.columnNroCuenta]
                        textNroCuenta = numeroCuenta.get_attribute("text")
                        print(f"numero de cuenta ingresada: {textNroCuenta}")
                        print(f"numero de cuenta buscada: {self.context.nroCuentaData}")
                        if self.context.nroCuentaData == textNroCuenta:
                            print("Se valida numero de cuenta")
                            generateWord.send_text(f"Se selecciona la cuenta {self.context.nroCuentaData}")
                            img_name = generateWord.add_image_to_word(self.context.mdriver)
                            self.context.nameImg.append(img_name)
                            return "True"
                        else:
                            print("No coincide el numero de cuenta")
                            botonAtras=self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@content-desc="icon_back"]')
                            botonAtras.click()
                            try:
                                btnCerrarDesembolso = WebDriverWait(self.context.mdriver, 10).until(
                                        EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="cerrar"]')) 
                                    )
                                btnCerrarDesembolso.click()
                            except TimeoutException:
                                print("No Cuenta con banner de desembolo")
                            if o==1:
                                for p in range(5):
                                    scrollMobile(self.context.mdriver)
                            cuentas = WebDriverWait(self.context.mdriver, 30).until(
                                EC.presence_of_all_elements_located((AppiumBy.XPATH, '//android.view.View[@resource-id="consultscreen_card_click_select_account"]/android.view.View/android.view.View'))
                            )
                    except StaleElementReferenceException:
                        print(f"Elemento obsoleto en la cuenta {i + 1}, volviendo a intentar")
                        cuentas = WebDriverWait(self.context.mdriver, 30).until(
                            EC.presence_of_all_elements_located((AppiumBy.XPATH, '//android.view.View[@resource-id="consultscreen_card_click_select_account"]/android.view.View/android.view.View'))
                        )
                for p in range(5):
                    scrollMobile(self.context.mdriver)
            print("Error")
            raise Exception("No se encontró la cuenta a cancelar")
       
        except NoSuchElementException:
            print("No se encontro la cuenta a escoger NoSuchElementException")
            generateWord.send_text("No se encontro la cuenta a escoger")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except Exception as e:
            print(f"No se encontro la cuenta {e}")
            generateWord.send_text("No se encontro la cuenta a escoger Exception")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("No se encontro la cuenta a escoger")

    def seleccionar_cuenta_por_nombre(self,datos):
        try:
            self.context.nombreCuenta = self.get_data()[int(datos)-1][excelObjects.columnAliasCuenta]
            for _ in range(3):
                
                if hasattr(self.context,'saldoCuenta'):
                    scroll_until_element_visible(self.context.mdriver,(AppiumBy.XPATH,f'//android.view.View[android.widget.TextView[@text="{self.context.nombreCuenta}"] and android.widget.TextView[@text="{self.context.saldoCuenta}"]]'))
                    scroll_until_element_not_visible(self.context.mdriver,(AppiumBy.XPATH,f'//android.view.View[android.widget.TextView[@text="{self.context.nombreCuenta}"] and android.widget.TextView[@text="{self.context.saldoCuenta}"]]'))
                    
                    cuenta = scroll_until_element_visible(self.context.mdriver,(AppiumBy.XPATH,f'//android.widget.TextView[@text="{self.context.nombreCuenta}"]'))
                    saldoCuenta=self.context.mdriver.find_element(AppiumBy.XPATH,f'//android.widget.TextView[@text="{self.context.nombreCuenta}"]/following-sibling::android.widget.TextView[1]')
                    self.context.saldoCuenta=saldoCuenta.get_attribute("text")
                else:
                    cuenta = scroll_until_element_visible(self.context.mdriver,(AppiumBy.XPATH,f'//android.widget.TextView[@text="{self.context.nombreCuenta}"]'))
                    saldoCuenta=self.context.mdriver.find_element(AppiumBy.XPATH,f'//android.widget.TextView[@text="{self.context.nombreCuenta}"]/following-sibling::android.widget.TextView[1]')
                    self.context.saldoCuenta=saldoCuenta.get_attribute("text")
                cuenta.click()
                WebDriverWait(self.context.mdriver, 20).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Saldo disponible" or @text="Monto depositado"]'))
                )
                time.sleep(5)
                numeroCuenta = WebDriverWait(self.context.mdriver, 30).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"N° de cuenta:")]/following-sibling::android.widget.TextView[1]'))
                )
                self.context.nroCuentaData = self.get_data()[int(datos)-1][excelObjects.columnNroCuenta]
                textNroCuenta = numeroCuenta.get_attribute("text")
                print(f"numero de cuenta ingresada: {textNroCuenta}")
                print(f"numero de cuenta buscada: {self.context.nroCuentaData}")
                if self.context.nroCuentaData == textNroCuenta:
                    print("Se valida numero de cuenta")
                    generateWord.send_text(f"Se selecciona la cuenta {self.context.nroCuentaData}")
                    img_name = generateWord.add_image_to_word(self.context.mdriver)
                    self.context.nameImg.append(img_name)
                    return "True"
                else:
                    print("No coincide el numero de cuenta")
                    botonAtras=self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@content-desc="icon_back"]')
                    botonAtras.click()
                    try:
                        btnCerrarDesembolso = WebDriverWait(self.context.mdriver, 5).until(
                                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="cerrar"]')) 
                            )
                        btnCerrarDesembolso.click()
                    except TimeoutException:
                        print("No Cuenta con banner de desembolo")

        except AssertionError:
            print(f"[ERROR] No se encontró ninguna cuenta con ese nombre {self.context.nombreCuenta}")
            generateWord.send_text(f"[ERROR] No se encontró ninguna cuenta con ese nombre {self.context.nombreCuenta}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise Exception
        
    def seleccionar_cuenta_por_nombre_saldo(self):
        try:
            botonAtras=self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@content-desc="icon_back"]')
            botonAtras.click()
            time.sleep(5)
            cuenta = scroll_until_element_visible(self.context.mdriver,(AppiumBy.XPATH,f'//android.view.View[android.widget.TextView[@text="{self.context.nombreCuenta}"] and android.widget.TextView[@text="{self.context.saldoCuenta}"]]'))
            generateWord.send_text(f"Se visualiza la cuenta en pantalla consultas {self.context.nombreCuenta}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            # cuenta.click()
            # WebDriverWait(self.context.mdriver, 15).until(
            #     EC.presence_of_element_located((AppiumBy.XPATH, f'//android.widget.TextView[contains(@text,"{self.context.nroCuentaData}")]')) 
            # )

            # generateWord.send_text(f"Se visualiza la cuenta {self.context.nombreCuenta}")
            # img_name = generateWord.add_image_to_word(self.context.mdriver)
            # self.context.nameImg.append(img_name)

        except AssertionError:
            print(f"[ERROR] No se encontró ninguna cuenta con ese nombre {self.context.nombreCuenta}")
            generateWord.send_text(f"[ERROR] No se encontró ninguna cuenta con ese nombre {self.context.nombreCuenta}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise Exception

    def cerrarBannerDesembolso(self):
        try:
            btnCerrarDesembolso = WebDriverWait(self.context.mdriver, 5).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="cerrar"]')) 
                )
            btnCerrarDesembolso.click()
        except TimeoutException:
            print("No hay banner de desembolso")

    def validar_BannerDesembolso(self):
        try:
            WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Desembolsa en 3 pasos") or contains(@text,"Termina de desembolsar tu préstamo")]'))
            )
            generateWord.send_text("Se valida banner de desembolso")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            WebDriverWait(self.context.mdriver, 5).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="cerrar"]'))
            )
            generateWord.send_text("Se valida banner de desembolso minimizado")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            generateWord.send_text("[Error] No se encontró el banner de desembolso")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontró el banner de desembolso")

    def validar_BannerDesembolsoEAT(self):
        try:
            WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Desembolsa en 3 pasos")]')) 
            )
            generateWord.send_text("Se valida banner de desembolso EAT")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            generateWord.send_text("[Error] No se encontró el banner de desembolso EAT")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontró el banner de desembolso EAT")
        
    def click_banner_desembolsoEAT(self):
        try:
            btnbannerDesembolso = WebDriverWait(self.context.mdriver, 15).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@resource-id="hometutorialscreen_popupurpi_item_image_click_expand_urpi_banner"]')) 
                )
            btnbannerDesembolso.click()
        except TimeoutException:
            print("No hay banner de desembolso")

    def validar_BannerDesembolsoURPI(self):
        try:
            WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Termina de desembolsar tu préstamo")]')) 
            )
            generateWord.send_text("Se valida banner de desembolso Corto - URPI")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            generateWord.send_text("[Error] No se encontró el banner de desembolso Corto - URPI")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontró el banner de desembolso Corto - URPI")


    def validar_listado_cuentas(self):
        try:
            WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@resource-id="consultscreen_card_click_select_account"]/android.view.View/android.view.View/android.widget.TextView[@text="Saldo disponible"]')) 
            )
            generateWord.send_text("Se visualiza el listado de las cuentas")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            generateWord.send_text("[Error] No se visualiza el listado de las cuentas")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se visualiza el listado de las cuentas")
    
    def seleccionar_cuenta_por_alias(self):
        try:
            time.sleep(5)
            WebDriverWait(self.context.mdriver, 20).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@resource-id="consultscreen_card_click_select_account"]/android.view.View/android.view.View/android.widget.TextView[@text="Saldo disponible"]')) 
            )
            i=0
            while(i<3):
                try:
                    cuenta_alias=WebDriverWait(self.context.mdriver, 5).until(
                    EC.presence_of_element_located((AppiumBy.XPATH, f'//android.widget.TextView[@text="{self.context.aliasCuenta}"]')) #
                    )
                    generateWord.send_text(f"Se encontró la cuenta con el alias {self.context.aliasCuenta}")
                    img_name = generateWord.add_image_to_word(self.context.mdriver)
                    self.context.nameImg.append(img_name)
                    cuenta_alias.click()
                    time.sleep(5)
                    return
                except TimeoutException:
                    print("No se encontro la cuenta con el alias")
                    scrollMobile(self.context.mdriver)
                    i=i+1
            generateWord.send_text(f"[Error] No se encontró la cuenta con el alias {self.context.aliasCuenta}")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontró la cuenta con el alias")
        except TimeoutException:
            generateWord.send_text("[Error] No se visualiza el listado de las cuentas")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se visualiza el listado de las cuentas")

            

    ##TUTORIAL
    def tutorial_paso1(self):
        try:
            #IMAGEN DE LA MUÑECA
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@content-desc="image dialog"]')) 
            )

            #PASO 1 de 5
            WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="1 de 5"]')) 
            )

            #TEXTO DEL PASO 1 
            WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Ten el control de tus gastos y movimientos. ¡Ya no necesitas ir al banco!"]')) 
            )
            generateWord.send_text("Se visualiza el paso 1 del tutorial")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

            boton_siguiente = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@resource-id="hometutorialscreen_dialogonboarding_button_next"]')
            boton_siguiente.click()           
        except TimeoutException:
            generateWord.send_text("[Error] Error al validar el contenido del tutorial")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al validar el contenido del tutorial")
        except NoSuchElementException:
            generateWord.send_text("[Error] Error al detectar el boton siguiente")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al detectar el boton siguiente")
        
    def tutorial_paso2(self):
        try:
            #IMAGEN DE LA MUÑECA
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@content-desc="image dialog"]')) 
            )

            #PASO 2 de 5
            WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="2 de 5"]')) 
            )

            #TEXTO DEL PASO 2 
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Transfiera dinero a quien quieras solo con su número de cuenta. ¡Y sin salir de tu casa o negocio!"]')) 
            )
            generateWord.send_text("Se visualiza el paso 2 del tutorial")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

            boton_siguiente = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@resource-id="hometutorialscreen_dialogonboarding_button_next"]')
            boton_siguiente.click()           
        except TimeoutException:
            generateWord.send_text("[Error] Error al validar el contenido del tutorial")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al validar el contenido del tutorial")
        except NoSuchElementException:
            generateWord.send_text("[Error] Error al detectar el boton siguiente")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al detectar el boton siguiente")
    
    def tutorial_paso3(self):
        try:
            #IMAGEN DE LA MUÑECA
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@content-desc="image dialog"]')) 
            )

            #PASO 3 de 5
            WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="3 de 5"]')) 
            )

            #TEXTO DEL PASO 3
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Paga préstamos o servicios aquí. ¡Ya no tienes que hacer colas para pagar!"]')) 
            )
            generateWord.send_text("Se visualiza el paso 3 del tutorial")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

            boton_siguiente = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@resource-id="hometutorialscreen_dialogonboarding_button_next"]')
            boton_siguiente.click()           
        except TimeoutException:
            generateWord.send_text("[Error] Error al validar el contenido del tutorial")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al validar el contenido del tutorial")
        except NoSuchElementException:
            generateWord.send_text("[Error] Error al detectar el boton siguiente")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al detectar el boton siguiente")
    
    def tutorial_paso4(self):
        try:
            #IMAGEN DE LA MUÑECA
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@content-desc="image dialog"]')) 
            )

            #PASO 4 de 5
            WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="4 de 5"]')) 
            )

            #TEXTO DEL PASO 4
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Si solicitas un préstamo, lo verás aquí. ¿Sabías que tenemos una súper tasa por desembolsarlo en la App?"]')) 
            )
            generateWord.send_text("Se visualiza el paso 4 del tutorial")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

            boton_siguiente = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@resource-id="hometutorialscreen_dialogonboarding_button_next"]')
            boton_siguiente.click()           
        except TimeoutException:
            generateWord.send_text("[Error] Error al validar el contenido del tutorial")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al validar el contenido del tutorial")
        except NoSuchElementException:
            generateWord.send_text("[Error] Error al detectar el boton siguiente")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al detectar el boton siguiente")
    
    def tutorial_paso5(self):
        try:
            #IMAGEN DE LA MUÑECA
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.view.View[@content-desc="image dialog"]')) 
            )

            #PASO 5 de 5
            WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="5 de 5"]')) 
            )

            #TEXTO DEL PASO 5
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Y si quieres ganar dinero mientras ahorras, abrir una cuenta, comprar un seguro y más, lo tenemos Para ti."]')) 
            )
            generateWord.send_text("Se visualiza el paso 5 del tutorial")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

            boton_terminar = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.view.View[@resource-id="hometutorialscreen_dialogonboarding_button_next"]')
            boton_terminar.click()           
        except TimeoutException:
            generateWord.send_text("[Error] Error al validar el contenido del tutorial")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al validar el contenido del tutorial")
        except NoSuchElementException:
            generateWord.send_text("[Error] Error al detectar el boton siguiente")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al detectar el boton siguiente")
    
    def validacion_confirmacion_correo(self):
        try:
            #IMAGEN DEL CHICO CON CORREO
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="hombre con sobre"]')) 
            )

            #TEXTO DE CONFIRMACION DE CORREO
            WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Quisiéramos saber si tu correo electrónico sigue siendo"]')) 
            )

            generateWord.send_text("Se visualiza modal de confirmacion de Correo")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

            btn_si = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Si, ese es mi correo"]')
            btn_si.click()
            
        except TimeoutException:
            generateWord.send_text("[Error] Error al validar el contenido de la confirmacion de correo")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al validar el contenido de la confirmacion de correo")
        except NoSuchElementException:
            generateWord.send_text("[Error] Error al detectar el boton si, ese es mi correo")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al detectar el boton si, ese es mi correo")
    
    def validacion_agregar_correo(self):
        try:
            #IMAGEN DEL CHICO CON CORREO
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="hombre con sobre"]')) 
            )

            #TEXTO DE AGREGAR CORREO
            WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Para realizar tus operaciones en MiBanco agrega tu correo electrónico")]')) 
            )

            generateWord.send_text("Se visualiza modal de confirmacion para agregar Correo")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

            # btn_despues = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Lo haré después"]')
            # btn_despues.click()
            
        except TimeoutException:
            generateWord.send_text("[Error] Error al validar el contenido de la confirmarcion agregar correo")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al validar el contenido de la confirmacion agregar correo")
        except NoSuchElementException:
            generateWord.send_text("[Error] Error al detectar el boton Lo haré después")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al detectar el boton Lo haré después")


    def click_lo_hare_despues(self):
        try:

            btn_despues = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Lo haré después"]')
            btn_despues.click()
            
            generateWord.send_text("Se da click en lo hare despues")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            generateWord.send_text("[Error] Error al validar el contenido de la confirmarcion agregar correo")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al validar el contenido de la confirmacion agregar correo")
        except NoSuchElementException:
            generateWord.send_text("[Error] Error al detectar el boton Lo haré después")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al detectar el boton Lo haré después")

    def click_quiero_agregar_correo(self):
        try:

            btn_agregar_correo = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Lo haré después"]')
            btn_agregar_correo.click()
            
            generateWord.send_text("Se da click en quiero agregar mi correo")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)

        except TimeoutException:
            generateWord.send_text("[Error] Error al validar el contenido de la confirmarcion agregar correo")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al validar el contenido de la confirmacion agregar correo")
        except NoSuchElementException:
            generateWord.send_text("[Error] Error al detectar el boton Lo haré después")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al detectar el boton Lo haré después")

    def validacion_gracias_por_confirmar(self):
        try:
            #GRACIAS POR CONFIRMARLO
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="¡Gracias por confirmarlo!"]')) 
            )
            #TEXTO DE GRACIAS POR CONFIRMARLO
            WebDriverWait(self.context.mdriver, 5).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="Recuerda siempre tener actualizada tu información registrada en Mibanco"]')) 
            )

            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            btn_listo = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@resource-id="idTextPrimary" and @text="Listo"]')
            btn_listo.click()
        except TimeoutException:
            generateWord.send_text("[Error] Error al validar el contenido de gracias por confirmarlo")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al validar el contenido de gracias por confirmarlo")
        except NoSuchElementException:
            generateWord.send_text("[Error] Error al detectar el boton listo")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al detectar el boton listo")
    
    def click_hazlo_aqui(self):
        try:
            stc_activar_token = self.context.mdriver.find_element(AppiumBy.XPATH, '//android.widget.TextView[@text="Hazlo aquí"]')
            stc_activar_token.click()
            generateWord.send_text("Se inicia el flujo de activacion de token digital")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except NoSuchElementException:
            print("No se encontró el elemento necesario para realizar la verificación.")  

       
    def mensaje_sin_cuentas(self):
        try:
            #Texto ¡Ya no necesitas salir de tu negocio!
            WebDriverWait(self.context.mdriver, 10).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[@text="¡Ya no necesitas salir de tu negocio!"]')) 
            )
            #Texto Abre una cuenta aquí y podrás ....
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Abre una cuenta aquí y podrás hacer transferencias y pagar tus préstamos usando la App."]')
            #Boton abre tu cuenta
            self.context.mdriver.find_element(AppiumBy.XPATH,'//android.widget.TextView[@text="Abre tu cuenta"]')
            
            generateWord.send_text("Se valida mensaje para cliente sin cuentas")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
        except TimeoutException:
            generateWord.send_text("[Error] Error al validar mensaje para cliente sin cuentas")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] Error al validar mensaje para cliente sin cuentas")
        except NoSuchElementException:
            generateWord.send_text("[Error] No se encontró el elemento necesario para realizar la verificación.")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("[Error] No se encontró el elemento necesario para realizar la verificación.")
        
    def validacion_pantalla_consultas(self):
        try:
            #VALIDACION OBJETO: QUE HAGO?
            WebDriverWait(self.context.mdriver, 15).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="que hago"]')) 
            )
            Log="Exito validacion objeto: Que hago?\n"
            #VALIDACION LOGO MIBANCO  
            WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.ImageView[@content-desc="logoLogin"]')) 
            )
            Log+="Exito validacion objeto logo MiBanco\n"
            #VALIDACION TASA DE CAMBIO COMPRA
            WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Compra")]/following-sibling::android.widget.TextView[contains(@text, "US$: S/")][1]')) #
            )
            Log+="Exito validacion objeto tasa de cambio compra\n"
            #VALIDACION TASA DE CAMBIO VENTA
            WebDriverWait(self.context.mdriver, 30).until(
                EC.presence_of_element_located((AppiumBy.XPATH, '//android.widget.TextView[contains(@text,"Venta")]')) #/following-sibling::android.widget.TextView[contains(@text, "US$: S/")][1]
            )
            generateWord.send_text("Se valida la pantalla de consultas")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            Log+="Exito validacion objeto tasa de cambio venta\n"
        except NoSuchElementException:
            generateWord.send_text("No realizó correctamente la redireccion a pantalla de consultas")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Encontro el objeto. validacion_Login()")
        except TimeoutException:
            print("No se encontró el elemento necesario para realizar la validacion_pantalla_consulta")
            generateWord.send_text("No realizó correctamente la redireccion a pantalla de consultas")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError("Encontro el objeto. validacion_Login()")
        except Exception as e:
            print(f"No se realizó correctamente el cambio de confirmacion")
            generateWord.send_text("No se realizó correctamente el cambio de confirmacion")
            img_name = generateWord.add_image_to_word(self.context.mdriver)
            self.context.nameImg.append(img_name)
            raise AssertionError(f"Ocurrió un error inesperado: {str(e)}")