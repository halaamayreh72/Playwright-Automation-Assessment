import { expect, test } from '@playwright/test';
import {
  attachFailureScreenshot,
  expectElementsWithinViewport,
  openAtViewport,
} from '../../helpers/responsive-layout';

const homepageElements = [
  '#mainPanel',
  '#headerPanel',
  '#headerPanel ul.leftmenu',
  '#headerPanel ul.button',
  '#leftPanel',
  '#leftPanel input[name="username"]',
  '#leftPanel input[name="password"]',
  '#leftPanel input[type="submit"]',
  '#leftPanel a[href*="register.htm"]',
  '#rightPanel',
  '#footerPanel',
];

test.afterEach(async ({ page }, testInfo) => {
  await attachFailureScreenshot(page, testInfo);
});

test('Homepage content fits the 768px tablet viewport without horizontal scrolling', async ({
  page,
}) => {
  await openAtViewport(
    page,
    'https://parabank.parasoft.com/parabank/index.htm',
    768,
  );

  await expect(
    page.getByRole('heading', { name: 'Customer Login' }),
  ).toBeVisible();
  await expect(page.locator('input[name="username"]')).toBeEnabled();
  await expect(page.locator('input[name="password"]')).toBeEnabled();
  await expect(page.getByRole('button', { name: 'Log In' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Register' })).toBeVisible();
  await expectElementsWithinViewport(page, homepageElements);
});
