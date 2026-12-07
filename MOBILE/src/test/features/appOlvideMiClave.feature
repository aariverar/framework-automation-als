Feature: Flujos Happy - Olvide Mi Clave Mibanco APP

  @NCD_OlvideMiClave3 @HP @xc-Data_Regresion @pg-OlvideMiClave
  Scenario Outline: Cambio de clave exitoso en APP MiBanco
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario da tap en el enlace Olvide mi clave de internet
    And Usuario ingresa su documento, tarjeta y clave de cajero "<datos>"
    And Usuario da tap en el boton Siguiente cambio_clave
    And Usuario extrae el otp del correo "<datos>"
    And Usuario ingresa el codigo otp y da click en el boton Verificar "<datos>"
    And Usuario ingresa la nueva clave de internet "<datos>"
    And Usuario confirma la nueva clave de internet "<datos>"
    And Usuario da clik en el boton Crear mi nueva clave de internet "<datos>"
    Then Usuario valida el mensaje de Felicitaciones has creado con exito tu clave cambio_clave "<datos>"
    And Usuario valida el correo de confirmacion de cambio de clave "<datos>"

    Examples:
      | datos |
      |     1 |
    #  |     2 |

@NCD_OlvideMiClave2 @HP @SquadLannister @DR @xc-Data_Regresion @pg-OlvideMiClave
  Scenario Outline: Olvide mi clave exitoso en APP MiBanco - Primer Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del primer login
    When Usuario da tap en el enlace Olvide mi clave de internet
    And Usuario ingresa su documento, tarjeta y clave de cajero "<datos>"
    And Usuario da tap en el boton Siguiente cambio_clave
    And Usuario extrae el otp del correo "<datos>"
    And Usuario ingresa el codigo otp y da click en el boton Verificar "<datos>"
    And Usuario ingresa la nueva clave de internet "<datos>"
    And Usuario confirma la nueva clave de internet "<datos>"
    And Usuario da clik en el boton Crear mi nueva clave de internet "<datos>"
    Then Usuario valida el mensaje de Felicitaciones has creado con exito tu clave cambio_clave "<datos>"
    And Usuario valida el correo de confirmacion de cambio de clave "<datos>"

    Examples:
      | datos |
      |     5 |