class CadastroUsuarioPage {
  selectors = {
    name: '#user',
    email: '#email',
    password: '#password',
    submit: '#btnRegister',
    alertTitle: '#swal2-title',
    alertBody: '#swal2-html-container',
    errorLabel: '.errorLabel',
  }

  visit() {
    cy.visit('/register')
  }

  fillName(value) {
    cy.get(this.selectors.name).type(value)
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

  shouldShowSuccess(firstName) {
    cy.get(this.selectors.alertTitle)
      .should('have.text', 'Cadastro realizado!')
      .should('be.visible')
    cy.get(this.selectors.alertBody)
      .should('have.text', `Bem-vindo ${firstName}`)
  }

  shouldShowError(text) {
    cy.get(this.selectors.errorLabel)
      .should('be.visible')
      .should('have.text', text)
  }
}

export const cadastroUsuarioPage = new CadastroUsuarioPage()
