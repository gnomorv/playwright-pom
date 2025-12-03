import { Page, Locator } from '@playwright/test';

export class PortalAreaPage {
    readonly page: Page;
    readonly areaDropdown: Locator;
    readonly adminOption: Locator;
    readonly affiliatesOption: Locator;
    readonly suppliersOption: Locator;
    readonly idDropdown: Locator;

    constructor(page: Page) {
        this.page = page;
        this.areaDropdown = page.getByRole('combobox', { name: 'Select an Area' });
        this.adminOption = page.getByText('Admin', { exact: true });
        this.affiliatesOption = page.getByText('Affiliates');
        this.suppliersOption = page.getByRole('option', { name: 'Suppliers' });
        this.idDropdown = page.getByRole('combobox', { name: 'Select an ID' });
    }

    async waitForPageLoad() {
        await this.page.waitForURL('https://portal.dev.360connect.com/portalarea');
        await this.areaDropdown.waitFor();
    }

    async selectAdmin() {
        await this.areaDropdown.click();
        await this.adminOption.click();
    }

    async selectAffiliates() {
        await this.areaDropdown.click();
        await this.affiliatesOption.click();
        // Wait for the ID dropdown to appear
        await this.idDropdown.waitFor();
    }

    async selectSuppliers() {
        await this.areaDropdown.click();
        await this.suppliersOption.click();
        // Wait for the ID dropdown to appear
        await this.idDropdown.waitFor();
    }

    async isIdDropdownVisible() {
        return await this.idDropdown.isVisible();
    }
}