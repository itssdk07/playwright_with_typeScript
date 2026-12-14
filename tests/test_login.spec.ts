import { expect } from '@playwright/test';
import users from '../test_data/users.json';
import { LoginPage } from '../pages/LoginPage';
import { test } from './fixtures/authfixtures';
import { InventoryPage } from '../pages/InventoryPage';

//uses default page fixture to test login functionality
test.describe('login related tests positive and negative scenarios', () => {
test('Test Login Positive and Negative', async ({ page }) => {
for (const user of users){
  // Expect a title "to contain" a substring.
  const loginPage = new LoginPage(page);
  await loginPage.login(user.username, user.password);
  if(user.expectedError){
  await expect(loginPage.errorMessage).toContainText(user.expectedError);
}
else {
    await expect(page.url()).toBe('https://www.saucedemo.com/inventory.html');
    await loginPage.logout();
}
}
})

//uses authenticatedPage fixture to test inventory items
test('Test inventory items', async ({ authenticatedPage }) => {
  const inventoryPage = new InventoryPage(authenticatedPage);
  const items = await inventoryPage.inventoryItems.count();
  expect(items).toBeGreaterThan(0);
})


})
