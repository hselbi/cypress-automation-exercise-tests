import userData from '../fixtures/example.json'
import { createStableRandomUser } from '../support/helpers.js'
import menu from '../modules/menu'
import login from '../modules/login'
import signup from '../modules/signup'


describe('Automation Exercise', () => {
  beforeEach(() => {
    // Arrange: Initial setup before each test
    cy.viewport('iphone-xr')
    cy.visit('/')
  })

  context('Login', () => {
    beforeEach(() => {
      // Arrange: Navigate to login page
      cy.navigateToLogin()
    })
    const user = createStableRandomUser()
    const { fullName, email } = user
    const password = userData.password

    it('should register a new user successfully', () => {

      // Assert: Verify home page visibility
      cy.get('img[alt="Website for automation practice"]').should('be.visible')
      cy.contains('h2', 'New User Signup!').should('be.visible')

      // Pre-registration
      cy.preSignup({ fullName, email })

      // Assert: Verify account information page
      cy.submitPreSignup()
      cy.contains('h2', 'Enter Account Information').should('be.visible')

      signup.fillCompleteSignupForm(user)

      // Assert: Verify account creation
      cy.contains('h2', 'Account Created!').should('be.visible')

      // Act: Continue to main page
      cy.get('[data-qa="continue-button"]').click()

      // Assert: Verify successful login
      cy.assertLoggedInAs(fullName)

      // Act: Delete created account
      cy.deleteAccount()

      // Assert: Verify account deletion
      cy.contains('h2', 'Account Deleted!').should('be.visible')

      // Act: Finish test
      cy.get('[data-qa="continue-button"]').click()
    })

    it('should login with correct email and password', () => {

      cy.preSignup({ fullName, email })
      cy.submitPreSignup()
      signup.fillCompleteSignupForm(user)
      cy.get('[data-qa="continue-button"]').click()
      cy.logout()
      // Assert: Verify home page visibility
      cy.get('img[alt="Website for automation practice"]').should('be.visible')
      menu.navigateToLogin()
      // Assert: Verify login page
      cy.contains('h2', 'Login to your account').should('be.visible')
      // Act: Fill credentials and login
      cy.loginWith({ email, password })

      // Assert: Verify successful login
      cy.assertLoggedInAs(fullName)

      // Act: Delete account
      cy.deleteAccount()

      // Assert: Verify account deletion
      cy.contains('h2', 'Account Deleted!').should('be.visible')
    })

    it('should display error when logging in with incorrect email and password', () => {

      // Arrange: Prepare invalid credentials
      const incorrectEmail = 'incorrect-email@email.com'
      const incorrectPassword = 'incorr3ctP4ssw0rd'

      cy.loginWith({ email: incorrectEmail, password: incorrectPassword })

      // Assert: Verify error message
      cy.contains('p', 'Your email or password is incorrect!').should('be.visible')
    })

    it('should logout the user', () => {

      cy.preSignup({ fullName, email })
      cy.submitPreSignup()
      signup.fillCompleteSignupForm(user)
      cy.get('[data-qa="continue-button"]').click()
      cy.logout()
      // Assert: Verify home page visibility
      cy.get('img[alt="Website for automation practice"]').should('be.visible')
      menu.navigateToLogin()
      // Assert: Verify login page
      cy.contains('h2', 'Login to your account').should('be.visible')
      // Act: Fill credentials and login
      login.fillLoginForm(email, password)

      // Assert: Verify successful login
      cy.contains('a', `Logged in as ${fullName}`).should('be.visible')

      // Act: Perform initial logout
      cy.get('a[href="/logout"]').click()

      // Assert: Verify page visibility
      cy.get('img[alt="Website for automation practice"]').should('be.visible')
    })

    it('should display error when trying to register user with existing email', () => {

      const seedUser = createStableRandomUser()
      const { fullName: firstFullName, email } = seedUser
      const password = userData.password

      // Act: Fill initial signup form
      cy.preSignup({ fullName: firstFullName, email })
      cy.submitPreSignup()
      signup.fillCompleteSignupForm(seedUser)
      cy.get('[data-qa="continue-button"]').click()

      // Act: Perform initial logout
      cy.logout()

      // Arrange: Prepare to try registering with existing email
      cy.navigateToLogin()

      // Act: Fill initial signup form with existing email
      cy.preSignup({ fullName: "New User with existing email", email })
      cy.submitPreSignup()

      // Assert: Verify error message
      cy.contains('p', 'Email Address already exist!').should('be.visible')

      cy.navigateToLogin()
      cy.loginWith({ email, password })
      cy.deleteAccount()
    })
  })

  context('Contact Us', () => {
    beforeEach(() => {
      cy.get('a[href="/contact_us"]').click()
    })

    it('should send contact form successfully following all 11 steps', () => {

      // Arrange: Prepare user data
      const userContact = createStableRandomUser()
      const { firstName, lastName, email } = userContact

      // Assert: Verify that home page is visible (Step 3)
      cy.get('img[alt="Website for automation practice"]').should('be.visible')

      // Assert: Verify that 'GET IN TOUCH' is visible (Step 5)
      cy.contains('h2', 'Get In Touch').should('be.visible')

      // Act: Fill name, email, subject and message (Step 6)
      cy.get('input[data-qa="name"]').type(`${firstName} ${lastName}`)
      cy.get('[data-qa="email"]').type(email)
      cy.get('input[data-qa="subject"]').type(userContact.subject)
      cy.get('textarea[data-qa="message"]').type(userContact.message)

      // Arrange: Prepare image file
      cy.fixture('image_example.png').as('image')

      // Act: Perform file upload (Step 7)
      cy.get('input[type=file]').selectFile('@image')

      // Act: Click 'Submit' button (Step 8)
      cy.get('input[data-qa="submit-button"]').click()

      // Act: Click 'OK' button in alert (Step 9)
      cy.on('window:alert', (str) => {
        expect(str).to.equal('Press OK to proceed!')
      })

      // Assert: Verify success message (Step 10)
      cy.contains('div', 'Success! Your details have been submitted successfully.').should('be.visible')

      // Act: Click 'Home' button (Step 11)
      cy.contains('a.btn-success', 'Home').click()

      // Assert: Verify that was redirected to home page (Step 11)
      cy.get('img[alt="Website for automation practice"]').should('be.visible')
      cy.url().should('eq', Cypress.config().baseUrl + '/')
    })
  })
})