const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    browser: "chromium",
    video: true,
    trashAssetsBeforeRuns: false, // keeps videos from previous runs
    videoCompression: 32,         // adjusts quality (0 = no compression)
    videoUploadOnPasses: false,   // keeps videos even when all tests pass
    videosFolder: "cypress/videos", // folder where videos are saved
    screenshotsFolder: 'cypress/screenshots',
    videoCompression: 32, // quality (0 = no compression, 32 = default)
    baseUrl: "https://automationexercise.com",
    reporter: 'cypress-mochawesome-reporter',
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require('cypress-mochawesome-reporter/plugin')(on);
    },
  },
});
