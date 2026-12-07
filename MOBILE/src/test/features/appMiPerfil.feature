Feature: Flujos Automatizados - Mi Perfil APP Mibanco

  @NCD_MiPerfil @REGRESION @HP @xc-Data_Regresion @pg-MiPerfil
  Scenario Outline: Validacion de datos personales MiPerfil APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona Opciones
    And Usuario da tap MiPerfil
    Then Usuario valida la pantalla MiPerfil
    And Usuario da tap a Cerrar Sesion "<datos>"

    Examples:
      | datos |
      |     1 |     

  @NCD_MiPerfil  @HP @xc-Data_Regresion @pg-MiPerfil
  Scenario Outline: Validacion de datos personales MiPerfil APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona Opciones
    And Usuario da tap MiPerfil
    Then Usuario valida la pantalla MiPerfil
    And Usuario valida numero telefonico ofuscado
    And Usuario valida correo ofuscado
    And Usuario da tap a Cerrar Sesion "<datos>"

    Examples:
      | datos |
      |     9 |
      
  @NCD_MiPerfil @HP @ValidarLPDP @xc-Data_Regresion @pg-MiPerfil
  Scenario Outline: Validacion de datos personales MiPerfil APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona Opciones
    And Usuario da tap MiPerfil
    Then Usuario valida la pantalla MiPerfil
    And Usuario visualizara componente LPDP

    Examples:
      | datos |
      |     3 |   

  @NCD_MiPerfil @HP @ValidarsinLPDP @xc-Data_Regresion @pg-MiPerfil
  Scenario Outline: Validacion de datos personales MiPerfil APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona Opciones
    And Usuario da tap MiPerfil
    Then Usuario valida la pantalla MiPerfil
    And Usuario NO visualizara componente LPDP

    Examples:
      | datos |
      |     4 |   

  @NCD_MiPerfil @HP @ValidarTelefono @xc-Data_Regresion @pg-MiPerfil
  Scenario Outline: Validacion de datos personales MiPerfil APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona Opciones
    And Usuario da tap MiPerfil
    Then Usuario valida la pantalla MiPerfil
    And Usuario valida numero telefonico ofuscado

    Examples:
      | datos |
      |     5 |

  @NCD_MiPerfil @HP @ValidarCorreo @xc-Data_Regresion @pg-MiPerfil
  Scenario Outline: Validacion de datos personales MiPerfil APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona Opciones
    And Usuario da tap MiPerfil
    Then Usuario valida la pantalla MiPerfil
    And Usuario valida correo ofuscado

    Examples:
      | datos |
      |     6 |


  @NCD_MiPerfil @HP @ValidarSinTelefono @xc-Data_Regresion @pg-MiPerfil
  Scenario Outline: Validacion de datos personales MiPerfil APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona Opciones
    And Usuario da tap MiPerfil
    Then Usuario valida la pantalla MiPerfil
    And Usuario valida numero Agrega tu numero de celular en agencia

    Examples:
      | datos |
      |     7 |  

  @NCD_MiPerfil @HP @ValidarSinCorreo @xc-Data_Regresion @pg-MiPerfil
  Scenario Outline: Validacion de datos personales MiPerfil APP
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona Opciones
    And Usuario da tap MiPerfil
    Then Usuario valida la pantalla MiPerfil
    And Usuario valida mensaje Ingresa tu correo electronico

    Examples:
      | datos | 
      |     8 |

  