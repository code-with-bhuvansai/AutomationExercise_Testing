import { RegisterObject } from "../PageObjects/ResgisterPageObject.spec";

export class RegisterAction extends RegisterObject {

    constructor(page) {
        super(page)

}
async clicksignuplogin() {
    await this.signuplogin.click();
    console.info("clicked on signuplogin");
}
async enterusername(username) {
    await this.newusername.fill(username);
    console.info("Entered the username");
}
async enteremailid(emailid) {
    await this.newuseremailid.fill(emailid)
    console.info("Entered the emailid");
}
async clicksignup() {
    
    await this.signupbtn.click()
    console.info("clicked on signupbtn and entered into registration form");
}
async clickrdbtn() {
    await this.mrs_gender.click();
  console.info("cliked gender succesfully")
}
async enterpassword(Password){
        await this.signup_password.fill(Password);
        console.info("Password Entered");
    }


async selectDate(day, month, year) {
    try {
        await this.day.selectOption({ label: day });
        await this.month.selectOption({ label: month });
        await this.year.selectOption({ label: year });
    }
    catch (e) {
        console.log("Date Selection Error: " + e);
    }
}
async enetrfirstname(firstname){
        await this.signup_firstname.fill(firstname)
        console.info("First Name Entered");
    }
     async enterlastname(lastname){
        await this.signup_lastname.fill(lastname);
        console.info("Last Name Entered")
    }

    async entercompanyname(companyname){
        await this.signup_companyname.fill(companyname);
        console.info("Entered Company Name");
    }

    async enteraddress(address){
        await this.signup_addressfirst.fill(address)
        console.info("Entered Address First field")
    }
async selectCountry(country) {
    try {
        await this.country.selectOption({ label: country });
    }
    catch (e) {
        console.log("Country Selection Error: " + e);
    }
}
async enterstate(statename){
        await this.signup_state.fill(statename);
        console.info("State Entered")
    }
    
    async entercity(cityname){
        await this.signup_city.fill(cityname)
        console.info("City Entered")
    }

    async enterzipcode(zipcode){
        await this.signup_zipcode.fill(zipcode)
        console.info("ZipCode Entered")
    }

    async entermobilenum(mobilenum){
        await this.signup_phonenum.fill(mobilenum)
        console.info("Mobile Number Added")
    }

    async clickaccountcreate(){
        await this.create_button.click()
        console.info("Account Created")
    }

    
}