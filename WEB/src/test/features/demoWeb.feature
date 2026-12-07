Feature: Demo Web Aplicacion OpenCart

  @PruebaExcel1
  Scenario Outline: Registro Exitoso
    Given Usuario ingresa a la web de OpenCart2 "<datos>"
    When Usuario da click en la opción Registro
    And Usuario llena los datos de Registro con2 "<datos>"
    And Usuario ingresa sus claves "<datos>"
    Then Se verifica el registro correcto

    Examples:
      | datos |
      |     1 |
      |     2 |
      |     3 |

  @PruebaExcel2 @Login
  Scenario Outline: Login Exitoso
    Given Usuario ingresa nuevamente a la web de OpenCart "<datos>"
    When Usuario da click en la opcion Login
    And Usuario ingesa su correo "<datos>"
    And Usuario ingresa su contraseña "<datos>"
    Then Se verifica el Login correcto

    Examples:
      | datos |
      |     1 |
      |     2 |
      |     3 |
