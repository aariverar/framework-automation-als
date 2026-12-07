from behave import *
from src.test.pages.pages_appLogin import APP_LOGIN
from src.test.pages.pages_outlookOTP import OUTLOOK_OTP
from src.test.pages.pages_appBasePage import BASE_PAGE
from src.test.pages.pages_appMiPerfil import APP_MIPERFIL
from src.test.pages.pages_appToken import APP_TOKEN
        
@when('Usuario selecciona Opciones')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":   
        context.pageBase.click_Opciones()

@when('Usuario da tap MiPerfil')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":   
        context.pageBase.click_MiPerfil()

@then('Usuario valida la pantalla MiPerfil')
def step_impl(context):
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":   
        context.pageMiPerfil.validacion_page_miperfil()

@then('Usuario da tap a Cerrar Sesion "{datos}"')
def step_impl(context, datos):
    context.pageBase = BASE_PAGE(context)
    context.pageLogin = APP_LOGIN(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":   
        context.pageBase.click_Opciones()
        context.pageBase.click_cerrar_sesion()
        context.pageLogin.click_ingresar()
        #LOGIN
        context.pageLogin.ingresar_nro_doc(datos)
        context.pageLogin.ingresar_password(datos)
        context.pageLogin.click_ingresar2()
        context.pageBase.click_Opciones()
        context.pageBase.click_MiPerfil()
        context.pageMiPerfil.click_quitar()
        context.pageMiPerfil.click_quitar2()
    else:
        context.state = "NO-EXECUTED"

@then('Usuario visualizara componente LPDP')
def step_impl(context):
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":   
        context.pageMiPerfil.validar_autorizaste_recibir_informacion()
        context.pageMiPerfil.tap_autorizaste_recibir_informacion()
        context.pageMiPerfil.validar_modal_LPDP()
        #context.pageMiPerfil.tap_dejar_recibir_informacion()
        context.pageMiPerfil.tap_conocer_mas()
        context.pageMiPerfil.scroll_LPDP()
        context.pageMiPerfil.cerrar_LPDP()
        context.pageMiPerfil.validar_autorizaste_recibir_informacion()
        context.pageMiPerfil.tap_autorizaste_recibir_informacion()
        context.pageMiPerfil.validar_modal_LPDP()
        
@then('Usuario valida correo ofuscado')        
def step_impl(context):
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":   
        context.pageMiPerfil.validar_correo_ofuscado()

@then('Usuario valida numero telefonico ofuscado')        
def step_impl(context):
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":   
        context.pageMiPerfil.validar_telefono_ofuscado()

@then('Usuario valida mensaje Ingresa tu correo electronico')        
def step_impl(context):
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":   
        context.pageMiPerfil.mensaje_sin_correo()

@then('Usuario valida numero Agrega tu numero de celular en agencia')        
def step_impl(context):
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":   
        context.pageMiPerfil.mensaje_sin_telefono()

@then('Usuario NO visualizara componente LPDP')        
def step_impl(context):
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":   
        context.pageMiPerfil.validar_autorizaste_recibir_informacion(NotHappy ="sin_LPDP")
