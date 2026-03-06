Feature: Login de inicio de sesión
Scenario: Inicio de sesión exitoso 
  Given Ingreso el texto: "prueba@gmail.com" en el campo: "email"
  And Ingreso el texto: "prueba123" en el campo: "password"
  When Presiono el botón de login
  Then Deberia ver un mensaje en la nueva pantalla

