// Comandos customizados para cadastro de usuario

Cypress.Commands.add('preencheNome', (name) => {
  cy.get('#user').type(name)
})

Cypress.Commands.add('preencheEmail', (email) => {
  cy.get('#email').type(email)
})

Cypress.Commands.add('preencheSenha', (senha) => {
  cy.get('#password').type(senha)
})

Cypress.Commands.add('clicarCadastrar', () => {
  cy.get('#btnRegister').click()
})
