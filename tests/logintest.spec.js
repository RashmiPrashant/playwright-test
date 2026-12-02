import { test, expect } from '@playwright/test';

import { LoginPage } from '../page-objects/LoginPage';

test('Login with valid crdentials', async ({ page})=>{  

    const login = new LoginPage(page);

    await login.launchLoginPage();

    await expect(page).toHaveTitle('OrangeHRM');

   await login.addCreds('Admin', 'admin123');

   await login.clickLoginButton();

})
