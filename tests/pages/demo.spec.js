import { test,  expect } from '@playwright/test';
import { faker } from '@faker-js/faker';


test('verify Adim user can add employee', async ({ page }) => {

    console.log("Bharathbannu");

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page. locator ('input[name="username"]').fill(process.env.APP_USERNAME);
    await page. locator ('input[name="password"]').fill(process.env.APP_PASSWORD);
    await page. locator ('button[type="submit"]').click();
    await page. locator ("(//a[@class='oxd-main-menu-item'])[2]").click();
    await page. locator ("//a[normalize-space(text())='Add Employee']").click();
    await page. locator ('input[name="firstName"]').fill(faker.person.firstName());
    await page. locator ("input[name='lastName']").fill(faker.person.lastName());
    await page. locator ("(//input[@class='oxd-input oxd-input--active'])[2]").fill(faker.string.alpha(4));
    await page. locator ("button[type='submit']").click();

  

});


























