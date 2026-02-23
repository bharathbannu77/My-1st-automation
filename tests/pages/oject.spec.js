import { fi } from '@faker-js/faker';
import { test, expect } from '@playwright/test';
const EmployeePage = {

    em1: { firstName: "Bharath", lastName: "Bannu" },
    em2: { firstName: "Nithin", lastName: "Abc" },
    em3: { firstName: "Pranathi", lastName: "XYZ" }

}
for (let Employeename in EmployeePage) {

    console.log(EmployeePage[Employeename])
    test(`verify Adim user can add employee-- ${Employeename}`, async ({ page }) => {



        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        await page.locator('input[name="username"]').fill(process.env.APP_USERNAME);
        await page.locator('input[name="password"]').fill(process.env.APP_PASSWORD);
        await page.locator('button[type="submit"]').click();
        await page.locator("(//a[@class='oxd-main-menu-item'])[2]").click();
        await page.locator("//a[normalize-space(text())='Add Employee']").click();
        await page.locator('input[name="firstName"]').fill(EmployeePage[Employeename].firstName);
        await page.locator("input[name='lastName']").fill(EmployeePage[Employeename].lastName);
        await page.locator("(//input[@class='oxd-input oxd-input--active'])[2]").fill("sbkbkb");
        await page.locator("button[type='submit']").click();



    });


}






test('verify Adim user can add employee', async ({ page }) => {



    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.locator('input[name="username"]').fill(process.env.APP_USERNAME);
    await page.locator('input[name="password"]').fill(process.env.APP_PASSWORD);
    await page.locator('button[type="submit"]').click();
    await page.locator("(//a[@class='oxd-main-menu-item'])[2]").click();
    await page.locator("//a[normalize-space(text())='Add Employee']").click();
    await page.locator('input[name="firstName"]').fill(faker.person.firstName());
    await page.locator("input[name='lastName']").fill(faker.person.lastName());
    await page.locator("(//input[@class='oxd-input oxd-input--active'])[2]").fill(faker.string.alpha(4));
    await page.locator("button[type='submit']").click();



});     