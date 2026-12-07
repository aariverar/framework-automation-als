from behave import *
from src.test.pages.pages_appLogin import APP_LOGIN
from src.test.pages.pages_outlookOTP import OUTLOOK_OTP
from src.test.pages.pages_appBasePage import BASE_PAGE
from src.test.pages.pages_appModoDeConfirmacion import APP_MODO_CONFIRMACION
from src.test.pages.pages_appAperturaCta import APP_APERTURA_CUENTA
from src.test.pages.pages_appOlvideMiClave2 import APP_OLVIDE2
from src.test.pages.pages_appMiPerfil import APP_MIPERFIL
from src.test.pages.pages_appCuenta import APP_CUENTA
from src.test.pages.pages_appMovimiento import APP_MOVIMIENTO
     

@when('Usuario ingresa sesion a la app "{datos}"')
def step_impl(context, datos):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    context.pageOUTLOOK= OUTLOOK_OTP(context)
    if context.ejecutar=="SI":
        #LOGIN
        context.pageLogin.ingresar_nro_doc(datos)
        context.pageLogin.ingresar_password(datos)
        context.pageLogin.click_ingresar2()
        # context.pageLogin.click_valida_identidad_correo()
        # context.pageLogin.esperar_casillas_otp_login()
        # context.pageOUTLOOK.inicializar_driver_chrome()
        # context.pageOUTLOOK.abrir_Outlook()
        # context.pageOUTLOOK.input_email(datos)
        # context.pageOUTLOOK.click_siguiente()
        # context.pageOUTLOOK.input_password(datos)
        # context.pageOUTLOOK.click_siguiente()
        # context.pageOUTLOOK.click_ultimocorreo()
        # context.pageOUTLOOK.extraerOTP_Login()
        # context.pageOUTLOOK.cerrarDriver()
        # context.pageLogin.ingresa_otp_login()
        # context.pageLogin.click_siguiente()
        context.pageBase.click_omitir_tutorial()
        context.pageBase.click_Si__ese_es_mi_correo()
        context.pageBase.validacion_Login()

@then('Usuario visualizara el listado de sus cuentas en el HomePage')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageBase.validar_listado_cuentas()
        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()


###STEPS DE PRELACION

@when('Usuario ingresa sesion a la app tutorial "{datos}"')
def step_impl(context, datos):
    context.pageLogin = APP_LOGIN(context)
    context.pageBase = BASE_PAGE(context)
    context.pageOUTLOOK= OUTLOOK_OTP(context)
    if context.ejecutar=="SI":
        #LOGIN
        context.pageLogin.ingresar_nro_doc(datos)
        context.pageLogin.ingresar_password(datos)
        context.pageLogin.click_ingresar2()
        # context.pageLogin.click_valida_identidad_correo()
        # context.pageLogin.esperar_casillas_otp_login()
        # context.pageOUTLOOK.inicializar_driver_chrome()
        # context.pageOUTLOOK.abrir_Outlook()
        # context.pageOUTLOOK.input_email(datos)
        # context.pageOUTLOOK.click_siguiente()
        # context.pageOUTLOOK.input_password(datos)
        # context.pageOUTLOOK.click_siguiente()
        # context.pageOUTLOOK.click_ultimocorreo()
        # context.pageOUTLOOK.extraerOTP_Login()
        # context.pageOUTLOOK.cerrarDriver()
        # context.pageLogin.ingresa_otp_login()
        # context.pageLogin.click_siguiente()

@then('Usuario visualizara el tutorial de bienvenida')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.pageBase.tutorial_paso1()
        context.pageBase.tutorial_paso2()
        context.pageBase.tutorial_paso3()
        context.pageBase.tutorial_paso4()
        context.pageBase.tutorial_paso5()


@then('Usuario visualizara el pop up de confirmacion de correo')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    if context.ejecutar=="SI":
        context.pageBase.validacion_confirmacion_correo()
        context.pageBase.validacion_gracias_por_confirmar()

        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()

##STEPS DE MODIFICAR NOMBRE
@when('Usuario selecciona una cuenta "{datos}"')
def step_impl(context, datos):
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.pageBase.cerrarBannerDesembolso()
        context.pageBase.seleccionar_Cuenta(datos)

@when('Usuario modifica el nombre de su cuenta "{datos}"')
def step_impl(context, datos):
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageCuenta.click_editar_nombre()
        context.pageCuenta.input_alias_cuenta(datos)
        context.pageCuenta.boton_guardar()

@then('Usuario visualizara el nuevo nombre actualizado de su cuenta')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageCuenta.validacion_nuevo_alias()
        context.pageCuenta.boton_back()
        context.pageBase.seleccionar_cuenta_por_alias()
        context.pageCuenta.borrar_alias()

        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()

#MODIFICAR MOVIMIENTO
@when('Usuario selecciona un movimiento "{datos}"')
def step_impl(context, datos):
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageCuenta.seleccionar_movimiento(datos)

@when('Usuario modifica el nombre del movimiento "{datos}"')
def step_impl(context, datos):
    context.pageMovimiento = APP_MOVIMIENTO(context)
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageMovimiento.modificar_nombre_mov(datos)
        context.pageMovimiento.boton_guardar()
        
