from behave import *
from src.test.pages.pageDemoLogin import demoLogin
from src.test.pages.pageDemoRegistro import demoRegistro

@given('Usuario ingresa nuevamente a la web de OpenCart "{datos}"')
def step_impl(context, datos):
    context.pageLogin = demoLogin(context)
    global ejecutar 
    ejecutar = context.pageLogin.lecturaexcel(datos)
    if ejecutar=="SI":
        context.state = None
        context.pageLogin.inicializarWord(datos)
        context.pageLogin.abrir_URL(datos)
    else:
        context.state = "NO-EXECUTED"


@when('Usuario da click en la opcion Login')
def step_impl(context):
    global ejecutar
    if ejecutar=="SI":
        context.pageRegistro = demoRegistro(context)
        context.pageRegistro.click_MyAccount()
        context.pageRegistro.click_Register()
      

@when('Usuario ingesa su correo "{datos}"')
def step_impl(context, datos):
    global ejecutar
    if ejecutar=="SI":
        context.pageLogin = demoLogin(context)
        context.pageLogin.ingresaEmail(datos)
    


@when('Usuario ingresa su contraseña "{datos}"')
def step_impl(context,datos):
    global ejecutar
    if ejecutar=="SI":
        context.pageLogin = demoLogin(context)
        context.pageLogin.ingresaClave(datos)
    


@then('Se verifica el Login correcto')
def step_impl(context):
    global ejecutar
    if ejecutar=="SI":
        context.pageLogin = demoLogin(context)
        context.pageLogin.click_Login()
        context.pageLogin.verificarLogueo()
    else:
        context.state = "NO-EXECUTED"