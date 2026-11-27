# Bug Report

## Title

Registration page overflows horizontally at 390px and 768px viewports

## Severity

Medium — the registration layout extends beyond narrow viewports; mobile form controls require horizontal scrolling to reach.

## Environment

- Application: ParaBank demo, `https://parabank.parasoft.com/parabank/register.htm`
- Browser: Playwright Chromium
- Viewports: 390 × 844 and 768 × 844 CSS pixels

## Preconditions

Open the ParaBank registration page in Chromium at either viewport width.

## Steps to reproduce

1. Navigate to the ParaBank registration page.
2. Set the viewport to 390 × 844 pixels or 768 × 844 pixels.
3. Check the document width and whether the registration form fits within the viewport.

## Expected result

The document width does not exceed the viewport width. Registration inputs and the Register button are visible and accessible without horizontal scrolling.

## Actual result

At **390px**, the document `scrollWidth` is **876px**. The registration form is outside the viewport: `#rightPanel` is at x=255 with a width of 572px, and `#customerForm` is at x=286 with a width of 511px. All 11 registration inputs begin at x=417.6 with a width of 206px; the Register button begins at x=417.6 with a width of 83.1px.

At **768px**, the document `scrollWidth` is also **876px**, exceeding the viewport. The recorded bounds include `#mainPanel` at 876px wide, `#rightPanel` at x=255 with a width of 572px, `#customerForm` at x=286 with a width of 511px, and `#footerPanel` at 778px wide. The form container extends beyond the viewport.

## Automation evidence

The tests [Registration form fits the 390px mobile viewport without horizontal scrolling](../../tests/negative/responsive/registration-390px-responsive-layout.spec.ts) and [Registration form fits the 768px tablet viewport without horizontal scrolling](../../tests/negative/responsive/registration-768px-responsive-layout.spec.ts) both failed in the Chromium responsive run. The helper reported `Document scrollWidth 876px exceeds viewport width 390px` and `Document scrollWidth 876px exceeds viewport width 768px`, respectively, and identified the out-of-viewport form/container bounds above. The corresponding 1280px registration test passed in that run.
