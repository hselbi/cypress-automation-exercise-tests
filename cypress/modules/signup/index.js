import userData from '../../fixtures/example.json'
import { createStableRandomUser } from '../../support/helpers'

class Signup {

    fillCompleteSignupForm(userOverrides = {}) {
        // Generates a single stable user from optional overrides
        const user = createStableRandomUser(userOverrides)

        // Act: Fill personal data
        cy.get('input[type="radio"]').first().check({ force: true })
        cy.get('input#password').type(userData.password, { log: false })

        // Act: Fill birth date (normalizes month/day to valid select values)
        const dayValue = String(user.dayOfMonth ?? 1)
        const monthValue = typeof user.month === 'number' ? String(user.month + 1) : String(user.month ?? 1)
        const yearValue = String(user.year ?? '1977')
        cy.get('select[data-qa="days"]').select(dayValue)
        cy.get('select[data-qa="months"]').select(monthValue)
        cy.get('select[data-qa="years"]').select(yearValue)

        // Act: Accept newsletter options
        cy.get('[name="newsletter"]').check()
        cy.get('[name="optin"]').check()

        // Act: Fill address information
        cy.get('input#first_name').type(user.firstName)
        cy.get('input#last_name').type(user.lastName)
        cy.get('input#company').type(user.companyName)
        cy.get('input[data-qa="address"]').type(user.address)
        cy.get('input[data-qa="address2"]').type(user.secondaryAddress)
        // Country: use site-supported value to avoid failures with localized names
        cy.get('select#country').select('India')
        cy.get('input#state').type(user.state)
        cy.get('input#city').type(user.city)
        cy.get('input[data-qa="zipcode"]').type(user.zipCode)
        cy.get('input#mobile_number').type(user.mobileNumber)

        // Act: Submit account creation form
        cy.get('[data-qa="create-account"]').click()
    }

    deleteCreatedAccount() {
        // Act: Delete created account
        cy.get('a[href="/delete_account"]').click()
    }
}

export default new Signup()