// ======== COMANDOS DE NAVEGAÇÃO ========
  // cy.visit() - Visita uma URL
  // cy.go() - Navega para trás/frente no histórico (similar ao botão do navegador)
  // cy.reload() - Recarrega a página

  // ======== COMANDOS DE SELEÇÃO ========
  // cy.get() - Seleciona elementos via CSS selector
  // cy.contains() - Seleciona elementos que contêm um texto específico
  // cy.find() - Encontra elementos dentro de um elemento pai
  // cy.parent() - Seleciona o elemento pai
  // cy.children() - Seleciona todos os filhos diretos

  // ======== COMANDOS DE INTERAÇÃO ========
  // cy.click() - Clica em um elemento
  // cy.dblclick() - Duplo clique em um elemento
  // cy.rightclick() - Clique com botão direito
  // cy.type() - Digita texto em um input
  // cy.clear() - Limpa o conteúdo de um input
  // cy.check() - Marca um checkbox ou radio button
  // cy.uncheck() - Desmarca um checkbox ou radio button
  // cy.select() - Seleciona uma opção em um dropdown
  // cy.scrollIntoView() - Faz scroll até o elemento

  // ======== COMANDOS DE ASSERÇÃO ========
  // .should() - Faz asserções sobre um elemento
  // .expect() - Faz asserções usando expect notation
  // Exemplos de should():
  //   .should('be.visible') - Verifica se está visível
  //   .should('have.text', 'texto esperado') - Verifica texto
  //   .should('have.value', 'valor') - Verifica valor de input
  //   .should('be.disabled') - Verifica se está desabilitado
  //   .should('have.class', 'classe') - Verifica se tem a classe

  // ======== COMANDOS DE ESPERA ========
  // cy.wait() - Aguarda um tempo em milissegundos
  // cy.get().should() - Espera implicitamente até 4s até encontrar o elemento

  // ======== COMANDOS DE FORMA/TRATAMENTO ========
  // .then() - Processa o resultado anterior
  // .each() - Itera sobre elementos
  // .invoke() - Invoca um método jQuery


