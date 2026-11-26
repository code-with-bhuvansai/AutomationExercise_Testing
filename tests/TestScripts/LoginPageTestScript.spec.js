import { test, expect } from '@playwright/test';
import { LoginAction } from '../PageActions/LoginPageAction.spec.js';

test('Login User with correct email and password', async ({ page }) => {
test.setTimeout(60000);
    const login = new LoginAction(page);

    
    await page.goto('https://automationexercise.com/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
});

    
    await expect(page).toHaveTitle(/Automation Exercise/);

    
    await login.clicksignuplogin();

   
    await expect(page.getByText('Login to your account')).toBeVisible();

    
    await login.enteremail('bsk@mailinator.com');
    await login.enterpassword('Bhuvan@123');

    
    await login.clicklogin();

    
    await expect(page.getByText('Logged in as Bhuvan')).toBeVisible();

    
   // await login.clickdeleteaccount();

   
   // await expect(page.getByText('Account Deleted!')).toBeVisible();

});