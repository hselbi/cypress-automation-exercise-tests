import userData from "../fixtures/example.json"
import { createRandomUser, getRandomNumber } from "../support/helpers.js"

describe("Final challenge", () => {
  const generateEmail = (firstName, lastName) =>
    `${firstName}-${lastName}-${getRandomNumber()}@email.com`
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()

  const fillAccountForm = (user) => {
    cy.get("input[type=radio]").check("Mr")
    cy.get("#password").type(userData.password, { log: false })
    cy.get('[data-qa="days"]').select(user.dayOfMonth)
    cy.get('[data-qa="months"]').select(user.month)
    cy.get('[data-qa="years"]').select("1977")
    cy.get('[name="newsletter"]').check()
    cy.get('[name="optin"]').check()
    cy.get("#first_name").type(user.firstName)
    cy.get("#last_name").type(user.lastName)
    cy.get("#company").type(user.companyName)
    cy.get('[data-qa="address"]').type(user.address)
    cy.get('[data-qa="address2"]').type(user.secondaryAddress)
    cy.get("#country").select("India")
    cy.get("#state").type(user.state)
    cy.get("#city").type(user.city)
    cy.get('[data-qa="zipcode"]').type(user.zipCode)
    cy.get("#mobile_number").type(user.mobileNumber)
    cy.get('[data-qa="create-account"]').click()
  }

  beforeEach(() => cy.visit("/"))

  afterEach(function() {
    cy.screenshot(this.currentTest.title)
  })  

  context("Login", () => {
    beforeEach(() => cy.get('a[href="/login"]').click())

    it("TC1 - Should register a new user successfully", () => {
      const user = createRandomUser()
      const email = generateEmail(user.firstName, user.lastName)

      cy.get("h2").should("have.text", "Login to your accountORNew User Signup!Subscription")
      cy.get('[data-qa="signup-name"]').type(`${user.firstName} ${user.lastName}`)
      cy.get('[data-qa="signup-email"]').type(email)
      cy.get('[data-qa="signup-button"]').click()
      cy.contains("h2", "Enter Account Information").should("be.visible")

      fillAccountForm(user)
      cy.get("h2").should("have.text", "Account Created!Subscription")
      cy.get('[data-qa="continue-button"]').click()
      cy.contains("a", `Logged in as ${user.firstName}`).should("be.visible")

      cy.get('a[href="/delete_account"]').click()
      cy.get("h2").should("have.text", "Account Deleted!Subscription")
      cy.get('[data-qa="continue-button"]').click()
    })

    it("TC2 - Should login with correct email and password", () => {
      const user = createRandomUser()
      const email = generateEmail(user.firstName, user.lastName)

      cy.get('[data-qa="signup-name"]').type(`${user.firstName} ${user.lastName}`)
      cy.get('[data-qa="signup-email"]').type(email)
      cy.get('[data-qa="signup-button"]').click()
      fillAccountForm(user)
      cy.get('[data-qa="continue-button"]').click()
      cy.get('a[href="/logout"]').click()

      cy.visit("/")
      cy.get('a[href="/login"]').click()
      cy.get("h2").should("have.text", "Login to your accountORNew User Signup!Subscription")
      cy.get('[data-qa="login-email"]').type(email)
      cy.get('[data-qa="login-password"]').type(userData.password, { log: false })
      cy.contains("button", "Login").click()
      cy.contains("a", `Logged in as ${user.firstName}`).should("be.visible")

      cy.get('a[href="/delete_account"]').click()
      cy.get("h2").should("have.text", "Account Deleted!Subscription")
    })

    it("TC3 - Should display error when logging in with incorrect email and password", () => {
      cy.get("h2").should("have.text", "Login to your accountORNew User Signup!Subscription")
      cy.get('[data-qa="login-email"]').type("incorrect-email@email.com")
      cy.get('[data-qa="login-password"]').type("password123", { log: false })
      cy.contains("button", "Login").click()
      cy.get("p").should("have.text", "Your email or password is incorrect!Get the most recent updates from our site and be updated your self...Copyright © 2021 All rights reserved")
    })

    it("TC4 - Should logout the user", () => {
      const user = createRandomUser()
      const email = generateEmail(user.firstName, user.lastName)

      cy.get('[data-qa="signup-name"]').type(`${user.firstName} ${user.lastName}`)
      cy.get('[data-qa="signup-email"]').type(email)
      cy.get('[data-qa="signup-button"]').click()
      fillAccountForm(user)
      cy.get('[data-qa="continue-button"]').click()
      cy.get('a[href="/logout"]').click()

      cy.visit("/")
      cy.get('a[href="/login"]').click()
      cy.get('[data-qa="login-email"]').type(email)
      cy.get('[data-qa="login-password"]').type(userData.password, { log: false })
      cy.contains("button", "Login").click()
      cy.contains("a", "Logged in as").should("be.visible")
      cy.get('a[href="/logout"]').click()
      cy.url().should("include", "/login")
    })

    it("TC5 - Should display error when trying to register user with existing email", () => {
      const user = createRandomUser()
      const email = generateEmail(user.firstName, user.lastName)

      cy.get('[data-qa="signup-name"]').type(`${user.firstName} ${user.lastName}`)
      cy.get('[data-qa="signup-email"]').type(email)
      cy.get('[data-qa="signup-button"]').click()
      fillAccountForm(user)
      cy.get('[data-qa="continue-button"]').click()
      cy.get('a[href="/logout"]').click()

      cy.visit("/")
      cy.get('a[href="/login"]').click()
      cy.get("h2").should("have.text", "Login to your accountORNew User Signup!Subscription")
      cy.get('[data-qa="signup-name"]').type("Another Name")
      cy.get('[data-qa="signup-email"]').type(email)
      cy.get('[data-qa="signup-button"]').click()
      cy.get("p").should("have.text", "Email Address already exist!Get the most recent updates from our site and be updated your self...Copyright © 2021 All rights reserved")
    })
  })

  context("Contact Us", () => {
    beforeEach(() => cy.get('a[href="/contact_us"]').click())

    it("TC6 - Should send contact form successfully", () => {
      const user = createRandomUser()
      const email = generateEmail(user.firstName, user.lastName)

      cy.get("h2").should("have.text", "Contact UsGet In TouchFeedback For UsSubscription")
      cy.get('[data-qa="name"]').type(`${user.firstName} ${user.lastName}`)
      cy.get('[data-qa="email"]').type(email)
      cy.get('[data-qa="subject"]').type(user.subject)
      cy.get('[data-qa="message"]').type(user.message)
      cy.fixture("image_example.png").as("image")
      cy.get("input[type=file]").selectFile("@image")
      cy.get('[data-qa="submit-button"]').click()
      cy.on("window:alert", (str) => expect(str).to.equal("Press OK to proceed!"))
      cy.contains("div", "Success! Your details have been submitted successfully.").should("be.visible")
      cy.contains('a.btn-success', 'Home').click()
      cy.url().should("eq", Cypress.config().baseUrl + "/")
    })
  })

  context("Products", () => {
    it("TC8 - Should verify all products and details page", () => {
      cy.get('a[href="/products"]').click()
      cy.contains("h2", "All Products").should("be.visible")
      cy.get(".features_items").should("be.visible")
      cy.contains('a[href^="/product_details/"]', 'View Product').first().click()
      cy.url().should("include", "/product_details/")
      cy.get(".product-information").should("contain", "Category").and("contain", "Condition:").and("contain", "Brand:")
    })

    it("TC9 - Should search for a product", () => {
      cy.get('a[href="/products"]').click()
      cy.contains("h2", "All Products").should("be.visible")
      cy.get("#search_product").type("Blue Top")
      cy.get("#submit_search").click()
      cy.contains("h2", "Searched Products").should("be.visible")
      cy.get(".features_items .product-image-wrapper").should("have.length.gt", 0)
    })
  })

  context("Subscription", () => {
    it("TC10 - Should verify subscription on home page", () => {
      const user = createRandomUser()
      const email = generateEmail(user.firstName, user.lastName)
      cy.scrollTo("bottom")
      cy.contains("h2", "Subscription").should("be.visible")
      cy.get("#susbscribe_email").type(email)
      cy.get("#subscribe").click()
      cy.contains(".alert-success", "You have been successfully subscribed!").should("be.visible")
    })
  })

  context("Order", () => {
    it("TC15 - Should place an order by registering before checkout", () => {
      cy.get('a[href="/login"]').click()
      const user = createRandomUser()
      const email = generateEmail(user.firstName, user.lastName)

      cy.get('[data-qa="signup-name"]').type(`${user.firstName} ${user.lastName}`)
      cy.get('[data-qa="signup-email"]').type(email)
      cy.get('[data-qa="signup-button"]').click()
      fillAccountForm(user)
      cy.get("h2").should("have.text", "Account Created!Subscription")
      cy.get('[data-qa="continue-button"]').click()
      cy.contains("a", `Logged in as ${user.firstName}`).should("be.visible")

      cy.get("[data-product-id='1']").first().click()
      cy.get('.modal-footer .btn').contains('Continue Shopping').click()
      cy.get("[data-product-id='2']").first().click()
      cy.get('.modal-footer .btn').contains('Continue Shopping').click()

      cy.get('a[href="/view_cart"]').first().click()
      cy.url().should("include", "/view_cart")
      cy.contains("a", "Proceed To Checkout").click()
      cy.get("#address_delivery").should("be.visible")
      cy.get('textarea[name="message"]').type("Test comment")
      cy.get('a[href="/payment"]').click()

      cy.get('[data-qa="name-on-card"]').type(`${user.firstName} ${user.lastName}`)
      cy.get('[data-qa="card-number"]').type("411111111111")
      cy.get('[data-qa="cvc"]').type("123")
      cy.get('[data-qa="expiry-month"]').type("12")
      cy.get('[data-qa="expiry-year"]').type("2028")
      cy.get('[data-qa="pay-button"]').click()

      cy.contains("p", "Congratulations! Your order has been confirmed!").should("be.visible")
      cy.get('a[href="/delete_account"]').first().click()
      cy.get("h2").should("have.text", "Account Deleted!Subscription")
      cy.get('[data-qa="continue-button"]').click()
    })
  })
})
