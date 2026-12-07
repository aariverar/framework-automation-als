from behave import *
from src.test.pages.pages_appLogin import APP_LOGIN
from src.test.pages.pages_outlookOTP import OUTLOOK_OTP
from src.test.pages.pages_appBasePage import BASE_PAGE
from src.test.pages.pages_appOlvideMiClave2 import APP_OLVIDE2
from src.test.pages.pages_appModoDeConfirmacion import APP_MODO_CONFIRMACION
from src.test.pages.pages_appBaseTransferencias import BASE_TRANSFERENCIAS
from src.test.pages.pages_appAperturaCta import APP_APERTURA_CUENTA
from src.test.pages.pages_appMiPerfil import APP_MIPERFIL

@then('Usuario visualizara el modal "Superaste el numero maximo de aperturas de cuentas diaras"')
def step_impl(context):
    context.pageApertura = APP_APERTURA_CUENTA(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageApertura.validacion_superaste_maximo_intentos()
        context.pageApertura.click_modalEntiendo()


        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()
    else:
        context.state = "NO-EXECUTED"

@then('Usuario visualizara el modal "acércate a las agencia más cercana"')
def step_impl(context):
    context.pageApertura = APP_APERTURA_CUENTA(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageApertura.validacion_acercate_agencia_cercana()
        context.pageApertura.click_modalEntiendo()
        context.pageApertura.validacion_parati()

    else:
        context.state = "NO-EXECUTED"