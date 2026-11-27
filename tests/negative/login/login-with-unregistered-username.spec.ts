import { test, expect } from '@playwright/test';
test('Login with unregistered username', async ({ page }) => {
 await page.goto('https://parabank.parasoft.com/parabank/index.htm');
 await page.locator('input[name="username"]')
   .fill(`unknown_${Date.now()}`);
 await page.locator('input[name="password"]')
   .fill('WrongPass@2026');
 await page.getByRole('button', { name: 'Log In' }).click();
 console.log(await page.locator('body').innerText());
 await expect(
   page.getByText('An internal error has occurred and has been logged.', { exact: true })
 ).toBeVisible();
 await expect(page).toHaveURL(/login\.htm/);
});
