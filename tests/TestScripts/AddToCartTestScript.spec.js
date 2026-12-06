import { test, expect} from '@playwright/test';
import { AddToCartAction } from '../PageActions/AddToCartPageAction.spec.js';

test('Add to Cart Test', async ({ page }) => {

    const addToCartPage = new AddToCartAction(page);

    await page.goto('https://automationexercise.com/', {
        waitUntil: 'domcontentloaded'
    });

    await expect(page).toHaveTitle('Automation Exercise')

    await addToCartPage.clickproducts();
    await addToCartPage.addfirstproduct();
await addToCartPage.clickcontinueshopping();
    await addToCartPage.addsecondproduct();
 await addToCartPage.clickviewcart();

 await expect(page.locator("//tr[contains(@id,'product-')]")).toHaveCount(2);
 await expect(page.locator(".cart_price")).toHaveCount(2);
 await expect(page.locator(".cart_quantity")).toHaveCount(2);
})