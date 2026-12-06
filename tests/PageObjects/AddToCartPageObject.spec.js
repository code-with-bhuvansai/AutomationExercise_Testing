import { Base } from '../BaseClass/Base.js';

export class AddToCartObject extends Base {

    constructor(page) {
        super(page);

        this.products = this.page.locator("//a[@href='/products']");

        this.first_product = this.page.locator("//div[@class='product-image-wrapper']").nth(0);

        this.second_product = this.page.locator("//div[@class='product-image-wrapper']").nth(1);
           
       // this.addtocart = this.page.locator("//a[text()='Add to cart']");
      this.first_addtocart = this.first_product.locator(".product-overlay a.add-to-cart");

this.second_addtocart = this.second_product.locator(".product-overlay a.add-to-cart");

        this.continue_shopping = this.page.locator("//button[text()='Continue Shopping']");

        this.view_cart = this.page.locator("//u[text()='View Cart']");

         
    }
}                                                                                                                                                   