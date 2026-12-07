Feature: Flujos Happy - Apertura de Cuenta Mibanco APP

  @NCD_AperturaCta_DNI @HP @xc-Data_Regresion @pg-AperturaCta
  Scenario Outline: Apertura de Cuenta de clientes con DNI Mibanco APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario ingresa a Abre tu cuenta de Ahorros aqui "<datos>"
    And Usuario selecciona el tipo de cuenta "<datos>"
    And Usuario selecciona el tipo de moneda "<datos>"
    And Usuario da click en el boton Abrir cuenta del paso 1 "<datos>"
    And Usuario da click en el boton Entiendo de la ventana modal "<datos>"
    And Usuario acepta los terminos y condiciones y residencia fiscal "<datos>"
    And Usuario da click en el boton Abrir cuenta del paso 2
    And Usuario extrae codigo de otp desde su correo "<datos>"
    And Usuario ingresa el codigo otp y da click en el boton Validar 2 "<datos>"
    Then Usuario valida la constancia de creacion de cuenta exitosa "<datos>"
    And Usuario ingresa a su correo outlook y da click en el ultimo correo recibido apertura "<datos>"
    And Usuario valida el correo de confirmacion de apertura de cuenta "<datos>"

    Examples:
      | datos |
     # |     1 |
    #  |     2 |
      |     3 |
     #|     4 |
