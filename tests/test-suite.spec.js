const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { CareerPage } = require('../pages/CareerPage');

test.describe('UI Test Suite on EPAM site', () => {
  let homePage;
   
  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
    await homePage.acceptCookiesIfPresent();
  });

  test('Cookie banner should be hidden after storage state is applied', async ({ page }) => {
    // The banner should not be visible if storageState is working
    await expect(homePage.cookieBanner).toBeHidden();
  });
  
  test('Page title assertion check', async ({ page }) => {
    await expect(homePage.page).toHaveTitle('EPAM | Software Engineering & Product Development Services  ')
  });

  test('should open hamburger menu', async ({ page }) => {
    // Open hamburger menu and check dropdown visibility
    test.slow();
    await homePage.openHamburgerMenu();
    await expect(homePage.hamburgerDropdown).toBeVisible();
  });

  test('Open and fill search (click, fill)', async ({ page }) => {
    test.slow();
    //Open site's search and perform check for AI phrase
    await homePage.openSearchAndFill('AI');
    await expect(homePage.searchInput).toHaveValue('AI');
  });

  test('Hover over Services menu and check dropdown', async ({ page }) => {
    // Hover over the "Services" menu item
    test.slow();
    await homePage.hoverServicesMenu();
    await expect(homePage.servicesDropdown).toBeVisible();
  });

  test('Navigate to Insights using XPath', async ({ page }) => {
    await homePage.openInsights();
    // Assert that the URL contains /insights
    await expect(page).toHaveURL(/insights/);
  });

  test('Start Your Search button is visible and clickable', async ({ page }) => {
    await homePage.openCareers(); // <-- Navigate to Careers page
    const careerPage = new CareerPage(page);
    await expect(careerPage.startSearchButton).toBeVisible();
    await careerPage.clickStartYourSearch();
    
  });
});
