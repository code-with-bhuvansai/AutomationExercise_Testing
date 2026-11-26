import { Base } from '../BaseClass/Base.js';

export class SearchProductObject extends Base {

constructor(page) {
    super(page);


    this.products = this.page.locator("//a[@href='/products']");

    this.search_input = this.page.locator("//input[@id='search_product']");

        this.search_button = this.page.locator("//button[@id='submit_search']");

        this.searched_products = this.page.locator("//h2[text()='Searched Products']");

        this.product_list = this.page.locator("//div[@class='productinfo text-center']");
}


}