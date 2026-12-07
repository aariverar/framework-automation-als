from behave import *
from src.test.pages.pages_appLogin import APP_LOGIN
from src.test.pages.pages_outlookOTP import OUTLOOK_OTP
from src.test.pages.pages_appBasePage import BASE_PAGE
from src.test.pages.pages_appOlvideMiClave import APP_OLVIDE
from src.test.pages.pages_appOlvideMiClave2 import APP_OLVIDE2
from src.test.pages.pages_appOlvideMiClave3 import APP_OLVIDE3
from src.test.pages.pages_appRegistro import APP_REGISTRO
from src.test.pages.pages_appRegistro3 import APP_REGISTRO3
from src.test.pages.pages_appModoDeConfirmacion import APP_MODO_CONFIRMACION
from src.test.pages.pages_appMiPerfil import APP_MIPERFIL
from src.test.pages.pages_appToken import APP_TOKEN

@given('Usuario ingresa a las Opciones')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)

    if context.ejecutar=="SI":
        context.state = None
        context.pageBase.click_Opciones()
        

@given('Usuario da tap al boton modo de confirmacion')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.state = None
        context.pageBase.click_ModoConfirmacion() 

@when('Usuario selecciona el modo de confirmacion por correo')
def step_impl(context):
    context.pageConfirmacion = APP_MODO_CONFIRMACION(context)

    if context.ejecutar=="SI":   
        context.pageConfirmacion.validacion_pageModoConfirmacion()
        context.pageConfirmacion.tap_opcion_correo()
        context.pageConfirmacion.esperarPantallaOtp()

@then('Usuario valida la activacion del modo confirmacion por correo')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    context.pageConfirmacion = APP_MODO_CONFIRMACION(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageConfirmacion.validacion_Modo_Confirmacion_Correo()
        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()
    else:
        context.state = "NO-EXECUTED"

@when('Usuario selecciona la opción Activar')
def step_impl(context):
    context.pageConfirmacion = APP_MODO_CONFIRMACION(context)
    if context.ejecutar=="SI":  
        context.pageConfirmacion.click_activar_token()

@when('Usuario activa su token digital')
def step_impl(context):
    context.pageToken = APP_TOKEN(context)
    if context.ejecutar=="SI":
        context.pageToken.validar_tyc_token()
        context.pageToken.click_tyc_token()
        context.pageToken.acepto_tyc()
        context.pageToken.click_activa_ahora_token()
        context.pageToken.validar_felicitaciones_token_activo()
        context.pageToken.clic_ir_al_inicio()

@then('Usuario valida la activacion del modo confirmacion por token')
def step_impl(context):
    context.pageConfirmacion = APP_MODO_CONFIRMACION(context)
    if context.ejecutar=="SI":
        context.pageConfirmacion.validacion_pageModoConfirmacion()
        context.pageConfirmacion.validacion_Modo_Confirmacion_Token()

@when('Usuario valida animación de validación con Token digital')
def step_impl(context):
    context.pageToken = APP_TOKEN(context)
    if context.ejecutar=="SI":
        context.pageToken.validacion_animacion_token()

@when('Usuario selecciona el modo de confirmacion por token')
def step_impl(context):
    context.pageConfirmacion = APP_MODO_CONFIRMACION(context)
    if context.ejecutar=="SI":  
        context.pageConfirmacion.validacion_pageModoConfirmacion()
        context.pageConfirmacion.tap_opcion_token()
        context.pageConfirmacion.esperarPantallaOtp()  

@when('Usuario hace click en el modo de confirmacion por correo')
def step_impl(context):
    context.pageConfirmacion = APP_MODO_CONFIRMACION(context)
    if context.ejecutar=="SI":  
        context.pageConfirmacion.validacion_pageModoConfirmacion()
        context.pageConfirmacion.tap_opcion_correo()