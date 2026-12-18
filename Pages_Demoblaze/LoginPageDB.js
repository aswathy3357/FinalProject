import {expect} from "@playwright/test"
export class LoginPageDB{

    constructor(page)
    {   
        this.page = page
        this.loginLink = page.locator('#login2')
        this.usernameField = page.locator('#loginusername')
        this.passwordField = page.locator('#loginpassword')
        this.loginBtn = page.getByRole('button',{name:'Log in'})
        this.loggedInUser = page.locator('#nameofuser')
        this.closeBtn = page.getByRole('button',{name:'Close'})
        this.logoutBtn = page.locator('#logout2')

    }

    async validateValidCredentials(validUsername,validPwd)
      {
        await this.page.goto("https://demoblaze.com/index.html")
        await this.loginLink.click()

        await this.usernameField.fill(validUsername)

        await this.passwordField.fill(validPwd)

        await this.loginBtn.click()

        await expect(this.loggedInUser).toHaveText(`Welcome ${validUsername}`,{
        timeout: 15000
    });
        await this.logoutBtn.click()
        console.log("Logged in successfully")
      }

async validateInvalidUsernameAndValidPwd(invalidUsername, validPwd)
{
     await this.page.goto("https://demoblaze.com/index.html");

    await this.loginLink.click();

    await this.usernameField.fill(invalidUsername);
    await this.passwordField.fill(validPwd);

    const dialogPromise = this.page.waitForEvent('dialog');

    await this.loginBtn.click();

    const dialog = await dialogPromise;

    console.log("Alert with invalid username and valid pwd:", dialog.message());

    expect(dialog.message()).toBe("User does not exist.");
    await this.page.waitForTimeout(1000);

    await dialog.accept();
}
async validateValidUsernameAndInvalidPwd(validUsername, invalidPwd)
{ 
    await this.page.goto("https://demoblaze.com/index.html");

    await this.loginLink.click();

    await this.usernameField.fill(validUsername);

    await this.passwordField.fill(invalidPwd);

    const dialogPromise = this.page.waitForEvent('dialog');

    await this.loginBtn.click();

    const dialog = await dialogPromise;

    console.log("Alert with valid username and invalid pwd:", dialog.message());

    expect(dialog.message()).toBe("Wrong password.");
    await this.page.waitForTimeout(1000)
    await dialog.accept();
}

async validateInvalidUsernameAndInvalidPwd(invalidUsername, invalidPwd)
{
    await this.page.goto("https://demoblaze.com/index.html");

    await this.loginLink.click();

    await this.usernameField.fill(invalidUsername);

    await this.passwordField.fill(invalidPwd);

    const dialogPromise = this.page.waitForEvent('dialog');

    await this.loginBtn.click();

    const dialog = await dialogPromise;

    console.log("Alert with invalid username and invalid pwd:", dialog.message());

    expect(dialog.message()).toBe("User does not exist.");
    await this.page.waitForTimeout(1000)
    await dialog.accept();
}

async logout(validUsername,validPwd)
      {
        await this.page.goto("https://demoblaze.com/index.html")
        await this.loginLink.click()

        await this.usernameField.fill(validUsername)

        await this.passwordField.fill(validPwd)

        await this.loginBtn.click()

        await expect(this.loggedInUser).toHaveText(`Welcome ${validUsername}`,{
        timeout: 15000
    });
        await this.logoutBtn.click()
        await expect(this.logoutBtn).toBeHidden()
        await expect(this.loginLink).toBeVisible()
        console.log("Logged out successfully")
      }

}
