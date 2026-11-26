
import { Base } from '../BaseClass/Base.js'

export class RegisterObject extends Base {

    constructor(page) {
        super(page)
        this.page= page;

        
        this.signuplogin = this.page.locator("//a[@href='/login']");

        this.newusername =  this.page.locator("//input[@placeholder='Name']");

        this.newuseremailid = this.page.locator("//input[@data-qa='signup-email']");

        this.signupbtn = this.page.locator("//button[@data-qa='signup-button']");
        //this.radiobtnmr = this.page.locator("//input[@id='id_gender1']");

         this.mrs_gender = this.page.locator("//label[@for='id_gender2']")
        this.signup_password = this.page.locator("//input[@type='password']");
        this.signup_firstname = this.page.locator("//input[@name = 'first_name']")
        this.signup_lastname = this.page.locator("//input[@name = 'last_name']")
        this.signup_companyname =this.page.locator("//input[@id= 'company']")
        this.signup_addressfirst = this.page.locator("//input[@id= 'address1']")
        //this.signup_country = this.page.locator("//select[@name = 'country']")
        this.signup_state = this.page.locator("//input[@name = 'state']")
        this.signup_city = this.page.locator("//input[@id= 'city']")
        this.signup_zipcode = this.page.locator("//input[@id= 'zipcode']")
        this.signup_phonenum = this.page.locator("//input[@id= 'mobile_number']")
        this.create_button = this.page.locator("//button[text() = 'Create Account']")
          this.country = this.page.locator("//select[@data-qa='country']");
        this.day = this.page.locator("//select[@data-qa='days']");
this.month = this.page.locator("//select[@data-qa='months']");
this.year = this.page.locator("//select[@data-qa='years']");

    }
}