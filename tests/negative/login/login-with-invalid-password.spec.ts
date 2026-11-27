import { test, expect } from '@playwright/test';
test('Login with invalid password', async ({ page }) => {
 // Open ParaBank
 await page.goto('https://parabank.parasoft.com/parabank/index.htm');
 // Enter invalid credentials
 await page.locator('input[name="username"]').fill('invalid_user');
 await page.locator('input[name="password"]').fill('WrongPass@123');
 // Click Login
 await page.getByRole('button', { name: 'Log In' }).click();
 // Verify error message
 console.log(await page.locator('body').innerText());
 await expect(
   page.getByText('The username and password could not be verified.', { exact: true })
 ).toBeVisible();
 
});
