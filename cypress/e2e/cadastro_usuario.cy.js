/// <reference types="cypress" />
import { faker } from '@faker-js/faker'
import { cadastroUsuarioPage } from '../support/pages'

describe('Cadastro de Usuário', () => {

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

    const definirCasosDeCadastro = () => {
        it('Cadastrar um novo usuário com sucesso', () => {
            const firstName = faker.person.firstName()
            cadastroUsuarioPage.fillName(firstName)
            cadastroUsuarioPage.fillEmail(faker.internet.email())
            cadastroUsuarioPage.fillPassword(faker.internet.password({ length: 6 }))
            cadastroUsuarioPage.submit()
            cadastroUsuarioPage.shouldShowSuccess(firstName)
        })

        it('Cadastrar com nome vazio', () => {
            cadastroUsuarioPage.fillEmail(faker.internet.email())
            cadastroUsuarioPage.fillPassword(faker.internet.password({ length: 6 }))
            cadastroUsuarioPage.submit()
            cadastroUsuarioPage.shouldShowError('O campo nome deve ser prenchido')
        })

        it('Cadastrar com e-mail vazio', () => {
            cadastroUsuarioPage.fillName(faker.person.firstName())
            cadastroUsuarioPage.fillPassword(faker.internet.password({ length: 6 }))
            cadastroUsuarioPage.submit()
            cadastroUsuarioPage.shouldShowError('O campo e-mail deve ser prenchido corretamente')
        })

        it('Cadastrar com senha vazia', () => {
            cadastroUsuarioPage.fillName(faker.person.firstName())
            cadastroUsuarioPage.fillEmail(faker.internet.email())
            cadastroUsuarioPage.submit()
            cadastroUsuarioPage.shouldShowError('O campo senha deve ter pelo menos 6 dígitos')
        })

        it('Cadastrar com e-mail invalido', () => {
            cadastroUsuarioPage.fillName(faker.person.firstName())
            cadastroUsuarioPage.fillEmail(faker.person.firstName())
            cadastroUsuarioPage.fillPassword(faker.internet.password({ length: 6 }))
            cadastroUsuarioPage.submit()
            cadastroUsuarioPage.shouldShowError('O campo e-mail deve ser prenchido corretamente')
        })

        it('Cadastrar com senha invalida (< 5 digitos)', () => {
            cadastroUsuarioPage.fillName(faker.person.firstName())
            cadastroUsuarioPage.fillEmail(faker.internet.email())
            cadastroUsuarioPage.fillPassword(faker.internet.password({ length: 4 }))
            cadastroUsuarioPage.submit()
            cadastroUsuarioPage.shouldShowError('O campo senha deve ter pelo menos 6 dígitos')
        })
    }

    tamanhotela.forEach((viewport) => {
        const viewportLabel = Array.isArray(viewport) ? `${viewport[0]}x${viewport[1]}` : viewport

        describe(`Responsivo - ${viewportLabel}`, () => {
            beforeEach(() => {
                setViewport(viewport)
                cadastroUsuarioPage.visit()
            })

            definirCasosDeCadastro()
        })
    })

})
