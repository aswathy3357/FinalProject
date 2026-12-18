import { AfterStep, Before,After, BeforeStep, Status } from "@cucumber/cucumber";
import { chromium } from "@playwright/test";
import { PageManagerDB } from "../../Pages_Demoblaze/PageManagerDB.js";

Before(async function() {

    console.log("Before hook runs before each scenario")
    this.browser = await chromium.launch({
        headless: false
    });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    this.pageManagerDB = new PageManagerDB(this.page);

})

BeforeStep(async function(){
    console.log("BeforeStep hook runs before every step in a scenario")
})

AfterStep(async function({result}){
    console.log("AfterStep hook runs after every step in a scenario")
    if (result.status===Status.FAILED)
    {
        await this.page.screenshot({path:'screenshots.png'})
    }
})

After(async function(){
    if (this.browser){
        await this.browser.close()
    }

    if(this.context){
        await this.context.close()
    }
    
    if(this.page){
        await this.page.close()
    }
})