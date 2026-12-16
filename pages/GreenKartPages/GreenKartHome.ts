import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class GreenKartHome extends BasePage {
  readonly brandName: Locator;
  readonly infoMessage: Locator;
  readonly totAmnt: Locator;
  readonly finalMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.brandName = page.locator('.brand.greenLogo');
    this.infoMessage = page.locator("//span[text()='Invalid code ..!']");
    this.totAmnt = page.locator('.discountAmt');
    this.finalMessage = page.locator('.wrapperTwo>span');
  }

  async goto(): Promise<void> {
    await this.open('/seleniumPractise/#/');
  }

  async validateByText(text: string): Promise<boolean> {
    const vegeTable = this.page.locator('.product-name').filter({ hasText: `${text}` });
    vegeTable.scrollIntoViewIfNeeded();
    return await vegeTable.isVisible();
  }

  async clickOnIcrementButtonforVegetable(text: string): Promise<void> {
    const incrementButton = this.page.locator(
      "//*[starts-with(text(),'" + text + "')]/parent::div//a[2]",
    );
    await incrementButton.waitFor({ state: 'visible' });
    await incrementButton.click({ button: 'left' });
  }

  async clickOnDecrementButtonforVegetable(text: string): Promise<void> {
    const decrementButton = this.page.locator(
      "//*[starts-with(text(),'" + text + "')]/parent::div//a[1]",
    );
    await decrementButton.waitFor({ state: 'visible' });
    await decrementButton.click({ button: 'left' });
  }

  async vegetableAddToCart(vegName: string): Promise<void> {
    const addToCart = this.page.locator(
      "//*[starts-with(text(),'" + vegName + "')]/parent::div//button[text()='ADD TO CART']",
    );
    await addToCart.waitFor({ state: 'visible' });
    await addToCart.click({ button: 'left' });
  }

  async proceedToCheckout(): Promise<void> {
    await this.page.locator("//img[@alt='Cart']/parent::a[1]").click({ button: 'left' });
    await this.page.locator("//button[text()='PROCEED TO CHECKOUT']").click({ button: 'left' });
  }

  async applyPromoCode(code: number): Promise<void> {
    await this.page.getByRole('textbox', { name: 'Enter promo code' }).fill(`${code}`);
    await this.page.locator("//button[text()='Apply']").click({ button: 'left' });
  }

  async placeOrder(): Promise<void> {
    await this.page.getByRole('button', { name: 'Place Order' }).click();
  }

  async selectCountry(country: string): Promise<void> {
    await this.page.locator('.wrapperTwo').locator('select').selectOption(`${country}`);
  }

  async agreeTermsProceed(): Promise<void> {
    await this.page.locator('.chkAgree').click();
    await this.page.getByRole('button', { name: 'Proceed' }).click();
  }
}
