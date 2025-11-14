const { test,chromium,expect } = require('@playwright/test');
test('Browser URL', async () => {
  
  const browser = await chromium.launch({
    headless: false
  });

  // const browser1 = await firefox.launch({
  //   headless: false
  // })

  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://vinothqaacademy.com/demo-page-healthcare/");

  await expect (page.getByText('Patient Details Form')).toBeVisible();

  await expect (page.getByText('Patient Name')).toBeVisible();
  
  const patientname = await page.getByPlaceholder("Enter patient name");
  await patientname.fill("salman");

  await expect (page.getByText('Patient ID')).toBeVisible();

  // const ptidtext = await page.locator("#patient-id");
  // const ptid = await expect(ptidtext).toHaveValue('12345');
  // console.log(ptid);

  const radiobutton = page.locator('input[type="radio"][value="male"]');
  await radiobutton.click();

  const checkbox = page.locator('input[type="checkbox"][value="fever"]');
  await checkbox.click();

  const submitbutton = page.getByText("submit");
  await submitbutton.click();

  await page.close();
});