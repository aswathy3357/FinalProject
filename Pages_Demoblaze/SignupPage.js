import {expect} from "@playwright/test"
export class SignupPage{

    constructor(page)
    {   
        this.page = page
        this.signupLink = page.locator('#signin2')
        this.usernameField = page.locator('#sign-username')
        this.passwordField = page.locator('#sign-password')
        this.signupBtn = page.getByRole('button',{name:'Sign up'})
        this.closeBtn = page.getByRole('button',{name:'Close'})
    }

    async signupSuccess(newUsername,newPassword)
    {
    
    await this.page.goto("https://demoblaze.com/index.html");

    await this.page.waitForTimeout(1000);

    await this.signupLink.click();

    //await this.usernameField.fill(newUsername);
    await this.usernameField.fill(`${newUsername}${Date.now()}`);
    await this.passwordField.fill(newPassword);

    const dialogPromise = this.page.waitForEvent('dialog');

    await this.signupBtn.click();

    const dialog = await dialogPromise;

    console.log("Signup alert:", dialog.message());

    expect(dialog.message()).toBe("Sign up successful.");
    await this.page.waitForTimeout(1000);

    await dialog.accept();
    }

async signupClose(newUsername,newPassword)
{
    await this.page.goto("https://demoblaze.com/index.html")

    await this.page.waitForTimeout(1000)

    await this.signupLink.click()
    await this.usernameField.fill(newUsername)
    await this.passwordField.fill(newPassword)

    await this.page.waitForTimeout(2000)
    await this.closeBtn.nth(0).click()

    await this.page.waitForTimeout(1000)
    console.log("Sign up modal closed")
}
}
