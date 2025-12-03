import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PortalAreaPage } from '../pages/PortalAreaPage';
import { AdminPortalPage } from '../pages/AdminPortalPage';
import * as dotenv from 'dotenv';

dotenv.config();

test.describe('Admin Portal Screenshots', () => {
    
    test('Take screenshots of all admin portal pages', async ({ page }) => {
        test.setTimeout(120000);
        
        const loginPage = new LoginPage(page);
        const portalAreaPage = new PortalAreaPage(page);
        const adminPortalPage = new AdminPortalPage(page);
        
        await loginPage.goto();
        await loginPage.login(
            process.env.TEST_EMAIL!,
            process.env.TEST_PASSWORD!
        );
        
        await portalAreaPage.waitForPageLoad();
        await portalAreaPage.selectAdmin();
        await adminPortalPage.waitForPageLoad();
        
        const pages = [
            { url: 'https://portal.dev.360connect.com/', name: 'home' },
            { url: 'https://portal.dev.360connect.com/affiliates', name: 'affiliates' },
            { url: 'https://portal.dev.360connect.com/suppliers/accounts', name: 'suppliers-accounts' },
            { url: 'https://portal.dev.360connect.com/suppliers/certificates', name: 'suppliers-certificates' },
            { url: 'https://portal.dev.360connect.com/suppliers/process-returns', name: 'suppliers-process-returns' },
            { url: 'https://portal.dev.360connect.com/suppliers/call-tracking-config', name: 'suppliers-call-tracking-config' },
            { url: 'https://portal.dev.360connect.com/process-leads', name: 'leads-process-leads' },
            { url: 'https://portal.dev.360connect.com/search-leads', name: 'leads-search-leads' },
            { url: 'https://portal.dev.360connect.com/lead/new', name: 'leads-enter-leads' },
            { url: 'https://portal.dev.360connect.com/billing/processbilling', name: 'billing-process-billing' },
            { url: 'https://portal.dev.360connect.com/configuration/application-settings', name: 'config-application-settings' },
            { url: 'https://portal.dev.360connect.com/configuration/users', name: 'config-manage-portal-users' },
            { url: 'https://portal.dev.360connect.com/pricing-controller', name: 'config-pricing-controller' },
            { url: 'https://portal.dev.360connect.com/profile', name: 'profile' }
        ];
        
        for (const pageInfo of pages) {
            console.log(`Capturing screenshot: ${pageInfo.name}`);
            
            await page.goto(pageInfo.url, { waitUntil: 'domcontentloaded' });
            await page.waitForTimeout(1500);
            
            await page.screenshot({ 
                path: `screenshots/${pageInfo.name}.png`, 
                fullPage: true 
            });
        }
        
        console.log('All screenshots captured successfully!');
    }); // FIRST TEST ENDS HERE

    // SECOND TEST STARTS HERE - at the same level
    test('DEBUG: Find sidebar selector', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const portalAreaPage = new PortalAreaPage(page);
        const adminPortalPage = new AdminPortalPage(page);
        
        await loginPage.goto();
        await loginPage.login(process.env.TEST_EMAIL!, process.env.TEST_PASSWORD!);
        await portalAreaPage.waitForPageLoad();
        await portalAreaPage.selectAdmin();
        await adminPortalPage.waitForPageLoad();
        
        const sidebarInfo = await page.evaluate(() => {
            const sidebar = document.querySelector('nav, aside');
            if (sidebar) {
                return {
                    tagName: sidebar.tagName,
                    className: sidebar.className,
                    id: sidebar.id
                };
            }
            return null;
        });
        
        console.log('Sidebar info:', sidebarInfo);
        
        await page.waitForTimeout(10000);
    }); // SECOND TEST ENDS HERE
    
}); // test.describe ENDS HERE