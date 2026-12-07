from behave import *
from src.test.pages.pages_appLogin import APP_LOGIN
from src.test.pages.pages_outlookOTP import OUTLOOK_OTP
from src.test.pages.pages_appBasePage import BASE_PAGE
from src.test.pages.pages_appMiPerfil import APP_MIPERFIL
from src.test.pages.pages_appOlvideMiClave import APP_OLVIDE
from src.test.pages.pages_appOlvideMiClave2 import APP_OLVIDE2
import src.test.library.word_generate as generateWord
from src.test.pages.pages_appCuenta import APP_CUENTA
from src.test.pages.pages_appToken import APP_TOKEN
from src.test.pages.pages_appTransferenciasOtrasCuentas2 import APP_TRANSFERENCIASOTRASCUENTA2

@then('Se verifica el modal "Uy información ingresada es incorrecta"')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageLogin.mensaje_error_uy_informacion_incorrecta()
        context.pageLogin.click_btn_entiendo()
        context.pageLogin.validacion_pantalla_login()
    else:
        context.state = "NO-EXECUTED"

@then('Se verifica el modal "Información ingresada es incorrecta"')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageLogin.mensaje_error_informacion_ingresada_incorrecta()
        context.pageLogin.click_btn_entiendo()
        context.pageLogin.validacion_pantalla_login()
    else:
        context.state = "NO-EXECUTED"

@then('Se verifica el modal "Superaste los intentos maximos para ingresar"')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageLogin.mensaje_error_superaste_maximo_intentos()
        context.pageLogin.click_btn_entiendo()
        context.pageLogin.validacion_pantalla_login()
    else:
        context.state = "NO-EXECUTED"

@given('Usuario se bloquea por intentos fallidos de clave pin "{datos}"')
def step_impl(context,datos):
    context.pageLogin = APP_LOGIN(context)
    context.pageOlvide1= APP_OLVIDE(context)
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageLogin.click_olvide_mi_clave()
        context.pageOlvide1.validacion_olvide_mi_clave()
        for i in range(5):
            generateWord.send_text(f"Se realiza el bloqueo por pin - {i+1}")
            if i==0:
                context.pageOlvide1.ingresar_nro_doc(datos)
                context.pageOlvide1.ingresar_tarjeta(datos)
            context.pageOlvide1.ingresar_clave_cajero(datos)
            context.pageOlvide1.click_siguiente()
            context.pageOlvide1.validacion_mensaje_información_incorrecta()
        context.pageCuenta.boton_back()
        context.pageOlvide1.click_regresar()
        context.pageLogin.validacion_pantalla_login()
    else:
        context.state = "NO-EXECUTED"

@then('Se verifica la pantalla de derivacion a agencia')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageLogin.validacion_pantalla_dervicacion_agencia()
        context.pageLogin.click_btn_entiendo()
        context.pageLogin.click_ingresar()
        context.pageLogin.validacion_pantalla_login()
    else:
        context.state = "NO-EXECUTED"

@given('visualiza la pantalla del primer login')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.pageLogin.validacion_login_primera_vez()

@then('Se valida el mensaje de error "La clave de internet debe ser mayor a 8 dígitos de largo"')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageLogin.validacion_msj_error_clave_menor_digitos()

@then('Se valida el mensaje de error "Debe ingresar su clave de internet"')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageLogin.validacion_msj_error_clave_vacia()

@when('da click en input clave de internet')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.pageLogin.click_clave_internet()

@then('Se valida el mensaje de error "Debe ingresar su documento"')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageLogin.validacion_msj_error_documento_vacio()

@then('Se valida el mensaje de error "El documento debe tener entre 8 y 15 caracteres"')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageLogin.validacion_msj_error_documento_menor_digitos()

@given('Usuario se bloquea por OTP "{datos}"')
def step_impl(context,datos):
    context.pageLogin = APP_LOGIN(context)
    context.pageOlvide1= APP_OLVIDE(context)
    context.pageOlvide2= APP_OLVIDE2(context)
    context.pageCuenta = APP_CUENTA(context)
    context.pageOUTLOOK= OUTLOOK_OTP(context)
    context.pageTransferencias2 = APP_TRANSFERENCIASOTRASCUENTA2(context)
    if context.ejecutar=="SI":
        context.pageLogin.click_olvide_mi_clave()
        context.pageOlvide1.validacion_olvide_mi_clave()
        context.pageOlvide1.ingresar_nro_doc(datos)
        context.pageOlvide1.ingresar_tarjeta(datos)
        context.pageOlvide1.ingresar_clave_cajero(datos)
        context.pageOlvide1.click_siguiente()
        context.pageOlvide1.click_valida_identidad_correo()
        context.pageOlvide2.validacion_pantalla_otp()
        context.pageOUTLOOK.inicializar_driver_chrome()
        context.pageOUTLOOK.abrir_Outlook()
        context.pageOUTLOOK.input_email(datos)
        context.pageOUTLOOK.click_siguiente()
        context.pageOUTLOOK.input_password(datos)
        context.pageOUTLOOK.click_siguiente()
        context.pageOUTLOOK.click_ultimocorreo()
        context.pageOUTLOOK.extraerOTP_Login()
        context.pageOUTLOOK.cerrarDriver()
        context.pageTransferencias2.ingresa_otp_erroneo()
        for i in range(10):
            generateWord.send_text(f"Se realiza el bloqueo por otp - {i+1}")
            context.pageLogin.click_siguiente()
            if i!=9:
                context.pageTransferencias2.validacion_otp_erroneo()
        context.pageOlvide2.validacion_bloqueo_otp()
        context.pageOlvide2.click_X_bloqueo_otp()
        context.pageLogin.click_ingresar()
    else:
        context.state = "NO-EXECUTED"

