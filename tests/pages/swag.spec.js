import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';


test('verify user can add items to cart and log out', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator("input[data-test='username']").fill('standard_user');
    await page.locator("input[type='password']").fill('secret_sauce')
    await page.locator("input[type='submit']").click();
    await page.locator("button[name='add-to-cart-sauce-labs-bike-light']").click();
    await page.locator("a[class='shopping_cart_link']").click();
    await page.locator("button[name='remove-sauce-labs-bike-light']").click();
    await page.locator("button[data-test='continue-shopping']").click();
    await page.locator("button[id='react-burger-menu-btn']").click();
    await page.locator("a[id='logout_sidebar_link']").click();
});

test('verify user can login with another username', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator("input[data-test='username']").fill('locked_out_user');
    await page.locator("input[type='password']").fill('secret_sauce')
    await page.locator("input[type='submit']").click();
    const errorMessage = page.locator("h3[data-test='error']");
});

test('verify user can login with third username', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator("input[data-test='username']").fill('problem_user');
    await page.locator("input[type='password']").fill('secret_sauce');
    await page.locator("input[type='submit']").click();
});