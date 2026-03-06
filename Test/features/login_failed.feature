Feature: Login Fallido con diferentes escenarios de prueba

Scenario: Inicio de sesión con correo erroneo
  Given Ingreso el texto: "prueba" en el campo: "email"
  And Ingreso el texto: "prueba123" en el campo: "password"
  When Presiono el botón de login
  Then No cambia de pantalla 


