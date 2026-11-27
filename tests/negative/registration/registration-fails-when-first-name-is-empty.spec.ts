import { test, expect } from '@playwright/test';
test('Registration fails when First Name is empty', async ({ page }) => {
 await page.goto('https://parabank.parasoft.com/parabank/register.htm');
 // Fill all required fields except First Name
 await page.locator('[id="customer.lastName"]').fill('Amayreh');
 await page.locator('[id="customer.address.street"]').fill('Amman');
 await page.locator('[id="customer.address.city"]').fill('Amman');
 await page.locator('[id="customer.address.state"]').fill('Amman');
 await page.locator('[id="customer.address.zipCode"]').fill('11118');
 await page.locator('[id="customer.phoneNumber"]').fill('0790000000');
 await page.locator('[id="customer.ssn"]').fill('TEST-12345');
 await page.locator('[id="customer.username"]').fill('negative_test_user');
 await page.locator('[id="customer.password"]').fill('QaTest@2026');
 await page.locator('#repeatedPassword').fill('QaTest@2026');
 // Leave First Name empty and submit
 await page.getByRole('button', { name: 'Register' }).click();
 // Verify validation message
 await expect(
   page.getByText('First name is required.')
 ).toBeVisible();
});
