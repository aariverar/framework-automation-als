from behave import *
from src.test.pages.pages_appLogin import APP_LOGIN
from src.test.pages.pages_outlookOTP import OUTLOOK_OTP
from src.test.pages.pages_appBasePage import BASE_PAGE
from src.test.pages.pages_appOlvideMiClave2 import APP_OLVIDE2
from src.test.pages.pages_appModoDeConfirmacion import APP_MODO_CONFIRMACION
from src.test.pages.pages_appTransferenciasOtrasCuentas import APP_TRANSFERENCIASOTRASCUENTA
from src.test.pages.pages_appTransferenciasOtrasCuentas2 import APP_TRANSFERENCIASOTRASCUENTA2
from src.test.pages.pages_appTransferenciasOtrasCuentas3 import APP_TRANSFERENCIASOTRASCUENTA3
from src.test.pages.pages_appBasePagos import BASE_PAGOS
from src.test.pages.pages_appMiPerfil import APP_MIPERFIL
from src.test.pages.pages_appTransferenciasPropias2 import APP_TRANSFERENCIASPROPIAS2
from src.test.pages.pages_appPagoPrestamos import APP_PAGOPRESTAMOS
from src.test.pages.pages_appPagoPrestamos2 import APP_PAGOPRESTAMOS2
from src.test.pages.pages_appPagoPrestamos3 import APP_PAGOPRESTAMOS3
from src.test.pages.pages_appDesembolsoEAT3 import APP_DESEMBOLSOEAT3
import time

@given('Usuario ingresa a opcion pagos')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    if context.ejecutar=="SI":
        context.state = None
        context.pageBase.click_pagos()


@given('Usuario selecionar pagar mis prestamos')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    context.pageBasePagos = BASE_PAGOS(context)
    context.pagePagoPrestamos = APP_PAGOPRESTAMOS(context)
    if context.ejecutar=="SI":
        context.state = None
        context.pageBasePagos.click_pagar_mis_prestamos()
        #time.sleep(15)
        context.pagePagoPrestamos.validacion_pago_prestamos()
        

@when('Usuario selecciona la opcion de pago "{datos}"')
def step_impl(context, datos):
    context.pagePagoPrestamos = APP_PAGOPRESTAMOS(context)
    if context.ejecutar=="SI":
        context.pagePagoPrestamos.seleccionar_opcion_pago(datos)

@when('Usuario seleccionar la cuenta para pagar "{datos}"')
def step_impl(context, datos):
    context.pageTransferencias = APP_TRANSFERENCIASOTRASCUENTA(context)
    context.pagePagoPrestamos = APP_PAGOPRESTAMOS(context)
    if context.ejecutar=="SI":   
        
        flag = context.pagePagoPrestamos.click_seleccionarCuenta()
        if flag:
            context.pageTransferencias.seleccionarCuenta(datos)



@when('Usuario da tap a boton siguiente PagoPrestamos')
def step_impl(context):
    context.pagePagoPrestamos = APP_PAGOPRESTAMOS(context)
    if context.ejecutar=="SI":
        context.pagePagoPrestamos.click_siguiente()

@when('Usuario acepta Terminos y Condiciones PagoPrestamos')
def step_impl(context):
    context.pagePagoPrestamos2 = APP_PAGOPRESTAMOS2(context)
    if context.ejecutar=="SI":
        context.pagePagoPrestamos2.validacion_paso2()
        context.pagePagoPrestamos2.boton_más_informacion()
        context.pagePagoPrestamos2.btn_acepto_TYC()
        context.pagePagoPrestamos2.acepto_tyc()

@when('Usuario da tap a pagar mi Prestamo')
def step_impl(context):
    context.pagePagoPrestamos2 = APP_PAGOPRESTAMOS2(context)
    if context.ejecutar=="SI":
        context.pagePagoPrestamos2.btn_pagar_prestamo()

@then('Usuario valida la constancia del pago de prestamo')
def step_impl(context):
    context.pagePagoPrestamos2 = APP_PAGOPRESTAMOS2(context)
    context.pagePagoPrestamos3 = APP_PAGOPRESTAMOS3(context)
    context.pageDesembolsoEAT3 = APP_DESEMBOLSOEAT3(context)
    context.pageTransfOtrasCuentas3 = APP_TRANSFERENCIASOTRASCUENTA3(context)
    if context.ejecutar=="SI":
        context.pagePagoPrestamos3.validacion_constancia_pago_prestamo()
        context.pagePagoPrestamos2.boton_más_informacion()
        context.pageDesembolsoEAT3.guardar_numero_operacion()
        context.pageTransfOtrasCuentas3.boton_compartir_constancia()
        context.pageDesembolsoEAT3.boton_ver_mis_prestamos()
        context.pageDesembolsoEAT3.validacion_redireccionamiento_ver_prestamos()

@then('Usuario valida constancia en el correo PagoPrestamos "{datos}"')
def step_impl(context,datos):
    context.pageOUTLOOK= OUTLOOK_OTP(context)
    if context.ejecutar=="SI":
        context.pageOUTLOOK.inicializar_driver_chrome()
        context.pageOUTLOOK.abrir_Outlook()
        context.pageOUTLOOK.input_email(datos)
        context.pageOUTLOOK.click_siguiente()
        context.pageOUTLOOK.input_password(datos)
        context.pageOUTLOOK.click_siguiente()
        context.pageOUTLOOK.seleccionarCorreoPagoPrestamo()
        context.pageOUTLOOK.validacion_constancia_pago_prestamo()
        context.pageOUTLOOK.cerrarDriver()