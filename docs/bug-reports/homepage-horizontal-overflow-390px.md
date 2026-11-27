# Bug Report

## Title

Homepage content overflows horizontally at a 390px viewport

## Severity

Medium — important homepage content extends beyond the viewport and requires horizontal scrolling.

## Environment

- Application: ParaBank demo, `https://parabank.parasoft.com/parabank/index.htm`
- Browser: Playwright Chromium
- Viewport: 390 × 844 CSS pixels

## Preconditions

Open the ParaBank homepage in Chromium at a 390px-wide viewport.

## Steps to reproduce

1. Navigate to the ParaBank homepage.
2. Set the viewport to 390 × 844 pixels.
3. Check the document width and whether key homepage elements fit within the viewport.

## Expected result

The document width does not exceed the viewport width, and important homepage content is visible without horizontal scrolling.

## Actual result

The document `scrollWidth` is **876px**, exceeding the **390px** viewport. Playwright reported these elements outside the viewport:

- `#mainPanel`: x=0, y=0, 876 × 251px
- `#headerPanel`: x=49, y=65, 778 × 164px
- `#headerPanel ul.button`: x=619, y=175, 150 × 45px
- `#rightPanel`: x=255, y=279, 572 × 346px
- `#footerPanel`: x=0, y=661, 778 × 50px

## Automation evidence

The test [Homepage content fits the 390px mobile viewport without horizontal scrolling](../../tests/negative/responsive/homepage-390px-responsive-layout.spec.ts) failed in the Chromium responsive run. The recorded helper result was `Document scrollWidth 876px exceeds viewport width 390px`, along with the out-of-viewport element bounds above. The corresponding 1280px homepage test passed in that run.
