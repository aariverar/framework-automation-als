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
from src.test.pages.pages_appMiPerfil import APP_MIPERFIL
from src.test.pages.pages_appTransferenciasPropias2 import APP_TRANSFERENCIASPROPIAS2       

@when('Usuario ingresa menos del monto minimo a transferir "{datos}"')
def step_impl(context, datos):
    context.pageTransferencias = APP_TRANSFERENCIASOTRASCUENTA(context)
    if context.ejecutar=="SI":
        context.pageTransferencias.ingresar_monto(datos)

@then('Usuario valida el mensaje de error "el monto debe ser mayor o igual a"')
def step_impl(context):
    context.pageTransferencias = APP_TRANSFERENCIASOTRASCUENTA(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageTransferencias.validacion_mensaje_error_monto_minimo()
        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()
    else:
        context.state = "NO-EXECUTED"

@then('Usuario valida el mensaje de error "el monto debe ser menor o igual a"')
def step_impl(context):
    context.pageTransferencias = APP_TRANSFERENCIASOTRASCUENTA(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageTransferencias.validacion_mensaje_error_monto_maximo()
        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()
    else:
        context.state = "NO-EXECUTED"

#####PASOS PARA OTP ERRONEO
@when('Usuario ingresa codigo otp erroneo y da tap en el boton validar')
def step_impl(context):
    context.pageTransferencias2 = APP_TRANSFERENCIASOTRASCUENTA2(context)
    if context.ejecutar=="SI":
        context.pageTransferencias2.ingresa_otp_erroneo()
        context.pageTransferencias2.click_validar()



@then('Usuario valida el mensaje "codigo ingresado no es valido"')
def step_impl(context):
    context.pageTransferencias2 = APP_TRANSFERENCIASOTRASCUENTA2(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageTransferencias2.validacion_otp_erroneo()
        context.pageTransferencias2.click_boton_x()
        
        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()
    else:
        context.state = "NO-EXECUTED"

#EXCEDE SALDO DISPONIBLE
@then('Usuario valida el mensaje "El monto a transferir excede el saldo disponible"')
def step_impl(context):
    context.pageTransferencias = APP_TRANSFERENCIASOTRASCUENTA(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageTransferencias.validacion_mensaje_error_excede_saldo()
        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()
    else:
        context.state = "NO-EXECUTED"

#NO SE PUEDE REALIZAR TRANSFERENCIAS
@then('Usuario valida el mensaje "No se peude realizar transferencias."')
def step_impl(context):
    context.pageTransferenciasOtrasCuentas = APP_TRANSFERENCIASOTRASCUENTA(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageTransferenciasOtrasCuentas.validacion_mensaje_error_no_se_puede_realizar_transf()
    else:
        context.state = "NO-EXECUTED"