@when('Usuario visualiza el nuevo nombre del movimiento actualizado')
def step_impl(context):
    context.pageMovimiento = APP_MOVIMIENTO(context)
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageMovimiento.validacion_nuevo_alias()
        context.pageCuenta.boton_back()
        context.pageCuenta.seleccionar_movimiento_alias()

@when('Usuario borra el alías del movimiento')
def step_impl(context):
    context.pageMovimiento = APP_MOVIMIENTO(context)
    if context.ejecutar=="SI":
        context.pageMovimiento.borrar_alias_mov()

@then('Usuario visualizara el nombre original del movimiento')
def step_impl(context):
    context.pageMovimiento = APP_MOVIMIENTO(context)
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageMovimiento.validacion_nuevo_alias()
        context.pageCuenta.boton_back()
        context.pageCuenta.seleccionar_movimiento_alias()

@then('Usuario visualizara el nuevo nombre del movimiento actualizado')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    context.pageMovimiento = APP_MOVIMIENTO(context)
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageMovimiento.validacion_nuevo_alias()
        context.pageCuenta.boton_back()
        context.pageCuenta.seleccionar_movimiento_alias()
        context.pageMovimiento.borrar_alias_mov()
        context.pageMovimiento.validacion_nuevo_alias()
        #context.pageCuenta.boton_back()


        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()

#DETALLE CUENTA
@then('Usuario visualizara el detalle de la cuenta')
def step_impl(context):
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageCuenta.validacion_detalle_cuenta()
        context.pageCuenta.validacion_mis_movimientos()

@then('Usuario podra compartir su numero de cuenta')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageCuenta.boton_compartir_cuenta()

        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()

#DETALLE MOVIMEINTO
@then('Usuario visualizara el detalle del movimiento')
def step_impl(context):
    context.pageMovimiento = APP_MOVIMIENTO(context)
    if context.ejecutar=="SI":
        context.pageMovimiento.validacion_detalle_movimiento()

@then('Usuario podra compartir el detalle del movimiento')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    context.pageMovimiento = APP_MOVIMIENTO(context)
    if context.ejecutar=="SI":
        context.pageMovimiento.boton_compartir()
        context.pageMovimiento.validacion_detalle_movimiento_compartir()

        # context.pageBase.click_Opciones()
        # context.pageBase.click_MiPerfil()
        # context.pageMiPerfil.click_quitar()
        # context.pageMiPerfil.click_quitar2()

@when('Usuario selecciona una cuenta por su nombre "{datos}"')
def step_impl(context, datos):
    context.pageBase = BASE_PAGE(context)
    context.pageMovimiento = APP_MOVIMIENTO(context)
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageBase.cerrarBannerDesembolso()
        context.pageBase.seleccionar_cuenta_por_nombre(datos)
        
@then('Usuario visualizara su cuenta en el HomePage')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    context.pageMiPerfil = APP_MIPERFIL(context)
    context.pageMovimiento = APP_MOVIMIENTO(context)
    if context.ejecutar=="SI":
        context.pageBase.seleccionar_cuenta_por_nombre_saldo()

@then('Usuario omitira el tutorial de bienvenida')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.pageBase.click_omitir_tutorial("validar")

@then('Usuario visualizara el pop up de agregar correo')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.pageBase.validacion_agregar_correo()

@then('Usuario da tap en Lo haré después')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.pageBase.click_lo_hare_despues()   

@then('Usuario visualizara el banner de desembolso')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.pageBase.validar_BannerDesembolso()

@then('Usuario visualizara el mensaje sin movimientos')
def step_impl(context):
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageCuenta.mensaje_sin_movimientos()

@then('Usuario visualizara el mensaje sin movimientos en cuenta CTS')
def step_impl(context):
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageCuenta.mensaje_sin_movimientos("CTS")

@then('Usuario visualizara el mensaje para cliente sin cuentas')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.pageBase.mensaje_sin_cuentas()
          
@then('Usuario visualizara el detalle de la cuenta DPF')
def step_impl(context):
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageCuenta.validacion_detalle_cuenta_DPF()
        context.pageCuenta.tap_mas_informacion()
        context.pageCuenta.validar_mas_informacion()
        context.pageCuenta.tap_menos_informacion()
        context.pageCuenta.validacion_mis_movimientos()

@then('Usuario visualizara el detalle de la cuenta CTS')
def step_impl(context):
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageCuenta.validacion_detalle_cuenta_CTS()
        context.pageCuenta.validacion_mis_movimientos()

@when('Usuario visualiza el nuevo nombre actualizado de su cuenta')
def step_impl(context):
    context.pageCuenta = APP_CUENTA(context)
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.pageCuenta.validacion_nuevo_alias()
        context.pageCuenta.boton_back()
        context.pageBase.seleccionar_cuenta_por_alias()
        
@when('Usuario borra el alías de la cuenta')
def step_impl(context):
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageCuenta.borrar_alias()

@then('Usuario visualizara el nombre original de la cuenta')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    context.pageCuenta = APP_CUENTA(context)
    if context.ejecutar=="SI":
        context.pageCuenta.validacion_nuevo_alias()
        context.pageCuenta.boton_back()
        context.pageBase.seleccionar_cuenta_por_alias()

@then('Usuario da tap en Quiero agregar correo')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.pageBase.click_quiero_agregar_correo()