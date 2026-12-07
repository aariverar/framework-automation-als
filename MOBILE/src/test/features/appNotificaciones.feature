Feature: Notificaciones al receptor interoperabilidad

  @NCD_Notificaciones @HP @CancelarDesactivacion @prueba @xc-Data @pg-Notificaciones
  Scenario Outline: Cancelar la desactivacion de notificaciones Interoperativilidad APP Mibanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a las Opciones
    When Usuario da tap al boton notificaciones
    And Usuario da tap para desactivar notificaciones
    And Usuario da tap en continuar recibiendo notificaciones
    Then Usuario visualizara el boton envio por correo activado
    And Usuario debe validar que no aparezca texto nuevo
    
    Examples:
      | datos |
      |     5 | 


  @NCD_Notificaciones @HP @DesactivarNotificaciones @prueba @xc-Data @pg-Notificaciones
  Scenario Outline: Desactivar notificaciones Interoperativilidad APP Mibanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a las Opciones
    When Usuario da tap al boton notificaciones
    And Usuario da tap para desactivar notificaciones
    And Usuario confirma apagar mis notificaciones
    Then Usuario visualizara el boton envio por correo desactivado
    And Usuario debe validar que no aparezca texto nuevo

    Examples:
      | datos |
      |     4 | 
     
  
  @NCD_Notificaciones @HP @ActivarNotificaciones @prueba @xc-Data @pg-Notificaciones
  Scenario Outline: Activar notificaciones Interoperativilidad APP Mibanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a las Opciones
    When Usuario da tap al boton notificaciones
    And Usuario da tap para activar notificaciones
    Then Usuario visualizara el boton envio por correo activado
    And Usuario debe validar que no aparezca texto nuevo

    Examples:
      | datos |
      |     6 | 

  @NCD_Notificaciones2 @HP @ActivarDesactivarNotificaciones @xc-Data @pg-Notificaciones
  Scenario Outline: Activar notificaciones Interoperativilidad APP Mibanco
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a las Opciones
    When Usuario da tap al boton notificaciones
    And Usuario da tap para desactivar notificaciones
    And Usuario confirma apagar mis notificaciones
    And Usuario visualiza el boton envio por correo desactivado
    And Usuario da tap para activar notificaciones
    Then Usuario visualizara el boton envio por correo activado

    Examples:
      | datos |
      #|     3 | 


  @NCD_Notificaciones @HP @LoHareDespuesNotificaciones @xc-Data @pg-Notificaciones
  Scenario Outline: Usuario sin correo no quiere agregar correo en notificaciones
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a las Opciones
    When Usuario da tap al boton notificaciones
    Then Usuario visualizara el pop up de agregar correo
    And Usuario da tap en Lo haré después
    And Se debe validar la redirección a la pantalla de consulta
    And Usuario debe validar que no aparezca texto nuevo
    
    Examples:
      | datos |
      |     7 |
      |     8 |
  
@NCD_Notificaciones @HP @CE_LoHareDespuesNotificaciones @xc-Data @pg-Notificaciones
  Scenario Outline: Usuario CE sin correo en pantalla de notficaciones 
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a las Opciones
    When Usuario da tap al boton notificaciones
    Then Usuario visualizara el pop up de agregar correo
    And Usuario da tap en Quiero agregar correo
    And Usuario valida mensaje Ingresa tu correo electronico
    And Usuario debe validar que no aparezca texto nuevo

    Examples:
      | datos |
      |     9 |

  @NCD_Notificaciones @HP @ClienteNoAfiliado @xc-Data @pg-Notificaciones
  Scenario Outline: Usuario no afiliado a interoperabilidad
    Given Usuario se encuentra logueado en la APP MiBanco "<datos>"
    And Usuario ingresa a las Opciones
    When Usuario da tap al boton notificaciones
    Then Usuario visualizara la pantalla para cliente no afiliado
    And Usuario debe validar que no aparezca texto nuevo

    Examples:
      | datos |
      |    10 |
      # |    11 |
      # |    12 |
      # |    13 |