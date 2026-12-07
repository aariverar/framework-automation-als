Feature: Flujos No Happy - Cancelacion de Cuenta
 
 @NHP @CancelacionNHP1 @xc-DataNoHappy @pg-CancelacionCta
 Scenario Outline: Cancelacion de Cuenta - Validar no permita cancelar una cuenta Ahorro Facil
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona la cuenta a cancelar "<datos>"
    Then Usuario valida que no puede cancelar una cuenta Ahorro Facil
    
    Examples:
      | datos |
      |     1 |

 @NHP @CancelacionNHP2 @xc-DataNoHappy @pg-CancelacionCta
 Scenario Outline: Cancelacion de Cuenta - Validar no permita cancelar una cuenta con saldo
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona la cuenta a cancelar "<datos>"
    And Usuario da tap en el boton de Cancelar Cuenta
    And Usuario da tap en el boton Si cancelar de la ventana modal
    Then Usuario valida que no puede cancelar una cuenta con saldo disponible
    
    Examples:
      | datos |
      |     2 |


  