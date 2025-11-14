import { test, chromium, expect } from '@playwright/test';

test('fbchecks', async () => {

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://www.facebook.com/r.php?entry_point=login");

  await expect(page.getByText('Create a new account')).toBeVisible();

  await expect(page.getByText("It's quick and easy.")).toBeVisible();
  
  
  await page.getByLabel('First name').fill('salman');

  await page.getByLabel('Surname').fill('suhail');

//await expect(page.getByText('Date of birth')).toBeVisible();
  await expect(page.locator('.mtm.mbs._2_68').nth(0)).toBeVisible();
  await expect(page.locator('._58ms.mlm').nth(0)).toBeVisible();

// //   await expect(page.getByText("Date of birth")).toBeVisible();

  await page.locator('#day').selectOption('9');
  await page.locator('#month').selectOption('12');
  await page.locator('#year').selectOption('1998');


  await expect(page.locator('.mtm.mbs._2_68').nth(2)).toBeVisible();  
  await expect(page.locator('._58ms.mlm').nth(1)).toBeVisible();

  await expect(page.locator('._58mt').nth(0)).toBeVisible();
  await expect(page.locator('._58mt').nth(1)).toBeVisible();
  await expect(page.locator('._58mt').nth(2)).toBeVisible();

  await page.locator('._58mt').nth(1).check();

  await page.getByLabel('Mobile number or email address').fill("9952953561");
  await page.getByLabel('New password').fill("matrix@123");

  // await page.click('#u_0_n_ln');

  // await page.getByRole('button', {name: 'websubmit'}).click();
  await page.locator("._1lch ._6j").click();

});
