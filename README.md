# Playwright TypeScript Test Framework

A browser end-to-end testing framework built with TypeScript and Playwright Test. The current example tests exercise the SauceDemo login flow and inventory page.

## Features

- **TypeScript and Playwright Test** for browser automation and assertions.
- **Page Object Model** with `LoginPage` and `InventoryPage` classes to keep page interactions reusable.
- **Data-driven login coverage** using the user records in `test_data/users.json`. The login test loops through these records to cover successful and unsuccessful login scenarios, including each user's expected error message.
- **Custom authenticated fixture** in `tests/fixtures/authfixtures.ts`. Tests that request `authenticatedPage` sign in with credentials from `.env`, wait for the inventory page, and receive the ready-to-use page.
- **Multi-project browser and device coverage** configured in `playwright.config.ts`:
  - Chromium on Desktop Chrome
  - WebKit on Desktop Safari
  - Chromium with the Pixel 5 mobile device profile (Mobile Chrome)
- **HTML test report** and trace collection on the first retry.

All three configured projects are included when you run the full suite. Playwright schedules their test runs according to its worker settings; the tests within each project are not configured for full parallel execution.

## Requirements

- Node.js 20 or newer
- npm

## Installation

1. Install the project dependencies:

   ```bash
   npm install
   ```

2. Install the browsers used by the configured projects:

   ```bash
   npx playwright install chromium webkit
   ```

3. Create a local `.env` file from `.env.example` (or create one manually):

   ```dotenv
   BASEURL=https://www.saucedemo.com/
   AUTH_USERNAME=standard_user
   AUTH_PASSWORD=secret_sauce
   ```

   `BASEURL` is used by the login page object and defaults to the SauceDemo URL if omitted. The authenticated fixture requires both `AUTH_USERNAME` and `AUTH_PASSWORD`. `.env` is ignored by Git; do not put real or private credentials in tracked files.

## Run the tests

Run all tests in Chromium, WebKit, and the Pixel 5 mobile profile:

```bash
npx playwright test
```

Run a single configured project:

```bash
npx playwright test --project=chromium
npx playwright test --project=webkit
npx playwright test --project="Mobile Chrome"
```

Run one test file:

```bash
npx playwright test tests/test_login.spec.ts
```

Open the HTML report after a run:

```bash
npx playwright show-report
```

## Data-driven tests and authentication

`test_data/users.json` contains the login inputs and optional `expectedError` for each case. `tests/test_login.spec.ts` iterates through the array: successful credentials are checked against the inventory URL and logged out, while the locked-out user's expected error is checked on the page. Add another record to this JSON file to exercise another login case through the same test.

The inventory test uses the custom `authenticatedPage` fixture instead of repeating login steps. The fixture reads `AUTH_USERNAME` and `AUTH_PASSWORD` from `.env`, signs in through `LoginPage`, waits for the inventory page to be ready, and then provides the authenticated Playwright `Page` to the test.

## Project layout

```text
pages/
  InventoryPage.ts       # Inventory page locators
  LoginPage.ts           # Login and logout interactions
test_data/
  users.json             # Login test cases
tests/
  fixtures/
    authfixtures.ts      # Authenticated page fixture
  test_login.spec.ts     # Login and inventory tests
playwright.config.ts     # Browser/device projects and test settings
```