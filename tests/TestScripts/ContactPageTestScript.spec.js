import { test, expect } from '@playwright/test';
import { ContactUsAction } from '../PageActions/ContactPageAction.spec.js';

test('Contact Us Form', async ({ page }) => {

    const contact = new ContactUsAction(page);

    
    await page.goto('https://automationexercise.com/', {
        waitUntil: 'domcontentloaded'
    });

    
    await expect(page).toHaveTitle(/Automation Exercise/);

   
    await contact.clickcontactus();

   
    await expect(page.getByText('Get In Touch')).toBeVisible();

    
    await contact.entername('Bhuvan');
    await contact.enteremail('bsk@mailinator.com');
    await contact.entersubject('Automation Testing');
    await contact.entermessage('Testing Contact Us Form using Playwright');

    
    await contact.uploadfile('C:/Users/BHUVANSAI/OneDrive/Pictures/Screenshots/Screenshot 2026-11-25 160709.png');

    
    page.once('dialog', dialog => dialog.accept());
    
    await contact.clicksubmit();

    
    // await expect(page.getByText('Success! Your details have been submitted successfully.')).toBeVisible();

    //await contact.clickhome();

    
    //await expect(page).toHaveTitle(/Automation Exercise/);

});