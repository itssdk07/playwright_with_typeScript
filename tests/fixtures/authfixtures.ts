import 'dotenv/config';
import { test as base, type Page } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import process from 'process';

type AuthFixtures = {
  authenticatedPage: Page;
};

export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ page }, use) => {
    const username = process.env.AUTH_USERNAME;
    const password = process.env.AUTH_PASSWORD;

    if (!username || !password) {
      throw new Error('Set AUTH_USERNAME and AUTH_PASSWORD in your environment to use authenticatedPage.');
    }

    const loginPage = new LoginPage(page);
    await loginPage.login(username, password);
    await page.waitForURL(/\/inventory\.html/);
    await page.locator('div.inventory_item').locator('div').nth(1)
     .waitFor({ state: 'visible' });
     
    await use(page);
  },
  
});
