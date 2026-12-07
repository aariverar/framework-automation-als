Feature: Flujos No Happy - Olvide Mi Clave Mibanco APP

  @NCD_OlvideMiClave @NHP @SquadLannister @OC_DatosIncorrectos @xc-DataNoHappy @pg-OlvideMiClave
  Scenario Outline: Olvide mi clave fallido enviando datos incorrectos APP MiBanco
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario da tap en el enlace Olvide mi clave de internet
    And Usuario ingresa su documento, tarjeta y clave de cajero "<datos>"
    And Usuario da tap en el boton Siguiente cambio_clave fallido
    Then Usuario visualizara mensaje de error Informacion ingresada es incorrecta

    Examples:
      | datos |
      |     1 |

  @NCD_OlvideMiClave @NHP @SquadLannister @OC_BloquearPIN @xc-DataNoHappy @pg-OlvideMiClave
  Scenario Outline: Olvide mi clave fallido luego de fallar 5 veces en clave PIN APP MiBanco
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And Usuario se bloquea por intentos fallidos de clave pin "<datos>"
    When Usuario da tap en el enlace Olvide mi clave de internet
    And Usuario ingresa su documento, tarjeta y clave de cajero "<datos>"
    And Usuario da tap en el boton Siguiente cambio_clave fallido
    Then Usuario visualizara mensaje de error Informacion ingresada es incorrecta

    Examples:
      | datos |
      |     2 |

  @NCD_OlvideMiClave @NHP @SquadLannister @OC_TarjetaBloqueada @xc-DataNoHappy @pg-OlvideMiClave
  Scenario Outline: Olvide mi clave fallido con Tarjeta bloqueada en APP MiBanco
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario da tap en el enlace Olvide mi clave de internet
    And Usuario ingresa su documento, tarjeta y clave de cajero "<datos>"
    And Usuario da tap en el boton Siguiente cambio_clave fallido
    Then Usuario visualizara mensaje de error Informacion ingresada es incorrecta

    Examples:
      | datos |
      |     3 |

  @NCD_OlvideMiClave @NHP @SquadLannister @OC_TarjetaCancelada @xc-DataNoHappy @pg-OlvideMiClave
  Scenario Outline: Olvide mi clave fallido con Tarjeta cancelada en APP MiBanco
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario da tap en el enlace Olvide mi clave de internet
    And Usuario ingresa su documento, tarjeta y clave de cajero "<datos>"
    And Usuario da tap en el boton Siguiente cambio_clave fallido
    Then Usuario visualizara mensaje de error Informacion ingresada es incorrecta

    Examples:
      | datos |
      |     4 |

  @NCD_OlvideMiClave @NHP @SquadLannister @OC_TarjetaVencida @xc-DataNoHappy @pg-OlvideMiClave
  Scenario Outline: Olvide mi clave fallido con Tarjeta vencida en APP MiBanco
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario da tap en el enlace Olvide mi clave de internet
    And Usuario ingresa su documento, tarjeta y clave de cajero "<datos>"
    And Usuario da tap en el boton Siguiente cambio_clave fallido
    Then Usuario visualizara mensaje de error Informacion ingresada es incorrecta

    Examples:
      | datos |
      |     5 |

  @NCD_OlvideMiClave @NHP @SquadLannister @OC_CEsinCorreo @CEsinCorreo @xc-DataNoHappy @pg-OlvideMiClave
  Scenario Outline: Olvide mi clave fallido de cliente CE sin correo en APP MiBanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario da tap en el enlace Olvide mi clave de internet
    And Usuario ingresa su documento, tarjeta y clave de cajero "<datos>"
    And Usuario da tap en el boton Siguiente cambio_clave fallido
    Then Se validará el pop up Uy No tienes correo

    Examples:
      | datos |
      |     6 |
      
  @NCD_OlvideMiClave @NHP @SquadLannister @OC_BloqueoOTP @xc-DataNoHappy @pg-OlvideMiClave
  Scenario Outline: Olvide mi clave fallido de cliente bloqueado por OTP en APP MiBanco
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And Usuario se bloquea por OTP "<datos>"
    When Usuario da tap en el enlace Olvide mi clave de internet
    And Usuario ingresa su documento, tarjeta y clave de cajero "<datos>"
    And Usuario da tap en el boton Siguiente cambio_clave
    Then Usuario visualizara mensaje de error Informacion ingresada es incorrecta

    Examples:
      | datos |
      |     7 |