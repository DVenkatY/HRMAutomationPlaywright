import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { PIMPage } from '../pages/PIMPage';
import { hrmEnvironment } from '../config/environment';

type HRMFixture = {
  loginPage: LoginPage;
  homePage: HomePage;
  pimPage: PIMPage;
};

/**
 * Custom Playwright test extended with HRM page-object fixtures.
 * loginPage is automatic, while homePage and pimPage are created when requested by a test.
 */
export const test = base.extend<HRMFixture>({
  /**
   * Performs login once before every test and logout in teardown after every test.
   * The try/finally structure ensures logout is attempted even when the test fails.
   */
  loginPage: [async ({ page }, use) => {
    await page.goto('/');
    const loginPage = new LoginPage(page);
    await loginPage.login(hrmEnvironment.username, hrmEnvironment.password);

    try {
      await use(loginPage);
    } finally {
      await new HomePage(page).logout();
    }
  }, { auto: true }],

  /**
   * Creates a HomePage page-object wrapper around the shared browser page.
   * Requested only by tests that need home-page actions such as logout.
   */
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  /**
   * Creates a PIMPage page-object wrapper around the shared browser page.
   * Requested by tests that create or validate employees.
   */
  pimPage: async ({ page }, use) => {
    await use(new PIMPage(page));
  },
});

export { expect } from '@playwright/test';
