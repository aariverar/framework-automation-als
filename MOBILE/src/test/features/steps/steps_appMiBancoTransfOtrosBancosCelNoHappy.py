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
import time
import src.test.library.word_generate as generateWord

@when('Usuario intenta transferir excendiendo el monto máximo "{monto}" Cel "{datos}"')
def step_impl(context,monto, datos):
    context.pageBase = BASE_PAGE(context)
    context.pageBaseTransf = BASE_TRANSFERENCIAS(context)
    context.pageTransfCel = APP_TRANSFERENCIASOTROSBANCOSCEL(context)
    context.pageTransfCel = APP_TRANSFERENCIASOTROSBANCOSCEL(context)
    context.pageTransfCel2 = APP_TRANSFERENCIASOTROSBANCOSCEL2(context)
    context.pageTransfCel3 = APP_TRANSFERENCIASOTROSBANCOSCEL3(context)
    context.pageTransferencias = APP_TRANSFERENCIASOTRASCUENTA(context)
    if context.ejecutar=="SI":
        context.pageBase.click_transferencias()
        context.pageBaseTransf.validacion_page_transferencias()
        context.pageBaseTransf.click_transferenciasOtrosBancosCelular(logWord=False)
        context.pageTransfCel.validacionAotrosBancosCelular()

        flag = context.pageTransferencias.click_seleccionarUnaCuentaOrigen()
        if flag:
            context.pageTransferencias.seleccionarCuenta(datos)
        context.pageTransfCel.click_busca_contacto()
        context.pageTransfCel.click_permitir_contacto()
        context.pageTransfCel.ingresar_contacto(datos)
        flagValidacion=False
        countTry=0
        while flagValidacion==False and countTry<3 : 
            print(f"[LOG] Intento {countTry} de busqueda de contacto")
            context.pageTransfCel.elegir_celular_a_transferir()
            flagValidacion = context.pageTransfCel2.validacion_paso2()
            print(f"[LOG] La variable flagValidacion es :{flagValidacion}")
            if flagValidacion==False:
                context.pageTransfCel3.click_aceptar_Ups()
                countTry+=1

        context.pageTransfCel2.validacion_carga_celular()
        context.pageTransfCel2.ingresar_monto(datos,montoEnDuro=monto)
        context.pageTransfCel2.click_opcion_transferir()
        context.pageTransfCel2.seleccionar_opcion_transferir()
        context.pageTransferencias.click_siguiente(logWord=False)


@then('Usuario valida el mensaje de error "Alcanzaste el monto máximo diario de transferencias"')
def step_impl(context):
    context.pageTransfCel2 = APP_TRANSFERENCIASOTROSBANCOSCEL2(context)
    context.pageTransfCel3 = APP_TRANSFERENCIASOTROSBANCOSCEL3(context)
    context.pageTransferencias = APP_TRANSFERENCIASOTRASCUENTA(context)
    context.pageBaseTransf = BASE_TRANSFERENCIAS(context)
    if context.ejecutar=="SI":
        context.pageTransfCel2.validacion_monto_max_diario()
        context.pageTransferencias.click_siguiente(logWord=False)
        context.pageBaseTransf.validacion_page_transferencias()

