class Menu {
    navigateToLogin() {
        cy.get('a[href="/login"]').click()
    }

    performLogout() {
        cy.get('a[href="/logout"]').should('be.visible').click()
    }
}

export default new Menu()