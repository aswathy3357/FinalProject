import { Given, When, Then,setDefaultTimeout } from '@cucumber/cucumber';
setDefaultTimeout(60000);

Given('user is navigated to the Demoblaze Website for purchase', function () {
    
    console.log("Navigating to demoblaze site...")

});

When('login with valid {string} and valid {string} and add a {string} to cart', async function (validUsername, validPwd, myProduct) {

    this.homePageDB = this.pageManagerDB.getHomePageDB();
    await this.homePageDB.addProductToCart(validUsername,validPwd,myProduct)

});

Then('verify the right product page is opened', function () {
    
    console.log("Product is added to cart!")

});

When('login with valid {string} and valid {string} and add a phone {string} to cart', async function (validUsername, validPwd, phoneProduct) {
    this.homePageDB = this.pageManagerDB.getHomePageDB();
    await this.homePageDB.addPhoneProductToCart(validUsername,validPwd,phoneProduct)

});

Then('complete the phone purchase from the cart with {string},{string},{string},{string},{string},{string}', async function (customername,country,city,card,month,year) {

    this.cartPageDB = this.pageManagerDB.getCartPageDB();
    await this.cartPageDB.purchaseProduct(customername,country,city,card,month,year)
    console.log("Phone is purchased!")
});

When('login with valid {string} and valid {string} and add a monitor {string} to cart', async function (validUsername, validPwd, monitorProduct) {

    this.homePageDB = this.pageManagerDB.getHomePageDB();
    await this.homePageDB.addMonitorProductToCart(validUsername,validPwd,monitorProduct)

});

Then('complete the monitor purchase from the cart with {string},{string},{string},{string},{string},{string}', async function (customername,country,city,card,month,year) {

    this.cartPageDB = this.pageManagerDB.getCartPageDB();
    await this.cartPageDB.purchaseProduct(customername,country,city,card,month,year)
    console.log("Monitor is purchased!")
});