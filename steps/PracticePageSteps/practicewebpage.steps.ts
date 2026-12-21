import { Given } from '../../fixtures/customFixtures';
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
  async ({ takeScreenShot, practiceWebPage }, btnName: string, text: string) => {
    //await page.pause();
    await practiceWebPage.fillNameBox(text);
    await practiceWebPage.clickOnButton(btnName);
    await takeScreenShot('Alert');
    /* const dialogPromise = await page.waitForEvent('dialog');
    //await takeScreenShot('Alert opened');
    dialogPromise.accept(); */
  },
);
