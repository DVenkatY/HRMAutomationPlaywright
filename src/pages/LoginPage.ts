import type { Page } from '@playwright/test';
import { Actions } from '../utilities/Actions';

export class LoginPage {
  private readonly actions: Actions;

  /**
   * Stores the active Playwright page used to interact with the login screen.
   */
  constructor(private readonly page: Page) {
    this.actions = new Actions(page);
  }

  /**
   * Opens the HRM session by entering credentials and submitting the login form.
   * @param username Environment-specific HRM username.
   * @param password Environment-specific HRM password.
   */
  async login(username: string, password: string): Promise<void> {
    await this.actions.fillByPlaceholder('Username', username);
    await this.actions.fillByPlaceholder('Password', password);
    await this.actions.clickByRole('button', 'Login');
  }
}
