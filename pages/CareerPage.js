class CareerPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    // Locator for the "Start Your Search Here" button (span)
    this.startSearchButton = page.getByRole('link', { name: 'Start Your Search Here' }).filter({ has: page.locator(':visible') });
  }

  /**
   * Clicks the "Start Your Search Here" button.
   */
  async clickStartYourSearch() {
    await this.startSearchButton.click();
  }

  
}

module.exports = { CareerPage };