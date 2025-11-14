import { test, chromium, expect } from '@playwright/test';

// test('Browser Launch', async () => {
//   const browser = await chromium.launch({
//     headless: false
//   });

//   const context = await browser.newContext();
//   const page = await context.newPage();
//   await page.goto('https://www.naukri.com/');

// });

// test('single frame Example', async ({ page }) => {
//   await page.goto('https://demo.automationtesting.in/Frames.html');
//   await page.click('a[href="#Single"]');

//   const frame = await page.frame({ name: 'SingleFrame' });

//   await frame.fill('input[type="text"]', 'Hello Playwright');
//   await page.waitForTimeout(2000);
// });


test('Nested Frame Example', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Frames.html');
  await page.click('a[href="#Multiple"]');

  const outerFrame = await page.frameLocator('iframe[src="MultipleFrames.html"]');
  const innerFrame = outerFrame.frameLocator('iframe[src="SingleFrame.html"]');

  await innerFrame.locator('input[type="text"]').fill('Nested Frame Success!');
  await page.waitForTimeout(2000);
});

// test('Mouse basic', async ({ page }) => {
//   await page.goto('https://www.w3schools.com/jsref/tryit.asp?filename=tryjsref_onclick');
//   const frame = page.frameLocator('#iframeResult');
// });
