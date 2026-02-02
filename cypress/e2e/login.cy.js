/// <reference types="cypress" />
import { faker } from '@faker-js/faker'
const auth = require('../fixtures/auth.json')
import { loginPage } from '../support/pages'

describe('Login', () => {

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

    const definirCasosDeLogin = () => {
        
        it('Fazer login com sucesso', () => {
            loginPage.fillEmail(auth.validUser.email)
            loginPage.fillPassword(auth.validUser.password)
            loginPage.submit()
            loginPage.shouldShowSuccess()
        })

        it('Fazer login com email invalido', () => {
            loginPage.fillEmail(faker.person.firstName())
            loginPage.fillPassword(faker.internet.password({ length: 6 }))
            loginPage.submit()
            loginPage.shouldShowInvalidEmail()
        })

        it('Fazer login com email vazio', () => {
            loginPage.fillPassword(faker.internet.password({ length: 6 }))
            loginPage.submit()
            loginPage.shouldShowInvalidEmail()
        })

        it('Fazer login com senha invalida', () => {
            loginPage.fillEmail(faker.internet.email())
            loginPage.fillPassword(faker.internet.password({ length: 4 }))
            loginPage.submit()
            loginPage.shouldShowInvalidPassword()
        })

        it('Fazer login com senha vazia', () => {
            loginPage.fillEmail(faker.internet.email())
            loginPage.submit()
            loginPage.shouldShowInvalidPassword()
        })
    }

    tamanhotela.forEach((viewport) => {
        const viewportLabel = Array.isArray(viewport) ? `${viewport[0]}x${viewport[1]}` : viewport

        describe(`Responsivo - ${viewportLabel}`, () => {
            beforeEach(() => {
                setViewport(viewport)
                loginPage.visit()
            })

            definirCasosDeLogin()
        })
    })
    
})
