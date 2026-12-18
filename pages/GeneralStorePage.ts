import type { Screen } from 'mobilewright';

export class GeneralStorePage {
  constructor(private readonly screen: Screen) {}

  get title() {
    return this.screen.getByText('General Store');
  }

  get countryDropdown() {
    return this.screen.getByTestId('com.androidsample.generalstore:id/spinnerCountry');
  }

  get nameField() {
    return this.screen.getByPlaceholder('Enter name here');
  }

  get maleRadio() {
    return this.screen.getByRole('radio', { name: 'Male' });
  }

  // The button label contains a double space
  get letsShopButton() {
    return this.screen.getByRole('button', { name: /Let's\s+Shop/ });
  }

  countryOption(country: string) {
    return this.screen.getByText(country, { exact: true });
  }

  async selectCountry(country: string) {
    await this.countryDropdown.tap();
    const option = this.countryOption(country);
    await option.scrollIntoViewIfNeeded({ maxSwipes: 30 });
    await option.tap();
  }

  async enterName(name: string) {
    await this.nameField.fill(name);
    // Dismiss the keyboard so the controls below the name field are reachable
    await this.screen.pressButton('BACK');
  }

  async selectMale() {
    await this.maleRadio.tap();
  }

  async tapLetsShop() {
    await this.letsShopButton.tap();
  }
}
