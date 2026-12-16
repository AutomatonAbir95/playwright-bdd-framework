import { Given, Then, expect } from '../../fixtures/customFixtures';
import Logger from '../../utils/Logger';

Given('User navigates to Green Kart Home Page', async ({ greenKartHome }) => {
  await greenKartHome.goto();
  Logger.info('GreenKart website launched successfully');
});

Then('User verifies {string} logo', async ({ greenKartHome, takeScreenShot }, logo: string) => {
  await expect(greenKartHome.brandName).toBeVisible();
  await takeScreenShot('HomePage');
  await expect(greenKartHome.brandName).toHaveText(logo);
});

Then(
  'Add {string} Vegetable of {int} quantity',
  async ({ greenKartHome, takeScreenShot }, vegetable: string, quantity: number) => {
    await greenKartHome.validateByText(vegetable);
    for (let i = 0; i < quantity - 1; i++) {
      await greenKartHome.clickOnIcrementButtonforVegetable(vegetable);
    }
    Logger.info(`${vegetable} of quantity ${quantity} added in cart`);
    takeScreenShot('VegetableQuantity');
  },
);

Then(
  'User clicks on Add To Cart button for Vegetable {string}',
  async ({ greenKartHome }, vegName: string) => {
    await greenKartHome.vegetableAddToCart(vegName);
    Logger.info(`${vegName} added to cart successfully`);
  },
);

Then('User proceeds to Checkout', async ({ greenKartHome, takeScreenShot }) => {
  await greenKartHome.proceedToCheckout();
  Logger.info('Clicked on Proceed to checkout');
  await takeScreenShot('CartPage');
});

Then('Verify Invalid Code {int} is Applied', async ({ greenKartHome }, code: number) => {
  await greenKartHome.applyPromoCode(code);
  Logger.info('Promo code applied');
});

Then('Verify Invalid Message {string}', async ({ greenKartHome }, infoMessage: string) => {
  await expect(greenKartHome.infoMessage).toBeVisible();
  await expect(greenKartHome.infoMessage).toHaveText(infoMessage);
  Logger.info('Invalid Promo code displayed');
});

Then('Verify the Total Amount {int}', async ({ greenKartHome, takeScreenShot }, amnt: number) => {
  await expect(greenKartHome.totAmnt).toHaveText(`${amnt}`);
  Logger.info('Total Amount is ' + amnt);
  takeScreenShot('CartValue');
});

Then('Click on Place Order button', async ({ greenKartHome }) => {
  await greenKartHome.placeOrder();
  Logger.info('Clicked on Place Order');
});

Then(
  'User Selects Country {string}',
  async ({ greenKartHome, takeScreenShot }, country: string) => {
    await greenKartHome.selectCountry(country);
    Logger.info(`${country} is Selected`);
    takeScreenShot('selectedCountry');
  },
);

Then('User clicls on Proceed button', async ({ greenKartHome }) => {
  await greenKartHome.agreeTermsProceed();
  Logger.info('Agreed to Terms, then proceeded');
});

Then('User Validates message {string}', async ({ greenKartHome }, msg: string) => {
  await expect(greenKartHome.finalMessage).toHaveText(msg);
  Logger.info('Validated final message');
});
