from behave import *
from src.test.pages.pages_appLogin import APP_LOGIN
from src.test.pages.pages_outlookOTP import OUTLOOK_OTP
from src.test.pages.pages_appBasePage import BASE_PAGE
from src.test.pages.pages_appOlvideMiClave2 import APP_OLVIDE2
from src.test.pages.pages_appModoDeConfirmacion import APP_MODO_CONFIRMACION
from src.test.pages.pages_appTransferenciasOtrasCuentas import APP_TRANSFERENCIASOTRASCUENTA
from src.test.pages.pages_appTransferenciasOtrasCuentas2 import APP_TRANSFERENCIASOTRASCUENTA2
from src.test.pages.pages_appTransferenciasOtrasCuentas3 import APP_TRANSFERENCIASOTRASCUENTA3
from src.test.pages.pages_appTransferenciasOtrosBancosCel import APP_TRANSFERENCIASOTROSBANCOSCEL
from src.test.pages.pages_appTransferenciasOtrosBancosCel2 import APP_TRANSFERENCIASOTROSBANCOSCEL2
from src.test.pages.pages_appTransferenciasOtrosBancosCel3 import APP_TRANSFERENCIASOTROSBANCOSCEL3
from src.test.pages.pages_appTransferenciasOtrosBancosCel4 import APP_TRANSFERENCIASOTROSBANCOSCEL4
from src.test.pages.pages_appBaseTransferencias import BASE_TRANSFERENCIAS
from src.test.pages.pages_appMiPerfil import APP_MIPERFIL
from src.test.pages.pages_appTransferenciasPropias2 import APP_TRANSFERENCIASPROPIAS2
import time
import src.test.library.word_generate as generateWord

@given('Usuario ingresa a la opcion de Transferencias y da tap en A otros bancos con Celular')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    context.pageBaseTransf = BASE_TRANSFERENCIAS(context)
    context.pageTransfCel = APP_TRANSFERENCIASOTROSBANCOSCEL(context)
    if context.ejecutar=="SI":
        context.pageBase.click_transferencias()
        context.pageBaseTransf.validacion_page_transferencias()
        context.pageBaseTransf.click_transferenciasOtrosBancosCelular(logWord=False)
        context.pageTransfCel.validacionAotrosBancosCelular()

@when('Usuario ingresa el numero de contacto "{datos}"')
def step_impl(context, datos):
    context.pageTransfCel = APP_TRANSFERENCIASOTROSBANCOSCEL(context)
    context.pageTransfCel2 = APP_TRANSFERENCIASOTROSBANCOSCEL2(context)
    context.pageTransfCel3 = APP_TRANSFERENCIASOTROSBANCOSCEL3(context)
    if context.ejecutar=="SI":
        context.pageTransfCel.click_busca_contacto()
        context.pageTransfCel.click_permitir_contacto()
        context.pageTransfCel.ingresar_contacto(datos)
        flagValidacion=False
        countTry=0
        while flagValidacion==False and countTry<3 : 
            print(f"[LOG] Intento {countTry} de busqueda de contacto")
            context.pageTransfCel.elegir_celular_a_transferir()
            flagValidacion = context.pageTransfCel2.validacion_paso2()
            print(f"[LOG] La variable flagValidacion es :{flagValidacion}")
            if flagValidacion==False:
                context.pageTransfCel3.click_aceptar_Ups()
                countTry+=1

        context.pageTransfCel2.validacion_carga_celular()

@when('Usuario ingresa el monto a transferir transferencias_cel "{datos}"')
def step_impl(context, datos):
    context.pageTransfCel = APP_TRANSFERENCIASOTROSBANCOSCEL(context)
    context.pageTransfCel2 = APP_TRANSFERENCIASOTROSBANCOSCEL2(context)
    context.pageTransferencias = APP_TRANSFERENCIASOTRASCUENTA(context)
    context.pageTransfCel3 = APP_TRANSFERENCIASOTROSBANCOSCEL3(context)
    if context.ejecutar=="SI":
        context.pageTransfCel2.ingresar_monto(datos)
        context.pageTransfCel2.click_opcion_transferir()
        context.pageTransfCel2.seleccionar_opcion_transferir()
        
        flagValidacion=False
        countTry=0
        while flagValidacion==False and countTry<10:   
            print(f"[LOG] Intento {countTry} de ingreso a paso 3")
            context.pageTransferencias.click_siguiente(logWord=False)
            flagValidacion = context.pageTransfCel3.validacion_paso_3()
            if flagValidacion==False:
                context.pageTransfCel3.click_aceptar_Ups()
                countTry+=1
        
        if flagValidacion==False:
            generateWord.send_text("[ERROR] No se pudo continuar al paso 3")
            img_name = generateWord.add_image_to_word(context.mdriver)
            context.nameImg.append(img_name)
            raise AssertionError("[ERROR] No se pudo continuar al paso 3")
        