describe('Comandos básicos', () => {

  const mountSandbox = () => {
    cy.document().then((doc) => {
      doc.getElementById('cypress-sandbox')?.remove()

      const sandbox = doc.createElement('div')
      sandbox.id = 'cypress-sandbox'
      sandbox.style.minHeight = '3200px'
      sandbox.style.padding = '16px'
      sandbox.innerHTML = `
        <section id="sb-selection">
          <div id="sb-parent">
            <span id="sb-child">child</span>
          </div>

          <ul id="sb-list">
            <li class="sb-item">Item 1</li>
            <li class="sb-item">Item 2</li>
            <li class="sb-item">Item 3</li>
          </ul>
        </section>

        <section id="sb-interaction" style="margin-top: 16px;">
          <button id="sb-click" type="button">Click me</button>
          <button id="sb-dbl" type="button">Double click me</button>
          <button id="sb-right" type="button">Right click me</button>

          <div style="margin-top: 12px;">
            <input id="sb-input" type="text" value="" />
            <input id="sb-disabled" type="text" value="disabled" disabled class="sb-class" />
            <div id="sb-text">texto esperado</div>
          </div>
        </section>

        <section id="sb-scroll" style="margin-top: 2600px;">
          <div id="sb-bottom">Cheguei no final</div>
        </section>
      `

      doc.body.appendChild(sandbox)

      const clickBtn = doc.getElementById('sb-click')
      const dblBtn = doc.getElementById('sb-dbl')
      const rightBtn = doc.getElementById('sb-right')

      if (clickBtn) {
        clickBtn.setAttribute('data-count', '0')
        clickBtn.addEventListener('click', () => {
          const current = Number(clickBtn.getAttribute('data-count') || '0')
          clickBtn.setAttribute('data-count', String(current + 1))
        })
      }

      if (dblBtn) {
        dblBtn.setAttribute('data-count', '0')
        dblBtn.addEventListener('dblclick', () => {
          const current = Number(dblBtn.getAttribute('data-count') || '0')
          dblBtn.setAttribute('data-count', String(current + 1))
        })
      }

      if (rightBtn) {
        rightBtn.setAttribute('data-count', '0')
        rightBtn.addEventListener('contextmenu', (event) => {
          event.preventDefault()
          const current = Number(rightBtn.getAttribute('data-count') || '0')
          rightBtn.setAttribute('data-count', String(current + 1))
        })
      }
    })
  }


  // ======== COMANDOS DE NAVEGAÇÃO ========
  it('cy.visit() - Visita uma URL', () => {
    cy.visit('/login')
    cy.url().should('include', '/login')
  })

  it('cy.go() - Navega para trás e para frente no histórico', () => {
    cy.visit('/login')
    cy.visit('/register')
    cy.url().should('include', '/register')

    cy.go('back')
    cy.url().should('include', '/login')

    cy.go('forward')
    cy.url().should('include', '/register')
  })

  it('cy.reload() - Recarrega a página', () => {
    cy.visit('/login')
    cy.get('#user').type('usuario@example.com')
    cy.reload()
    cy.get('#user').should('have.value', '')
  })

  // ======== COMANDOS DE SELEÇÃO ========
  it('cy.get() - Seleciona elementos via CSS selector', () => {
    cy.visit('/login')
    cy.get('#user').should('be.visible')
  })

  it('cy.contains() - Seleciona elementos que contêm um texto específico', () => {
    cy.visit('/login')
    mountSandbox()
    cy.contains('button', 'Click me').should('be.visible')
  })

  it('cy.find() - Encontra elementos dentro de um elemento pai', () => {
    cy.visit('/login')
    mountSandbox()
    cy.get('#sb-selection').find('#sb-child').should('have.text', 'child')
  })

  it('cy.parent() - Seleciona o elemento pai', () => {
    cy.visit('/login')
    mountSandbox()
    cy.get('#sb-child').parent().should('have.id', 'sb-parent')
  })

  it('cy.children() - Seleciona todos os filhos diretos', () => {
    cy.visit('/login')
    mountSandbox()
    cy.get('#sb-list').children().should('have.length', 3)
  })

  // ======== COMANDOS DE INTERAÇÃO ========
  it('cy.click() - Clica em um elemento', () => {
    cy.visit('/login')
    cy.get('#btnLogin').should('be.visible').click()
    cy.get('.invalid_input').should('be.visible')
  })

  it('cy.dblclick() - Duplo clique em um elemento', () => {
    cy.visit('/login')
    mountSandbox()
    cy.get('#sb-dbl').dblclick()
    cy.get('#sb-dbl').invoke('attr', 'data-count').should('eq', '1')
  })

  it('cy.rightclick() - Clique com botão direito', () => {
    cy.visit('/login')
    mountSandbox()
    cy.get('#sb-right').rightclick()
    cy.get('#sb-right').invoke('attr', 'data-count').should('eq', '1')
  })

  it('cy.type() - Digita texto em um input', () => {
    cy.visit('/login')
    cy.get('#user').type('usuario@example.com').should('have.value', 'usuario@example.com')
  })

  it('cy.clear() - Limpa o conteúdo de um input', () => {
    cy.visit('/login')
    cy.get('#user').type('usuario@example.com').should('have.value', 'usuario@example.com')
    cy.get('#user').clear().should('have.value', '')
  })

  it('cy.check() - Marca um checkbox', () => {
    cy.visit('/checkout-one')
    cy.get('#materialUnchecked').check().should('be.checked')
  })

  it('cy.uncheck() - Desmarca um checkbox', () => {
    cy.visit('/checkout-one')
    cy.get('#materialUnchecked').check().should('be.checked')
    cy.get('#materialUnchecked').uncheck().should('not.be.checked')
  })

  it('cy.select() - Seleciona uma opção em um dropdown', () => {
    cy.visit('/checkout-one')
    cy.get('#country').select('usa').should('have.value', 'usa')
  })

  it('cy.scrollIntoView() - Faz scroll até o elemento', () => {
    cy.visit('/login')
    mountSandbox()
    cy.get('#sb-bottom').scrollIntoView().should('be.visible')
  })

  // ======== COMANDOS DE ASSERÇÃO ========
  it(".should() - Faz asserções sobre um elemento", () => {
    cy.visit('/login')
    mountSandbox()

    cy.get('#sb-text').should('be.visible').and('have.text', 'texto esperado')
    cy.get('#sb-input').type('123').should('have.value', '123')
    cy.get('#sb-disabled').should('be.disabled')
    cy.get('#sb-disabled').should('have.class', 'sb-class')
  })

  it('.expect() - Faz asserções usando expect notation', () => {
    cy.visit('/login')
    mountSandbox()
    cy.get('#sb-disabled')
      .invoke('val')
      .then((value) => {
        expect(value).to.equal('disabled')
      })
  })

  // ======== COMANDOS DE ESPERA ========
  it('cy.wait() - Aguarda um tempo em milissegundos', () => {
    cy.visit('/login')
    cy.wait(500)
    cy.get('#user').should('be.visible')
  })

  it('cy.get().should() - Espera implicitamente até encontrar o elemento', () => {
    cy.visit('/login')
    cy.document().then((doc) => {
      doc.getElementById('sb-late')?.remove()
      setTimeout(() => {
        const el = doc.createElement('div')
        el.id = 'sb-late'
        el.textContent = 'apareci depois'
        doc.body.appendChild(el)
      }, 800)
    })

    cy.get('#sb-late').should('be.visible').and('have.text', 'apareci depois')
  })

  // ======== COMANDOS DE FORMA/TRATAMENTO ========
  it('.then() - Processa o resultado anterior', () => {
    cy.visit('/login')
    cy.get('#user')
      .type('usuario@example.com')
      .then(($input) => {
        expect($input.val()).to.equal('usuario@example.com')
      })
  })

  it('.each() - Itera sobre elementos', () => {
    cy.visit('/login')
    mountSandbox()
    cy.get('#sb-list .sb-item').each(($item, index) => {
      expect($item.text()).to.equal(`Item ${index + 1}`)
    })
  })

  it('.invoke() - Invoca um método jQuery', () => {
    cy.visit('/login')
    mountSandbox()
    cy.get('#sb-text').invoke('text').should('eq', 'texto esperado')
  })


})  