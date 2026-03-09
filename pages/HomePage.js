// pages/HomePage.js
class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.acceptCookiesButton = page.getByText('Accept All', { exact: true });
    this.cookieBanner = page.locator('#onetrust-banner-sdk');
    this.hamburgerMenuButton = page.locator('button.hamburger-menu__button');
    this.hamburgerDropdown = page.locator('div.hamburger-menu__dropdown-section');
    this.servicesMenu = page.locator('a.top-navigation__item-link', { hasText: 'Services' });
    this.servicesDropdown = page.locator('div.top-navigation__flyout').first();
    this.searchIcon = page.locator('button.header-search__button');
    this.searchInput = page.locator('input.header-search__input');
    this.careersLink = page.getByRole('link', { name: 'Careers' }).and(page.locator('.top-navigation__item-link'));
    this.insightsLink = page.locator('//a[contains(@class, "top-navigation__item-link") and normalize-space(text())="Insights"]');
  }

  async goto() {
    await this.page.goto('https://www.epam.com/');
    await this.page.waitForLoadState('networkidle');
  }

  async acceptCookiesIfPresent() {
    if (await this.acceptCookiesButton.isVisible()) {
      await this.acceptCookiesButton.click();
      await this.page.waitForSelector('#onetrust-banner-sdk', { state: 'hidden' });
    }
  }

  async openHamburgerMenu() {
    await this.hamburgerMenuButton.click();
  }

  async hoverServicesMenu() {
    await this.servicesMenu.hover();
    await this.page.waitForTimeout(500);
  }

  async openCareers() {
    await this.careersLink.click();
  }

  async openInsights() {
    await this.insightsLink.click();
  }

  async openSearchAndFill(query) {
    await this.searchIcon.click();
    await this.searchInput.fill(query);
  }
}

module.exports = { HomePage };