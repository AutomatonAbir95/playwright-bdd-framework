import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class GreenKartHome extends BasePage {
  readonly brandName: Locator;

  constructor(page: Page) {
    super(page);
    this.brandName = page.locator('.brand.greenLogo');
  }

  async validateByText(text: string): Promise<boolean> {
    return await this.page.getByRole('heading', { name: `${text}` }).isVisible();
  }

  async clickOnIcrementButtonforVegetable(text: string): Promise<void> {
    return await this.page.locator(`//*[text()='${text}']/following::a[2]`).click();
  }

  async clickOnDecrementButtonforVegetable(text: string): Promise<void> {
    return await this.page.locator(`//*[text()='${text}']/following::a[1]`).click();
  }

  async goto(): Promise<void> {
    await this.open('/seleniumPractise/#/');
  }
}
