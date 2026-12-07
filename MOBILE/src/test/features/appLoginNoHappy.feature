Feature: Flujos No Happy - Login Mibanco APP

  @LoginNHP @ClaveIncorrecta @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente ingresando clave incorrecta
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica el modal "Uy información ingresada es incorrecta"

    Examples:
      | datos |
      |     1 |

  @LoginNHP @NoRegistrado @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente no registrado en NCD
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica el modal "Información ingresada es incorrecta"

    Examples:
      | datos |
      |     2 |

  @LoginNHP @AjenoAlBanco @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente ajeno al banco
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica el modal "Información ingresada es incorrecta"

    Examples:
      | datos |
      |     3 |
  
  @LoginNHP @BloqueadoClaveInternet @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente bloqueado por clave de internet
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica el modal "Superaste los intentos maximos para ingresar"

    Examples:
      | datos |
      |     4 |

  @LoginNHP @BloqueadoClavePIN @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente bloqueado por clave pin
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And Usuario se bloquea por intentos fallidos de clave pin "<datos>"
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica el modal "Información ingresada es incorrecta"

    Examples:
      | datos |
      |     5 |

  @LoginNHP @LogueoCE @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente CE enrolamiento
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica la pantalla de derivacion a agencia

    Examples:
      | datos |
      |     6 |


  #SQUAD BIFROST
  @ClaveIncorrecta @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente ingresando clave incorrecta - Primer Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del primer login
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica el modal "Uy información ingresada es incorrecta"

    Examples:
      | datos |
      |     1 |


  @NoRegistrado @ACD @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente no registrado en NCD - Primer Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del primer login
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica el modal "Información ingresada es incorrecta"

    Examples:
      | datos |
      |     2 |
      
   @AjenoAlBanco @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente ajeno al banco - Primer Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del primer login
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica el modal "Información ingresada es incorrecta"

    Examples:
      | datos |
      |     3 |

   @BloqueadoClaveInternet @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente bloqueado por clave de internet - Primer Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del primer login
    When Usuario se bloquea por 3 intentos fallidos de clave internet "<datos>"
    Then Se verifica el modal "Superaste los intentos maximos para ingresar"

    Examples:
      | datos |
      |     4 |

   @BloqueadoClavePIN @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente bloqueado por clave pin
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And Usuario se bloquea por intentos fallidos de clave pin "<datos>"
    And visualiza la pantalla del primer login
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica el modal "Información ingresada es incorrecta"

    Examples:
      | datos |
      |     5 |

   @LogueoCE @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente CE enrolamiento
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del primer login
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica la pantalla de derivacion a agencia

    Examples:
      | datos |
      |     6 |
      |     7 |

   @ClaveMenor8digitos @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Login con clave de internet menor a 8 digitos - Primer Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del primer login
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se valida el mensaje de error "La clave de internet debe ser mayor a 8 dígitos de largo"

    Examples:
      | datos |
      |     8 |

   @ClaveInternetVacia @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Login con clave de internet vacia - Primer Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del primer login
    When Usuario ingresa su documento "<datos>"
    And da click en ingresar
    Then Se valida el mensaje de error "Debe ingresar su clave de internet"

    Examples:
      | datos |
      |     9 |

   @DocumentoVacio @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Login con documento vacio - Primer Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del primer login
    When Usuario ingresa su documento "<datos>"
    And da click en input clave de internet
    Then Se valida el mensaje de error "Debe ingresar su documento"

    Examples:
      | datos |
      |    10 |

   @DocMenor8digitos @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Login con Documento menor a 8 digitos - Primer Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del primer login
    When Usuario ingresa su documento "<datos>"
    And da click en input clave de internet
    Then Se valida el mensaje de error "El documento debe tener entre 8 y 15 caracteres"

    Examples:
      | datos |
      |    11 |

   @BloqueadoPorOtp @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente bloqueado por OTP - Primer Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And Usuario se bloquea por OTP "<datos>"
    And visualiza la pantalla del primer login
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica el modal "Información ingresada es incorrecta"

    Examples:
      | datos |
      |    12 |

   @TarjetaCancelada @SquadLannister @TarjetaBloqueada @TarjetaVencida @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente con tarjeta Cancelada - Bloqueada - Vencida - Primer Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del primer login
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica el modal "Información ingresada es incorrecta"

    Examples:
      | datos |
      |    13 |
      |    14 |
      |    15 |
