from behave import *
from src.test.pages.pages_appLogin import APP_LOGIN
from src.test.pages.pages_outlookOTP import OUTLOOK_OTP
from src.test.pages.pages_gmailOTP import GMAIL_OTP
from src.test.pages.pages_appBasePage import BASE_PAGE
from src.test.pages.pages_appOlvideMiClave import APP_OLVIDE
from src.test.pages.pages_appOlvideMiClave2 import APP_OLVIDE2
from src.test.pages.pages_appOlvideMiClave3 import APP_OLVIDE3
from src.test.pages.pages_appMiPerfil import APP_MIPERFIL
from src.test.pages.pages_appModoDeConfirmacion import APP_MODO_CONFIRMACION
from src.test.library.util_mobile import get_tag_value
from src.test.pages.pages_appTransferenciasOtrasCuentas import APP_TRANSFERENCIASOTRASCUENTA
from src.test.pages.pages_appTransferenciasOtrosBancosCel import APP_TRANSFERENCIASOTROSBANCOSCEL
import time
@given('Usuario se encuentra en la APP MiBanco "{datos}"')
def step_impl(context, datos):
    context.excel=get_tag_value(context.tags,"xc-")+".xlsx"
    context.hoja=get_tag_value(context.tags,"pg-")
    context.pageLogin = APP_LOGIN(context)
    context.ejecutar =  context.pageLogin.lecturaexcel(datos)
    if context.ejecutar=="SI":
        context.state = None
        context.pageLogin.inicializarWord(datos)
        context.pageLogin.abrir_appMiBanco()
        
        context.pageLogin.click_ingresar()
    else:
        context.state = "NO-EXECUTED"    

@when('Usuario extrae el otp del correo "{datos}"')
def step_impl(context, datos):
    context.pageOUTLOOK = OUTLOOK_OTP(context)
    context.pageGMAIL = GMAIL_OTP(context)
    if context.ejecutar=="SI":
        tipo_correo = context.pageGMAIL.obtener_tipo_correo(datos)
        if tipo_correo=="GMAIL":
            context.pageGMAIL.inicializar_driver_chrome()
            context.pageGMAIL.abrir_gmail()
            context.pageGMAIL.input_email(datos)
            context.pageGMAIL.click_siguiente()
            context.pageGMAIL.input_password(datos)
            context.pageGMAIL.click_siguiente()
            context.pageGMAIL.click_ultimocorreo()
            context.pageOUTLOOK.extraerOTP_Login()
            context.pageOUTLOOK.cerrarDriver()
        else:
            context.pageOUTLOOK.inicializar_driver_chrome()
            context.pageOUTLOOK.abrir_Outlook()
            context.pageOUTLOOK.input_email(datos)
            context.pageOUTLOOK.click_siguiente()
            context.pageOUTLOOK.input_password(datos)
            context.pageOUTLOOK.click_siguiente()
            context.pageOUTLOOK.click_ultimocorreo()
            context.pageOUTLOOK.extraerOTP_Login()
            context.pageOUTLOOK.cerrarDriver()

@when('Usuario ingresa el codigo otp y da click en el boton Validar "{datos}"')
def step_impl(context, datos):
    context.pageOlvideClave2 = APP_OLVIDE2(context)
    context.pageConfirmacion = APP_MODO_CONFIRMACION(context)
    if context.ejecutar=="SI":
        context.pageOlvideClave2.ingresa_otp_login()
        context.pageConfirmacion.tap_validar_otp(logWord=False)


@given('Usuario se encuentra logueado en la APP MiBanco "{datos}"')
def step_impl(context, datos):
    print("SE INICIA CON EJECUCION DE GIVEN")
    context.excel=get_tag_value(context.tags,"xc-")+".xlsx"
    context.hoja=get_tag_value(context.tags,"pg-")
    #INICIALIZACION DE PAGE
    context.pageLogin = APP_LOGIN(context)
    context.pageConfirmacion = APP_MODO_CONFIRMACION(context)
    context.pageBase = BASE_PAGE(context)
    context.pageOUTLOOK= OUTLOOK_OTP(context)
    context.pageTransfCel = APP_TRANSFERENCIASOTROSBANCOSCEL(context)
    print("SE INICIALIZA PAGES")
    ###########################
    context.ejecutar =  context.pageLogin.lecturaexcel(datos)
    if context.ejecutar=="SI":
        context.state = None
        context.pageLogin.inicializarWord(datos)
        #context.pageTransfCel.click_permitir_contacto(logWord=False)
        context.pageLogin.abrir_appMiBanco()
        context.pageLogin.click_ingresar()
        #LOGIN
        context.pageLogin.ingresar_nro_doc(datos)
        context.pageLogin.ingresar_password(datos)
        context.pageLogin.click_ingresar2()
        # context.pageLogin.click_valida_identidad_correo()
        # context.pageOUTLOOK.inicializar_driver_chrome()
        # context.pageOUTLOOK.abrir_Outlook()
        # context.pageOUTLOOK.input_email(datos)
        # context.pageOUTLOOK.click_siguiente()
        # context.pageOUTLOOK.input_password(datos)
        # context.pageOUTLOOK.click_siguiente()
        # context.pageOUTLOOK.click_ultimocorreo()
        # context.pageOUTLOOK.extraerOTP_Login()
        # context.pageOUTLOOK.cerrarDriver()
        # context.pageLogin.ingresa_otp_login()
        # context.pageLogin.click_siguiente()
        context.pageBase.click_omitir_tutorial()
        context.pageBase.click_Si__ese_es_mi_correo()
        context.pageBase.validacion_Login()
    else:
            context.state = "NO-EXECUTED"


@when('Usuario selecciona la cuenta origen "{datos}"')
def step_impl(context, datos):
    context.pageTransferencias = APP_TRANSFERENCIASOTRASCUENTA(context)
    if context.ejecutar=="SI":
        flag = context.pageTransferencias.click_seleccionarUnaCuentaOrigen()
        if flag:
            context.pageTransferencias.seleccionarCuenta(datos)
