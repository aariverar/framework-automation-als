Feature: Flujos No Happy - Transferencias Interbancarias CCI Mibanco APP

  @REG @CCI_MONTOMIN @HP @xc-DataNoHappy @pg-TransferenciaOtrosBancosCCI
  Scenario Outline: Transferencias a otros bancos - validacion menos del limite minimo
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap en A otros bancos
    When Usuario selecciona la cuenta origen "<datos>"
    And Usuario ingresa el numero de CCI destino "<datos>"
    And Usuario seleccionar transferencia inmediata
    And Usuario ingresa el monto a transferir transferencias_cci "<datos>"
    Then Usuario valida el mensaje de error validacion monto menor limite minimo
    Examples:
      | datos |
    #  |     1 |
      |     2 |

  @REG @CCI_MONTOSUP @HP @xc-DataNoHappy @pg-TransferenciaOtrosBancosCCI
  Scenario Outline: Transferencias a otros bancos - validacion más del limite máximo
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap en A otros bancos
    When Usuario selecciona la cuenta origen "<datos>"
    And Usuario ingresa el numero de CCI destino "<datos>"
    And Usuario seleccionar transferencia inmediata
    And Usuario ingresa el monto a transferir transferencias_cci "<datos>"
    Then Usuario valida el mensaje de error validacion monto mayor limite maximo
    Examples:
      | datos |
      |     3 |
      |     4 |