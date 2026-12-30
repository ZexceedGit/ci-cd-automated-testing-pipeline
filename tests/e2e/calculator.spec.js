
const { test, expect } = require('@playwright/test');

test.describe('Calculator E2E Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('user can perform addition', async ({ page }) => {
        await page.locator('#num1').fill('10');
        await page.locator('#num2').fill('5');

        await page.getByRole('button', { name: /add/i }).click();

        await expect(page.locator('#result')).toHaveText('15');
    });

    test('user can perform subtraction', async ({ page }) => {
        await page.locator('#num1').fill('10');
        await page.locator('#num2').fill('5');

        await page.getByRole('button', { name: /subtract/i }).click();

        await expect(page.locator('#result')).toHaveText('5');
    });

    test('user can perform multiplication', async ({ page }) => {
        await page.locator('#num1').fill('10');
        await page.locator('#num2').fill('5');

        await page.getByRole('button', { name: /multiply/i }).click();

        await expect(page.locator('#result')).toHaveText('50');
    });

});
