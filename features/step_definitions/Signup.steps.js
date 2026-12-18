import { Given, When, Then,setDefaultTimeout } from '@cucumber/cucumber';
setDefaultTimeout(60000);

Given('user is navigated to the Demoblaze Website for sign up', async function () {

    console.log("Navigating to demoblaze site...")

  });
  
  When('sign up with new {string} and new {string}', async function (newUsername, newPassword) {
 
    this.signupPage = this.pageManagerDB.getSignupPage();
    await this.signupPage.signupSuccess(newUsername,newPassword);

});

Then('verify sign up is successful', function () {

    console.log("Signup successful!")

});

When('sign up window with new {string} and new {string} is closed', async function (newUsername, newPassword) {

    this.signupPage = this.pageManagerDB.getSignupPage();
    await this.signupPage.signupClose(newUsername,newPassword);

});

Then('verify sign up is terminated', function () {

    console.log("Sign Up is terminated!")

});