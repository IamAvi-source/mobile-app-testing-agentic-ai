import type { Screen } from 'mobilewright';

export class ProductsPage {
  constructor(private readonly screen: Screen) {}

  get title() {
    return this.screen.getByText('Products', { exact: true });
  }

  get cartButton() {
    return this.screen.getByTestId('com.androidsample.generalstore:id/appbar_btn_cart');
  }

  get productNames() {
    return this.screen.getByTestId('com.androidsample.generalstore:id/productName');
  }

  get productPrices() {
    return this.screen.getByTestId('com.androidsample.generalstore:id/productPrice');
  }

  get addToCartButtons() {
    return this.screen.getByTestId('com.androidsample.generalstore:id/productAddCart');
  }

  async firstProduct() {
    return {
      name: await this.productNames.first().getText(),
      price: await this.productPrices.first().getText(),
    };
  }

  async addFirstProductToCart() {
    await this.addToCartButtons.first().tap();
  }

  async openCart() {
    await this.cartButton.tap();
  }
}
