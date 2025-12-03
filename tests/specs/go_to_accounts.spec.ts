import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PortalAreaPage } from '../pages/PortalAreaPage';
import { AdminPortalPage } from '../pages/AdminPortalPage';
import * as dotenv from 'dotenv';

dotenv.config();

test.describe('Suppliers Accounts', () => {

    test('Navigate to suppliers accounts page', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const portalAreaPage = new PortalAreaPage(page);
        const adminPortalPage = new AdminPortalPage(page);

        // Login flow
        await loginPage.goto();
        await loginPage.login(
            process.env.TEST_EMAIL!,
            process.env.TEST_PASSWORD!
        );

        // Navigate to admin portal
        await portalAreaPage.waitForPageLoad();
        await portalAreaPage.selectAdmin();
        await adminPortalPage.waitForPageLoad();

        // Go to suppliers accounts
        await page.goto('https://portal.dev.360connect.com/suppliers/accounts', {
            waitUntil: 'domcontentloaded'
        });

        // Verify we're on the correct page
        await expect(page).toHaveURL(/suppliers\/accounts/);
        console.log('Successfully navigated to Suppliers Accounts page');

        // Click view button for a specific account by name
        const accountName = process.env.TEST_ACCOUNT_NAME || '1st Key Technology Group';
        console.log(`Selecting account: ${accountName}`);

        await page.getByRole('row').filter({ hasText: accountName }).getByRole('link', { name: 'view' }).click();

        // Wait for the account details page to load
        await page.waitForLoadState('domcontentloaded');

        // Log the current URL to see where we landed
        console.log('Current URL after clicking view:', page.url());

        // Click the "Select Action" dropdown
        await page.locator('p-select[placeholder="Select Action"]').click();

        // Wait for dropdown options to appear
        await page.waitForTimeout(500);

        // Select an action: 'Enable', 'Disable', or 'Delete'
        const action = process.env.TEST_ACTION || 'Enable';
        await page.getByRole('option', { name: action }).click();

        console.log(`Selected action: ${action}`);

        // If Delete was selected, confirm the modal
        if (action === 'Delete') {
            // Wait for the delete confirmation dialog to be visible
            const deleteDialog = page.getByRole('dialog').filter({ hasText: 'Delete Account' });
            await deleteDialog.waitFor({ state: 'visible' });

            // Click "Yes, Delete Account" button
            await deleteDialog.getByRole('button', { name: 'Yes, Delete Account' }).click();

            console.log('Confirmed account deletion');
        }

        // Pause to observe the result
        await page.waitForTimeout(5000);
    });

});