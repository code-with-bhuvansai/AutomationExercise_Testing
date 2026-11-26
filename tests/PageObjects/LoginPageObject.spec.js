import { Base } from '../BaseClass/Base.js';

export class LoginObject extends Base {

    constructor(page) {
        super(page);
         

        this.signuplogin = this.page.locator("//a[@href='/login']");

        this.login_email = this.page.locator("//input[@data-qa='login-email']");

        this.login_password = this.page.locator("//input[@data-qa='login-password']");

        this.login_button = this.page.locator("//button[@data-qa='login-button']");

        //this.delete_account = this.page.locator("//a[@href='/delete_account']");
    }
}