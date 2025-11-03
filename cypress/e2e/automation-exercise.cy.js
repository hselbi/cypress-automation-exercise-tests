import userData from '../fixtures/example.json'
import { createRandomUser, getRandomNumber } from '../support/helpers.js'

describe('Automation Exercise', () => {
  beforeEach(() => {
    // Arrange: Initial configuration before each test
    cy.viewport('iphone-xr')
    cy.visit('/')
  })

  context('Login', () => {
    beforeEach(() => {
      // Arrange: Navigate to login page
      cy.get('a[href="/login"]').click()
    })

    it('should register a new user successfully following all 18 steps', () => {

      // Arrange: Prepare user data
      const firstName = createRandomUser().firstName
      const lastName = createRandomUser().lastName
      const email = `${firstName}-${lastName}-${getRandomNumber()}@email.com`
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()


      // Assert: Verify home page visibility
      cy.get('img[alt="Website for automation practice"]').should('be.visible')
      cy.contains('h2', 'New User Signup!').should('be.visible')

      // Act: Fill initial signup form
      cy.get('input[data-qa="signup-name"]').type(firstName + " " + lastName)
      cy.get('input[data-qa="signup-email"]').type(email)
      cy.get('button[data-qa="signup-button"]').click()

      // Assert: Verify account information page
      cy.contains('h2', 'Enter Account Information').should('be.visible')

      // Act: Fill personal data
      cy.get('input[type=radio]').check('Mr')
      cy.get('input#password').type(userData.password, { log: false })

      // Act: Fill birth date
      cy.get('select[data-qa="days"]').select(createRandomUser().dayOfMonth)
      cy.get('select[data-qa="months"]').select(createRandomUser().month)
      cy.get('select[data-qa="years"]').select("1977")

      // Act: Accept newsletter options
      cy.get('[name="newsletter"]').check()
      cy.get('[name="optin"]').check()

      // Act: Fill address information
      cy.get('input#first_name').type(firstName)
      cy.get('input#last_name').type(lastName)
      cy.get('input#company').type(createRandomUser().companyName)
      cy.get('input[data-qa="address"]').type(createRandomUser().address)
      cy.get('input[data-qa="address2"]').type(createRandomUser().secondaryAddress)
      cy.get('select#country').select("India")
      cy.get('input#state').type(createRandomUser().state)
      cy.get('input#city').type(createRandomUser().city)
      cy.get('input[data-qa="zipcode"]').type(createRandomUser().zipCode)
      cy.get('input#mobile_number').type(createRandomUser().mobileNumber)

      // Act: Submit account creation form
      cy.get('[data-qa="create-account"]').click()

      // Assert: Verify account creation
      cy.contains('h2', 'Account Created!').should('be.visible')

      // Act: Continue to main page
      cy.get('[data-qa="continue-button"]').click()

      // Assert: Verify successful login
      cy.contains('a', `Logged in as ${firstName}`).should('be.visible')

      // Act: Delete created account
      cy.get('a[href="/delete_account"]').click()

      // Assert: Verify account deletion
      cy.contains('h2', 'Account Deleted!').should('be.visible')

      // Act: Finish test
      cy.get('[data-qa="continue-button"]').click()
    })

    it('should login with correct email and password following all 10 steps', () => {

      // Arrange: Prepare user data
      const firstName = createRandomUser().firstName
      const lastName = createRandomUser().lastName
      const email = `${firstName}-${lastName}-${getRandomNumber()}@email.com`
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()

      // Act: Fill initial signup form
      cy.get('input[data-qa="signup-name"]').type(firstName + " " + lastName)
      cy.get('input[data-qa="signup-email"]').type(email)
      cy.get('button[data-qa="signup-button"]').click()

      // Act: Fill personal data
      cy.get('input[type=radio]').check('Mr')
      cy.get('input#password').type(userData.password, { log: false })

      // Act: Fill birth date
      cy.get('select[data-qa="days"]').select(createRandomUser().dayOfMonth)
      cy.get('select[data-qa="months"]').select(createRandomUser().month)
      cy.get('select[data-qa="years"]').select("1977")

      // Act: Accept newsletter options
      cy.get('[name="newsletter"]').check()
      cy.get('[name="optin"]').check()

      // Act: Fill address information
      cy.get('input#first_name').type(firstName)
      cy.get('input#last_name').type(lastName)
      cy.get('input#company').type(createRandomUser().companyName)
      cy.get('input[data-qa="address"]').type(createRandomUser().address)
      cy.get('input[data-qa="address2"]').type(createRandomUser().secondaryAddress)
      cy.get('select#country').select("India")
      cy.get('input#state').type(createRandomUser().state)
      cy.get('input#city').type(createRandomUser().city)
      cy.get('input[data-qa="zipcode"]').type(createRandomUser().zipCode)
      cy.get('input#mobile_number').type(createRandomUser().mobileNumber)

      // Act: Submit account creation form
      cy.get('[data-qa="create-account"]').click()

      // Act: Click continue
      cy.get('[data-qa="continue-button"]').click()

      // Act: Logout
      cy.get('a[href="/logout"]').click()

      // Arrange: Prepare for login test
      cy.visit('/')

      // Assert: Verify home page visibility
      cy.get('img[alt="Website for automation practice"]').should('be.visible')

      // Act: Navigate to login page
      cy.get('a[href="/login"]').click()

      // Assert: Verify login page
      cy.contains('h2', 'Login to your account').should('be.visible')

      // Act: Fill credentials and login
      cy.get('input[data-qa="login-email"]').type(email)
      cy.get('input[data-qa="login-password"]').type(userData.password, { log: false })
      cy.contains('button', 'Login').click()

      // Assert: Verify successful login
      cy.contains('a', `Logged in as ${firstName}`).should('be.visible')

      // Act: Delete account
      cy.get('a[href="/delete_account"]').click()

      // Assert: Verify account deletion
      cy.contains('h2', 'Account Deleted!').should('be.visible')
    })

    it('should display error when logging in with incorrect email and password following all 8 steps', () => {

      // Arrange: Prepare invalid credentials
      const incorrectEmail = 'incorrect-email@email.com'
      const incorrectPassword = 'password123'

      // Assert: Verify home page visibility
      cy.get('img[alt="Website for automation practice"]').should('be.visible')
      cy.contains('h2', 'Login to your account').should('be.visible')

      // Act: Attempt login with incorrect credentials
      cy.get('input[data-qa="login-email"]').type(incorrectEmail)
      cy.get('input[data-qa="login-password"]').type(incorrectPassword, { log: false })
      cy.contains('button', 'Login').click()

      // Assert: Verify error message
      cy.contains('p', 'Your email or password is incorrect!').should('be.visible')
    })

    it('should logout user following all 10 steps', () => {

      // Arrange: Prepare user data
      const firstName = createRandomUser().firstName
      const lastName = createRandomUser().lastName
      const email = `${firstName}-${lastName}-${getRandomNumber()}@email.com`
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()

      // Act: Fill initial signup form
      cy.get('input[data-qa="signup-name"]').type(firstName + " " + lastName)
      cy.get('input[data-qa="signup-email"]').type(email)
      cy.get('button[data-qa="signup-button"]').click()

      // Act: Fill personal data
      cy.get('input[type=radio]').check('Mr')
      cy.get('input#password').type(userData.password, { log: false })
      cy.get('select[data-qa="days"]').select(createRandomUser().dayOfMonth)
      cy.get('select[data-qa="months"]').select(createRandomUser().month)
      cy.get('select[data-qa="years"]').select("1977")
      cy.get('[name="newsletter"]').check()
      cy.get('[name="optin"]').check()
      cy.get('input#first_name').type(firstName)
      cy.get('input#last_name').type(lastName)
      cy.get('input#company').type(createRandomUser().companyName)
      cy.get('input[data-qa="address"]').type(createRandomUser().address)
      cy.get('input[data-qa="address2"]').type(createRandomUser().secondaryAddress)
      cy.get('select#country').select("India")
      cy.get('input#state').type(createRandomUser().state)
      cy.get('input#city').type(createRandomUser().city)
      cy.get('input[data-qa="zipcode"]').type(createRandomUser().zipCode)
      cy.get('input#mobile_number').type(createRandomUser().mobileNumber)
      cy.get('[data-qa="create-account"]').click()
      cy.get('[data-qa="continue-button"]').click()

      // Act: Initial logout
      cy.get('a[href="/logout"]').click()

      // Arrange: Prepare for new login
      cy.visit('/')

      // Assert: Verify page visibility
      cy.get('img[alt="Website for automation practice"]').should('be.visible')

      // Act: Navigate to login
      cy.get('a[href="/login"]').click()

      // Assert: Verify login page
      cy.contains('h2', 'Login to your account').should('be.visible')

      // Act: Login again
      cy.get('input[data-qa="login-email"]').type(email)
      cy.get('input[data-qa="login-password"]').type(userData.password, { log: false })
      cy.contains('button', 'Login').click()

      // Assert: Verify successful login
      cy.contains('a', `Logged in as ${firstName}`).should('be.visible')

      // Act: Logout
      cy.get('a[href="/logout"]').click()

      // Assert: Verify redirect to login page
      cy.url().should('include', '/login')
    })

    it('should display error when trying to register user with existing email following all 8 steps', () => {

      // Arrange: Prepare user data
      const firstName = createRandomUser().firstName
      const lastName = createRandomUser().lastName
      const email = `${firstName}.${lastName}-${getRandomNumber()}@email.com`
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()

      // Act: Fill initial signup form
      cy.get('input[data-qa="signup-name"]').type(firstName + " " + lastName)
      cy.get('input[data-qa="signup-email"]').type(email)
      cy.get('button[data-qa="signup-button"]').click()

      // Act: Fill personal data
      cy.get('input[type=radio]').check('Mr')
      cy.get('input#password').type(userData.password, { log: false })
      cy.get('select[data-qa="days"]').select(createRandomUser().dayOfMonth)
      cy.get('select[data-qa="months"]').select(createRandomUser().month)
      cy.get('select[data-qa="years"]').select("1977")
      cy.get('[name="newsletter"]').check()
      cy.get('[name="optin"]').check()
      cy.get('input#first_name').type(firstName)
      cy.get('input#last_name').type(lastName)
      cy.get('input#company').type(createRandomUser().companyName)
      cy.get('input[data-qa="address"]').type(createRandomUser().address)
      cy.get('input[data-qa="address2"]').type(createRandomUser().secondaryAddress)
      cy.get('select#country').select("India")
      cy.get('input#state').type(createRandomUser().state)
      cy.get('input#city').type(createRandomUser().city)
      cy.get('input[data-qa="zipcode"]').type(createRandomUser().zipCode)
      cy.get('input#mobile_number').type(createRandomUser().mobileNumber)
      cy.get('[data-qa="create-account"]').click()
      cy.get('[data-qa="continue-button"]').click()

      // Act: Initial logout
      cy.get('a[href="/logout"]').click()

      // Arrange: Prepare to try registering with existing email
      cy.visit('/')

      // Assert: Verify home page
      cy.get('img[alt="Website for automation practice"]').should('be.visible')

      // Act: Navigate to signup page
      cy.get('a[href="/login"]').click()

      // Assert: Verify signup form
      cy.contains('h2', 'New User Signup!').should('be.visible')

      // Act: Try to register with existing email
      cy.get('input[data-qa="signup-name"]').type('Another Name')
      cy.get('input[data-qa="signup-email"]').type(email)
      cy.get('button[data-qa="signup-button"]').click()

      // Assert: Verify error message
      cy.contains('p', 'Email Address already exist!').should('be.visible')
    })
  })

  context('Contact Us', () => {
    beforeEach(() => {
      cy.get('a[href="/contact_us"]').click()
    })

    it('should send contact form successfully following all 11 steps', () => {

      // Arrange: Prepare user data
      const firstName = createRandomUser().firstName
      const lastName = createRandomUser().lastName
      const email = `${firstName}.${lastName}-${getRandomNumber()}@email.com`
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()

      // Assert: Verify that home page is visible (Step 3)
      cy.get('img[alt="Website for automation practice"]').should('be.visible')

      // Assert: Verify that 'GET IN TOUCH' is visible (Step 5)
      cy.contains('h2', 'Get In Touch').should('be.visible')

      // Act: Fill name, email, subject and message (Step 6)
      cy.get('input[data-qa="name"]').type(firstName + " " + lastName)
      cy.get('[data-qa="email"]').type(email)
      cy.get('input[data-qa="subject"]').type(createRandomUser().subject)
      cy.get('textarea[data-qa="message"]').type(createRandomUser().message)

      // Arrange: Prepare image file
      cy.fixture('image_example.png').as('image')

      // Act: Upload file (Step 7)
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
      cy.get('.nav > :nth-child(1) > a').click()

      // Assert: Verify redirect to home page (Step 11)
      cy.get('img[alt="Website for automation practice"]').should('be.visible')
      cy.url().should('eq', Cypress.config().baseUrl + '/')
    })
  })
})