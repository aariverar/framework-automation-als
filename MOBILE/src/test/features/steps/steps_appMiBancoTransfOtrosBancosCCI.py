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
from src.test.pages.pages_appTransferenciasOtrosBancosCCI import APP_TRANSFERENCIASOTROSBANCOSCCI
from src.test.pages.pages_appTransferenciasOtrosBancosCCI2 import APP_TRANSFERENCIASOTROSBANCOSCCI2
from src.test.pages.pages_appTransferenciasOtrosBancosCCI3 import APP_TRANSFERENCIASOTROSBANCOSCCI3
from src.test.pages.pages_appDesembolsoEAT2 import APP_DESEMBOLSOEAT2
import time
import src.test.library.word_generate as generateWord


@given('Usuario ingresa a la opcion de Transferencias y da tap en A otros bancos')
def step_impl(context):
    context.pageBase = BASE_PAGE(context)
    context.pageBaseTransf = BASE_TRANSFERENCIAS(context)
    context.pageTransfCCI = APP_TRANSFERENCIASOTROSBANCOSCCI(context)
    if context.ejecutar=="SI":
        context.pageBase.click_transferencias()
        context.pageBaseTransf.validacion_page_transferencias()
        context.pageBaseTransf.click_transferenciasOtrosBancosCCI()
        context.pageTransfCCI.validacionAotrosBancos()

@when('Usuario ingresa el numero de CCI destino "{datos}"')
def step_impl(context,datos):
    context.pageTransfCCI = APP_TRANSFERENCIASOTROSBANCOSCCI(context)
    if context.ejecutar=="SI":
        context.pageTransfCCI.ingresar_cci(datos)

@when('Usuario seleccionar transferencia inmediata')
def step_impl(context):
    context.pageTransfCCI = APP_TRANSFERENCIASOTROSBANCOSCCI(context)
    if context.ejecutar=="SI":
        context.pageTransfCCI.click_transferencia_inmediata()
        context.pageTransfCCI.validacion_label_transferencia_inmediata()
        

@when('Usuario ingresa el monto a transferir transferencias_cci "{datos}"')
def step_impl(context, datos):
    context.pageTransferencias = APP_TRANSFERENCIASOTRASCUENTA(context)
    context.pageTransfCCI = APP_TRANSFERENCIASOTROSBANCOSCCI(context)
    if context.ejecutar=="SI":
        context.pageTransfCCI.ingresar_monto(datos)
        context.pageTransferencias.click_siguiente(logWord=False)
    
@when('Usuario verifica informacion de la transferencias_cci "{datos}"')
def step_impl(context, datos):
    context.pageTransfCCI2 = APP_TRANSFERENCIASOTROSBANCOSCCI2(context)
    context.pageDesembolsoEAT2 = APP_DESEMBOLSOEAT2(context)
    if context.ejecutar=="SI":
        context.pageTransfCCI2.validacion_paso2() 
        context.pageDesembolsoEAT2.boton_más_informacion(logWord=False)
        context.pageTransfCCI2.verifica_informacion_transferencia_cci(datos)
        context.pageTransfCCI2.boton_menos_informacion()

@when('Usuario acepta TyC de la transferencias_cci')
def step_impl(context):
    context.pageTransfCCI2 = APP_TRANSFERENCIASOTROSBANCOSCCI2(context)
    context.pageTransfCel3 = APP_TRANSFERENCIASOTROSBANCOSCEL3(context)
    if context.ejecutar=="SI":
        context.pageTransfCCI2.click_acepto_terminos_y_condiciones()
        context.pageTransfCCI2.aceptar_tyc()

        flagValidacion=False
        countTry=0
        while flagValidacion==False and countTry<10:
            context.pageTransfCel3.click_transferir(logWord=False)
            flagValidacion= context.pageTransfCel3.esperarPantallaOTP_TransfCel()
            if flagValidacion==False:
                context.pageTransfCel3.click_aceptar_Ups()
                countTry+=1

        if flagValidacion==False:
            generateWord.send_text("[ERROR] Error en la carga de pantalla OTP")
            img_name = generateWord.add_image_to_word(context.mdriver)
            context.nameImg.append(img_name)
            raise AssertionError("[ERROR] Error en la carga de pantalla OTP")
        

