class Login {
    fillLoginForm(email, password) {
        cy.get('a[href="/login"]').click()
        // Act: Fill credentials and login
        cy.get('input[data-qa="login-email"]').type(email)
        cy.get('input[data-qa="login-password"]').type(password, { log: false })
        cy.contains('button', 'Login').click()
    }

    fillPreSignupForm(fullName, email) {

        // Act: Fill initial signup form
        cy.get('input[data-qa="signup-name"]').type(fullName)
        cy.get('input[data-qa="signup-email"]').type(email)
        // cy.get('button[data-qa="signup-button"]').click()
    }
}

export default new Login()