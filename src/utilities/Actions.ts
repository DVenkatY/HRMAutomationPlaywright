import type { Locator, Page } from '@playwright/test';

/**
 * Centralizes Playwright locator creation and common element actions.
 * Page objects should use these methods instead of calling Playwright locators directly.
 */
export class Actions {
  constructor(private readonly page: Page) {}

  /**
   * Finds an element by its placeholder attribute.
   * @param placeholder Placeholder text or value to match.
   * @param exact Whether the placeholder text must match exactly.
   */
  getByPlaceholder(placeholder: string, exact = false): Locator {
    return this.page.getByPlaceholder(placeholder, { exact });
  }

  /**
   * Finds an element by ARIA role and optional accessible name.
   * @param role Playwright role such as button, menuitem, textbox, or link.
   * @param name Accessible element name.
   * @param exact Whether the accessible name must match exactly.
   */
  getByRole(
    role: Parameters<Page['getByRole']>[0],
    name?: string,
    exact = false,
  ): Locator {
    if (name === undefined) {
      return this.page.getByRole(role, { exact });
    }

    return this.page.getByRole(role, { name, exact });
  }

  /**
   * Finds an element by its exact visible text.
   * @param text Visible element text.
   * @param exact Whether the visible text must match exactly.
   */
  getByText(text: string, exact = true): Locator {
    return this.page.getByText(text, { exact });
  }

  /**
   * Finds an element by CSS selector or XPath expression.
   * @param selector CSS selector or XPath such as //input[@name='lastName'].
   */
  getByLocator(selector: string): Locator {
    return this.page.locator(selector);
  }

  /**
   * Fills a field located by placeholder.
   */
  async fillByPlaceholder(placeholder: string, value: string, exact = false): Promise<void> {
    await this.getByPlaceholder(placeholder, exact).fill(value);
  }

  /**
   * Clicks an element located by its ARIA role and accessible name.
   */
  async clickByRole(
    role: Parameters<Page['getByRole']>[0],
    name: string,
    exact = true,
  ): Promise<void> {
    await this.getByRole(role, name, exact).click();
  }

  /**
   * Clicks an element located by CSS selector or XPath expression.
   */
  async clickByLocator(selector: string): Promise<void> {
    await this.getByLocator(selector).click();
  }

  /**
   * Waits until an element located by placeholder is visible.
   */
  async waitForPlaceholder(
    placeholder: string,
    exact = false,
  ): Promise<void> {
    await this.getByPlaceholder(placeholder, exact).waitFor({ state: 'visible' });
  }
}
