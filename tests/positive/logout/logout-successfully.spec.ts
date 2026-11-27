import { test, expect } from '@playwright/test';
test('Logout successfully', async ({ page }) => {
 const timestamp = Date.now();
 const userData = {
   firstName: `QA${timestamp}`,
   lastName: `Tester${timestamp}`,
   address: '123 Test Street',
   city: 'Amman',
   state: 'Amman',
   zipCode: '11118',
   phone: '0790000000',
   ssn: '123456789',
   username: `hala_${timestamp}`,
   password: 'QaTest@2026'
 };
 // Navigate to Registration page
 await page.goto('https://parabank.parasoft.com/parabank/register.htm');
 // Fill Registration Form
 await page.locator('[id="customer.firstName"]').fill(userData.firstName);
 await page.locator('[id="customer.lastName"]').fill(userData.lastName);
 await page.locator('[id="customer.address.street"]').fill(userData.address);
 await page.locator('[id="customer.address.city"]').fill(userData.city);
 await page.locator('[id="customer.address.state"]').fill(userData.state);
 await page.locator('[id="customer.address.zipCode"]').fill(userData.zipCode);
 await page.locator('[id="customer.phoneNumber"]').fill(userData.phone);
 await page.locator('[id="customer.ssn"]').fill(userData.ssn);
 await page.locator('[id="customer.username"]').fill(userData.username);
 await page.locator('[id="customer.password"]').fill(userData.password);
 await page.locator('#repeatedPassword').fill(userData.password);
 // Submit Registration
 await page.getByRole('button', { name: 'Register' }).click();
 // Verify successful Registration
 await expect(
   page.getByRole('heading', { name: `Welcome ${userData.username}` })
 ).toBeVisible();
 await expect(
   page.getByText('Your account was created')
 ).toBeVisible();
 // Logout
 await page.getByRole('link', { name: 'Log Out' }).click();
 // Verify successful Logout
 await expect(page).toHaveURL(/index\.htm/);
 await expect(page.getByText('Customer Login')).toBeVisible();
});