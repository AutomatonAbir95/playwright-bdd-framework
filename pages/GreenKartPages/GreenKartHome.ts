import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class GreenKartHome extends BasePage {
  readonly brandName: Locator;

  constructor(page: Page) {
    super(page);
    this.brandName = page.locator('.brand.greenLogo');
  }

  async goto(): Promise<void> {
    await this.open('/seleniumPractise/#/');
  }
}
