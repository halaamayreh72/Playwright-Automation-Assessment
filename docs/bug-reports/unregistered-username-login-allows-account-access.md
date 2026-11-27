# Bug Report

## Bug ID

PB-AUTH-002

## Title

An unregistered username can reach the account overview

## Severity

High — an unregistered username and incorrect password appear to reach authenticated account content.

## Environment

- Application: ParaBank demo, `https://parabank.parasoft.com/parabank/`
- Manual browser and operating system: Not recorded
- Automation: Playwright, Chromium project

## Preconditions

- Open the ParaBank login page.
- Use a username that has never been registered.

## Steps to reproduce

1. Enter an unregistered username.
2. Enter a random password.
3. Click **Log In**.

## Expected result

The login attempt is rejected, a visible error message is displayed, and the account overview remains inaccessible.

## Actual result

The application opens the Accounts Overview page and displays authenticated navigation, including a Log Out link. No login error is visibly displayed.

The text “An internal error has occurred and has been logged.” exists in the page DOM, but the associated error panel is hidden (`#showError` has `display: none`).

## Manual testing evidence

The issue was manually reproduced: a username that had never been registered and a random password were submitted, after which the application opened Accounts Overview.

## Automation testing evidence

The existing [unregistered-username Playwright test](../../tests/negative/login/login-with-unregistered-username.spec.ts) expects the internal-error message to be visible and the URL to match `login.htm`. The [failure context](../../test-results/negative-login-login-with--35955--with-unregistered-username-chromium/error-context.md) reports that the error locator was **hidden** and records the Accounts Overview page with authenticated navigation. No credentials or account details are included here.
