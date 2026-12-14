import { Given, Then, expect } from '../../fixtures/customFixtures';
import Logger from '../../utils/Logger';

Given('User navigates to Green Kart Home Page', async ({ greenKartHome }) => {
  await greenKartHome.goto();
  Logger.info('GreenKart website launched successfully');
});

Then('User verifies {string} logo', async ({ greenKartHome, takeScreenShot }, logo: string) => {
  await expect(greenKartHome.brandName).toBeVisible();
  await takeScreenShot('test');
  await greenKartHome.brandName.highlight({ style: 'outline: 3px dashed red' });
  await expect(greenKartHome.brandName).toHaveText(logo);
});

Then(
  'Add {string} Vegetable of {int} quantity',
  async ({ greenKartHome, takeScreenShot }, vegetable: string, quantity: number) => {
    greenKartHome.validateByText(vegetable);
    for (let i = 0; i < quantity - 1; i++) {
      greenKartHome.clickOnIcrementButtonforVegetable(vegetable);
    }
    await takeScreenShot('VegAddedinCart');
    Logger.info(`${vegetable} of quantity ${quantity} added in cart`);
  },
);
