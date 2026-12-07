from behave import *
from src.test.pages.pages_appLogin import APP_LOGIN
from src.test.pages.pages_outlookOTP import OUTLOOK_OTP
from src.test.pages.pages_gmailOTP import GMAIL_OTP
from src.test.pages.pages_appBasePage import BASE_PAGE
from src.test.pages.pages_appMiPerfil import APP_MIPERFIL
from src.test.pages.pages_appDesembolsoEAT import APP_DESEMBOLSOEAT
from src.test.pages.pages_appDesembolsoEAT2 import APP_DESEMBOLSOEAT2
from src.test.pages.pages_appDesembolsoEAT3 import APP_DESEMBOLSOEAT3
from src.test.pages.pages_appOlvideMiClave2 import APP_OLVIDE2
from src.test.pages.pages_appTransferenciasOtrasCuentas2 import APP_TRANSFERENCIASOTRASCUENTA2
from src.test.pages.pages_appTransferenciasOtrasCuentas3 import APP_TRANSFERENCIASOTRASCUENTA3
from src.test.pages.pages_appDesembolsoURPI import APP_DESEMBOLSOURPI
from src.test.pages.pages_appDesembolsoURPI2 import APP_DESEMBOLSOURPI2
from src.test.pages.pages_appDesembolsoURPI3 import APP_DESEMBOLSOURPI3
     
@given('Usuario valida el banner de Desembolso Urpi')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":   
        context.pageBase.validar_BannerDesembolsoURPI()

@when('Usuario elige si desea seguro o no Urpi "{datos}"')
def step_impl(context,datos):
    context.pageDesembolsoUrpi = APP_DESEMBOLSOURPI(context)
    if context.ejecutar=="SI":   
        context.pageDesembolsoUrpi.validacion_urpi_paso1()
        context.pageDesembolsoUrpi.seleccionSeguroURPI(datos)

@when('Usuario da tap a boton siguiente Urpi')
def step_impl(context):
    context.pageDesembolsoEAT2 = APP_DESEMBOLSOEAT2(context)
    if context.ejecutar=="SI":   
        context.pageDesembolsoEAT2.click_boton_siguiente()


@when('Usuario acepta TyC DesembolsoUrpi')
def step_impl(context):
    context.pageDesembolsoUrpi2 = APP_DESEMBOLSOURPI2(context)
    context.pageDesembolsoEAT3 = APP_DESEMBOLSOEAT3(context)
    if context.ejecutar=="SI":   
        context.pageDesembolsoUrpi2.validacion_page2_urpi()
        context.pageDesembolsoUrpi2.btn_acepto_TYC()
        context.pageDesembolsoUrpi2.acepto_tyc()
        if context.opcion_seguro!="NoHaySeguro":
            context.pageDesembolsoUrpi2.btn_acepto_TYC_seguro()
            context.pageDesembolsoUrpi2.acepto_tyc_seguro()
        context.pageDesembolsoUrpi2.boton_desembolsar()
        context.pageDesembolsoEAT3.esperarPantallaOTP_EAT()



@then('Usuario valida constancia del desembolso Urpi')
def step_impl(context):
    context.pageDesembolsoEAT3 = APP_DESEMBOLSOEAT3(context)
    context.pageDesembolsoUrpi2 = APP_DESEMBOLSOURPI2(context)
    context.pageDesembolsoUrpi3 = APP_DESEMBOLSOURPI3(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    context.pageTransfOtrasCuentas3 = APP_TRANSFERENCIASOTRASCUENTA3(context)
    if context.ejecutar=="SI":   
        context.pageDesembolsoUrpi3.validacion_page3_urpi()
        context.pageDesembolsoUrpi3.boton_más_informacion()
        context.pageDesembolsoUrpi3.verifica_informacion_desembolso()
        context.pageDesembolsoUrpi3.guardar_numero_operacion()
        context.pageTransfOtrasCuentas3.boton_compartir_constancia()
        context.pageDesembolsoUrpi3.ver_mis_prestamos()
        context.pageDesembolsoEAT3.validacion_redireccionamiento_ver_prestamos()

        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()

@then('Usuario valida constancia en el correo desembolso Urpi "{datos}"')
def step_impl(context,datos):
    context.pageOUTLOOK= OUTLOOK_OTP(context)
    context.pageGMAIL= GMAIL_OTP(context)
    if context.ejecutar=="SI":
        tipo_correo = context.pageGMAIL.obtener_tipo_correo(datos)
        if tipo_correo=="GMAIL":
            context.pageGMAIL.inicializar_driver_chrome()
            context.pageGMAIL.abrir_gmail()
            context.pageGMAIL.input_email(datos)
            context.pageGMAIL.click_siguiente()
            context.pageGMAIL.input_password(datos)
            context.pageGMAIL.click_siguiente()
            context.pageGMAIL.seleccionarCorreoDesembolso()
            context.pageGMAIL.validacion_constancia_desembolso_urpi()
            context.pageOUTLOOK.cerrarDriver()
        else:
            context.pageOUTLOOK.inicializar_driver_chrome()
            context.pageOUTLOOK.abrir_Outlook()
            context.pageOUTLOOK.input_email(datos)
            context.pageOUTLOOK.click_siguiente()
            context.pageOUTLOOK.input_password(datos)
            context.pageOUTLOOK.click_siguiente()
            context.pageOUTLOOK.seleccionarCorreoDesembolso()
            context.pageOUTLOOK.validacion_constancia_desembolso_urpi()
            context.pageOUTLOOK.cerrarDriver()
    else:
        context.state = "NO-EXECUTED"

