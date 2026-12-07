Feature: Flujos No Happy - Transferencias Entre Mis Cuentas Mibanco APP

  @NHP @TransfCPNHP @LimiteMinimo @xc-DataNoHappy @pg-TransferenciaEntreMisCuentas
  Scenario Outline: Transferencias exitosa entre cuentas propias - validacion menos del limite minimo
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap a Entre mis cuentas Mibanco "<datos>"
    When Usuario selecciona la cuenta origen entre_mis_cuentas "<datos>"
    And Usuario selecciona la cuenta destino entre_mis_cuentas "<datos>"
    And Usuario ingresa el monto a transferir transfPropias "<datos>"
    Then Usuario valida el mensaje de error "el monto debe ser mayor o igual a"

    Examples:
      | datos |
      |     1 |
      |     2 |
      |     3 |
      |     4 |

  @NHP @TransfCPNHP @MontoVacioTP @xc-DataNoHappy @pg-TransferenciaEntreMisCuentas
  Scenario Outline: Transferencias exitosa entre cuentas propias - validacion monto vacio
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap a Entre mis cuentas Mibanco "<datos>"
    When Usuario selecciona la cuenta origen entre_mis_cuentas "<datos>"
    And Usuario selecciona la cuenta destino entre_mis_cuentas "<datos>"
    And Usuario ingresa el monto a transferir transfPropias "<datos>"
    Then Usuario valida el mensaje de error "Debe ingresar un monto"

    Examples:
      | datos |
      |     5 |
      |     6 |
      |     7 |
      |     8 |

  @NHP @TransfCPNHP @ExcedeSaldoTP @xc-DataNoHappy @pg-TransferenciaEntreMisCuentas
  Scenario Outline: Transferencias exitosa entre cuentas propias - Excede el saldo disponible
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap a Entre mis cuentas Mibanco "<datos>"
    When Usuario selecciona la cuenta origen entre_mis_cuentas "<datos>"
    And Usuario selecciona la cuenta destino entre_mis_cuentas "<datos>"
    And Usuario ingresa el monto a transferir transfPropias "<datos>"
    Then Usuario valida el mensaje "El monto a transferir excede el saldo disponible"

    Examples:
      | datos |
      |     9 |

  @NHP @TransfCPNHP @TransPropiasCuentaBloqueada @xc-DataNoHappy @pg-TransferenciaEntreMisCuentas
  Scenario Outline: Transferencias Propias Bloqueo Tipo S
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap a Entre mis cuentas Mibanco "<datos>"
    When Usuario selecciona la cuenta origen entre_mis_cuentas "<datos>"
    And Usuario selecciona la cuenta destino entre_mis_cuentas "<datos>"
    And Usuario ingresa el monto a transferir transfPropias "<datos>"
    Then Usuario valida que no se haya podido realizar la transferencia

    Examples:
      | datos |
      |    10 |
      |    11 |
      |    12 |
      |    13 |

  @NHP @TransfCPNHP @TransPropiasCuentaBloqueada2 @xc-DataNoHappy @pg-TransferenciaEntreMisCuentas
  Scenario Outline: Transferencias Propias Bloqueo Diferente a Tipo S
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap a Entre mis cuentas Mibanco "<datos>"
    When Usuario selecciona la cuenta origen entre_mis_cuentas "<datos>"
    And Usuario selecciona la cuenta destino entre_mis_cuentas "<datos>"
    And Usuario ingresa el monto a transferir transfPropias "<datos>"
    Then Usuario valida que no se haya podido realizar la transferencia

    Examples:
      | datos |
      |    14 |
      |    15 |
      |    16 |
      |    17 |
