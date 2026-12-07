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
from src.test.pages.pages_appTransferenciasOtrosBancosCCI import APP_TRANSFERENCIASOTROSBANCOSCCI
import time
import src.test.library.word_generate as generateWord


@then('Usuario valida el mensaje de error validacion monto menor limite minimo')
def step_impl(context):
    context.pageTransfCCI = APP_TRANSFERENCIASOTROSBANCOSCCI(context)
    if context.ejecutar=="SI":
        context.pageTransfCCI.validacion_monto_minimo()

@then('Usuario valida el mensaje de error validacion monto mayor limite maximo')
def step_impl(context):
    context.pageTransfCCI = APP_TRANSFERENCIASOTROSBANCOSCCI(context)
    if context.ejecutar=="SI":
        context.pageTransfCCI.validacion_monto_maximo()