import { Given } from '../../fixtures/customFixtures';
import Logger from '../../utils/Logger';

Given('User navigates to Practice Webpage', async ({ practiceWebPage }) => {
  await practiceWebPage.goto();
  Logger.info('Opened Practice Page successfully');
});

Given(
  'User switches to New window and then back to Old window',
  async ({ practiceWebPage, context }) => {
    await practiceWebPage.clickOnButton('Open Window');
    await context.waitForEvent('page');

    const allPages = context.pages();
    for (let i = 0; i < allPages.length; i++) {
      await allPages[i].waitForLoadState();
      await allPages[i].bringToFront();
      Logger.info(`Switched to Window ${i + 1}`);
      await allPages[i].waitForTimeout(5000);
    }
  },
);
