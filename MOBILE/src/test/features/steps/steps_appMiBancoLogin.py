from behave import *
from src.test.pages.pages_appLogin import APP_LOGIN
from src.test.pages.pages_outlookOTP import OUTLOOK_OTP
from src.test.pages.pages_appBasePage import BASE_PAGE
from src.test.pages.pages_appMiPerfil import APP_MIPERFIL
from src.test.pages.pages_appToken import APP_TOKEN
from src.test.pages.pages_appTransferenciasOtrosBancosCel import APP_TRANSFERENCIASOTROSBANCOSCEL

@when('Usuario ingresa su documento "{datos}"')
def step_impl(context, datos):
    context.pageLogin = APP_LOGIN(context)
    if context.ejecutar=="SI":
        context.pageLogin.ingresar_nro_doc(datos)
    
@when('Usuario ingresa password "{datos}"')
def step_impl(context, datos):
    context.pageLogin = APP_LOGIN(context)
    if context.ejecutar=="SI":
        context.pageLogin.ingresar_password(datos)
        context.pageLogin.click_ojo()

@when('da click en ingresar')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    if context.ejecutar=="SI":
        context.pageLogin.click_ingresar2()

@when('valida identidad por correo electronico "{datos}"')
def step_impl(context, datos):
    context.pageLogin = APP_LOGIN(context)
    context.pageOUTLOOK= OUTLOOK_OTP(context)
    if context.ejecutar=="SI":
        context.pageLogin.click_valida_identidad_correo()
        context.pageOUTLOOK.inicializar_driver_chrome()
        context.pageOUTLOOK.abrir_Outlook()
        context.pageOUTLOOK.input_email(datos)
        context.pageOUTLOOK.click_siguiente()
        context.pageOUTLOOK.input_password(datos)
        context.pageOUTLOOK.click_siguiente()
        context.pageOUTLOOK.click_ultimocorreo()
        context.pageOUTLOOK.extraerOTP_Login()
        context.pageOUTLOOK.cerrarDriver()
        context.pageLogin.ingresa_otp_login()
        context.pageLogin.click_siguiente()
    
@then('Se verifica el login al APP MiBanco correcto "{datos}"')
def step_impl(context, datos):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageBase.click_omitir_tutorial()
        context.pageBase.click_Si__ese_es_mi_correo()
        context.pageBase.validacion_Login()
        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()
    else:
        context.state = "NO-EXECUTED"
    
@then('Se verifica la pantalla de visualizacion de token digital')
def step_impl(context):
    context.pageToken = APP_TOKEN(context)
    if context.ejecutar=="SI":
        context.pageToken.verificar_pantalla_visualizar_token()
    else:
        context.state = "NO-EXECUTED"

@then('Se verifica redirección al paso 1 - interoperabilidad')
def step_impl(context):
    context.transferenciaCel= APP_TRANSFERENCIASOTROSBANCOSCEL(context)
    if context.ejecutar=="SI":
         context.transferenciaCel.verificar_paso1_interoperabilidad()  
    else:
        context.state = "NO-EXECUTED"

@when('Usuario se desenrola')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageBase.click_omitir_tutorial()
        context.pageBase.click_Si__ese_es_mi_correo()
        context.pageBase.validacion_Login()
        context.pageBase.click_Opciones()
        context.pageBase.click_MiPerfil()
        context.pageMiPerfil.click_quitar()
        context.pageMiPerfil.click_quitar2()
    else:
        context.state = "NO-EXECUTED"

@then('Se valida la limpieza de datos en la pantalla de Login')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    if context.ejecutar=="SI":
         context.pageLogin.validacion_login_primera_vez()
    else:
        context.state = "NO-EXECUTED"

@given('Usuario se encuentra en la APP MiBanco 2 "{datos}"')
def step_impl(context, datos):
    context.excel="Data.xlsx"
    context.hoja="Login"
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    context.pageOUTLOOK= OUTLOOK_OTP(context)
    context.ejecutar =  context.pageLogin.lecturaexcel(datos)
    if context.ejecutar=="SI":
        context.state = None
        context.pageLogin.inicializarWord(datos)
        context.pageLogin.validar_primera_pantalla_bienvenida()
        context.pageLogin.click_btn_continuar()
        context.pageLogin.validar_segunda_pantalla_bienvenida()
        context.pageLogin.click_ingresar()
        #LOGIN