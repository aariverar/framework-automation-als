Feature: Flujos Happy - Transferencias Cel Mibanco APP

  @NCD_TRANSF_CEL @HP  @xc-Data_Regresion @pg-TransferenciaOtrosBancosCel
  Scenario Outline: Transferencias exitosa a otras bancos celular Mibanco APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap en A otros bancos con Celular
    When Usuario selecciona la cuenta origen "<datos>"
    And Usuario ingresa el numero de contacto "<datos>"
    And Usuario ingresa el monto a transferir transferencias_cel "<datos>"
    And Usuario verifica informacion de la transferencias_cel "<datos>"
    And Usuario acepta TyC de la transferencias_cel
    And Usuario extrae el otp del correo "<datos>"
    And Usuario ingresa el codigo otp y da click en el boton Validar "<datos>"
    Then Usuario valida la constancia de transferencia exitosa transferencias_cel "<datos>"
    And Usuario valida constancia de transferencia a otros bancos con celular en el correo "<datos>"

    Examples:
      | datos |
      |     1 |
    #  |     2 |
    #  |     3 |
     # |     4 |

  @CEL_ACUMULATIVAS @HP @xc-Data_Regresion @pg-TransferenciaOtrosBancosCel
  Scenario Outline: Transferencias Acumulativas de 15000 soles exitosa a otros bancos por celular Mibanco APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario realizo "1" transferencias de "14000" "<datos>"
    When Usuario realiza "2" transferencias de "500" Cel "<datos>"
    Then Usuario valida constancia de transferencia a otros bancos con celular en el correo "<datos>"
      Examples:
      | datos |
      |     5 |

    