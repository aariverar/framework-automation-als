Feature: Flujos Happy - Transferencias entre Cuentas propias Mibanco APP

  @NCD_TransferenciaCuentasPropias @NCD_HAPPY_PATH @xc-Data_Regresion @pg-TransferenciaEntreMisCuentas
  Scenario Outline: Transferencias exitosa entre cuentas propias Mibanco APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap a Entre mis cuentas Mibanco "<datos>"
    When Usuario selecciona la cuenta origen entre_mis_cuentas "<datos>"
    And Usuario selecciona la cuenta destino entre_mis_cuentas "<datos>"
    And Usuario ingresa el monto a transferir transfPropias "<datos>"
    And Usuario da tap en el boton Siguiente transfPropias "<datos>"
    And Usuario verifica informacion de la transferencia Propia "<datos>"
    And Usuario da click en el boton transferir "<datos>"
    Then Usuario valida la constancia de transferencia exitosa transfPropias "<datos>"
    And Usuario valida constancia de transferencia entre mis cuentas en el correo "<datos>"

    Examples:
      | datos |
     # |     3 |
      |     4 |
    
    # Examples:
    #   | datos |
    #   |     3 |
    #   |     4 |
    #  # |     1 |
    #  # |     2 |
    # #  |     5 |
    # #  |     6 |  
    # #  |     7 |
    # #  |     8 |      
    # @REG
    # Examples:
    #   | datos |
    #   |     1 |
    #   |     3 |
    #   |     6 |
    #   |     8 |