@when('Usuario verifica informacion de la transferencias_cel "{datos}"')
def step_impl(context, datos):
    context.pageTransfCel3 = APP_TRANSFERENCIASOTROSBANCOSCEL3(context)
    if context.ejecutar=="SI":
        context.pageTransfCel3.verificacion_informacion(datos)

@when('Usuario acepta TyC de la transferencias_cel')
def step_impl(context):
    context.pageTransfCel3 = APP_TRANSFERENCIASOTROSBANCOSCEL3(context)
    if context.ejecutar=="SI":
        context.pageTransfCel3.rbtn_acepto_TYC()
        context.pageTransfCel3.click_btn_acepto_tyc()
        flagValidacion=False
        countTry=0
        while flagValidacion==False and countTry<15:
            context.pageTransfCel3.click_transferir(logWord=False)
            flagValidacion= context.pageTransfCel3.esperarPantallaOTP_TransfCel()
            if flagValidacion==False:
                context.pageTransfCel3.click_aceptar_Ups()
                countTry+=1

@then('Usuario valida la constancia de transferencia exitosa transferencias_cel "{datos}"')
def step_impl(context, datos):
    context.pageTransfCel3 = APP_TRANSFERENCIASOTROSBANCOSCEL3(context)
    context.pageTransfCel4 = APP_TRANSFERENCIASOTROSBANCOSCEL4(context)
    context.pageTransfOtrasCuentas3 = APP_TRANSFERENCIASOTRASCUENTA3(context)
    if context.ejecutar=="SI":
        context.pageTransfCel4.verificacion_constancia_transfCel_paso_4()
        context.pageTransfCel3.verificacion_informacion(datos)
        context.pageTransfCel4.guardar_numero_operacion()
        context.pageTransfOtrasCuentas3.boton_compartir_constancia()
        context.pageTransfCel4.click_terminar()

@then('Usuario valida constancia de transferencia a otros bancos con celular en el correo "{datos}"')
def step_impl(context, datos):
    context.pageOUTLOOK= OUTLOOK_OTP(context)
    if context.ejecutar=="SI":
        context.pageOUTLOOK.inicializar_driver_chrome()
        context.pageOUTLOOK.abrir_Outlook()
        context.pageOUTLOOK.input_email(datos)
        context.pageOUTLOOK.click_siguiente()
        context.pageOUTLOOK.input_password(datos)
        context.pageOUTLOOK.click_siguiente()
        context.pageOUTLOOK.refrescar_outlook()
        context.pageOUTLOOK.click_correo_transferencia_celular()
        context.pageOUTLOOK.validacion_constancia_transferencia_otras_bancos_cel()
        context.pageOUTLOOK.cerrarDriver()