##

   @RedireccionContactanos @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Cliente quiere contactactar con Mibanco - Primer Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del primer login
    When Usuario da click en icono contactanos
    Then Se redirecciona la llamada al número "01 3199999"

    Examples:
      | datos |
      |    16 |

   @RedireccionReportarlo @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Cliente quiere reporta que no es su cuenta con Mibanco - Segundo Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del segundo login "<datos>"
    When Usuario da click en la opción "reportarlo"
    Then Se verifica el modal "¿No eres tu?"
    And Se redirecciona la llamada al número "01 3199999"

    Examples:
      | datos |
      #android
      |    17 |
      #huawei
      |    26 |

   @VisualizarTokenInactivo @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Cliente DNI quiere visualizar su Token - Segundo Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del segundo login "<datos>"
    When Usuario da click en la opción "Mi Token"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica la pantalla de activacion de token ingresando al APP

    Examples:
      | datos |
      |    18 |

   @VisualizarTokenInactivo2 @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Cliente CE quiere visualizar su Token - Segundo Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del segundo login "<datos>"
    When Usuario da click en la opción "Mi Token"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica la pantalla de activar token en agencia

    Examples:
      | datos |
      |    19 |

   @ClaveIncorrecta2 @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente ingresando clave incorrecta - Segundo Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del segundo login "<datos>"
    When Usuario ingresa password incorrecta "<datos>"
    And da click en ingresar
    Then Se verifica el modal "Uy información ingresada es incorrecta"

    Examples:
      | datos |
      |    20 |

   @RedireccionContactanos2 @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Cliente quiere contactactar con Mibanco - Segundo Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del segundo login "<datos>"
    When Usuario da click en icono contactanos
    Then Se redirecciona la llamada al número "01 3199999"

    Examples:
      | datos |
      |    21 |
  

   @ClaveMenor8digitos2 @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Login con clave de internet menor a 8 digitos - Segundo Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del segundo login "<datos>"
    When Usuario ingresa password menor "<datos>"
    And da click en ingresar
    Then Se valida el mensaje de error "La clave de internet debe ser mayor a 8 dígitos de largo"

    Examples:
      | datos |
      |     22 |

   @BloqueadoPorOtp2 @SquadLannister @DR @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente bloqueado por OTP - Segundo Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del segundo login "<datos>"
    And Usuario se bloquea por OTP "<datos>"
    When Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica el modal "Información ingresada es incorrecta"

    Examples:
      | datos |
      |    23 |


   @BloqueadoClavePIN2 @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Login de un Cliente bloqueado por OTP - Segundo Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del segundo login "<datos>"
    And Usuario se bloquea por intentos fallidos de clave pin "<Datos>"
    When Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica el modal "Información ingresada es incorrecta"

    Examples:
      | datos |
      |    24 |

   @BloqueadoClaveInternet2 @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Login con clave correcta de un Cliente bloqueado por clave de internet - Segundo Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del segundo login "<datos>"
    And Usuario se ha bloqueado por 3 intentos fallidos de clave internet - Segundo Login "<datos>"
    When Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica el modal "Superaste los intentos maximos para ingresar"

    Examples:
      | datos |
      |    25 |

   @ClaveInternetVacia2 @SquadLannister @xc-DataNoHappy @pg-Login
  Scenario Outline: Login con clave de internet vacia - Segundo Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del segundo login "<datos>"
    When da click en ingresar
    Then Se valida el mensaje de error "Debe ingresar su clave de internet"

    Examples:
      | datos |
      |    27 |