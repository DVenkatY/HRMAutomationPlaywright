import type { Page } from '@playwright/test';
import { Actions } from '../utilities/Actions';

export class HomePage {
  private readonly actions: Actions;

  /**
   * Stores the active Playwright page used to interact with the HRM header.
   */
  constructor(private readonly page: Page) {
    this.actions = new Actions(page);
  }

  /**
   * Opens the user dropdown, selects Logout, and waits until the login page appears.
   * This method is used as test teardown so every test leaves an authenticated session.
   */
  async logout(): Promise<void> {
    await this.actions.clickByLocator('.oxd-userdropdown-tab');
    await this.actions.clickByRole('menuitem', 'Logout', true);
    await this.actions.waitForPlaceholder('Username');
  }
}
