import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class PracticeWebPage extends BasePage {
  readonly openWindow: (btnName: string) => Locator;
  readonly openTab: (linkName: string) => Locator;
  readonly nameBox: Locator;
  readonly countryBox: Locator;
  readonly suggestedCountry: Locator;
  readonly selectDropDown: Locator;
  readonly multipleOption: (labelHeader: string) => Locator;
  readonly iFrame: Locator;

  constructor(page: Page) {
    super(page);
    this.openWindow = (btnName: string) => page.getByRole('button', { name: btnName });
    this.openTab = (linkName: string) => page.getByRole('link', { name: linkName });
    this.nameBox = page.getByRole('textbox', { name: 'Enter Your Name' });
    this.countryBox = page.getByRole('textbox', { name: 'Type to Select Countries' });
    this.suggestedCountry = this.countryBox.locator(
      'xpath=./ancestor::div[2]/following-sibling::ul/li',
    );
    this.selectDropDown = page.locator('#dropdown-class-example');
    this.multipleOption = (labelHeader: string) =>
      page.locator(`xpath=//legend[text()='${labelHeader}']/following-sibling::label/input`);
    this.iFrame = page
      .frameLocator('#courses-iframe')
      .getByRole('link', { name: 'Courses', exact: true });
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

  async selectDropDownByText(dropDown: string): Promise<void> {
    await this.selectDropDown.selectOption(dropDown);
  }

  async selectRadioButton(locatorText: string, val: string): Promise<void> {
    let flag: boolean = false;
    const rdBtn = await this.multipleOption(locatorText).all();
    for (let i = 0; i < rdBtn.length; i++) {
      const rdLabel: string = (
        await this.multipleOption(locatorText).locator('xpath=./parent::label').nth(i).innerText()
      ).trim();
      if (rdLabel === val) {
        await this.multipleOption(locatorText).nth(i).check();
        flag = true;
      }
      if (flag) break;
    }
  }
}
