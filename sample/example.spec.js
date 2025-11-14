const { test, firefox, chromium } = require('@playwright/test');
test('Browser URL', async () => {
  
  const browser = await chromium.launch({
    headless: false
  });

  const browser1 = await firefox.launch({
    headless: false
  })

  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://playwright.dev');

  const context1 = await browser.newContext();
  const page1 = await context1.newPage();
  await page1.goto('https://www.naukri.com/');

  const context2 = await browser1.newContext();
  const page2 = await context2.newPage();
  await page2.goto('https://www.facebook.com/');
});
