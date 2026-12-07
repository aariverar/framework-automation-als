Feature: Flujos No Happy - Transferencias Otras Cuentas Mibanco APP

  @NHP @TransfOCNHP @LimiteMinimo2  @xc-DataNoHappy @pg-TransferenciasOtrasCuentas
  Scenario Outline: Transferencias a otras cuentas - validacion menos del limite minimo
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco "<datos>"
    When Usuario selecciona la cuenta origen transferencias_otras_cuentas "<datos>"
    And Usuario ingresa la cuenta destino transferencias_otras_cuentas "<datos>"
    And Usuario selecciona el tipo de moneda transferencias_otras_cuentas "<datos>"
    And Usuario ingresa menos del monto minimo a transferir "<datos>"
    Then Usuario valida el mensaje de error "el monto debe ser mayor o igual a"

    Examples:
      | datos |
      |     1 |
      |     3 |
      |     5 |
      |     7 |

  @NHP @TransfOCNHP @LimiteMaximo  @xc-DataNoHappy @pg-TransferenciasOtrasCuentas
  Scenario Outline: Transferencias a otras cuentas - validacion más del limite maximo
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco "<datos>"
    When Usuario selecciona la cuenta origen transferencias_otras_cuentas "<datos>"
    And Usuario ingresa la cuenta destino transferencias_otras_cuentas "<datos>"
    And Usuario selecciona el tipo de moneda transferencias_otras_cuentas "<datos>"
    And Usuario ingresa menos del monto minimo a transferir "<datos>"
    Then Usuario valida el mensaje de error "el monto debe ser menor o igual a"
    Examples:
      | datos |  
    #  |     2 |
    #  |     4 |
     # |     6 |
    #  |     8 |
    #  |    13 |
      |    14 |
      # |    15 |
      # |    16 |       
  
  @NHP @TransfOCNHP @MontoVacioTO  @xc-DataNoHappy @pg-TransferenciasOtrasCuentas
  Scenario Outline: Transferencias a otras cuentas - validacion monto vacio
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco "<datos>"
    When Usuario selecciona la cuenta origen transferencias_otras_cuentas "<datos>"
    And Usuario ingresa la cuenta destino transferencias_otras_cuentas "<datos>"
    And Usuario selecciona el tipo de moneda transferencias_otras_cuentas "<datos>"
    And Usuario ingresa menos del monto minimo a transferir "<datos>"
    Then Usuario valida el mensaje de error "Debe ingresar un monto"
  
    Examples:
      | datos | 
      #|     9 |
      #|    10 |
      |    11 |
      #|    12 |

  @NHP @TransfOCNHP @OtpErroneo  @xc-DataNoHappy @pg-TransferenciasOtrasCuentas
  Scenario Outline: Transferencias a otras cuentas - validar OTP erroneo
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco "<datos>"
    When Usuario selecciona la cuenta origen transferencias_otras_cuentas "<datos>"
    And Usuario ingresa la cuenta destino transferencias_otras_cuentas "<datos>"
    And Usuario selecciona el tipo de moneda transferencias_otras_cuentas "<datos>"
    And Usuario ingresa el monto a transferir "<datos>"
    And Usuario da tap en el boton Siguiente transferencias_otras_cuentas "<datos>"
    And Usuario verifica informacion de la transferencia "<datos>"
    And Usuario extrae el otp del correo "<datos>"
    And Usuario ingresa codigo otp erroneo y da tap en el boton validar
    Then Usuario valida el mensaje "codigo ingresado no es valido"

    Examples:
      | datos |
      |    17 |

  @NHP @TransfOCNHP @ExcedeSaldoTOC  @xc-DataNoHappy @pg-TransferenciasOtrasCuentas
  Scenario Outline: Transferencias a otras cuentas - Excede el saldo disponible
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco "<datos>"
    When Usuario selecciona la cuenta origen transferencias_otras_cuentas "<datos>"
    And Usuario ingresa la cuenta destino transferencias_otras_cuentas "<datos>"
    And Usuario selecciona el tipo de moneda transferencias_otras_cuentas "<datos>"
    And Usuario ingresa el monto a transferir "<datos>"
    Then Usuario valida el mensaje "El monto a transferir excede el saldo disponible"
   
    Examples:
      | datos |
      # |    13 |
      # |    14 |
      # |    15 |
      # |    16 |          
     # |    18 |

  @NHP @TransfCPNHP @TransOtrasCuentaBloqueada @xc-DataNoHappy @pg-TransferenciasOtrasCuentas
  Scenario Outline: Transferencias Terceros MIBANCO - Desde Cuenta Bloqueo Tipo S
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco "<datos>"
    When Usuario selecciona la cuenta origen transferencias_otras_cuentas "<datos>"
    And Usuario ingresa la cuenta destino transferencias_otras_cuentas "<datos>"
    And Usuario selecciona el tipo de moneda transferencias_otras_cuentas "<datos>"
    And Usuario ingresa el monto a transferir "<datos>"
    And Usuario da tap en el boton Siguiente transferencias_otras_cuentas "<datos>"
    Then Usuario valida el mensaje "No se peude realizar transferencias."

    Examples:
      | datos |
      # |    19 |
      # |    20 |
      # |    21 |
      # |    22 |

  @NHP @TransfCPNHP @TransOtrasCuentaBloqueadaDif @xc-DataNoHappy @pg-TransferenciasOtrasCuentas
  Scenario Outline: Transferencias Terceros MIBANCO - Hacia Cuenta Bloqueo diferente a tipo S
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco "<datos>"
    When Usuario selecciona la cuenta origen transferencias_otras_cuentas "<datos>"
    And Usuario ingresa la cuenta destino transferencias_otras_cuentas "<datos>"
    And Usuario selecciona el tipo de moneda transferencias_otras_cuentas "<datos>"
    And Usuario ingresa el monto a transferir "<datos>"
    And Usuario da tap en el boton Siguiente transferencias_otras_cuentas "<datos>"
    Then Usuario valida el mensaje "No se peude realizar transferencias."

    Examples:
      | datos |
     # |    23 |
     # |    24 |
     # |    25 |
     # |    26 |