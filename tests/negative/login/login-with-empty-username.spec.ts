import { test, expect } from '@playwright/test';
test('Login with empty username', async ({ page }) => {
 await page.goto('https://parabank.parasoft.com/parabank/index.htm');
 await page.locator('input[name="password"]').fill('QaTest@2026');
 await page.getByRole('button', { name: 'Log In' }).click();
 await expect(
   page.getByText('Please enter a username and password.')
 ).toBeVisible();
 await expect(page).toHaveURL(/login\.htm/);
});
