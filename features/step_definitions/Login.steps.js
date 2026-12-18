import { Given, When, Then,setDefaultTimeout } from '@cucumber/cucumber';
setDefaultTimeout(60000);

Given('user is navigated to the Demoblaze Website for log in', async function () {

    console.log("Navigating to demoblaze site...")

  });

When('login with valid {string} and valid {string}', async function (validUsername, validPwd) {

    this.loginPageDB = this.pageManagerDB.getLoginPageDB();
    await this.loginPageDB.validateValidCredentials(validUsername, validPwd);

});

Then('verify logged in with welcome text', async function () {

    console.log("Logged in successfully");

});

When('login with invalid {string} and valid {string}', async function (invalidUsername, validPwd) {
    
    this.loginPageDB = this.pageManagerDB.getLoginPageDB();
    await this.loginPageDB.validateInvalidUsernameAndValidPwd(invalidUsername, validPwd)

});

Then('verify invalid username error message is displayed', function () {
    
    console.log("User does not exist!")

});

When('login with valid {string} and invalid {string}', async function (validUsername, invalidPwd) {
    
    this.loginPageDB = this.pageManagerDB.getLoginPageDB();
    await this.loginPageDB.validateValidUsernameAndInvalidPwd(validUsername, invalidPwd)

});

Then('verify wrong password error message is displayed', function () {
    
    console.log("Wrong Password!")

});

When('login with invalid {string} and invalid {string}', async function (invalidUsername, invalidPwd) {
    
    this.loginPageDB = this.pageManagerDB.getLoginPageDB();
    await this.loginPageDB.validateInvalidUsernameAndInvalidPwd(invalidUsername, invalidPwd)

});

Then('verify invalid username error message1 is displayed', function () {
    
    console.log("User does not exist!")

});

When('login with valid {string} and valid {string} and logout', async function (validUsername, validPwd) {
    
    this.loginPageDB = this.pageManagerDB.getLoginPageDB();
    await this.loginPageDB.logout(validUsername,validPwd)
});

Then('verify user is logged out from the Demoblaze site', function () {

    console.log("Logged out successfully!")
    
});