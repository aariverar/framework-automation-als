from behave import *
from src.test.pages.pages_appLogin import APP_LOGIN
from src.test.pages.pages_outlookOTP import OUTLOOK_OTP
from src.test.pages.pages_appBasePage import BASE_PAGE
from src.test.pages.pages_appOlvideMiClave import APP_OLVIDE
from src.test.pages.pages_appOlvideMiClave2 import APP_OLVIDE2
from src.test.pages.pages_appOlvideMiClave3 import APP_OLVIDE3
from src.test.pages.pages_appMiPerfil import APP_MIPERFIL
from src.test.pages.pages_appCuenta import APP_CUENTA
from src.test.pages.pages_appTransferenciasOtrasCuentas2 import APP_TRANSFERENCIASOTRASCUENTA2
import src.test.library.word_generate as generateWord

@when('Usuario da tap en el boton Siguiente cambio_clave fallido')
def step_impl(context):
    context.pageOlvide = APP_OLVIDE(context)
    context.pageOUTLOOK= OUTLOOK_OTP(context)
    context.pageOlvideClave2 = APP_OLVIDE2(context)
    if context.ejecutar=="SI":
        context.pageOlvide.click_siguiente()