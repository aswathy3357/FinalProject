import {expect} from "@playwright/test"
export class CartPageDB{

    constructor(page)
    {   
        this.page = page
        this.placeOrderBtn = page.getByRole('button',{name:'Place Order'})
        this.name = page.locator('#name')
        this.country = page.locator('#country')
        this.city = page.locator('#city')
        this.card = page.locator('#card')
        this.month = page.locator('#month')
        this.year = page.locator('#year')
        this.purchaseBtn = page.getByRole('button',{name:'Purchase'})
        this.thankYouMsg = page.getByText('Thank you for your purchase!')
        this.okBtn = page.getByRole('button', { name: 'OK' })
    }

    async purchaseProduct(name,country,city,card,month,year)
    {
        //cartpage
    await expect(this.page).toHaveURL("https://demoblaze.com/cart.html")
    await this.page.waitForTimeout(1000)
    
    await this.placeOrderBtn.click()
    await this.page.waitForTimeout(1000)

    await this.name.fill(name)
    await this.country.fill(country)
    await this.city.fill(city)
    await this.card.fill(card)
    await this.month.fill(month)
    await this.year.fill(year)

    await this.page.waitForTimeout(2000)

    
    await this.purchaseBtn.click()
    await this.page.waitForTimeout(2000)

    // Verify success message
   
    await expect(this.thankYouMsg).toBeVisible()

    // Click OK
    
    await this.okBtn.click()
    await expect(this.page).toHaveURL("https://demoblaze.com/index.html")
    }
}