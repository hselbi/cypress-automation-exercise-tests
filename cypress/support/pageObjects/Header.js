// pageObjects/Header.js
class Header {
    get logo() {
        return 'header img[alt="Logo Dev Finance"]';
    }

    assertLogoVisible() {
        cy.get(this.logo).should('be.visible');
    }
}