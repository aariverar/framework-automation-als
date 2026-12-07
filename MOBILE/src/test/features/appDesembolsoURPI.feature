Feature: Flujos Happy - Desembolso URPI Mibanco APP

  @NCD_Desembolso_URPI @HP @xc-Data_Regresion @pg-DesembolsoURPI @prueba
  Scenario Outline: Desembolso Corto - Urpi MiBanco APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario valida el banner de Desembolso Urpi
    When Usuario da tap al banner de Desembolso
    And Usuario elige si desea seguro o no Urpi "<datos>"
    And Usuario selecciona cuenta a desembolsar "<datos>"
    And Usuario da tap a boton siguiente Urpi
    And Usuario acepta TyC DesembolsoUrpi
    And Usuario extrae el otp del correo "<datos>"
    And Usuario ingresa el codigo otp y da click en el boton Validar DesembolsoEAT
    Then Usuario valida constancia del desembolso Urpi
    And Usuario valida constancia en el correo desembolso Urpi "<datos>"

    Examples:
      | datos |
      |     1 |
      #|     2 |  