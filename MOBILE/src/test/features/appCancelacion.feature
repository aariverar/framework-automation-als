Feature: Flujos Happy - Cancelacion de Cuenta Mibanco APP

  @NCD_CancelarCuenta2 @HP @xc-Data_Regresion @pg-CancelacionCta
  Scenario Outline: Cancelacion de cuenta Mibanco APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona la cuenta a cancelar "<datos>"
    And Usuario da tap en el boton de Cancelar Cuenta
    And Usuario da tap en el boton Si cancelar de la ventana modal
    And Usuario visualiza la pantalla de confirmacion de cancelacion de cuenta
    And Usuario de tap al boton confirmar
    And Usuario extrae el otp del correo "<datos>"
    And Usuario ingresa el codigo otp y da click en el boton Validar 2 "<datos>"
    Then Usuario valida la costancia de cancelacion de cuenta
    And Usuario valida el correo de confirmacion de cancelacion de cuenta "<datos>"

    Examples:
      | datos |
     # |     4 |
      |     3 |
    # |     1 |
     #|     2 |
