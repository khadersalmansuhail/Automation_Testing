import { test, chromium, expect } from ('@playwright/test');
test.describe('facebook', () =>{

    let browser;
    let context;
    let page;

    test.beforeAll(async () =>{
        
        browser = await chromium.launch();
        context = await browser.newContext();
        page    = await context.newPage();
        await page.goto("https://www.facebook.com/");
    });

    test("login" , async () =>{
        await expect(page.locator("._8eso")).toBeVisible();

        await page.getByPlaceholder("Email address or phone number").fill("salmanPlaywright@gmail.com");

        await page.getByPlaceholder("Password").fill("salman@12345");
    });

    test('Create a new account' , async () =>{
        await page.getByText("Create new account").click();

        await expect(page.getByText('Create a new account')).toBeVisible();

        await expect(page.getByText("It's quick and easy.")).toBeVisible();

        await page.getByLabel("First name").fill("Salman");

        await page.getByLabel("Surname").fill("Suhail");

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

        await page.locator("._1lch ._6j").click();

    });

    test.afterAll(async () => {

        await context.close();
        await browser.close();

    })
});
      