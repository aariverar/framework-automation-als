Feature: Flujos No Happy - Apertura de Cuenta Mibanco APP

  @NHP @AperturaNHP @xc-DataNoHappy @pg-AperturaCta
  Scenario Outline: Validar que solo se permita realizar la apertura de una cuenta ahorro por dia
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario ingresa a Abre tu cuenta de Ahorros aqui "<datos>"
    And Usuario selecciona el tipo de cuenta "<datos>"
    And Usuario selecciona el tipo de moneda "<datos>"
    And Usuario da click en el boton Abrir cuenta del paso 1 "<datos>"
    Then Usuario visualizara el modal "Superaste el numero maximo de aperturas de cuentas diaras"
    

    Examples:
      | datos |
      |     1 |

  @NHP @AperturaCENHP @xc-DataNoHappy @pg-AperturaCta
  Scenario Outline: Validar que no permita aperturar cuenta con Cliente CE
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario ingresa a Abre tu cuenta de Ahorros aqui "<datos>"
    And Usuario selecciona el tipo de cuenta "<datos>"
    And Usuario selecciona el tipo de moneda "<datos>"
    And Usuario da click en el boton Abrir cuenta del paso 1 "<datos>"
    Then Usuario visualizara el modal "acércate a las agencia más cercana"
    

    Examples:
      | datos |
      |     2 |