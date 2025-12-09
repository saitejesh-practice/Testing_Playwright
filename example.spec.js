// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);


});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

// In this JS we have to use different types of descriptions for the test cases
// like 'has title', 'has rahulshetty title' etc to identify the test cases uniquely.


test('has rahulshetty title', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Practice Page/);

  await page.locator('//input[@id=\'autocomplete\']').fill('India');
  await page.waitForTimeout(2000);
});

