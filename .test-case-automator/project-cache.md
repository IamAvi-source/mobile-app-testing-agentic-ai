# Project cache (volatile, verify before use)

## Locator inventory map (page -> file -> locator names)
| Page | File | Locators |
|---|---|---|
| GeneralStorePage | pages/GeneralStorePage.ts | title, countryDropdown, nameField, maleRadio, letsShopButton, countryOption() |
| ProductsPage | pages/ProductsPage.ts | title, cartButton, productNames, productPrices, addToCartButtons |
| CartPage | pages/CartPage.ts | title, productNames, productPrices |

## Known screen testids (from mobilewright-cli snapshots, prefix com.androidsample.generalstore:id/)
- General Store screen: toolbar_title, spinnerCountry, nameField, radioGender, radioMale, radioFemale, btnLetsShop
- Cart screen: toolbar_title, rvCartProductList, productName, productPrice, totalAmountLbl, btnProceed, termsButton
