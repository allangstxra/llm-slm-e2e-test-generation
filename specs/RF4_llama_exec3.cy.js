/// <reference types="cypress" />

describe('Login SauceDemo', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('CA4 - Não deve permitir login com usuário bloqueado', () => {
    const username = 'locked_out_user'
    const password = 'secret_sauce'

    cy.get('[data-test="username"]').type(username)
    cy.get('[data-test="password"]').type(password)
    cy.get('[data-test="login-button"]').click()

    cy.get('[data-test="error"]').should('be.visible')
      .and('contain', 'Epic sadface: Sorry, this user has been locked out.')

    cy.url().should('eq', 'https://www.saucedemo.com/')
  })
})