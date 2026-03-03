// setup.js
const { chromium } = require('@playwright/test');
module.exports = async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://www.epam.com/');
  const acceptBtn = page.locator('button#onetrust-accept-btn-handler');
  if (await acceptBtn.isVisible()) {
    await acceptBtn.click();
    await page.waitForSelector('#onetrust-banner-sdk', { state: 'hidden' });
  }
  await page.context().storageState({ path: 'state.json' });
  await browser.close();
};