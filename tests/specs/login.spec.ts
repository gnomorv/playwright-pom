import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PortalAreaPage } from '../pages/PortalAreaPage';
import { AdminPortalPage } from '../pages/AdminPortalPage';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

test.describe('Login and Navigation Tests', () => {
    
    test('should login successfully and reach portal area page', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const portalAreaPage = new PortalAreaPage(page);
        
        // Navigate to login page
        await loginPage.goto();
        
        // Login with credentials from .env file
        await loginPage.login(
            process.env.TEST_EMAIL!,
            process.env.TEST_PASSWORD!
        );
        
        // Wait for portal area page to load
        await portalAreaPage.waitForPageLoad();
        
        // Verify we're on the portal area page
        await expect(page).toHaveURL('https://portal.dev.360connect.com/portalarea');
    });

    test('should login and navigate to Admin portal', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const portalAreaPage = new PortalAreaPage(page);
        const adminPortalPage = new AdminPortalPage(page);
        
        // Login
        await loginPage.goto();
        await loginPage.login(
            process.env.TEST_EMAIL!,
            process.env.TEST_PASSWORD!
        );
        
        // Wait for portal area page
        await portalAreaPage.waitForPageLoad();
        
        // Select Admin from dropdown
        await portalAreaPage.selectAdmin();
        
        // Wait for admin portal page to load
        await adminPortalPage.waitForPageLoad();
        
        // Verify we're on the admin portal
        await expect(page).toHaveURL('https://portal.dev.360connect.com/');
    });

    test('should login and show ID dropdown when selecting Affiliates', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const portalAreaPage = new PortalAreaPage(page);
        
        // Login
        await loginPage.goto();
        await loginPage.login(
            process.env.TEST_EMAIL!,
            process.env.TEST_PASSWORD!
        );
        
        // Wait for portal area page
        await portalAreaPage.waitForPageLoad();
        
        // Select Affiliates from dropdown
        await portalAreaPage.selectAffiliates();
        
        // Verify the ID dropdown appears
        const isIdDropdownVisible = await portalAreaPage.isIdDropdownVisible();
        expect(isIdDropdownVisible).toBe(true);
    });

});

