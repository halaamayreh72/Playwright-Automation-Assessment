import { test, expect } from '@playwright/test';
test('Registration fails with an existing username', async ({ page }) => {
 await page.goto('https://parabank.parasoft.com/parabank/register.htm');
 await page.locator('[id="customer.firstName"]').fill('Hala');
 await page.locator('[id="customer.lastName"]').fill('Amayreh');
 await page.locator('[id="customer.address.street"]').fill('Amman');
 await page.locator('[id="customer.address.city"]').fill('Amman');
 await page.locator('[id="customer.address.state"]').fill('Amman');
 await page.locator('[id="customer.address.zipCode"]').fill('11118');
 await page.locator('[id="customer.phoneNumber"]').fill('0790000000');
 await page.locator('[id="customer.ssn"]').fill('TEST-12345');
 await page.locator('[id="customer.username"]').fill('john');
 await page.locator('[id="customer.password"]').fill('QaTest@2026');
 await page.locator('#repeatedPassword').fill('QaTest@2026');
 await page.getByRole('button', { name: 'Register' }).click();
 await expect(
   page.getByText('This username already exists.')
 ).toBeVisible();
 await expect(page).toHaveURL(/register\.htm/);
});
