Feature: Flujos Happy - Transferencias a Otras Cuentas Mibanco APP

  @NCD_TransferenciaOtrasCuentas2 @HP @xc-Data_Regresion @pg-TransferenciasOtrasCuentas
  Scenario Outline: Transferencias exitosa a otras cuentas Mibanco APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco "<datos>"
    When Usuario selecciona la cuenta origen transferencias_otras_cuentas "<datos>"
    And Usuario ingresa la cuenta destino transferencias_otras_cuentas "<datos>"
    And Usuario selecciona el tipo de moneda transferencias_otras_cuentas "<datos>"
    And Usuario ingresa el monto a transferir "<datos>"
    And Usuario da tap en el boton Siguiente transferencias_otras_cuentas "<datos>"
    And Usuario verifica informacion de la transferencia "<datos>"
    And Usuario extrae el otp del correo "<datos>"
    And Usuario ingresa el codigo otp y da click en el boton Validar transferencias_otras_cuentas "<datos>"
    Then Usuario valida la constancia de transferencia exitosa transferencias_otras_cuentas "<datos>"
    And Usuario valida constancia de transferencia a otras cuentas en el correo "<datos>"

    Examples:
      | datos |
     #  |     1 |
      # |     2 |
      # |     3 |
      # |     4 |
     #  |     5 |
      # |     6 |
      # |     7 |
      # |     8 |
      # |     9 |
      # |    10 |
      # |    11 |
      #|    12 |
    #   |    13 |
      # |    14 |
      # |    15 |
      # |    16 |
       |    17 |
      # |    18 |
      # |    19 |
      # |    20 |
