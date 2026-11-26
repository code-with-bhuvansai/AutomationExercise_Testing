
import { chromium } from '@playwright/test';

export class Base {
     constructor(page) {
        this.page = page;
    }
    async launchBrowser() {
        const browser = await chromium.launch({
            headless: false
        });

        const context = await browser.newContext();
        const page = await context.newPage();
await page.goto('https://automationexercise.com/');
        return { browser, context, page };
    }

    async closeBrowser(browser) {
        await browser.close();
    }
}

//export default Base;
