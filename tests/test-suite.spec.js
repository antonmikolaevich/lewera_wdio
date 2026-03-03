const { test, expect } = require('@playwright/test');

test.describe('UI Test Suite on EPAM site', () => {
   
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.epam.com/');
    await page.waitForLoadState('networkidle');
    //closing cookies overlay if present
    const acceptBtn = page.getByText('Accept All', { exact: true });
    if (await acceptBtn.isVisible()) {
      await acceptBtn.click();
      await page.waitForSelector('#onetrust-banner-sdk', { state: 'hidden' });
    } 
  });

  test('Cookie banner should be hidden after storage state is applied', async ({ page }) => {
    // The banner should not be visible if storageState is working
    await expect(page.locator('#onetrust-banner-sdk')).toBeHidden();
  });
  
  test('Page title assertion check', async ({ page }) => {
    await expect(page).toHaveTitle('EPAM | Software Engineering & Product Development Services  ')
  });

  test('should open hamburger menu', async ({ page }) => {
    // Open hamburger menu and check dropdown visibility
    test.slow();
    await page.locator('button.hamburger-menu__button').click();
    await expect(page.locator('div.hamburger-menu__dropdown-section')).toBeVisible();
  });

  test('Navigate to Careers - url partial check', async ({ page }) => {

    // Click the careers link and check if careers page is opened
    await page.getByRole('link', { name: 'Careers' }).and(page.locator('.top-navigation__item-link')).click(); 
    await expect(page).toHaveURL(/careers/);
  });

  test('Open and fill search (click, fill)', async ({ page }) => {
    test.slow();
    //Open site's search and perform check for AI phrase
    const searchIcon = page.locator('button.header-search__button');
    const searchInput = page.locator('input.header-search__input');
    await searchIcon.click();
    await searchInput.fill('AI');
    await expect(searchInput).toHaveValue('AI');
  });

  test('Hover over Services menu and check dropdown', async ({ page }) => {
    // Hover over the "Services" menu item
    test.slow();
    const servicesMenu = page.locator('a.top-navigation__item-link', { hasText: 'Services' });
    await servicesMenu.hover();

    // Check that the dropdown appears
    await page.waitForTimeout(500); // Wait 0.5 seconds for animation
    const dropdown = page.locator('div.top-navigation__flyout').first();
    await expect(dropdown).toBeVisible();
  });

  test('Navigate to Insights using XPath', async ({ page }) => {
    // Use XPath to find the main menu Insights link and click it
    const insightsLink = page.locator('//a[contains(@class, "top-navigation__item-link") and normalize-space(text())="Insights"]');
    await insightsLink.click();
    // Assert that the URL contains /insights
    await expect(page).toHaveURL(/insights/);
  });
});