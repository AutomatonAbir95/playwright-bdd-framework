// Fixtures provide the page objects to the step files, so a step file doesn't need to create
// the page object for each page itself (no `new LoginPage(page)` inside the steps).
// This file also holds the logged-in session that scenarios reuse (see authState below).
// Edit this file when: you add a new page object (add it to PageFixtures and to test.extend).
import { test as base, createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import type { BrowserContext, Page, PageScreenshotOptions, TestInfo } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { credentials } from '../utils/env';
import { GreenKartHome } from '../pages/GreenKartPages/GreenKartHome';
import { PracticeWebPage } from '../pages/PracticeWebPage/PracticeWebPage';

/** Cookies and local storage of a logged-in browser, as Playwright saves them. */
type AuthState = Awaited<ReturnType<BrowserContext['storageState']>>;

type PageFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  greenKartHome: GreenKartHome;
  practiceWebPage: PracticeWebPage;
  takeScreenShot: TakeScreenshot;
};

type WorkerFixtures = {
  authState: AuthState;
};

export const test = base.extend<PageFixtures, WorkerFixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  greenKartHome: async ({ page }, use) => use(new GreenKartHome(page)),
  practiceWebPage: async ({ page }, use) => use(new PracticeWebPage(page)),

  // Screenshot fixture
  takeScreenShot: async ({ context, page }, use, testInfo) => {
    await use(screenshotHelper(context, page, testInfo));
  },

  // Logs in through the UI once per worker, in a throwaway browser context, and keeps the
  // session (Playwright's storageState). Scenarios that need a logged-in user load it instead
  // of typing the credentials again. That is where most of the run time was going.
  // Scenarios that test the login itself never ask for it, so they still start logged out.
  authState: [
    async ({ browser }, use) => {
      const baseURL = base.info().project.use.baseURL;
      const context = await browser.newContext({ baseURL });
      const page = await context.newPage();

      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.login(credentials.username, credentials.password);
      await expect(page).toHaveURL(/inventory\.html/);

      const state = await context.storageState();
      await context.close();
      await use(state);
    },
    { scope: 'worker' },
  ],
});

export const { Given, When, Then } = createBdd(test);
export { expect } from '@playwright/test';

// Function for on demand screenshot
type TakeScreenshot = (
  name: string,
  targetPage?: Page,
  options?: PageScreenshotOptions,
) => Promise<Buffer>;
function screenshotHelper(
  context: BrowserContext,
  defaultPage: Page,
  testInfo: TestInfo,
): TakeScreenshot {
  return async (name: string, targetPage?: Page, options?: PageScreenshotOptions) => {
    let screenshotPage = targetPage;
    if (!screenshotPage) {
      screenshotPage = defaultPage;
      for (const currentPage of context.pages()) {
        if (currentPage.isClosed()) continue;

        const isFocused = await currentPage.evaluate(() => document.hasFocus());

        if (isFocused) {
          screenshotPage = currentPage;
          break;
        }
      }
    }

    const filePath = testInfo.outputPath(`${name}.png`);
    const buffer = await screenshotPage.screenshot({
      ...options,
      path: filePath,
    });
    await testInfo.attach(name, { body: buffer, contentType: 'image/png' });
    return buffer;
  };
}
