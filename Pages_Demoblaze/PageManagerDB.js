import { SignupPage } from "./SignupPage.js"
import { LoginPageDB } from "./LoginPageDB.js"
import { HomePageDB } from "./HomePageDB.js"
import { CartPageDB } from "./CartPageDB.js"

export class PageManagerDB{
    constructor(page)
    {
        this.page = page
        this.signuppage = new SignupPage(page)
        this.loginpageDB = new LoginPageDB(page)
        this.homepageDB = new HomePageDB(page)
        this.cartpageDB = new CartPageDB(page)
    }

    getSignupPage()
    {
        return this.signuppage
    }

    getLoginPageDB()
    {
        return this.loginpageDB
    }

    getHomePageDB()
    {
        return this.homepageDB
    }

    getCartPageDB()
    {
        return this.cartpageDB
    }
}
