Feature: Flujos Happy - Desembolso EAT Mibanco APP

  @NCD_Desembolso_EAT @HP @xc-Data_Regresion @pg-DesembolsoEAT @prueba
  Scenario Outline: Desembolso Largo - EAT MiBanco APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario valida el banner de Desembolso
    When Usuario da tap al banner de Desembolso
    And Usuario ingresa el monto a desembolsar "<datos>"
    And Usuario ingresa el dia que desea pagar "<datos>"
    And Usuario ingresa el motivo del prestamo "<datos>"
    And Usuario indica el numero de cuotas "<datos>"
    And Usuario da tap boton LO QUIERO
    And Usuario elige si desea seguro o no "<datos>"
    And Usuario selecciona cuenta a desembolsar "<datos>"
    And Usuario da tap a boton siguiente y valida informacion del desembolso
    And Usuario acepta TyC DesembolsoEAT
    And Usuario extrae el otp del correo "<datos>"
    And Usuario ingresa el codigo otp y da click en el boton Validar DesembolsoEAT
    Then Usuario valida constancia del desembolso
    And Usuario valida constancia en el correo "<datos>"

    Examples:
      | datos |
     |    1 |
  # |     2 |      