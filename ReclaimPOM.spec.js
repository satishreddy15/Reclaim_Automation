import { test } from '@playwright/test';
import fs from 'fs';

import { LoginPage } from './reclaimlogin.js';
import { HomePage } from './reclaimhome.js';
import { LogoutPage } from './reclaimlogout.js';
import { generateFailReport } from './failreport.js';

// Read data from JSON file
const userData = JSON.parse(
    fs.readFileSync('./reclaimuser.json', 'utf-8')
);

// Runs after every test
test.afterEach(async ({}, testInfo) => {

    if (testInfo.status !== testInfo.expectedStatus) {

        await generateFailReport(
            testInfo,
            testInfo.error || { message: 'Unknown Error' }
        );
    }
});

test('Reclaim Login, Home and Logout', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const logoutPage = new LogoutPage(page);

    // Navigate to application
    await loginPage.gotoLoginPage();

    // Login
    await loginPage.login(
        userData.email,
        userData.password
    );

    // Home Page Actions
    // await homePage.openBooking();

    await homePage.openProfile();

    // Logout
    await logoutPage.logout();

});




