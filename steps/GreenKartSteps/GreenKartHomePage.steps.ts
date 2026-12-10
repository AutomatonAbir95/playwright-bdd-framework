import { Given, Then, expect } from '../../fixtures/customFixtures';

Given('User navigates to Green Kart Home Page', async ({ greenKartHome }) => {
  await greenKartHome.goto();
});

Then('User verifies {string} logo', async ({ greenKartHome }, logo: string) => {
  await expect(greenKartHome.brandName).toBeVisible();
  await greenKartHome.brandName.highlight({ style: 'outline: 3px dashed red' });
  await expect(greenKartHome.brandName).toHaveText(logo);
});
