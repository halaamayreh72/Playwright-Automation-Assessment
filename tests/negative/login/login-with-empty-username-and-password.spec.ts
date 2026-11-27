import { test, expect } from '@playwright/test';
test('Login with empty username and password', async ({ page }) => {
 await page.goto('https://parabank.parasoft.com/parabank/index.htm');
 // Leave username and password empty
 await page.getByRole('button', { name: 'Log In' }).click();
 // Verify error message
 await expect(
   page.getByText('Please enter a username and password.')
 ).toBeVisible();
 // Verify error page
 await expect(page).toHaveURL(/login\.htm/);
 await expect(page).toHaveTitle('ParaBank | Error');
});
