const { test, expect } = require('@playwright/test');

test('Verify Example website', async ({ page }) => {
  await page.goto('https://google.com');
  await expect(page).toHaveTitle('Google');
});
