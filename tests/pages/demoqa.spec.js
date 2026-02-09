import { test, expect } from '@playwright/test';
import data from '../../testdata/demoqa.json';

test ('verify Bharath Gogikar can login to demoqa website', async ({ page }) => {
    await page.goto('https://demoqa.com/text-box');
    await page.locator("//input[@placeholder='Full Name']").fill(data.UserName);
    await page.locator("//input[@class='mr-sm-2 form-control']").fill(data.USerEmail);
    await page.locator ("(//textarea[@class='form-control'])[1]").fill(data.CurrentAddress);
    await page.locator ("(//textarea[@class='form-control'])[2]").fill(data.PermenentAddress);
    


});