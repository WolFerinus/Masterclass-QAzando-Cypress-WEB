class CheckoutPage {
  selectors = {
    firstName: '#fname',
    lastName: '#lname',
    company: '#cname',
    email: '#email',
    country: '#country',
    city: '#city',
    zip: '#zip',
    address: '#faddress',
    notes: '#messages',
    terms: '#materialUnchecked',
    billingTitle: '.check-out-form h3',
    orderTitle: '.offer_modal_left h2',
    orderSubtitle: '.offer_modal_left h3',
    errorFirstName: '#errorMessageFirstName',
  }

  visit() {
    cy.visit('/checkout-one')
  }

  fillFirstName(value) {
    cy.get(this.selectors.firstName).type(value)
  }

  fillLastName(value) {
    cy.get(this.selectors.lastName).type(value)
  }

  fillCompany(value) {
    cy.get(this.selectors.company).type(value)
  }

  fillEmail(value) {
    cy.get(this.selectors.email).type(value)
  }

  selectCountry(value) {
    cy.get(this.selectors.country).select(value)
  }

  selectCity(value) {
    cy.get(this.selectors.city).select(value)
  }

  fillZip(value) {
    cy.get(this.selectors.zip).type(value)
  }

  fillAddress(value) {
    cy.get(this.selectors.address).type(value)
  }

  fillNotes(value) {
    cy.get(this.selectors.notes).type(value)
  }

  checkTerms() {
    cy.get(this.selectors.terms).check()
  }

  clickSave() {
    cy.contains('button', /SAVE/i)
      .should('be.visible')
      .and('not.be.disabled')
      .click()
  }

  clickPlaceOrder() {
    cy.contains('button', /PLACE ORDER/i)
      .should('be.visible')
      .and('not.be.disabled')
      .click()
  }

  expectBillingSuccess() {
    cy.get(this.selectors.billingTitle)
      .should('contain.text', 'Billings Information registred with success!')
  }

  selectPayment(labelRegex) {
    cy.contains('label', labelRegex).click()
    cy.contains('label', labelRegex)
      .prev('input[type="radio"]')
      .should('be.checked')
  }

  expectPaymentBody(collapseId, text) {
    cy.get(`${collapseId}.show .payment_body`)
      .should('be.visible')
      .and('contain.text', text)
  }

  expectOrderSuccess() {
    cy.get(this.selectors.orderTitle)
      .should('contain.text', 'Order success!')
    cy.get(this.selectors.orderSubtitle)
      .should('contain.text', 'Congrats! Your order was created with sucess!')
  }

  expectErrorFirstName() {
    cy.get(this.selectors.errorFirstName)
      .should('be.visible')
      .and('have.text', 'O campo First Name deve ser prenchido')
  }

  expectErrorLabel(text) {
    cy.contains('span.errorLabel', text)
      .should('be.visible')
  }

  expectPaymentError() {
    cy.contains('span.errorLabel', 'Preencha os dados de pagamento!')
      .should('be.visible')
  }
}

export const checkoutPage = new CheckoutPage()
