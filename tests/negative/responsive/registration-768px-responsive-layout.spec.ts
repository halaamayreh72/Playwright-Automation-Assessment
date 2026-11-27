import { expect, test } from '@playwright/test';
import {
  attachFailureScreenshot,
  expectElementsWithinViewport,
  openAtViewport,
} from '../../helpers/responsive-layout';

const registrationFields = [
  'customer.firstName',
  'customer.lastName',
  'customer.address.street',
  'customer.address.city',
  'customer.address.state',
  'customer.address.zipCode',
  'customer.phoneNumber',
  'customer.ssn',
  'customer.username',
  'customer.password',
  'repeatedPassword',
];

const registrationElements = [
  '#mainPanel',
  '#headerPanel',
  '#rightPanel',
  '#customerForm',
  ...registrationFields.map((name) => `#customerForm input[name="${name}"]`),
  '#customerForm input[type="submit"]',
  '#footerPanel',
];

test.afterEach(async ({ page }, testInfo) => {
  await attachFailureScreenshot(page, testInfo);
});

test('Registration form fits the 768px tablet viewport without horizontal scrolling', async ({
  page,
}) => {
  await openAtViewport(
    page,
    'https://parabank.parasoft.com/parabank/register.htm',
    768,
  );

  const fields = page.locator('#customerForm input:not([type="submit"])');
  await expect(fields).toHaveCount(registrationFields.length);
  for (let index = 0; index < registrationFields.length; index += 1) {
    await expect(fields.nth(index)).toBeVisible();
    await expect(fields.nth(index)).toBeEnabled();
  }
  await expect(page.getByRole('button', { name: 'Register' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Register' })).toBeEnabled();
  await expectElementsWithinViewport(page, registrationElements);
});
