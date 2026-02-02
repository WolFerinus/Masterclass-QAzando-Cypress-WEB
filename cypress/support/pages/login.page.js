class LoginPage {
  selectors = {
    email: '#user',
    password: '#password',
    submit: '#btnLogin',
    alertTitle: '#swal2-title',
    invalidInput: '.invalid_input',
  }

  visit() {
    cy.visit('/login')
  }

  fillEmail(value) {
    cy.get(this.selectors.email).type(value)
  }

  fillPassword(value) {
    cy.get(this.selectors.password).type(value)
  }

  submit() {
    cy.get(this.selectors.submit).click()
  }

  shouldShowSuccess() {
    cy.get(this.selectors.alertTitle)
      .should('have.text', 'Login realizado')
      .should('be.visible')
  }

  shouldShowInvalidEmail() {
    cy.get(this.selectors.invalidInput)
      .should('have.text', 'E-mail inválido.')
      .should('be.visible')
  }

  shouldShowInvalidPassword() {
    cy.get(this.selectors.invalidInput)
      .should('have.text', 'Senha inválida.')
      .should('be.visible')
  }
}

export const loginPage = new LoginPage()
