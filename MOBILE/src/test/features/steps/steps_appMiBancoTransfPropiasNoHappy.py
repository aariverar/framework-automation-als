from behave import *
from src.test.pages.pages_appLogin import APP_LOGIN
from src.test.pages.pages_outlookOTP import OUTLOOK_OTP
from src.test.pages.pages_appBasePage import BASE_PAGE
from src.test.pages.pages_appOlvideMiClave2 import APP_OLVIDE2
from src.test.pages.pages_appModoDeConfirmacion import APP_MODO_CONFIRMACION
from src.test.pages.pages_appTransferenciasOtrasCuentas import APP_TRANSFERENCIASOTRASCUENTA
from src.test.pages.pages_appTransferenciasOtrasCuentas2 import APP_TRANSFERENCIASOTRASCUENTA2
from src.test.pages.pages_appTransferenciasOtrasCuentas3 import APP_TRANSFERENCIASOTRASCUENTA3
from src.test.pages.pages_appBaseTransferencias import BASE_TRANSFERENCIAS
from src.test.pages.pages_appTransferenciasPropias import APP_TRANSFERENCIASPROPIAS
from src.test.pages.pages_appTransferenciasPropias2 import APP_TRANSFERENCIASPROPIAS2
from src.test.pages.pages_appMiPerfil import APP_MIPERFIL

@then('Usuario valida el mensaje de error "Debe ingresar un monto"')
def step_impl(context):
    context.pageTransferencias = APP_TRANSFERENCIASPROPIAS(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageTransferencias.validacion_mensaje_error_monto_cero()
        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()
    else:
        context.state = "NO-EXECUTED"

@then('Usuario valida que no se haya podido realizar la transferencia')
def step_impl(context):
    context.pageTransferencias = APP_TRANSFERENCIASPROPIAS(context)
    context.pageBaseTransferencias = BASE_TRANSFERENCIAS(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    context.pageTransferenciasOtrasCuentas = APP_TRANSFERENCIASOTRASCUENTA(context)
    if context.ejecutar=="SI":
        context.pageTransferenciasOtrasCuentas.click_siguiente()
        context.pageTransferencias.validacion_ups()
        context.pageBaseTransferencias.validacion_page_transferencias()
    else:
        context.state = "NO-EXECUTED"
        