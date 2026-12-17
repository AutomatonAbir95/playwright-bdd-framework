import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class PracticeWebPage extends BasePage {
  readonly openWindow: (btnName: string) => Locator;

  constructor(page: Page) {
    super(page);
    this.openWindow = (btnName: string) => page.getByRole('button', { name: btnName });
  }

  async goto(): Promise<void> {
    await this.open('/AutomationPractice/');
  }

  async clickOnButton(btnName: string): Promise<void> {
    await this.openWindow(btnName).click();
  }
}
