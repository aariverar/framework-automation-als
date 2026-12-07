Feature: Flujos No Happy - Desembolso EAT Mibanco APP


  #EN DESARROLLO - PENDIENTE ESTABILIDAD DE AMBIENTE
  @NHP @DesembolsoEARNHP @xc-DataNoHappy @pg-DesembolsoEAT
  Scenario Outline: Desembolso Largo - Validar que no te permita realizar el desembolso si no aceptas los TYC.
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario valida el banner de Desembolso
    When Usuario da tap al banner de Desembolso
    And Usuario ingresa el monto a desembolsar "<datos>"
    And Usuario ingresa el dia que desea pagar "<datos>"
    And Usuario ingresa el motivo del prestamo "<datos>"
    And Usuario indica el numero de cuotas "<datos>"
    And Usuario da tap boton LO QUIERO
    And Usuario elige si desea seguro o no "<datos>"
    And Usuario selecciona cuenta a desembolsar "<datos>"
    And Usuario da tap a boton siguiente y valida informacion del desembolso
    And Usuario acepta TyC DesembolsoEAT
    Then Usuario valida que no pueda realizar el desembolso
    And Usuario valida constancia en el correo "<datos>"

    Examples:
      | datos |
      |     1 |

