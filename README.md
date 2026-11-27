# Playwright Assessment

## Project overview

This project contains browser-based automated tests for the ParaBank demo application. The tests cover account registration, login, logout, end-to-end account flows, and responsive layout checks.

The tests interact with the live demo site, so results can be affected by its availability, stored test accounts, or security rate limits.

## Technologies

- **Playwright Test** for browser automation and assertions
- **TypeScript** for test specifications and Playwright configuration
- **Node.js** to run the test suite
- **Playwright MCP** for browser inspection; it is configured in `.mcp.json`

The Playwright configuration includes Chromium, Firefox, and WebKit projects. The HTML reporter is enabled.

## Project structure

```text
.
├── docs/
│   └── bug-reports/
├── pages/                 # Page-object files
├── test-data/             # Shared synthetic test data
├── tests/
│   ├── e2e/               # End-to-end user flows
│   ├── helpers/           # Shared responsive-test helpers
│   ├── negative/
│   │   ├── login/
│   │   ├── logout/
│   │   ├── registration/
│   │   └── responsive/
│   └── positive/
│       ├── login/
│       ├── logout/
│       ├── registration/
│       └── responsive/
├── playwright.config.ts
├── package.json
└── TEST-CASES.md
```

Playwright creates `playwright-report/` and `test-results/` when tests run.

## Test scenarios

- **Login:** Valid credentials, empty fields, an unregistered username, and an incorrect password.
- **Registration:** Successful registration, optional empty phone number, missing required fields, mismatched passwords, and an existing username.
- **Logout:** Successful logout and checking access to the account overview after logout.
- **Responsive:** Homepage and registration layout checks at 390px, 768px, and 1280px.
- **End-to-end:** Register, log out, and log in with the same test account.

## Install dependencies

From the project root:

```powershell
npm ci
npx.cmd playwright install
```

`npm ci` installs the locked project dependencies. `playwright install` installs the browser binaries configured for the project. In Command Prompt or macOS/Linux terminals, use `npx` instead of `npx.cmd`.

## Run tests

Run all tests across the configured Chromium, Firefox, and WebKit projects:

```powershell
npx.cmd playwright test
```

To run the suite in Chromium only, with one worker:

```powershell
npx.cmd playwright test --project=chromium --workers=1
```

### Run specific tests

Run one test file:

```powershell
npx.cmd playwright test tests/positive/login/login-with-valid-credentials-successfully.spec.ts --project=chromium
```

Run a test group by folder:

```powershell
npx.cmd playwright test tests/negative/registration --project=chromium
```

Run all responsive tests:

```powershell
npx.cmd playwright test tests/positive/responsive tests/negative/responsive --project=chromium --workers=1
```

## HTML report

The configured HTML reporter generates a report when tests run. Open it with:

```powershell
npx.cmd playwright show-report
```

The default report directory is `playwright-report/`. Select a test in the report to inspect its status, assertion failures, and available attachments.

## Known issues discovered during testing

- **Responsive overflow:** At 390px and 768px, the homepage and registration page have a measured document width of 876px, causing horizontal overflow and placing important content outside the viewport. The 1280px responsive checks passed.
- **Incorrect-password login:** Manual testing and the automated test observed the account overview opening after an incorrect password was submitted for a registered test account. The automated test expects the login error page and fails when the application navigates to `overview.htm`.
- **Unregistered username response:** Testing observed the message “An internal error has occurred and has been logged.” rather than a clear invalid-credentials message.

Use synthetic test data only. Registration tests create accounts on the shared demo service, and the service may retain them. Do not bypass Cloudflare or other security checks; stop a run if a security challenge appears.
