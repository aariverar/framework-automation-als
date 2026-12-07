Feature: Flujos Happy - Registro con Tarjeta Mibanco APP

  @NCD_Registro @HP @xc-Data_Regresion @pg-Registro
  Scenario Outline: Registro exitoso con Tarjeta en APP MiBanco
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario da tap al boton Registrate
    And Usuario da tap a registrarme con mi tarjeta de debito "<datos>"
    And Usuario ingresa su documento, tarjeta y clave de cajero registro "<datos>"
    And Usuario da tap en el boton Siguiente registro "<datos>"
    And Usuario extrae el otp del correo registro"<datos>"
    And Usuario ingresa el codigo otp y da click en el boton Siguiente "<datos>"
    And Usuario ingresa la nueva clave de internet registro "<datos>"
    And Usuario confirma la nueva clave de internet registro "<datos>"
    And Usuario acepta los terminos y condiciones y da click en el boton Aceptar "<datos>"
    And Usuario da clik en el boton Crear mi nueva clave de internet registro"<datos>"
    Then Usuario valida el mensaje de Felicitaciones te registraste exitosamente "<datos>"
    And Usuario ingresa a la app con la contraseña creada "<datos>"
    And Usuario valida el correo de confirmacion de registro del cliente en NCD "<datos>"

    Examples:
      | datos |
      |     1 |

  @NCD_Registro2 @HP @SquadLannister @DR @xc-Data_Regresion @pg-Registro
  Scenario Outline: Registro exitoso con Tarjeta en APP MiBanco
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del primer login
    When Usuario da tap al boton Registrate
    And Usuario da tap a registrarme con mi tarjeta de debito "<datos>"
    And Usuario ingresa su documento, tarjeta y clave de cajero registro "<datos>"
    And Usuario da tap en el boton Siguiente registro "<datos>"
    And Usuario extrae el otp del correo registro"<datos>"
    And Usuario ingresa el codigo otp y da click en el boton Siguiente "<datos>"
    And Usuario ingresa la nueva clave de internet registro "<datos>"
    And Usuario confirma la nueva clave de internet registro "<datos>"
    And Usuario acepta los terminos y condiciones y da click en el boton Aceptar "<datos>"
    And Usuario da clik en el boton Crear mi nueva clave de internet registro"<datos>"
    Then Usuario valida el mensaje de Felicitaciones te registraste exitosamente "<datos>"
    And Usuario ingresa a la app con la contraseña creada "<datos>"
    And Usuario valida el correo de confirmacion de registro del cliente en NCD "<datos>"

    Examples:
      | datos |
      #|     7 |
      # |     8 |
      # |     9 |
      |    11 |
      |    12 |
      |    13 |
      |    14 |
      |    15 |
