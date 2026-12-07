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


@when('Usuario selecciona la cuenta a cancelar "{datos}"')
def step_impl(context, datos):
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.pageBase.cerrarBannerDesembolso()
        context.pageBase.seleccionar_Cuenta(datos)

@when('Usuario da tap en el boton de Cancelar Cuenta')
def step_impl(context):
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageCuenta.obtener_nombre_cuenta()
        context.pageCuenta.click_mas_opciones()
        context.pageCuenta.click_cancelar_cuenta()


@when('Usuario da tap en el boton Si cancelar de la ventana modal')
def step_impl(context):
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageCuenta.validarModalEstasSeguro()
        context.pageCuenta.click_si_cancelar()

@when('Usuario visualiza la pantalla de confirmacion de cancelacion de cuenta')
def step_impl(context):
    context.pageCancelarCta = APP_CANCELACION_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageCancelarCta.validarConfirmacionCancelacion()
        

@when('Usuario de tap al boton confirmar')
def step_impl(context):
    context.pageCancelarCta = APP_CANCELACION_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageCancelarCta.click_confirmar()
   

@then('Usuario valida la costancia de cancelacion de cuenta')
def step_impl(context):
    context.pageCancelarCta2 = APP_CANCELACION_CUENTA2(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    context.pageTransfOtrasCuentas3 = APP_TRANSFERENCIASOTRASCUENTA3(context)
    if context.ejecutar=="SI":
        context.pageCancelarCta2.validarConstanciaCancelacionCuenta()
        context.pageTransfOtrasCuentas3.boton_compartir_constancia()
        context.pageCancelarCta2.click_btn_ir_inicio()
        
        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()

@then('Usuario valida el correo de confirmacion de cancelacion de cuenta "{datos}"')
def step_impl(context, datos):
    context.pageOUTLOOK= OUTLOOK_OTP(context)
    if context.ejecutar=="SI":
        context.pageOUTLOOK.inicializar_driver_chrome()
        context.pageOUTLOOK.abrir_Outlook()
        context.pageOUTLOOK.input_email(datos)
        context.pageOUTLOOK.click_siguiente()
        context.pageOUTLOOK.input_password(datos)
        context.pageOUTLOOK.click_siguiente()
        context.pageOUTLOOK.seleccionarCorreoCancelacion()
        context.pageOUTLOOK.cerrarDriver()
