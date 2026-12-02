import { expect } from '@playwright/test';


export class LoginPage{
    constructor(page) {
        this.page = page;
         this.username = page.locator('input[name="username"]');
        this.password = page.locator("//input[@placeholder='Password']");
    }

    async launchLoginPage() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/');
        {
            waitUntil: 'domcontentloaded';
            timeout: 60000;

        }

         

    }

    
   async addCreds(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
     //   await expect(this.page.locator("//input[@placeholder='Password']")).toBeVisible();
       // this.pagepage.locator("//input[@placeholder='Password']").fill(password);

    
        console.log('Login page is launched successfully and username and password fields are visible');

    }   

    async clickLoginButton() {
        await this.page.getByRole('button', { name: 'Login' }).click();
        console.log('Login button is clicked successfully');
    }
} 