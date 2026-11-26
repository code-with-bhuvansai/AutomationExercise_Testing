import { Base } from '../BaseClass/Base.js';

export class ContactUsObject extends Base {
     constructor(page) {
        super(page)

         this.contactus = this.page.locator("//a[@href='/contact_us']");
this.contactname = this.page.locator("//input[@name='name']");
this.contactemail = this.page.locator("//input[@name='email']");
this.subject = this.page.locator("//input[@name='subject']");
this.message = this.page.locator("//textarea[@id='message']");

this.uploadfileInput = this.page.locator("//input[@name='upload_file']");
this.submit = this.page.locator("//input[@type = 'submit']");



     }



}





