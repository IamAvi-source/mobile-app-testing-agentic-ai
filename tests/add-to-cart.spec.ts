import { test, expect } from '@mobilewright/test';
import { GeneralStorePage } from '../pages/GeneralStorePage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { addToCartData } from './data/add-to-cart.data';

const { user } = addToCartData;

test('TC-001 Add first product to cart', async ({ screen }) => {
  const generalStore = new GeneralStorePage(screen);
  const products = new ProductsPage(screen);
  const cart = new CartPage(screen);

  await expect(generalStore.title).toBeVisible();
  await generalStore.selectCountry(user.country);
  await generalStore.enterName(user.name);
  await generalStore.selectMale();
  await generalStore.tapLetsShop();

  await expect(products.title).toBeVisible();
  const firstProduct = await products.firstProduct();
  await products.addFirstProductToCart();
  await products.openCart();

  await expect(cart.title).toBeVisible();
  await expect(cart.productNames).toHaveCount(1);
  await expect(cart.productNames).toHaveText(firstProduct.name);
  await expect(cart.productPrices).toHaveText(firstProduct.price);
});
