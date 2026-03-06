Feature: Validar scenarios para registro exitoso

Scenario Outline: Registro exitoso de un nuevo cliente
    Given Presiono el boton de registro
    And Ingreso el texto: "Fabio Vaquera" en el campo: "name"
    And Ingreso el texto: "calle chuquisaca" en el campo: "address"
    And Ingreso el texto: "fabiorvm16500@gmail.com" en el campo: "email"
    And Ingreso el texto: "75867285" en el campo: "mobile"
    And Ingreso el texto: "Prueba123" en el campo: "password"
    And Ingreso el texto: "Prueba123" en el campo: "reEnterPassword"
    When Presiono el boton de nuevo registro
    Then Debería ver un mensaje en la nueva pantalla
