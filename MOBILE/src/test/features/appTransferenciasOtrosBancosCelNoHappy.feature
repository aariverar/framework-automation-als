Feature: Flujos Happy - Transferencias Cel Mibanco APP

  @CEL_ACUMULATIVASNH @HP @xc-DataNoHappy @pg-TransferenciaOtrosBancosCel
  Scenario Outline: Transferencias Acumulativas Celular - Más de 15000
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    #And Usuario realizo "1" transferencias de "14990" "<datos>"
    #When Usuario realiza "1" transferencias de "9" Cel "<datos>"
    When Usuario intenta transferir excendiendo el monto máximo "1.00" Cel "<datos>"
    Then Usuario valida el mensaje de error "Alcanzaste el monto máximo diario de transferencias"
      Examples:
      | datos |
      |     2 |
