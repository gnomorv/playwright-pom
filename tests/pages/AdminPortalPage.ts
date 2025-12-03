import { Page } from '@playwright/test';

export class AdminPortalPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async waitForPageLoad() {
        await this.page.waitForURL('https://portal.dev.360connect.com/');
    }

    async isLoaded() {
        return this.page.url() === 'https://portal.dev.360connect.com/';
    }
}