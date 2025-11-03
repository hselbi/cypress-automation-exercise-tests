import { fakerPT_BR as faker } from '@faker-js/faker'

export function getRandomNumber() {
    return Math.floor(Math.random() * 1000000)
}

export function createRandomUser() {
    return {
        fullName: faker.person.fullName(),
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        dayOfMonth: faker.date.birthdate().getDate(),
        month: faker.date.birthdate().getMonth(),
        year: faker.date.birthdate().getFullYear(),
        companyName: faker.company.name(),
        address: faker.location.streetAddress(),
        secondaryAddress: faker.location.secondaryAddress(),
        country: faker.location.country(),
        state: faker.location.state(),
        city: faker.location.city(),
        zipCode: faker.location.zipCode(),
        mobileNumber: faker.phone.number(),
        subject: faker.book.title(),
        message: faker.lorem.paragraph(),
    }
}

/**
 * Remove accents and normalize to lower-case for use in emails and slugs
 */
export function normalizeDiacritics(text) {
    return String(text)
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/\s+/g, '-')
}

/**
 * Builds a consistent email based on first and last name, with optional numeric suffix
 */
export function buildEmail(firstName, lastName, suffixNumber = getRandomNumber()) {
    const localPart = `${normalizeDiacritics(firstName)}-${normalizeDiacritics(lastName)}-${suffixNumber}`
    return `${localPart}@email.com`
}

/**
 * Creates a single user object to be reused throughout the test,
 * avoiding multiple random calls and ensuring consistency.
 * Accepts partial overrides for specific fields.
 */
export function createStableRandomUser(overrides = {}) {
    // Optionally allow seeding faker for reproducibility per execution
    if (overrides.__seed !== undefined) {
        faker.seed(overrides.__seed)
    }

    const base = createRandomUser()

    const firstName = overrides.firstName ?? base.firstName
    const lastName = overrides.lastName ?? base.lastName
    const fullName = overrides.fullName ?? `${firstName} ${lastName}`
    const email = overrides.email ?? buildEmail(firstName, lastName)

    return {
        ...base,
        firstName,
        lastName,
        fullName,
        email,
        // Allows overriding any other field (address, city, etc.)
        ...overrides,
    }
}
