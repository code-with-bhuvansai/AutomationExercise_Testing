
import { test, expect } from '@playwright/test';
import { RegisterAction } from '../PageActions/ResgisterPageAction.spec.js';

test('Register User', async ({ page }) => {

    const register = new RegisterAction(page);

    
    await page.goto('https://automationexercise.com/');

    await expect(page).toHaveTitle(/Automation Exercise/);

    await register.clicksignuplogin();

    
    await register.enterusername('Bhuvan');
    await register.enteremailid('bsk@mailinator.com');

    
    await register.clicksignup();

   
    await expect(page.getByText('Enter Account Information')).toBeVisible();

   
    await register.clickrdbtn();

   
    await register.enterpassword('Bhuvan@123');

   
    await register.selectDate('15', 'May', '2002');

    
    await register.enetrfirstname('Bhuvan');

   
    await register.enterlastname('Kondalwadi');

    
    await register.entercompanyname('Capgemini');

    
    await register.enteraddress('Pune Maharashtra');

    
    await register.selectCountry('India');

    
    await register.enterstate('Maharashtra');

    
    await register.entercity('Pune');

  
    await register.enterzipcode('411001');

    
    await register.entermobilenum('9876543210');

    
    await register.clickaccountcreate();

    
    await expect(page.getByText('Account Created!')).toBeVisible();

});
