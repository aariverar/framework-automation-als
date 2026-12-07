from behave import *
from src.test.pages.pages_appLogin import APP_LOGIN
from src.test.pages.pages_outlookOTP import OUTLOOK_OTP
from src.test.pages.pages_appBasePage import BASE_PAGE
from src.test.pages.pages_appOlvideMiClave2 import APP_OLVIDE2
from src.test.pages.pages_appModoDeConfirmacion import APP_MODO_CONFIRMACION
from src.test.pages.pages_appBaseTransferencias import BASE_TRANSFERENCIAS
from src.test.pages.pages_appAperturaCta import APP_APERTURA_CUENTA
from src.test.pages.pages_appMiPerfil import APP_MIPERFIL
from src.test.pages.pages_appCuenta import APP_CUENTA

@then('Usuario valida que no puede cancelar una cuenta Ahorro Facil')
def step_impl(context):
    context.pageCuenta = APP_CUENTA(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageCuenta.validacion_cuenta_ahorro_facil()
        context.pageCuenta.validacion_no_exista_mas_opciones()


        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()
    else:
        context.state = "NO-EXECUTED"

@then('Usuario valida que no puede cancelar una cuenta con saldo disponible')
def step_impl(context):
    context.pageCuenta = APP_CUENTA(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageCuenta.validacion_modal_cuenta_no_puede_ser_cancelada()
        context.pageCuenta.boton_entiendo()
        context.pageBase.validar_listado_cuentas()
    else:
        context.state = "NO-EXECUTED"