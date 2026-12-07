Feature: Flujos Happy - Pago Prestamos Mibanco APP

  @PagoPrestamos @xc-Data_Regresion @pg-PagoPrestamos @prueba
  Scenario Outline: Pago Prestamos - APP Mibanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a opcion pagos
    And Usuario selecionar pagar mis prestamos
    When Usuario selecciona la opcion de pago "<datos>"
    And Usuario seleccionar la cuenta para pagar "<datos>"
    And Usuario da tap a boton siguiente PagoPrestamos
    And Usuario acepta Terminos y Condiciones PagoPrestamos
    And Usuario da tap a pagar mi Prestamo
    Then Usuario valida la constancia del pago de prestamo
    And Usuario valida constancia en el correo PagoPrestamos "<datos>"
    
    Examples:
      | datos |
      |     1 |
    #  |     2 |      