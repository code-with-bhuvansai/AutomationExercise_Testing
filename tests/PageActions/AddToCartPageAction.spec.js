import { AddToCartObject } from '../PageObjects/AddToCartPageObject.spec.js';

export class AddToCartAction extends AddToCartObject {

    constructor(page) {
        super(page);
    }

    async clickproducts() {
        await this.products.click();
        console.info("Clicked on Products");
    }

    async addfirstproduct() {
        await this.first_product.hover();
        await this.addtocart.nth(0).click();
        console.info("First Product Added");
    }

    async clickcontinueshopping() {
        await this.continue_shopping.click();
        console.info("Clicked Continue Shopping");
    }

    async addsecondproduct() {
        await this.second_product.hover();
        await this.addtocart.nth(1).click();
        console.info("Second Product Added");
    }

    async clickviewcart() {
        await this.view_cart.click();
        console.info("Clicked View Cart");
    }
}