Feature: Validar scenario para registro fallido

Scenario: Intentar registro de un cliente solo ingresando el nombre
    Given Presiono el boton de registro
    And Ingreso el texto: "Fabio Vaquera" en el campo: "name"
    When Presiono el boton de nuevo registro
    Then No registra el usuario

