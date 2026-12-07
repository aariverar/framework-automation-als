from behave import *
from src.test.pages.pages_appLogin import APP_LOGIN
from src.test.pages.pages_outlookOTP import OUTLOOK_OTP
from src.test.pages.pages_appBasePage import BASE_PAGE
from src.test.pages.pages_appModoDeConfirmacion import APP_MODO_CONFIRMACION
from src.test.pages.pages_appAperturaCta import APP_APERTURA_CUENTA
from src.test.pages.pages_appOlvideMiClave2 import APP_OLVIDE2
from src.test.pages.pages_appCuenta import APP_CUENTA
from src.test.pages.pages_appCancelarCta import APP_CANCELACION_CUENTA
from src.test.pages.pages_appCancelarCta2 import APP_CANCELACION_CUENTA2
from src.test.pages.pages_appMiPerfil import APP_MIPERFIL
from src.test.pages.pages_appTransferenciasOtrasCuentas3 import APP_TRANSFERENCIASOTRASCUENTA3
from src.test.pages.pages_appNotificaciones import APP_NOTIFICACIONES


@given('Usuario se encuentra logueado en la APP MiBanco Notificaciones "{datos}"')
def step_impl(context, datos):
        context.excel="Data.xlsx"
        context.hoja="Notificaciones"
        context.pageLogin = APP_LOGIN(context)
        context.pageConfirmacion = APP_MODO_CONFIRMACION(context)
        context.pageBase = BASE_PAGE(context)
        context.pageOUTLOOK= OUTLOOK_OTP(context)
        context.ejecutar =  context.pageLogin.lecturaexcel(datos)
        if context.ejecutar=="SI":
            context.state = None
            context.pageLogin.inicializarWord(datos)
            context.pageLogin.abrir_appMiBanco()
            context.pageLogin.click_ingresar()
            #LOGIN
            context.pageLogin.ingresar_nro_doc(datos)
            context.pageLogin.ingresar_password(datos)
            context.pageLogin.click_ingresar2()
            # context.pageLogin.click_valida_identidad_correo()
            # context.pageLogin.esperar_casillas_otp_login()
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

@when('Usuario da tap al boton notificaciones')
def step_impl(context):
    context.pageNotificaciones = APP_NOTIFICACIONES(context)
    if context.ejecutar=="SI":
        context.pageNotificaciones.validar_etiqueta_nuevo()
        context.pageNotificaciones.dar_click_notificaciones()

@when('Usuario da tap para desactivar notificaciones')
def step_impl(context):
    context.pageNotificaciones = APP_NOTIFICACIONES(context)
    if context.ejecutar=="SI":
        context.pageNotificaciones.verificar_pantalla_notificacion()
        context.pageNotificaciones.clickdesactivarnotificaciones()

@when('Usuario confirma apagar mis notificaciones')
def step_impl(context):
    context.pageNotificaciones = APP_NOTIFICACIONES(context)
    if context.ejecutar=="SI":
        context.pageNotificaciones.clickConfirmarApagarNotificaciones()

@then('Usuario visualizara el boton envio por correo desactivado')
def step_impl(context):
    context.pageNotificaciones = APP_NOTIFICACIONES(context)
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageNotificaciones.visualizabtnenviocorreodesactivado()
        context.pageCuenta.boton_back()
        

@when('Usuario visualiza el boton envio por correo desactivado')
def step_impl(context):
    context.pageNotificaciones = APP_NOTIFICACIONES(context)
    if context.ejecutar=="SI":
        context.pageNotificaciones.visualizabtnenviocorreodesactivado()

@when('Usuario da tap para continuar recibiendo notificaciones')
def step_impl(context):
    context.pageNotificaciones = APP_NOTIFICACIONES(context)
    if context.ejecutar=="SI":
        context.pageNotificaciones.clickactivarnotificaciones()
   

@then('Usuario visualizara el boton envio por correo activado')
def step_impl(context):
    context.pageNotificaciones = APP_NOTIFICACIONES(context)
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageNotificaciones.visualizarbtnenviocorreoactivado()
        context.pageCuenta.boton_back()


@when('Usuario da tap para activar notificaciones')
def step_impl(context):
    context.pageNotificaciones = APP_NOTIFICACIONES(context)
    if context.ejecutar=="SI":
        context.pageNotificaciones.verificar_pantalla_notificacion()
        context.pageNotificaciones.clickactivarnotificaciones()


@when('Usuario da tap en continuar recibiendo notificaciones')
def step_impl(context):
    context.pageNotificaciones = APP_NOTIFICACIONES(context)
    if context.ejecutar=="SI":
        context.pageNotificaciones.click_continuar_recibiendo_notificaciones()

@then('Se debe validar la redirección a la pantalla de consulta')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.pageBase.validacion_pantalla_consultas()

@then('Usuario visualizara la pantalla para cliente no afiliado')        
def step_impl(context):
    context.pageNotificaciones = APP_NOTIFICACIONES(context)
    context.pageCuenta = APP_CUENTA(context)
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.pageNotificaciones.validar_pantalla_no_afiliado()
        context.pageCuenta.boton_back()
        context.pageBase.validacion_pantalla_consultas()

@then('Usuario debe validar que no aparezca texto nuevo')
def step_impl(context):
    context.pageNotificaciones = APP_NOTIFICACIONES(context)
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.pageBase.click_Opciones()
        context.pageNotificaciones.validar_etiqueta_nuevo(isVisible="False")

