// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add('navigateToLogin', () => {
    cy.get('a[href="/login"]').click()
})

// High-level utility commands
// Assume that the baseUrl page has already been visited by the test (cy.visit('/'))

// Performs pre-registration (name + email) without submitting
Cypress.Commands.add('preSignup', ({ fullName, email }) => {
    cy.get('input[data-qa="signup-name"]').clear().type(fullName)
    cy.get('input[data-qa="signup-email"]').clear().type(email)
})

// Clicks to proceed with registration
Cypress.Commands.add('submitPreSignup', () => {
    cy.get('button[data-qa="signup-button"]').click()
})

// Logs into the system via standard form
Cypress.Commands.add('loginWith', ({ email, password }) => {
    cy.get('input[data-qa="login-email"]').clear().type(email)
    cy.get('input[data-qa="login-password"]').clear().type(password, { log: false })
    cy.contains('button', 'Login').click()
})

// Common assertions
Cypress.Commands.add('assertHomeVisible', () => {
    cy.get('img[alt="Website for automation practice"]').should('be.visible')
})

Cypress.Commands.add('assertLoggedInAs', (nameFragment) => {
    cy.contains('a', `Logged in as`).should('be.visible')
    if (nameFragment) {
        cy.contains('a', nameFragment).should('be.visible')
    }
})

// Logout
Cypress.Commands.add('logout', () => {
    cy.get('a[href="/logout"]').should('be.visible').click()
})

// Delete account
Cypress.Commands.add('deleteAccount', () => {
    cy.get('a[href="/delete_account"]').click()
})