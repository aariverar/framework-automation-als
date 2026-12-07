Feature: Flujos No Happy - Registro Mibanco APP

  @NCD_RegistroNHP @SquadLannister @R_DatosIncorrectos @xc-DataNoHappy @pg-Registro
  Scenario Outline: Registro fallido enviando datos incorrectos APP MiBanco
    Given Usuario se encuentra en la APP Mibanco "<datos>"
    When Usuario da tap al boton Registrate
    And Usuario da tap a registrarme con mi tarjeta de debito "<datos>"
    And Usuario ingresa su documento, tarjeta y clave de cajero registro "<datos>"
    And Usuario da tap en el boton Siguiente - Registro fallido
    Then Usuario visualizara mensaje de error Informacion ingresada es incorrecta

    Examples:
      | datos |
      |     1 |

  @NCD_RegistroNHP @SquadLannister @R_BloquearPIN @xc-DataNoHappy @pg-Registro
  Scenario Outline: Registro fallido luego de fallar 5 veces en clave PIN APP MiBanco
    Given Usuario se encuentra en la APP Mibanco "<datos>"
    And Usuario se bloquea por intentos fallidos de clave pin - Registro "<datos>"
    When Usuario da tap al boton Registrate
    And Usuario da tap a registrarme con mi tarjeta de debito "<datos>"
    And Usuario ingresa su documento, tarjeta y clave de cajero registro "<datos>"
    And Usuario da tap en el boton Siguiente - Registro fallido
    Then Usuario visualizara mensaje de error Informacion ingresada es incorrecta

    Examples:
      | datos |
      |     2 |

  @NCD_RegistroNHP @SquadLannister @R_TarjetaBloqueada @xc-DataNoHappy @pg-Registro
  Scenario Outline: Registro fallido con Tarjeta bloqueada en APP MiBanco
    Given Usuario se encuentra en la APP Mibanco "<datos>"
    When Usuario da tap al boton Registrate
    And Usuario da tap a registrarme con mi tarjeta de debito "<datos>"
    And Usuario ingresa su documento, tarjeta y clave de cajero registro "<datos>"
    And Usuario da tap en el boton Siguiente - Registro fallido
    Then Usuario visualizara mensaje de error Informacion ingresada es incorrecta

    Examples:
      | datos |
      |     3 |

  @NCD_RegistroNHP @SquadLannister @R_TarjetaCancelada @xc-DataNoHappy @pg-Registro
  Scenario Outline: Registro fallido con Tarjeta cancelada en APP MiBanco
    Given Usuario se encuentra en la APP Mibanco "<datos>"
    When Usuario da tap al boton Registrate
    And Usuario da tap a registrarme con mi tarjeta de debito "<datos>"
    And Usuario ingresa su documento, tarjeta y clave de cajero registro "<datos>"
    And Usuario da tap en el boton Siguiente - Registro fallido
    Then Usuario visualizara mensaje de error Informacion ingresada es incorrecta

    Examples:
      | datos |
      |     4 |

  @NCD_RegistroNHP @SquadLannister @R_TarjetaVencida @xc-DataNoHappy @pg-Registro
  Scenario Outline: Registro fallido con Tarjeta vencida en APP MiBanco
    Given Usuario se encuentra en la APP Mibanco "<datos>"
    When Usuario da tap al boton Registrate
    And Usuario da tap a registrarme con mi tarjeta de debito "<datos>"
    And Usuario ingresa su documento, tarjeta y clave de cajero registro "<datos>"
    And Usuario da tap en el boton Siguiente - Registro fallido
    Then Usuario visualizara mensaje de error Informacion ingresada es incorrecta

    Examples:
      | datos |
      |     5 |

  @NCD_RegistroNHP @SquadLannister @R_ClienteRegistrado @xc-DataNoHappy @pg-Registro
  Scenario Outline: Registro fallido de cliente ya registrado en APP MiBanco
    Given Usuario se encuentra en la APP Mibanco "<datos>"
    When Usuario da tap al boton Registrate
    And Usuario da tap a registrarme con mi tarjeta de debito "<datos>"
    And Usuario ingresa su documento, tarjeta y clave de cajero registro "<datos>"
    And Usuario da tap en el boton Siguiente - Registro fallido
    Then Usuario visualizara mensaje de error Informacion ingresada es incorrecta

    Examples:
      | datos |
      |     6 |

  @NCD_RegistroNHP @SquadLannister @R_CEsinCorreo @CEsinCorreo @xc-DataNoHappy @pg-Registro
  Scenario Outline: Registro fallido de cliente CE sin correo en APP MiBanco
    Given Usuario se encuentra en la APP Mibanco "<datos>"
    When Usuario da tap al boton Registrate
    And Usuario da tap a registrarme con mi tarjeta de debito "<datos>"
    And Usuario ingresa su documento, tarjeta y clave de cajero registro "<datos>"
    And Usuario da tap en el boton Siguiente - Registro fallido
    Then Se validará el pop up Uy No tienes correo

    Examples:
      | datos |
      |     7 |

  @NCD_RegistroNHP @SquadLannister @R_BloqueoOTP @xc-DataNoHappy @pg-Registro
  Scenario Outline: Registro fallido de cliente bloqueado por OTP en APP MiBanco
    Given Usuario se encuentra en la APP Mibanco "<datos>"
    And Usuario se bloquea por OTP - Registro "<datos>"
    When Usuario da tap al boton Registrate
    And Usuario da tap a registrarme con mi tarjeta de debito "<datos>"
    And Usuario ingresa su documento, tarjeta y clave de cajero registro "<datos>"
    And Usuario da tap en el boton Siguiente - Registro fallido
    Then Usuario visualizara mensaje de error Informacion ingresada es incorrecta
    Examples:
      | datos |
      |     8 |