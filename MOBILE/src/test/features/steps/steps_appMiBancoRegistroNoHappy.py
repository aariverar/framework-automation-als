from behave import *
from src.test.pages.pages_appLogin import APP_LOGIN
from src.test.pages.pages_outlookOTP import OUTLOOK_OTP
from src.test.pages.pages_appBasePage import BASE_PAGE
from src.test.pages.pages_appOlvideMiClave import APP_OLVIDE
from src.test.pages.pages_appOlvideMiClave2 import APP_OLVIDE2
from src.test.pages.pages_appOlvideMiClave3 import APP_OLVIDE3
from src.test.pages.pages_appRegistro import APP_REGISTRO
from src.test.pages.pages_appRegistro3 import APP_REGISTRO3
from src.test.pages.pages_appMiPerfil import APP_MIPERFIL
from src.test.pages.pages_appCuenta import APP_CUENTA
from src.test.pages.pages_appTransferenciasOtrasCuentas2 import APP_TRANSFERENCIASOTRASCUENTA2
import src.test.library.word_generate as generateWord
import time
        
@when('Usuario da tap en el boton Siguiente - Registro fallido')
def step_impl(context):
    context.pageRegistro = APP_REGISTRO(context)
    context.pageOUTLOOK = OUTLOOK_OTP(context)
    if context.ejecutar=="SI":
        context.pageRegistro.click_siguiente()
    
@then('Usuario visualizara mensaje de error Informacion ingresada es incorrecta')
def step_impl(context):
    context.pageRegistro = APP_REGISTRO(context)
    if context.ejecutar=="SI":
        context.pageRegistro.validacion_mensaje_información_incorrecta()

@given('Usuario se bloquea por intentos fallidos de clave pin - Registro "{datos}"')
def step_impl(context, datos):
    context.pageRegistro = APP_REGISTRO(context)
    context.pageCuenta = APP_CUENTA(context)
    context.pageLogin = APP_LOGIN(context)
    context.pageOlvide= APP_OLVIDE(context)
    if context.ejecutar=="SI":
        context.pageLogin.click_registrate_aqui()
        context.pageRegistro.click_registrarme_con_mi_tarjeta_debito()
        context.pageRegistro.validacion_registrate()
        for i in range(5):
            generateWord.send_text(f"Se realiza el bloqueo por pin - {i+1}")
            if i==0:
                context.pageRegistro.ingresar_nro_doc(datos)
                context.pageRegistro.ingresar_tarjeta(datos)
            context.pageRegistro.ingresar_clave_cajero(datos,NoHappy="Incorrecto")
            context.pageRegistro.click_ojo2()
            context.pageRegistro.click_siguiente()
            context.pageRegistro.validacion_mensaje_información_incorrecta()
        context.pageCuenta.boton_back()
        context.pageOlvide.click_regresar()
        context.pageLogin.click_ingresar()
        context.pageLogin.validacion_pantalla_login()
    else:
        context.state = "NO-EXECUTED"

@given('Usuario se bloquea por OTP - Registro "{datos}"')
def step_impl(context,datos):
    context.pageLogin = APP_LOGIN(context)
    context.pageRegistro = APP_REGISTRO(context)
    context.pageOlvide2= APP_OLVIDE2(context)
    context.pageCuenta = APP_CUENTA(context)
    context.pageOUTLOOK= OUTLOOK_OTP(context)
    context.pageTransferencias2 = APP_TRANSFERENCIASOTRASCUENTA2(context)
    if context.ejecutar=="SI":
        context.pageLogin.click_registrate_aqui()
        context.pageRegistro.click_registrarme_con_mi_tarjeta_debito()
        context.pageRegistro.validacion_registrate()
        context.pageRegistro.ingresar_nro_doc(datos)
        context.pageRegistro.ingresar_tarjeta(datos)
        context.pageRegistro.ingresar_clave_cajero(datos)
        context.pageRegistro.click_siguiente()
        context.pageRegistro.click_valida_identidad_correo()
        context.pageOlvide2.validacion_pantalla_otp()
        context.pageOUTLOOK.inicializar_driver_chrome()
        context.pageOUTLOOK.abrir_Outlook()
        context.pageOUTLOOK.input_email(datos)
        context.pageOUTLOOK.click_siguiente()
        context.pageOUTLOOK.input_password(datos)
        context.pageOUTLOOK.click_siguiente()
        context.pageOUTLOOK.click_ultimocorreo()
        context.pageOUTLOOK.extraerOTP_Login()
        context.pageOUTLOOK.cerrarDriver()
        context.pageTransferencias2.ingresa_otp_erroneo()
        for i in range(5):
            generateWord.send_text(f"Se realiza el bloqueo por otp - {i+1}")
            context.pageLogin.click_siguiente()
            if i!=4:
                context.pageTransferencias2.validacion_otp_erroneo()
        context.pageOlvide2.validacion_bloqueo_otp()
        context.pageOlvide2.click_X_bloqueo_otp()
        context.pageLogin.click_ingresar()
        context.pageLogin.validacion_pantalla_login()
    else:
        context.state = "NO-EXECUTED"

@then('Se validará el pop up Uy No tienes correo')
def step_impl(context):
    context.pageRegistro = APP_REGISTRO(context)
    context.pageLogin = APP_LOGIN(context)
    if context.ejecutar=="SI":
        context.pageRegistro.validacion_popup_no_tienes_correo()
        context.pageLogin.click_btn_entiendo()
        context.pageLogin.validacion_pantalla_login()