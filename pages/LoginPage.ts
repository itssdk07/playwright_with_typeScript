import { Locator, Page } from '@playwright/test';
import 'dotenv/config';

class LoginPage  {
    readonly usernameField:Locator;
    readonly passwordField:Locator;
    readonly loginButton:Locator;
    readonly errorMessage:Locator;
    readonly openMenu:Locator;
    readonly logoutButton:Locator;


    constructor(private page: Page) {
    this.usernameField = this.page.getByRole('textbox', { name: 'username' });
    this.passwordField = this.page.getByRole('textbox', { name: 'password' });
    this.loginButton = this.page.locator('[data-test="login-button"]');
    this.errorMessage = this.page.locator('[data-test="error"]');
    this.openMenu = this.page.getByRole('button', { name: 'Open Menu' });
    this.logoutButton = this.page.getByRole('button', { name: 'Logout' });
    }

    async login(username: string, password: string) {
        const baseUrl = process.env.BASEURL || 'https://www.saucedemo.com/';
        await this.page.goto(baseUrl);
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);
        await this.loginButton.click();
    }

   async logout() {
    await this.openMenu.waitFor({
        state: 'visible',
        timeout: 8000
    });
    await this.openMenu.click();

    await this.logoutButton.waitFor({
        state: 'visible',
        timeout: 8000
    });
    await this.logoutButton.click();
}

}
export { LoginPage };