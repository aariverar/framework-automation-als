Feature: Flujos Happy - Consultas Y Movimientos Mibanco APP

  
  @P @NCD_ConsultaSaldosMovimientos @HP @Tutorial @xc-Data_Regresion @pg-ConsultasYMovimientos
  Scenario Outline: Validacion de Prelación de bienvenida tutorial y confirmar correo
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario ingresa sesion a la app tutorial "<datos>"
    Then Usuario visualizara el tutorial de bienvenida
    And Usuario visualizara el pop up de confirmacion de correo

    Examples:
      | datos |
      |     2 |

  @P @NCD_ConsultaSaldosMovimientos @HP @ListadoCuentas @xc-Data_Regresion @pg-ConsultasYMovimientos
  Scenario Outline: Validacion del listado de mis cuentas APP MiBanco
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario ingresa sesion a la app "<datos>"
    Then Usuario visualizara el listado de sus cuentas en el HomePage
    @A
    Examples:
      | datos |
      |     1 |

  @NCD_ConsultaSaldosMovimientos @HP @ModificarNombreCuenta @xc-Data_Regresion @pg-ConsultasYMovimientos
  Scenario Outline: Modificar nombre de mi cuenta APP MiBanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona una cuenta "<datos>"
    And Usuario modifica el nombre de su cuenta "<datos>"
    Then Usuario visualizara el nuevo nombre actualizado de su cuenta

    Examples:
      | datos |
      |     3 |

   @P @NCD_ConsultaSaldosMovimientos @HP @ModificarNombreMovimiento @xc-Data_Regresion @pg-ConsultasYMovimientos
  Scenario Outline: Modificar nombre de un movimiento APP MiBanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona una cuenta "<datos>"
    And Usuario selecciona un movimiento "<datos>"
    And Usuario modifica el nombre del movimiento "<datos>"
    Then Usuario visualizara el nuevo nombre del movimiento actualizado
   
    Examples:
      | datos |
      |     4 |

  @P @NCD_ConsultaSaldosMovimientos @HP @DetalleCuenta @xc-Data_Regresion @pg-ConsultasYMovimientos
  Scenario Outline: Validacion del detalle de la Cuenta APP Mibanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona una cuenta "<datos>"
    Then Usuario podra compartir su numero de cuenta
    And Usuario visualizara el detalle de la cuenta
    @A
    Examples:
      | datos |
      |     5 |

   @P @NCD_ConsultaSaldosMovimientos @HP @DetalleMovimiento @xc-Data_Regresion @pg-ConsultasYMovimientos
  Scenario Outline: Validacion del detalle del movimiento APP Mibanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona una cuenta "<datos>"
    And Usuario selecciona un movimiento "<datos>"
    Then Usuario visualizara el detalle del movimiento
    And Usuario podra compartir el detalle del movimiento
    
    Examples:
      | datos |
      |     6 |

  @NCD_ConsultaSaldosMovimientos @HP @Tutorial2 @SquadLannister @xc-Data @pg-ConsultasYMovimientos
  Scenario Outline: Validacion de Prelación omit tutorial, sin correo y con oferta
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario ingresa sesion a la app tutorial "<datos>"
    Then Usuario omitira el tutorial de bienvenida
    And Usuario visualizara el pop up de agregar correo
    And Usuario da tap en Lo haré después
    And Usuario visualizara el banner de desembolso

    Examples:
      | datos |
      |     8 |


  @NCD_ConsultaSaldosMovimientos @HP @CardCuenta @xc-Data @pg-ConsultasYMovimientos
  Scenario Outline: Validacion del listado de mi cuenta APP MiBanco
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario ingresa sesion a la app "<datos>"
    And Usuario selecciona una cuenta por su nombre "<datos>"
    Then Usuario visualizara su cuenta en el HomePage
 
    Examples:
      | datos |
      |     9 |
      |    10 |
      |    11 |
      |    12 |
 
  @NCD_ConsultaSaldosMovimientos @HP @ModificarNombreCuenta2 @xc-Data @pg-ConsultasYMovimientos
  Scenario Outline: Modificar nombre de mi cuenta APP MiBanco y eliminar alias
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona una cuenta "<datos>"
    And Usuario modifica el nombre de su cuenta "<datos>"
    And Usuario visualiza el nuevo nombre actualizado de su cuenta
    And Usuario borra el alías de la cuenta
    Then Usuario visualizara el nombre original de la cuenta

    Examples:
      | datos |
      #|    20 |
      |    21 |
      #|    22 |
      #|    23 |

  @NCD_ConsultaSaldosMovimientos @HP @ModificarNombreMovimiento2 @SquadLannister @xc-Data @pg-ConsultasYMovimientos
  Scenario Outline: Modificar nombre de un movimiento APP MiBanco y eliminar alias de un movimiento
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona una cuenta "<datos>"
    And Usuario selecciona un movimiento "<datos>"
    And Usuario modifica el nombre del movimiento "<datos>"
    And Usuario visualiza el nuevo nombre del movimiento actualizado
    And Usuario borra el alías del movimiento
    Then Usuario visualizara el nombre original del movimiento 
    Examples:
      | datos |
      |    24 |
      #|    25 |
      |    26 |
      #|    27 |

  @NCD_ConsultaSaldosMovimientos @HP @DetalleCuentaDPF @xc-Data @pg-ConsultasYMovimientos
  Scenario Outline: Validacion del detalle de la Cuenta DPF APP Mibanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona una cuenta "<datos>"
    Then Usuario podra compartir su numero de cuenta
    And Usuario visualizara el detalle de la cuenta DPF
    
    Examples: 
      | datos |
      |    17 |
      #|    18 |

  
  @NCD_ConsultaSaldosMovimientos @HP @DetalleCuentaCTS @xc-Data @pg-ConsultasYMovimientos
  Scenario Outline: Validacion del detalle de la Cuenta CTS APP Mibanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona una cuenta "<datos>"
    Then Usuario podra compartir su numero de cuenta
    And Usuario visualizara el detalle de la cuenta CTS
    
    Examples:
      | datos |
      |    19 |
      

  @NCD_ConsultaSaldosMovimientos @HP @DetalleMovimiento @SquadLannister @xc-Data @pg-ConsultasYMovimientos
  Scenario Outline: Validacion del detalle del movimiento APP Mibanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona una cuenta "<datos>"
    And Usuario selecciona un movimiento "<datos>"
    Then Usuario visualizara el detalle del movimiento
    And Usuario podra compartir el detalle del movimiento

    Examples:
      | datos |
      #|    28 |
      #|    29 |
      |    30 |
      #|    31 |
      #|    35 |


  @NCD_ConsultaSaldosMovimientos @HP @SinCuentas @xc-Data @pg-ConsultasYMovimientos
  Scenario Outline: Validacion de cliente sin cuentas APP MiBanco
    Given Usuario se encuentra en la APP MiBanco "<datos>"
    When Usuario ingresa sesion a la app "<datos>"
    Then Usuario visualizara el mensaje para cliente sin cuentas

    Examples:
      | datos |
      |    32 |

  @NCD_ConsultaSaldosMovimientos @NHP @SinMovimientos @xc-Data @pg-ConsultasYMovimientos
  Scenario Outline: APP Mibanco Validacion del detalle de la Cuenta sin movimientos
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona una cuenta "<datos>"
    Then Usuario visualizara el mensaje sin movimientos

    Examples:
      | datos |
      |    33 |

  @NCD_ConsultaSaldosMovimientos @NHP @SinMovimientosCTS @xc-Data @pg-ConsultasYMovimientos
  Scenario Outline: APP Mibanco Validacion del detalle de la Cuenta CTS sin movimientos
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    When Usuario selecciona una cuenta "<datos>"
    Then Usuario visualizara el mensaje sin movimientos en cuenta CTS

    Examples:
      | datos |
      |    34 |