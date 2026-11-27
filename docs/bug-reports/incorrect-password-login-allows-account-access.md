# Bug Report

## Bug ID

PB-AUTH-001

## Title

Login with an incorrect password opens the account overview

## Severity

High — an incorrect-password attempt appears to grant access to authenticated account content.

## Environment

- Application: ParaBank demo, `https://parabank.parasoft.com/parabank/`
- Manual browser and operating system: Not recorded
- Automation: Playwright, Chromium project

## Preconditions

- A synthetic test account has been registered successfully.
- The account has been logged out.
- The test account username is available; do not record credentials in this report.

## Steps to reproduce

1. Open the ParaBank login page.
2. Enter the registered synthetic account username.
3. Enter an intentionally incorrect password.
4. Click **Log In**.

## Expected result

The login attempt is rejected, an error is shown, and the account overview remains inaccessible.

## Actual result

The application opens the account overview after the incorrect-password attempt.

## Manual testing evidence

The issue was manually reproduced after registering and logging out of a new test account. Submitting the same username with an intentionally incorrect password opened the account overview.

## Automation testing evidence

The [incorrect-password Playwright test](../../tests/negative/login/login-with-registered-account-and-incorrect-password.spec.ts) failed because it expected the URL to contain `login.htm`, but the application navigated to `overview.htm`. The [failure context](../../test-results/negative-login-login-with--425d6-t-and-an-incorrect-password-chromium/error-context.md) records the account overview and authenticated navigation elements. No credential values or account details are included here.