@then('Usuario valida la constancia de transferencia exitosa transferencias_cci "{datos}"')
def step_impl(context, datos):
    context.pageTransfCel4 = APP_TRANSFERENCIASOTROSBANCOSCEL4(context)
    context.pageDesembolsoEAT2 = APP_DESEMBOLSOEAT2(context)
    context.pageTransfCCI2 = APP_TRANSFERENCIASOTROSBANCOSCCI2(context)
    context.pageTransfCCI3 = APP_TRANSFERENCIASOTROSBANCOSCCI3(context)
    context.pageTransfOtrasCuentas3 = APP_TRANSFERENCIASOTRASCUENTA3(context)
    if context.ejecutar=="SI":
        #CONSTANCIA NUEVA VERSION
        context.pageTransfCCI3.verificacion_page_constancia_cci()
        context.pageTransfCCI3.verifica_constancia_cci(datos)
        context.pageTransfCCI3.guardar_numero_operacion()
        context.pageTransfCCI3.compartir_constancia_cci()
        context.pageTransfCCI3.boton_ir_inicio_cci()

        
        #CONSTANCIA DE ANTIGUA VERSION
        # context.pageTransfCel4.verificacion_constancia_transfCel_paso_4()
        # context.pageDesembolsoEAT2.boton_más_informacion(logWord=False)
        # context.pageTransfCCI2.verifica_informacion_transferencia_cci(datos)
        # context.pageTransfCel4.guardar_numero_operacion()
        # context.pageTransfCCI2.boton_menos_informacion()        
        # context.pageTransfOtrasCuentas3.boton_compartir_constancia()
        # context.pageTransfCel4.click_terminar()

@then('Usuario valida constancia de transferencia a otros bancos cci en el correo "{datos}"')
def step_impl(context, datos):
    context.pageOUTLOOK= OUTLOOK_OTP(context)
    if context.ejecutar=="SI":
        context.pageOUTLOOK.inicializar_driver_chrome()
        context.pageOUTLOOK.abrir_Outlook()
        context.pageOUTLOOK.input_email(datos)
        context.pageOUTLOOK.click_siguiente()
        context.pageOUTLOOK.input_password(datos)
        context.pageOUTLOOK.click_siguiente()
        context.pageOUTLOOK.refrescar_outlook()
        context.pageOUTLOOK.click_correo_transferencia_cci()
        context.pageOUTLOOK.validacion_constancia_transferencia_otras_bancos_cci()
        context.pageOUTLOOK.cerrarDriver()

#STEPS PARA ACUMULATIVAS

@given('Usuario realizo "{cantidad}" transferencias de "{monto}" "{datos}"')
def step_impl(context,cantidad,monto,datos):
    context.pageTransfCCI = APP_TRANSFERENCIASOTROSBANCOSCCI(context)
    context.pageTransfCCI2 = APP_TRANSFERENCIASOTROSBANCOSCCI2(context)
    context.pageTransfCCI3 = APP_TRANSFERENCIASOTROSBANCOSCCI3(context)
    context.pageBase = BASE_PAGE(context)
    context.pageBaseTransf = BASE_TRANSFERENCIAS(context)
    context.pageTransferencias = APP_TRANSFERENCIASOTRASCUENTA(context)
    context.pageTransfCel3 = APP_TRANSFERENCIASOTROSBANCOSCEL3(context)
    context.pageTransfCel4 = APP_TRANSFERENCIASOTROSBANCOSCEL4(context)
    context.pageDesembolsoEAT2 = APP_DESEMBOLSOEAT2(context)
    context.pageTransfOtrasCuentas3 = APP_TRANSFERENCIASOTRASCUENTA3(context)
    context.pageOlvideClave2 = APP_OLVIDE2(context)
    context.pageConfirmacion = APP_MODO_CONFIRMACION(context)
    context.pageOUTLOOK = OUTLOOK_OTP(context)
    if context.ejecutar=="SI":
        context.pageBase.click_transferencias()
        for i in range(int(cantidad)):
            context.pageBaseTransf.validacion_page_transferencias(logWord=False)
            context.pageBaseTransf.click_transferenciasOtrosBancosCCI(logWord=False)
            context.pageTransfCCI.validacionAotrosBancos(logWord=False)
            flag = context.pageTransferencias.click_seleccionarUnaCuentaOrigen(logWord=False)
            if flag:
                context.pageTransferencias.seleccionarCuenta(datos,logWord=False)
            context.pageTransfCCI.ingresar_cci(datos, logWord=False)
            context.pageTransfCCI.click_transferencia_inmediata(logWord=False)
            context.pageTransfCCI.validacion_label_transferencia_inmediata(logWord=False)
            context.pageTransfCCI.ingresar_monto(datos,logWord=False,montoEnDuro=monto)
            context.pageTransferencias.click_siguiente(logWord=False)
            context.pageTransfCCI2.validacion_paso2(logWord=False) 
            context.pageTransfCCI2.click_acepto_terminos_y_condiciones()
            context.pageTransfCCI2.aceptar_tyc(logWord=False)

            flagValidacion=False
            countTry=0
            while flagValidacion==False and countTry<10:
                context.pageTransfCel3.click_transferir(logWord=False)
                flagValidacion= context.pageTransfCel3.esperarPantallaOTP_TransfCel()
                if flagValidacion==False:
                    context.pageTransfCel3.click_aceptar_Ups()
                    countTry+=1
            if flagValidacion==False:
                generateWord.send_text("[ERROR] Error en la carga de pantalla OTP")
                img_name = generateWord.add_image_to_word(context.mdriver)
                context.nameImg.append(img_name)
                raise AssertionError("[ERROR] Error en la carga de pantalla OTP")
            
            context.pageOUTLOOK.inicializar_driver_chrome()
            context.pageOUTLOOK.abrir_Outlook()
            context.pageOUTLOOK.input_email(datos)
            context.pageOUTLOOK.click_siguiente()
            context.pageOUTLOOK.input_password(datos)
            context.pageOUTLOOK.click_siguiente()
            context.pageOUTLOOK.click_ultimocorreo()
            context.pageOUTLOOK.extraerOTP_Login(logWord=False)
            context.pageOUTLOOK.cerrarDriver()
            context.pageOlvideClave2.ingresa_otp_login(logWord=False)
            context.pageConfirmacion.tap_validar_otp(logWord=False)

            #CONSTANCIA NUEVA VERSION
            context.pageTransfCCI3.verificacion_page_constancia_cci()
            generateWord.send_text(f"Se realiza la transferencia numero {i+1}")
            context.pageTransfCCI3.verifica_constancia_cci(datos)
            context.pageTransfCCI3.boton_ir_inicio_cci(logWord=False)

            #CONSTANCIA ANTIGUA
            # context.pageTransfCel4.verificacion_constancia_transfCel_paso_4()
            # context.pageDesembolsoEAT2.boton_más_informacion(logWord=False)
            # generateWord.send_text(f"Se realiza la transferencia numero {i+1}")
            # context.pageTransfCCI2.verifica_informacion_transferencia_cci(datos)  
            # context.pageTransfCel4.click_terminar()

