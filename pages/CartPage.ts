import type { Screen } from 'mobilewright';

export class CartPage {
  constructor(private readonly screen: Screen) {}

  get title() {
    return this.screen.getByText('Cart', { exact: true });
  }

  get productNames() {
    return this.screen.getByTestId('com.androidsample.generalstore:id/productName');
  }

  get productPrices() {
    return this.screen.getByTestId('com.androidsample.generalstore:id/productPrice');
  }
}
