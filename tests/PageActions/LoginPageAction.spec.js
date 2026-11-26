import { LoginObject } from '../PageObjects/LoginPageObject.spec.js';

export class LoginAction extends LoginObject {

    constructor(page) {
        super(page);
    }

    async clicksignuplogin() {
        await this.signuplogin.click();
        console.info("Clicked on Signup/Login");
    }

    async enteremail(email) {
        await this.login_email.fill(email);
        console.info("Entered Email");
    }

    async enterpassword(password) {
        await this.login_password.fill(password);
        console.info("Entered Password");
    }

    async clicklogin() {
        await this.login_button.click();
        console.info("Clicked on Login button");
    }

    async clickdeleteaccount() {
        await this.delete_account.click();
        console.info("Clicked on Delete Account");
    }
}