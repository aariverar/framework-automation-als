Feature: Flujos Happy - Transferencias Interbancarias CCI Mibanco APP

  @NCD_TRANSF_CCI @HP @xc-Data_Regresion @pg-TransferenciaOtrosBancosCCI
  Scenario Outline: Transferencias exitosa a otros bancos CCI Mibanco APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap en A otros bancos
    When Usuario selecciona la cuenta origen "<datos>"
    And Usuario ingresa el numero de CCI destino "<datos>"
    And Usuario seleccionar transferencia inmediata
    And Usuario ingresa el monto a transferir transferencias_cci "<datos>"
    And Usuario verifica informacion de la transferencias_cci "<datos>"
    And Usuario acepta TyC de la transferencias_cci
    And Usuario extrae el otp del correo "<datos>"
    And Usuario ingresa el codigo otp y da click en el boton Validar "<datos>"
    Then Usuario valida la constancia de transferencia exitosa transferencias_cci "<datos>"
    And Usuario valida constancia de transferencia a otros bancos cci en el correo "<datos>"

    Examples:
      | datos |
      |     1 |
      # |     2 |
      # |     3 |
      #  |     4 |

  @CCI_ACUMULATIVAS @HP @xc-Data_Regresion @pg-TransferenciaOtrosBancosCCI
  Scenario Outline: Transferencias Acumulativas de 15000 soles exitosa a otros bancos CCI Mibanco APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario realizo "2" transferencias de "6000" "<datos>"
    When Usuario realiza la 3era transferencia de "3000" "<datos>"
    Then Usuario valida la constancia de transferencia exitosa transferencias_cci "<datos>"
    And Usuario valida constancia de transferencia a otros bancos cci en el correo "<datos>"
      Examples:
      | datos |
      |     5 |

  @CCI_ACUMULATIVADOLAR @HP @xc-Data_Regresion @pg-TransferenciaOtrosBancosCCI
  Scenario Outline: Transferencias Acumulativas de 5000 dolares exitosa a otros bancos CCI Mibanco APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario realizo "2" transferencias de "2000" "<datos>"
    When Usuario realiza la 3era transferencia de "1000" "<datos>"
    Then Usuario valida la constancia de transferencia exitosa transferencias_cci "<datos>"
    And Usuario valida constancia de transferencia a otros bancos cci en el correo "<datos>"
      Examples:
      | datos |
      |     6 |

