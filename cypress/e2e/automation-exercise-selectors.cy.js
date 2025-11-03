import 'cypress-xpath'
import userData from '../fixtures/example.json'
import { createStableRandomUser } from '../support/helpers.js'
import menu from '../modules/menu'
import login from '../modules/login'
import cadastro from '../modules/signup'

// Constants for common XPaths - best practices
const SELECTORS = {
  // Navigation elements
  LOGO_HOME: '//img[@alt="Website for automation practice"]',
  CONTACT_US_LINK: '//a[@href="/contact_us"]',
  HOME_LINK: '//a[contains(text(), "Home")]',
  LOGOUT_LINK: '//a[@href="/logout"]',

  // Page titles
  NEW_USER_SIGNUP: '//h2[contains(text(), "New User Signup!")]',
  ENTER_ACCOUNT_INFO: '//h2[contains(text(), "Account Information")]',
  ACCOUNT_CREATED: '//h2[contains(text(), "Account Created!")]',
  ACCOUNT_DELETED: '//h2[contains(text(), "Account Deleted")]',
  LOGIN_TO_ACCOUNT: '//h2[contains(text(), "Login to your account")]',
  GET_IN_TOUCH: '//h2[contains(text(), "Get In Touch")]',

  // Buttons and actions
  CONTINUE_BUTTON: '//a[@data-qa="continue-button"]',

  // Error messages
  EMAIL_ERROR: '//p[contains(text(), "Your email or password is incorrect!")]',
  EMAIL_EXISTS_ERROR: '//p[contains(text(), "Email Address already exist!")]',
  SUCCESS_MESSAGE: '//div[contains(text(), "Success! Your details have been submitted successfully.")]',

  // Contact forms
  CONTACT_NAME_INPUT: '//input[@data-qa="name"]',
  CONTACT_EMAIL_INPUT: '//input[@data-qa="email"]',
  CONTACT_SUBJECT_INPUT: '//input[@data-qa="subject"]',
  CONTACT_MESSAGE_TEXTAREA: '//textarea[@data-qa="message"]',
  CONTACT_FILE_INPUT: '//input[@type="file"]',
  CONTACT_SUBMIT_BUTTON: '//input[@data-qa="submit-button"]'
}

describe('Automation Exercise', () => {
  beforeEach(() => {
    cy.viewport('iphone-xr')
    cy.visit('/')
  })

  context('Login', () => {
    beforeEach(() => {
      cy.navigateToLogin()
    })

    const user = createStableRandomUser()
    const { fullName, email } = user
    const password = userData.password

    it('should register a new user successfully', () => {

      // Assert: Home page visible - using constants for better maintainability
      cy.xpath(SELECTORS.LOGO_HOME).should('be.visible')
      cy.xpath(SELECTORS.NEW_USER_SIGNUP).should('be.visible')

      cy.preSignup({ fullName, email })
      cy.submitPreSignup()

      cy.xpath('//h2').should('be.visible')
      cadastro.fillCompleteSignupForm(user)

      cy.xpath('//h2').should('be.visible')
      cy.xpath(SELECTORS.CONTINUE_BUTTON).click()
      cy.assertLoggedInAs(fullName)

      cy.deleteAccount()
      cy.xpath('//h2').should('be.visible')
      cy.xpath(SELECTORS.CONTINUE_BUTTON).click()
    })

    it('should login with correct email and password', () => {

      cy.preSignup({ fullName, email })
      cy.submitPreSignup()
      cadastro.fillCompleteSignupForm(user)
      cy.xpath(SELECTORS.CONTINUE_BUTTON).click()
      cy.logout()

      cy.xpath(SELECTORS.LOGO_HOME).should('be.visible')
      menu.navigateToLogin()

      cy.xpath(SELECTORS.LOGIN_TO_ACCOUNT).should('be.visible')
      cy.loginWith({ email, password })
      cy.assertLoggedInAs(fullName)

      cy.deleteAccount()
      cy.xpath('//h2').should('be.visible')
    })

    it('should display error when logging in with incorrect email and password', () => {
      const incorrectEmail = 'incorrect-email@email.com'
      const incorrectPassword = 'incorr3ctP4ssw0rd'

      cy.loginWith({ email: incorrectEmail, password: incorrectPassword })
      cy.xpath(SELECTORS.EMAIL_ERROR).should('be.visible')
    })

    it('should logout the user', () => {
      cy.preSignup({ fullName, email })
      cy.submitPreSignup()
      cadastro.fillCompleteSignupForm(user)
      cy.xpath(SELECTORS.CONTINUE_BUTTON).click()
      cy.logout()

      cy.xpath(SELECTORS.LOGO_HOME).should('be.visible')
      menu.navigateToLogin()

      cy.xpath(SELECTORS.LOGIN_TO_ACCOUNT).should('be.visible')
      login.fillLoginForm(email, password)

      cy.xpath('//a[contains(text(), "Logged in as")]').should('be.visible')
      cy.xpath(SELECTORS.LOGOUT_LINK).click()
      cy.xpath(SELECTORS.LOGO_HOME).should('be.visible')
    })

    it('should display error when trying to register user with existing email', () => {
      const seedUser = createStableRandomUser()
      const { fullName: firstFullName, email } = seedUser
      const password = userData.password

      cy.preSignup({ fullName: firstFullName, email })
      cy.submitPreSignup()
      cadastro.fillCompleteSignupForm(seedUser)
      cy.xpath(SELECTORS.CONTINUE_BUTTON).click()
      cy.logout()

      cy.navigateToLogin()
      cy.preSignup({ fullName: "New User with existing email", email })
      cy.submitPreSignup()

      cy.xpath(SELECTORS.EMAIL_EXISTS_ERROR).should('be.visible')

      cy.navigateToLogin()
      cy.loginWith({ email, password })
      cy.deleteAccount()
    })
  })

  context('Contact Us', () => {
    beforeEach(() => {
      cy.xpath(SELECTORS.CONTACT_US_LINK).click()
    })

    it('should send contact form successfully', () => {
      const userContact = createStableRandomUser()
      const { firstName, lastName, email } = userContact

      // Verify page elements
      cy.xpath(SELECTORS.LOGO_HOME).should('be.visible')
      cy.xpath(SELECTORS.GET_IN_TOUCH).should('be.visible')

      // Fill contact form
      cy.xpath(SELECTORS.CONTACT_NAME_INPUT).type(`${firstName} ${lastName}`)
      cy.xpath(SELECTORS.CONTACT_EMAIL_INPUT).type(email)
      cy.xpath(SELECTORS.CONTACT_SUBJECT_INPUT).type(userContact.subject)
      cy.xpath(SELECTORS.CONTACT_MESSAGE_TEXTAREA).type(userContact.message)

      // File upload
      cy.fixture('image_example.png').as('image')
      cy.xpath(SELECTORS.CONTACT_FILE_INPUT).selectFile('@image')
      cy.xpath(SELECTORS.CONTACT_SUBMIT_BUTTON).click()

      // Verify browser alert
      cy.on('window:alert', (str) => {
        expect(str).to.equal('Press OK to proceed!')
      })

      // Verify success and navigation
      cy.xpath(SELECTORS.SUCCESS_MESSAGE).should('be.visible')
      cy.xpath(SELECTORS.HOME_LINK).click()

      cy.xpath(SELECTORS.LOGO_HOME).should('be.visible')
      cy.url().should('eq', Cypress.config().baseUrl + '/')
    })
  })
})
