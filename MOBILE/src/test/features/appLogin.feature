Feature: Flujos Happy - Login Mibanco APP

  @NCD_Login @HP @xc-Data_Regresion @pg-Login
  Scenario Outline: Login Correcto APP MiBanco
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    And valida identidad por correo electronico "<datos>"
    Then Se verifica el login al APP MiBanco correcto "<datos>"

    Examples:
      | datos |
      |     1 |

  @NCD_Login1 @HP @SquadLannister @Test @xc-Data @pg-Login
  Scenario Outline: Login Correcto APP MiBanco - Primer Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del primer login
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica el login al APP MiBanco correcto "<datos>"

    Examples:
      | datos |
      #DNI
      #|     1 |
      |    12 |  
      #CE
      #|     2 | 

 @NCD_Login_1era @HP @SquadLannister @EnrolamientoOTP @xc-Data @pg-Login
  Scenario Outline: Login Correcto APP MiBanco Enrolamiento OTP
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del primer login
    When Usuario ingresa su documento "<datos>"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    And valida identidad por correo electronico "<datos>" 
    Then Se verifica el login al APP MiBanco correcto "<datos>"

    Examples:
      | datos |
      |     3 |

  @NCD_Login2 @HP @SquadLannister @xc-Data @pg-Login
  Scenario Outline: Login Correcto APP MiBanco - Segundo Login
    Given Usuario se encuentra en la APP MiBanco 2 "<datos>"
    And visualiza la pantalla del segundo login "<datos>"
    When Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica el login al APP MiBanco correcto "<datos>"

    Examples:
      | datos |
      #DNI
      |     4 |
      #CE 
     # |     5 |     

  @VisualizarTokenActivo @SquadLannister @xc-Data @pg-Login
  Scenario Outline: Cliente quiere visualizar su Token - Segundo Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del segundo login con token activo "<datos>"
    When Usuario da click en la opción "Mi Token"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica la pantalla de visualizacion de token digital

    Examples:
      | datos |
      #DNI
      |     6 |
      #CE  
      |     7 |    

  @RedInteroperabilidad @SquadLannister @xc-Data @pg-Login
  Scenario Outline: Cliente quiere ingresar a interoperabilidad - Segundo Login
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del segundo login "<datos>"
    When Usuario da click en la opción "Transferir a celular"
    And Usuario ingresa password "<datos>"
    And da click en ingresar
    Then Se verifica redirección al paso 1 - interoperabilidad

    Examples:
      | datos |
      |     8 |
      |     9 |

    
  
  @HP @SquadLannister @Desenrolamiento @xc-Data @pg-Login
  Scenario Outline: Login Correcto APP MiBanco - Desenrolamiento
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    And visualiza la pantalla del segundo login "<datos>"
    When Usuario ingresa password "<datos>"
    And da click en ingresar
    And Usuario se desenrola
    Then Se valida la limpieza de datos en la pantalla de Login

    Examples:
      | datos |
      |     10 |
    #  |     11 |    