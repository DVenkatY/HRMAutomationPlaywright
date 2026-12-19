import type { Page } from '@playwright/test';
import type { TestData } from '../utilities/CsvDataReader';
import { Actions } from '../utilities/Actions';

export class PIMPage {
  private readonly actions: Actions;

  /**
   * Stores the active Playwright page used to interact with PIM employee screens.
   */
  constructor(private readonly page: Page) {
    this.actions = new Actions(page);
  }

  /**
   * Navigates from the PIM menu to the Add Employee form.
   */
  async openAddEmployee(): Promise<void> {
    await this.actions.getByText('PIM', true).first().click();
    await this.actions.getByText('Add Employee', true).click();
  }

  /**
   * Fills employee fields from the data row selected for the current test.
   * Missing values are supplied as empty strings so Playwright does not receive undefined.
   * @param testData Key/value employee data read from testdata.csv.
   */
  async fillEmployee(testData: TestData): Promise<void> {
    await this.actions.fillByPlaceholder('First Name', testData['First Name'] ?? '');
    await this.actions.fillByPlaceholder('Last Name', testData['Last Name'] ?? '');
    await this.actions.getByLocator(
      "//label[normalize-space()='Employee Id']/../following-sibling::div//input",
    ).fill(testData['Employee Id'] ?? '');
  }

  /**
   * Submits the Add Employee form by clicking the exact Save button.
   */
  async save(): Promise<void> {
    await this.actions.clickByRole('button', 'Save', true);
  }

  /**
   * Locator for the OrangeHRM successful-save notification.
   * Used by tests to verify that employee creation completed.
   */
  get savedMessage() {
    return this.actions.getByLocator("//*[normalize-space()='Successfully Saved']");
  }

  /**
   * Locator for the required validation message below the Last Name field.
   * Used by tests that intentionally omit the mandatory Last Name.
   */
  get lastNameRequiredMessage() {
    return this.actions.getByLocator(
      "//input[@name='lastName']/ancestor::div[contains(@class,'oxd-input-group')][1]//span[normalize-space()='Required']",
    );
  }
}
