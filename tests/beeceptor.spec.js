const { test, expect } = require('@playwright/test');

test('Open Beeceptor website', async ({ page }) => {
  await page.goto('https://app.beeceptor.com');
  await page.waitForLoadState('networkidle');

  await expect(page).toHaveURL(/beeceptor/);
});