@when('Usuario realiza la 3era transferencia de "{monto}" "{datos}"')
def step_impl(context,monto,datos):
    context.pageTransfCCI = APP_TRANSFERENCIASOTROSBANCOSCCI(context)
    context.pageTransfCCI2 = APP_TRANSFERENCIASOTROSBANCOSCCI2(context)
    context.pageTransfCCI3 = APP_TRANSFERENCIASOTROSBANCOSCCI3(context)
    context.pageBase = BASE_PAGE(context)
    context.pageBaseTransf = BASE_TRANSFERENCIAS(context)
    context.pageTransferencias = APP_TRANSFERENCIASOTRASCUENTA(context)
    context.pageTransfCel3 = APP_TRANSFERENCIASOTROSBANCOSCEL3(context)
    context.pageTransfCel4 = APP_TRANSFERENCIASOTROSBANCOSCEL4(context)
    context.pageDesembolsoEAT2 = APP_DESEMBOLSOEAT2(context)
    context.pageTransfOtrasCuentas3 = APP_TRANSFERENCIASOTRASCUENTA3(context)
    context.pageOlvideClave2 = APP_OLVIDE2(context)
    context.pageConfirmacion = APP_MODO_CONFIRMACION(context)
    context.pageOUTLOOK = OUTLOOK_OTP(context)
    if context.ejecutar=="SI":
        generateWord.send_text(f"Se realiza la ultima transferencia acumulativa")
        context.pageBaseTransf.validacion_page_transferencias(logWord=False)
        context.pageBaseTransf.click_transferenciasOtrosBancosCCI(logWord=False)
        context.pageTransfCCI.validacionAotrosBancos(logWord=False)
        flag = context.pageTransferencias.click_seleccionarUnaCuentaOrigen(logWord=False)
        if flag:
            context.pageTransferencias.seleccionarCuenta(datos,logWord=False)
        context.pageTransfCCI.ingresar_cci(datos, logWord=False)
        context.pageTransfCCI.click_transferencia_inmediata(logWord=False)
        context.pageTransfCCI.validacion_label_transferencia_inmediata(logWord=False)
        context.pageTransfCCI.ingresar_monto(datos,montoEnDuro=monto)
        context.pageTransferencias.click_siguiente(logWord=False)
        context.pageTransfCCI2.validacion_paso2(logWord=False) 
        context.pageTransfCCI2.click_acepto_terminos_y_condiciones()
        context.pageTransfCCI2.aceptar_tyc(logWord=False)

        flagValidacion=False
        countTry=0
        while flagValidacion==False and countTry<10:
            context.pageTransfCel3.click_transferir()
            flagValidacion= context.pageTransfCel3.esperarPantallaOTP_TransfCel()
            if flagValidacion==False:
                context.pageTransfCel3.click_aceptar_Ups()
                countTry+=1
        if flagValidacion==False:
            generateWord.send_text("[ERROR] Error en la carga de pantalla OTP")
            img_name = generateWord.add_image_to_word(context.mdriver)
            context.nameImg.append(img_name)
            raise AssertionError("[ERROR] Error en la carga de pantalla OTP")
        
        context.pageOUTLOOK.inicializar_driver_chrome()
        context.pageOUTLOOK.abrir_Outlook()
        context.pageOUTLOOK.input_email(datos)
        context.pageOUTLOOK.click_siguiente()
        context.pageOUTLOOK.input_password(datos)
        context.pageOUTLOOK.click_siguiente()
        context.pageOUTLOOK.click_ultimocorreo()
        context.pageOUTLOOK.extraerOTP_Login(logWord=False)
        context.pageOUTLOOK.cerrarDriver()
        context.pageOlvideClave2.ingresa_otp_login(logWord=False)
        context.pageConfirmacion.tap_validar_otp(logWord=False)