/// <reference types="cypress" />
import { faker } from '@faker-js/faker'
import { checkoutPage } from '../support/pages'

describe('Checkout', () => {

    // Viewports mais comuns hoje: mobile (Android/iPhone), tablet, laptop e desktop
    const tamanhotela = [
        [360, 800],   // Mobile Android (base 360)
        [390, 844],   // iPhone 12/13/14 (proporção muito comum)
        [414, 896],   // iPhone XR/11 (ainda bem comum)
        [768, 1024],  // iPad (portrait)
        [1366, 768],  // Laptop clássico
        [1920, 1080], // Desktop Full HD
    ]

    const setViewport = (viewport) => {
        if (Array.isArray(viewport)) {
            cy.viewport(viewport[0], viewport[1])
            return
        }

        cy.viewport(viewport)
    }

    const preencherCheckoutValido = () => {
        checkoutPage.fillFirstName(faker.person.firstName())
        checkoutPage.fillLastName(faker.person.lastName())
        checkoutPage.fillCompany(faker.company.name())
        checkoutPage.fillEmail(faker.internet.email())
        checkoutPage.selectCountry('usa')
        checkoutPage.selectCity('Afghanistan')
        checkoutPage.fillZip(faker.location.zipCode())
        checkoutPage.fillAddress(faker.location.streetAddress())
        checkoutPage.fillNotes(faker.lorem.sentence())
        checkoutPage.checkTerms()
    }

    const definirCasosDeCheckout = () => {

        it('Preencher checkout com sucesso com Direct Bank Transfer', () => {
            preencherCheckoutValido()
            checkoutPage.clickSave()
            checkoutPage.expectBillingSuccess()
            checkoutPage.selectPayment(/direct bank transfer/i)
            checkoutPage.expectPaymentBody('#collapseOne', 'Direct Bank Transfer')
            checkoutPage.clickPlaceOrder()
            checkoutPage.expectOrderSuccess()
        })

        it('Preencher checkout com sucesso com Mobile Banking', () => {
            preencherCheckoutValido()
            checkoutPage.clickSave()
            checkoutPage.expectBillingSuccess()
            checkoutPage.selectPayment(/Mobile Banking/i)
            checkoutPage.expectPaymentBody('#collapseTwo', 'Direct Mobile Transfer')
            checkoutPage.clickPlaceOrder()
            checkoutPage.expectOrderSuccess()
        })

        it('Preencher checkout com sucesso com Paypal', () => {
            preencherCheckoutValido()
            checkoutPage.clickSave()
            checkoutPage.expectBillingSuccess()
            checkoutPage.selectPayment(/Paypal/i)
            checkoutPage.expectPaymentBody('#collapseThree', 'Some placeholder content for the second accordion panel.')
            checkoutPage.clickPlaceOrder()
            checkoutPage.expectOrderSuccess()
        })

        it('Não deve permitir salvar sem First Name', () => {
            checkoutPage.fillLastName(faker.person.lastName())
            checkoutPage.fillCompany(faker.company.name())
            checkoutPage.fillEmail(faker.internet.email())
            checkoutPage.selectCountry('usa')
            checkoutPage.selectCity('Afghanistan')
            checkoutPage.fillZip(faker.location.zipCode())
            checkoutPage.fillAddress(faker.location.streetAddress())
            checkoutPage.fillNotes(faker.lorem.sentence())
            checkoutPage.checkTerms()

            checkoutPage.clickSave()
            checkoutPage.expectErrorFirstName()
        })

        it('Não deve permitir salvar sem Last Name', () => {
            checkoutPage.fillFirstName(faker.person.firstName())
            checkoutPage.fillCompany(faker.company.name())
            checkoutPage.fillEmail(faker.internet.email())
            checkoutPage.selectCountry('usa')
            checkoutPage.selectCity('Afghanistan')
            checkoutPage.fillZip(faker.location.zipCode())
            checkoutPage.fillAddress(faker.location.streetAddress())
            checkoutPage.fillNotes(faker.lorem.sentence())
            checkoutPage.checkTerms()
            checkoutPage.clickSave()
            checkoutPage.expectErrorLabel('O campo Last Name deve ser prenchido')
        })

        it('Não deve permitir salvar com e-mail invÃ¡lido', () => {
            checkoutPage.fillFirstName(faker.person.firstName())
            checkoutPage.fillLastName(faker.person.lastName())
            checkoutPage.fillCompany(faker.company.name())
            checkoutPage.fillEmail('email-invalido')
            checkoutPage.selectCountry('usa')
            checkoutPage.selectCity('Afghanistan')
            checkoutPage.fillZip(faker.location.zipCode())
            checkoutPage.fillAddress(faker.location.streetAddress())
            checkoutPage.fillNotes(faker.lorem.sentence())
            checkoutPage.checkTerms()

            checkoutPage.clickSave()
            checkoutPage.expectErrorLabel('O campo E-mail deve ser prenchido ou é inválido')
        })

        it('Não deve permitir salvar sem Address', () => {
            checkoutPage.fillFirstName(faker.person.firstName())
            checkoutPage.fillLastName(faker.person.lastName())
            checkoutPage.fillCompany(faker.company.name())
            checkoutPage.fillEmail(faker.internet.email())
            checkoutPage.selectCountry('usa')
            checkoutPage.selectCity('Afghanistan')
            checkoutPage.fillZip(faker.location.zipCode())
            checkoutPage.fillNotes(faker.lorem.sentence())
            checkoutPage.checkTerms()

            checkoutPage.clickSave()
            checkoutPage.expectErrorLabel('O campo Address deve ser prenchido')
        })

        it('Não deve permitir salvar sem Company Name', () => {
            checkoutPage.fillFirstName(faker.person.firstName())
            checkoutPage.fillLastName(faker.person.lastName())
            checkoutPage.fillEmail(faker.internet.email())
            checkoutPage.selectCountry('usa')
            checkoutPage.selectCity('Afghanistan')
            checkoutPage.fillZip(faker.location.zipCode())
            checkoutPage.fillAddress(faker.location.streetAddress())
            checkoutPage.fillNotes(faker.lorem.sentence())
            checkoutPage.checkTerms()

            checkoutPage.clickSave()
            checkoutPage.expectErrorLabel('O campo Company deve ser prenchido')
        })

        it('Não deve permitir salvar sem selecionar Country', () => {
            checkoutPage.fillFirstName(faker.person.firstName())
            checkoutPage.fillLastName(faker.person.lastName())
            checkoutPage.fillCompany(faker.company.name())
            checkoutPage.fillEmail(faker.internet.email())
            checkoutPage.selectCity('Afghanistan')
            checkoutPage.fillZip(faker.location.zipCode())
            checkoutPage.fillAddress(faker.location.streetAddress())
            checkoutPage.fillNotes(faker.lorem.sentence())
            checkoutPage.checkTerms()

            checkoutPage.clickSave()
            checkoutPage.expectErrorLabel('O campo Country deve ser prenchido')
        })

        it('Não deve permitir salvar sem selecionar City', () => {
            checkoutPage.fillFirstName(faker.person.firstName())
            checkoutPage.fillLastName(faker.person.lastName())
            checkoutPage.fillCompany(faker.company.name())
            checkoutPage.fillEmail(faker.internet.email())
            checkoutPage.selectCountry('usa')
            checkoutPage.fillZip(faker.location.zipCode())
            checkoutPage.fillAddress(faker.location.streetAddress())
            checkoutPage.fillNotes(faker.lorem.sentence())
            checkoutPage.checkTerms()

            checkoutPage.clickSave()
            checkoutPage.expectErrorLabel('O campo City deve ser prenchido')
        })

        it('Não deve permitir salvar sem Zip Code', () => {
            checkoutPage.fillFirstName(faker.person.firstName())
            checkoutPage.fillLastName(faker.person.lastName())
            checkoutPage.fillCompany(faker.company.name())
            checkoutPage.fillEmail(faker.internet.email())
            checkoutPage.selectCountry('usa')
            checkoutPage.selectCity('Afghanistan')
            checkoutPage.fillAddress(faker.location.streetAddress())
            checkoutPage.fillNotes(faker.lorem.sentence())
            checkoutPage.checkTerms()

            checkoutPage.clickSave()
            checkoutPage.expectErrorLabel('O campo Zip Code deve ser prenchido')
        })

        it('Não deve permitir salvar sem Additional Notes', () => {
            checkoutPage.fillFirstName(faker.person.firstName())
            checkoutPage.fillLastName(faker.person.lastName())
            checkoutPage.fillCompany(faker.company.name())
            checkoutPage.fillEmail(faker.internet.email())
            checkoutPage.selectCountry('usa')
            checkoutPage.selectCity('Afghanistan')
            checkoutPage.fillZip(faker.location.zipCode())
            checkoutPage.fillAddress(faker.location.streetAddress())
            checkoutPage.checkTerms()

            checkoutPage.clickSave()
            checkoutPage.expectErrorLabel('O campo Additional Notes deve ser prenchido')
        })

        it('Não deve permitir salvar sem preencher campos obrigatórios', () => {
            checkoutPage.clickSave()

            checkoutPage.expectErrorFirstName()
            checkoutPage.expectErrorLabel('O campo Last Name deve ser prenchido')
            checkoutPage.expectErrorLabel('O campo E-mail deve ser prenchido ou é inválido')
            checkoutPage.expectErrorLabel('O campo Address deve ser prenchido')
            checkoutPage.expectErrorLabel('O campo Company deve ser prenchido')
            checkoutPage.expectErrorLabel('O campo Country deve ser prenchido')
            checkoutPage.expectErrorLabel('O campo City deve ser prenchido')
            checkoutPage.expectErrorLabel('O campo Zip Code deve ser prenchido')
            checkoutPage.expectErrorLabel('O campo Additional Notes deve ser prenchido')

            checkoutPage.clickPlaceOrder()
            checkoutPage.expectPaymentError()
        })
    }

    tamanhotela.forEach((viewport) => {
        const viewportLabel = Array.isArray(viewport) ? `${viewport[0]}x${viewport[1]}` : viewport

        describe(`Responsivo - ${viewportLabel}`, () => {
            beforeEach(() => {
                setViewport(viewport)
                checkoutPage.visit()
            })

            definirCasosDeCheckout()
        })
    })

})