@when('Usuario realiza "{cantidad}" transferencias de "{monto}" Cel "{datos}"')
def step_impl(context,cantidad,monto,datos):
    context.pageTransfCel = APP_TRANSFERENCIASOTROSBANCOSCEL(context)
    context.pageTransfCel2 = APP_TRANSFERENCIASOTROSBANCOSCEL2(context)
    context.pageTransfCel3 = APP_TRANSFERENCIASOTROSBANCOSCEL3(context)
    context.pageTransfCel4 = APP_TRANSFERENCIASOTROSBANCOSCEL4(context)
    context.pageBase = BASE_PAGE(context)
    context.pageBaseTransf = BASE_TRANSFERENCIAS(context)
    context.pageTransferencias = APP_TRANSFERENCIASOTRASCUENTA(context)
    context.pageTransfCel3 = APP_TRANSFERENCIASOTROSBANCOSCEL3(context)
    context.pageTransfCel4 = APP_TRANSFERENCIASOTROSBANCOSCEL4(context)
    context.pageTransfOtrasCuentas3 = APP_TRANSFERENCIASOTRASCUENTA3(context)
    context.pageOlvideClave2 = APP_OLVIDE2(context)
    context.pageConfirmacion = APP_MODO_CONFIRMACION(context)
    context.pageOUTLOOK = OUTLOOK_OTP(context)
    if context.ejecutar=="SI":
        context.pageBase.click_transferencias()
        for i in range(int(cantidad)):
            context.pageBaseTransf.validacion_page_transferencias(logWord=False)
            context.pageBaseTransf.click_transferenciasOtrosBancosCelular(logWord=False)
            context.pageTransfCel.validacionAotrosBancosCelular(logWord=False) 
            flag = context.pageTransferencias.click_seleccionarUnaCuentaOrigen(logWord=False)
            if flag==True:
                context.pageTransferencias.seleccionarCuenta(datos,logWord=False)
            context.pageTransfCel.click_busca_contacto(logWord=False)
            context.pageTransfCel.click_permitir_contacto(logWord=False)
            context.pageTransfCel.ingresar_contacto(datos)
 
            ##despues de ingresar contacto, intenta hasta 3 veces la busqueda
            flagValidacion=False
            countTry=0
            while flagValidacion==False and countTry<3 : 
                print(f"[LOG] Intento {countTry} de busqueda de contacto")
                context.pageTransfCel.elegir_celular_a_transferir()
                flagValidacion = context.pageTransfCel2.validacion_paso2()
                print(f"[LOG] La variable flagValidacion es :{flagValidacion}")
                if flagValidacion==False:
                    context.pageTransfCel3.click_aceptar_Ups()
                    countTry+=1
 
            context.pageTransfCel2.validacion_carga_celular(logWord=False)
 
            ##ngresa el monto a transferir transferencias_cel y controla el UPS hacia paso 3
            context.pageTransfCel2.ingresar_monto(datos,montoEnDuro=monto,logWord=False)
            context.pageTransfCel2.click_opcion_transferir()
            context.pageTransfCel2.seleccionar_opcion_transferir(logWord=False)
 
             ##le pondria flagvalidacion2 ?##
            flagValidacion=False
            countTry=0
            while flagValidacion==False and countTry<10:   
                print(f"[LOG] Intento {countTry} de ingreso a paso 3")
                context.pageTransferencias.click_siguiente(logWord=False)
                flagValidacion = context.pageTransfCel3.validacion_paso_3()
                if flagValidacion==False:
                 context.pageTransfCel3.click_aceptar_Ups()
                 countTry+=1
            if flagValidacion==False:
                generateWord.send_text("[ERROR] No se pudo continuar al paso 3")
                img_name = generateWord.add_image_to_word(context.mdriver)
                context.nameImg.append(img_name)
                raise AssertionError("[ERROR] No se pudo continuar al paso 3")
 
            ##verifica informacion de la transferencias_cel
            context.pageTransfCel3.verificacion_informacion(datos,logWord=False)
 
            ##acepta TyC de la transferencias_cel
            context.pageTransfCel3.rbtn_acepto_TYC()
            context.pageTransfCel3.click_btn_acepto_tyc(logWord=False)
 
 
            flagValidacion=False
            countTry=0
            while flagValidacion==False and countTry<10:
                context.pageTransfCel3.click_transferir(logWord=False)
                flagValidacion= context.pageTransfCel3.esperarPantallaOTP_TransfCel()
                if flagValidacion==False:
                    context.pageTransfCel3.click_aceptar_Ups()
                    countTry+=1
            if flagValidacion==False:
                generateWord.send_text("[ERROR] Error en la carga de pantalla OTP")
                img_name = generateWord.add_image_to_word(context.mdriver)
                context.nameImg.append(img_name)
                raise AssertionError("[ERROR] Error en la carga de pantalla OTP")
            #FALTA FUNCIONES PARA EXTRAER E INGRESAR OTP
            context.pageOUTLOOK.inicializar_driver_chrome()
            context.pageOUTLOOK.abrir_Outlook()
            context.pageOUTLOOK.input_email(datos)
            context.pageOUTLOOK.click_siguiente()
            context.pageOUTLOOK.input_password(datos)
            context.pageOUTLOOK.click_siguiente()
            context.pageOUTLOOK.click_ultimocorreo()
            context.pageOUTLOOK.extraerOTP_Login(logWord=False)
            context.pageOUTLOOK.cerrarDriver()
            context.pageOlvideClave2.ingresa_otp_login(logWord=False)
            context.pageConfirmacion.tap_validar_otp(logWord=False)
            ##valida la constancia de transferencia exitosa transferencias_cel
            context.pageTransfCel4.verificacion_constancia_transfCel_paso_4()
            generateWord.send_text(f"Se realiza la transferencia celular numero {i+1}")
            context.pageTransfCel3.verificacion_informacion(datos)
            context.pageTransfCel4.guardar_numero_operacion(logWord=False)
            context.pageTransfOtrasCuentas3.boton_compartir_constancia()
            context.pageTransfCel4.click_terminar()