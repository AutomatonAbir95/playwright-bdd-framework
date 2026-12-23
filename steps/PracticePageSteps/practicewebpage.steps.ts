import { expect, Given, Then } from '../../fixtures/customFixtures';
import Logger from '../../utils/Logger';

Given('User navigates to Practice Webpage', async ({ practiceWebPage }) => {
  await practiceWebPage.goto();
  Logger.info('Opened Practice Page successfully');
});

Given(
  'User switches to New window and then back to Old window',
  async ({ practiceWebPage, context, page, takeScreenShot }) => {
    const [windows] = await Promise.all([
      context.waitForEvent('page'),
      practiceWebPage.clickOnButton('Open Window'),
    ]);

    await windows.waitForLoadState();
    await windows.bringToFront();
    await takeScreenShot('newWindow', windows);
    Logger.info('New Window focused');
    await page.bringToFront();
    Logger.info('Original window focused');
    await windows.close();
    Logger.info('New Window closed');
  },
);

Given(
  'User switches to New tab and then back to Old tab',
  async ({ practiceWebPage, context, page, takeScreenShot }) => {
    const [tabs] = await Promise.all([
      context.waitForEvent('page'),
      practiceWebPage.clickOnLink('Open Tab'),
    ]);

    await tabs.waitForLoadState();
    await tabs.bringToFront();
    await takeScreenShot('New Tab', tabs);
    Logger.info('Switched to New tab');
    await page.bringToFront();
    Logger.info('Old tab switched');
    await tabs.close();
    Logger.info('New tab closed');
  },
);

Given(
  'User Confirms an {string} button with text {string}',
  async ({ page, practiceWebPage }, btnName: string, text: string) => {
    await practiceWebPage.fillNameBox(text);
    page.once('dialog', async (alert) => {
      const info: string = `Hello ${text}, share this practice page and share your knowledge`;
      expect(alert.message()).toBe(info);
      Logger.info('Alert info is:- ' + info);
      await alert.accept();
    });
    await practiceWebPage.clickOnButton(btnName);
  },
);

Given(
  'User Dismiss an {string} button with text {string}',
  async ({ page, practiceWebPage }, btnName: string, text: string) => {
    await practiceWebPage.fillNameBox(text);
    page.once('dialog', async (alert) => {
      const info: string = `Hello ${text}, Are you sure you want to confirm?`;
      expect(alert.message()).toBe(info);
      Logger.info('Alert info is:- ' + info);
      await alert.dismiss();
    });
    await practiceWebPage.clickOnButton(btnName);
  },
);

Given(
  'User performs a mouse hover action on {string} button',
  async ({ page, takeScreenShot, practiceWebPage }, btnName: string) => {
    await practiceWebPage.hoverOverButton(btnName);
    await takeScreenShot('MouseHover');
    Logger.info('Mouse Hover clicked');
    await practiceWebPage.clickOnLink('Reload');
    Logger.info('Clicked on Reload');
    await page.waitForURL('/AutomationPractice/');
    Logger.info('Page reloaded');
  },
);

Then(
  'User selects a suggested country {string}',
  async ({ practiceWebPage, takeScreenShot }, country: string) => {
    await practiceWebPage.fillSuggestedCountry(country);
    await takeScreenShot('CountryList');
    await practiceWebPage.selectSuggestedCountry();
    await takeScreenShot('Selected Country');
    Logger.info(`Selected country is:- ${country}`);
  },
);

Then('User Selects {string}', async ({ practiceWebPage, takeScreenShot }, dropDown: string) => {
  await practiceWebPage.selectDropDownByText(dropDown);
  await takeScreenShot('SelectDropDown');
  Logger.info(`Dropdown Selected ${dropDown}`);
});

Then('User checks multiple options', async ({ practiceWebPage, takeScreenShot }) => {
  for (const li of await practiceWebPage.multipleOption('Checkbox Example').all()) {
    await li.check();
  }
  await takeScreenShot('multipleCheckbox');
  Logger.info('Multiple checkbox Checked');
});

Then(
  'User checks a radio button {string}',
  async ({ practiceWebPage, takeScreenShot }, selectOption: string) => {
    await practiceWebPage.selectRadioButton('Radio Button Example', selectOption);
    await takeScreenShot('radioBtnSelected');
    Logger.info('Radio Button Checked');
  },
);

Then('User switches to an iframe', async ({ practiceWebPage, takeScreenShot }) => {
  //await practiceWebPage.iFrame.scrollIntoViewIfNeeded();
  await expect(practiceWebPage.iFrame).toHaveAttribute('href', /\/courses\/?$/);
  Logger.info('Switched to Iframe successfully');
  await takeScreenShot('iframe');
});
