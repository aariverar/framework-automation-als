Feature: Flujos Happy - Modo Confirmacion Mibanco APP

   @NCD_ActivarEnvioOtp2 @HP @xc-Data_Regresion @pg-ActivarConfirmacion
  Scenario Outline: Activacion modo de confirmacion por correo APP MiBanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a las Opciones
    And Usuario da tap al boton modo de confirmacion
    When Usuario selecciona el modo de confirmacion por correo
    And Usuario extrae el otp del correo "<datos>"
    And Usuario ingresa el codigo otp y da click en el boton Validar "<datos>"
    Then Usuario valida la activacion del modo confirmacion por correo

    Examples:
      | datos |
      |     1 |
      #|     2 |

    @NCD_ModoConfirmacion @NCD_ActivarEnvioOtp @HP @Test @xc-Data_Regresion @pg-ActivarConfirmacion
  Scenario Outline: Activacion modo de confirmacion por correo APP MiBanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a las Opciones
    And Usuario da tap al boton modo de confirmacion
    When Usuario selecciona el modo de confirmacion por correo
    And Usuario extrae el otp del correo "<datos>"
    And Usuario ingresa el codigo otp y da click en el boton Validar "<datos>"
    Then Usuario valida la activacion del modo confirmacion por correo
    
    Examples:
      | datos |
      #|     1 |
      #|     4 |
      |     8 |

  @NCD_ModoConfirmacion @NCD_ActivarEnvioToken @HP @modoConfirmacionToken @xc-Data_Regresion @pg-ActivarConfirmacion
  Scenario Outline: Activacion modo de confirmacion Token Digital APP MiBanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a las Opciones
    And Usuario da tap al boton modo de confirmacion
    When Usuario selecciona la opción Activar 
    And Usuario activa su token digital
    Then Usuario valida la activacion del modo confirmacion por token
    
    Examples:
      | datos |
      |     5 |

  @NCD_ModoConfirmacion @NCD_CambioTokenOTP @HP @modoConfirmacionToken @xc-Data_Regresion @pg-ActivarConfirmacion
  Scenario Outline: Actualizar modo de confirmacion de Token a Correo APP MiBanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a las Opciones
    And Usuario da tap al boton modo de confirmacion
    When Usuario hace click en el modo de confirmacion por correo
    And Usuario valida animación de validación con Token digital
    Then Usuario valida la activacion del modo confirmacion por correo

    Examples:
      | datos |
      |     6 |

  @NCD_ModoConfirmacion @NCD_CambioOTPToken @HP @modoConfirmacionToken @xc-Data_Regresion @pg-ActivarConfirmacion
  Scenario Outline: Actualizar modo de confirmacion de Correo a Token APP MiBanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a las Opciones
    And Usuario da tap al boton modo de confirmacion
    When Usuario selecciona el modo de confirmacion por token
    And Usuario extrae el otp del correo "<datos>"
    And Usuario ingresa el codigo otp y da click en el boton Validar "<datos>"
    Then Usuario valida la activacion del modo confirmacion por token

    Examples:
      | datos |
      |     7 |