import { test, expect } from '@playwright/test';
test('Registration should fail when Confirm Password is empty', async ({ page }) => {
 const timestamp = Date.now();
 await page.goto('https://parabank.parasoft.com/parabank/register.htm');
 await page.locator('[id="customer.firstName"]').fill(`QA${timestamp}`);
 await page.locator('[id="customer.lastName"]').fill(`Tester${timestamp}`);
 await page.locator('[id="customer.address.street"]').fill('123 Test Street');
 await page.locator('[id="customer.address.city"]').fill('Amman');
 await page.locator('[id="customer.address.state"]').fill('Amman');
 await page.locator('[id="customer.address.zipCode"]').fill('11118');
 await page.locator('[id="customer.phoneNumber"]').fill('0790000000');
 await page.locator('[id="customer.ssn"]').fill('123456789');
 await page.locator('[id="customer.username"]').fill(`hala_${timestamp}`);
 await page.locator('[id="customer.password"]').fill('QaTest@2026');
 // Confirm Password is left empty
 await page.getByRole('button', { name: 'Register' }).click();
 await expect(
   page.getByText('Password confirmation is required.', { exact: true })
 ).toBeVisible();
 await expect(page).toHaveURL(/register\.htm/);
});
