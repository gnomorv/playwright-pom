import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly emailField: Locator;
    readonly passwordField: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailField = page.getByRole('textbox', { name: 'Username' });
        this.passwordField = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }

    async goto() {
        await this.page.goto('https://portal.dev.360connect.com/login');
    }

    async login(email: string, password: string) {
        await this.emailField.click();
        await this.emailField.fill(email);
        await this.emailField.press('Tab');
        
        await this.passwordField.fill(password);
        
        // Wait for form validation to complete
        await this.page.waitForTimeout(1000);
        
        // Ensure button is enabled before clicking
        await expect(this.loginButton).toBeEnabled({ timeout: 5000 });
        
        await this.loginButton.click();
    }

    async getEmailValue() {
        return await this.emailField.inputValue();
    }
}