##Nuevo añadido Druns      
@when('Usuario da click en icono contactanos')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    if context.ejecutar=="SI":
         context.pageLogin.click_icono_contactanos()

@when('Usuario da click en la opción "reportarlo"')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    if context.ejecutar=="SI":
         context.pageLogin.click_opcion_reportalo()    

@then('Se redirecciona la llamada al número "01 3199999"')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    if context.ejecutar=="SI":
         context.pageLogin.captura_llamada() 

@given('visualiza la pantalla del segundo login "{datos}"')
def step_impl(context,datos):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.pageLogin.validacion_login_primera_vez()
        context.pageLogin.ingresar_nro_doc(datos)
        context.pageLogin.ingresar_password(datos)
        context.pageLogin.click_ojo()
        context.pageLogin.click_ingresar2()
        context.pageBase.click_omitir_tutorial()
        context.pageBase.click_Si__ese_es_mi_correo()
        context.pageBase.validacion_Login()
        context.pageBase.click_Opciones()
        context.pageBase.click_cerrar_sesion()
        context.pageLogin.validacion_login_segunda_vez()

@then('Se verifica el modal "¿No eres tu?"')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    if context.ejecutar=="SI":
         context.pageLogin.verificar_modal_no_eres_tu() 
         context.pageLogin.click_btn_llamar()
    else:
        context.state = "NO-EXECUTED"

@when('Usuario da click en la opción "Mi Token"')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    if context.ejecutar=="SI":
         context.pageLogin.click_mi_token()  

@then('Se verifica la pantalla de activacion de token ingresando al APP')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    if context.ejecutar=="SI":
         context.pageLogin.verificar_pantalla_inf_activacion_token_app()  
    else:
        context.state = "NO-EXECUTED"

@then('Se verifica la pantalla de activar token en agencia')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    if context.ejecutar=="SI":
         context.pageLogin.verificar_pantalla_blck_activacion_token_agencia()  
    else:
        context.state = "NO-EXECUTED"

@given('visualiza la pantalla del segundo login con token activo "{datos}"')
def step_impl(context,datos):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    context.pageToken = APP_TOKEN(context)
    if context.ejecutar=="SI":
        context.pageLogin.ingresar_nro_doc(datos)
        context.pageLogin.ingresar_password(datos)
        context.pageLogin.click_ojo()
        context.pageLogin.click_ingresar2()
        context.pageBase.click_omitir_tutorial()
        context.pageBase.click_Si__ese_es_mi_correo()
        context.pageBase.validacion_Login()
        context.pageBase.click_hazlo_aqui()
        context.pageToken.validar_tyc_token()
        context.pageToken.click_tyc_token()
        context.pageToken.acepto_tyc()
        context.pageToken.click_activa_ahora_token()
        context.pageToken.validar_felicitaciones_token_activo()
        context.pageToken.clic_ir_al_inicio()       
        context.pageBase.click_Opciones()
        context.pageBase.click_cerrar_sesion()
        context.pageLogin.validacion_login_segunda_vez()

@when('Usuario da click en la opción "Transferir a celular"')
def step_impl(context):
    context.pageLogin = APP_LOGIN(context)
    if context.ejecutar=="SI":
         context.pageLogin.click_transferiri_a_celular() 

@when('Usuario se bloquea por 3 intentos fallidos de clave internet "{datos}"')
def step_impl(context,datos):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    context.pageToken = APP_TOKEN(context)
    if context.ejecutar=="SI":
        context.pageLogin.ingresar_nro_doc(datos)
        for i in range(3):
            context.pageLogin.ingresar_password(datos)
            #context.pageLogin.click_ojo()
            context.pageLogin.click_ingresar2()
            if i !=2:
                context.pageLogin.mensaje_error_uy_informacion_incorrecta()
                context.pageLogin.click_btn_entiendo()
                context.pageLogin.validacion_pantalla_login()

@when('Usuario ingresa password incorrecta "{datos}"')
def step_impl(context, datos):
    context.pageLogin = APP_LOGIN(context)
    if context.ejecutar=="SI":
        context.pageLogin.ingresar_password(datos,noHappy="incorrecto")
        context.pageLogin.click_ojo()

@when('Usuario ingresa password menor "{datos}"')
def step_impl(context, datos):
    context.pageLogin = APP_LOGIN(context)
    if context.ejecutar=="SI":
        context.pageLogin.ingresar_password(datos,noHappy="menor")
        context.pageLogin.click_ojo()

@given('Usuario se ha bloqueado por 3 intentos fallidos de clave internet - Segundo Login "{datos}"')
def step_impl(context,datos):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    context.pageToken = APP_TOKEN(context)
    if context.ejecutar=="SI":
        for i in range(3):
            context.pageLogin.ingresar_password(datos,noHappy="incorrecto")
            #context.pageLogin.click_ojo()
            context.pageLogin.click_ingresar2()
            if i !=2:
                context.pageLogin.mensaje_error_uy_informacion_incorrecta()
                context.pageLogin.click_btn_entiendo()
                context.pageLogin.validacion_pantalla_login()
        context.pageLogin.mensaje_error_superaste_maximo_intentos()
        context.pageLogin.click_btn_entiendo()
        context.pageLogin.validacion_pantalla_login()