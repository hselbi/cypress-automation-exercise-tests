// pageObjects/Form.js
class Form {
    get descriptionInput() {
        return '#description';
    }

    get amountInput() {
        return '#amount';
    }

    get dateInput() {
        return '#date';
    }

    get saveButton() {
        return 'button[type="submit"]';
    }

    get cancelButton() {
        return '.button.cancel';
    }

    open() {
        cy.get('a.new').click();
    }

    close() {
        cy.get(this.cancelButton).click();
    }

    submit(description, amount, date) {
        cy.get(this.descriptionInput).type(description);
        cy.get(this.amountInput).type(amount);
        cy.get(this.dateInput).type(date);
        cy.get(this.saveButton).click();
    }

    assertErrorMessages() {
        cy.get('.help').should('be.visible');
    }
}