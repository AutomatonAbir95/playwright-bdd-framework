import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class PracticeWebPage extends BasePage {
  readonly openWindow: (btnName: string) => Locator;
  readonly openTab: (linkName: string) => Locator;
  readonly nameBox: Locator;
  readonly countryBox: Locator;
  readonly suggestedCountry: Locator;

  constructor(page: Page) {
    super(page);
    this.openWindow = (btnName: string) => page.getByRole('button', { name: btnName });
    this.openTab = (linkName: string) => page.getByRole('link', { name: linkName });
    this.nameBox = page.getByRole('textbox', { name: 'Enter Your Name' });
    this.countryBox = page.getByRole('textbox', { name: 'Type to Select Countries' });
    this.suggestedCountry = this.countryBox.locator(
      'xpath=./ancestor::div[2]/following-sibling::ul/li',
    );
  }

  async goto(): Promise<void> {
    await this.open('/AutomationPractice/');
  }

  async clickOnButton(btnName: string): Promise<void> {
    await this.openWindow(btnName).click();
  }

  async clickOnLink(linkName: string): Promise<void> {
    await this.openTab(linkName).click();
  }

  async fillNameBox(text: string): Promise<void> {
    await this.nameBox.fill(text);
  }

  async hoverOverButton(btnName: string): Promise<void> {
    await this.openWindow(btnName).hover();
  }

  async fillSuggestedCountry(country: string): Promise<void> {
    await this.countryBox.pressSequentially(country, { delay: 200 });
  }

  async selectSuggestedCountry(): Promise<void> {
    await this.suggestedCountry.click();
  }
}
