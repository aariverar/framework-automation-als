from behave import *
from src.test.pages.pageDemoRegistro import demoRegistro


@given('Usuario ingresa a la web de OpenCart2 "{datos}"')
def step_impl(context, datos):
    context.pageRegistro = demoRegistro(context)
    global ejecutar 
    ejecutar = context.pageRegistro.lecturaexcel(datos)
    if ejecutar=="SI":
        context.state = None
        context.pageRegistro.inicializarWord(datos)
        context.pageRegistro.abrir_URL(datos)


@when('Usuario da click en la opción Registro')
def step_impl(context):
    global ejecutar 
    if ejecutar=="SI":
        context.pageRegistro = demoRegistro(context)
        context.pageRegistro.click_MyAccount()
        context.pageRegistro.click_Register()
        context.pageRegistro.click_Continue()

@when('Usuario llena los datos de Registro con2 "{datos}"')
def step_impl(context, datos):
    global ejecutar 
    if ejecutar=="SI":
        context.pageRegistro = demoRegistro(context)
        context.pageRegistro.ingresaNombre(datos)
        context.pageRegistro.ingresaApellido(datos)
        context.pageRegistro.ingresaEmail(datos)
        context.pageRegistro.ingresaTelefono(datos)

@when('Usuario ingresa sus claves "{datos}"')
def step_impl(context,datos):
    global ejecutar 
    if ejecutar=="SI":
        context.pageRegistro = demoRegistro(context)
        context.pageRegistro.ingresaClave(datos)
        context.pageRegistro.ingresaConfirmación(datos)
        context.pageRegistro.click_Privacidad()

@then('Se verifica el registro correcto')
def step_impl(context):
    global ejecutar 
    if ejecutar=="SI":
        context.pageRegistro = demoRegistro(context)
        context.pageRegistro.click_Continuar()
        context.pageRegistro.verificarRegistro()
        
    else:
        context.state = "NO-EXECUTED"



