import {test,expect} from '@playwright/test'

test('Sign Up Success', async ({page})=>{

    await page.goto("https://demoblaze.com/index.html");

    await page.waitForTimeout(1000);

    const signupLink = page.locator('#signin2')
    await signupLink.click();

    const usernameField = page.locator('#sign-username')
    //await usernameField.fill("aswathydarshan78");
    await usernameField.fill(`aswathydarshan${Date.now()}`);

    const passwordField = page.locator('#sign-password')
    await passwordField.fill("123");

    const dialogPromise = page.waitForEvent('dialog');

    const signupBtn = page.getByRole('button',{name:'Sign up'})
    await signupBtn.click();

    const dialog = await dialogPromise;

    console.log("Signup alert:", dialog.message());

    expect(dialog.message()).toBe("Sign up successful.");
    await page.waitForTimeout(1000)

    await dialog.accept();
})

test('Sign Up Close', async ({page})=>{

    await page.goto("https://demoblaze.com/index.html")

    await page.waitForTimeout(1000)

    const signupLink = page.locator('#signin2')
    await signupLink.click()

    const usernameField = page.locator('#sign-username')
    await usernameField.fill("aswathydfd")

    const passwordField = page.locator('#sign-password')
    await passwordField.fill("123")

    await page.waitForTimeout(2000)

    const closeBtn = page.getByRole('button',{name:'Close'})
    await closeBtn.nth(0).click()
    console.log("Sign up modal closed")

    await page.waitForTimeout(1000)

})

test ('Login Success',async({page})=>{

    await page.goto("https://demoblaze.com/index.html")
    const loginLink = page.locator('#login2')
    await loginLink.click()

    const usernameField = page.locator('#loginusername')
    await usernameField.fill('aswathyp')

    const passwordField = page.locator('#loginpassword')
    await passwordField.fill('123')

    const loginBtn = page.getByRole('button',{name:'Log in'})
    await loginBtn.click()

    const loggedInUser = page.locator('#nameofuser')
    await expect (loggedInUser).toHaveText('Welcome aswathyp')
    console.log("Logged in successfully")

})

test('Login Fail - invalid username and valid password',async({page})=>{

    await page.goto("https://demoblaze.com/index.html");

    const loginLink = page.locator('#login2')
    await loginLink.click();

    const usernameField = page.locator('#loginusername')
    await usernameField.fill('aswathypsdjskdjs');

    const passwordField = page.locator('#loginpassword')
    await passwordField.fill('123');

    const dialogPromise = page.waitForEvent('dialog');

    const loginBtn = page.getByRole('button',{name:'Log in'})
    await loginBtn.click();

    const dialog = await dialogPromise;

    console.log("Alert with invalid username and valid pwd:", dialog.message());

    expect(dialog.message()).toBe("User does not exist.");
    await page.waitForTimeout(1000)
    await dialog.accept();
})

test('Login Fail - valid username and invalid password',async({page})=>{

    await page.goto("https://demoblaze.com/index.html");

    const loginLink = page.locator('#login2')
    await loginLink.click();

    const usernameField = page.locator('#loginusername')
    await usernameField.fill('aswathy123');

    const passwordField = page.locator('#loginpassword')
    await passwordField.fill('1235666');

    const dialogPromise = page.waitForEvent('dialog');

    const loginBtn = page.getByRole('button',{name:'Log in'})
    await loginBtn.click();

    const dialog = await dialogPromise;

    console.log("Alert with valid username and invalid pwd:", dialog.message());

    expect(dialog.message()).toBe("Wrong password.");
    await page.waitForTimeout(1000)
    await dialog.accept();
})

test('Login Fail - invalid username and invalid password',async({page})=>{

    await page.goto("https://demoblaze.com/index.html");

    const loginLink = page.locator('#login2')
    await loginLink.click();

    const usernameField = page.locator('#loginusername')
    await usernameField.fill('aswathy123sd');

    const passwordField = page.locator('#loginpassword')
    await passwordField.fill('1235666');

    const dialogPromise = page.waitForEvent('dialog');

    const loginBtn = page.getByRole('button',{name:'Log in'})
    await loginBtn.click();

    const dialog = await dialogPromise;

    console.log("Alert with invalid username and invalid pwd:", dialog.message());

    expect(dialog.message()).toBe("User does not exist.");
    await page.waitForTimeout(1000)
    await dialog.accept();
})

test('Select product and add to cart',async({page})=>{

    await page.goto("https://demoblaze.com/index.html")
    const loginLink = page.locator('#login2')
    await loginLink.click()

    const usernameField = page.locator('#loginusername')
    await usernameField.fill('aswathyp')

    const passwordField = page.locator('#loginpassword')
    await passwordField.fill('123')

    const loginBtn = page.getByRole('button', {name:'Log in'})

    const loginDialogPromise = page.waitForEvent('dialog', {timeout:3000})
    .catch(() => null)

    await loginBtn.click()

    const loginDialog = await loginDialogPromise

if(loginDialog)
{
    console.log("Login error:", loginDialog.message())
    await loginDialog.accept()
}
else
{
    await expect(page.locator('#nameofuser'))
        .toContainText('Welcome aswathyp')

    console.log("Login successful")
}

    const productCard = page.locator('.hrefch')
    const myProduct = "HTC One M9"

let productFound = false;

for (let pageNo = 1; pageNo <= 2; pageNo++)
{
    await productCard.first().waitFor({state:"visible"})

    // count products
    const productCount = await productCard.count()
    console.log("Product count:", productCount)

    // search for product
    for(let i=0; i<productCount; i++)
    {
        const currentProduct = await productCard.nth(i).textContent()

        if (myProduct.trim().toLowerCase() == currentProduct.trim().toLowerCase())
        {
            console.log("Product found:", currentProduct)

            await productCard.nth(i).click()

            await page.waitForTimeout(2000)

            productFound = true;
            break;
        }
    }

    if(productFound)
    {
        break;
    }

    // Navigate to second page
if(pageNo < 2)
{
    const firstProduct = await productCard.first().textContent()

    await page.locator('#next2').click()

    // Wait for the first page products to disappear
    await expect(productCard.first()).not.toHaveText(firstProduct)

    // Wait until products are loaded again
    await productCard.first().waitFor({state:"visible"})

    console.log("Products on next page:",
        await productCard.allTextContents())
}
}

if(!productFound)
{
    throw new Error("Product not found in both pages")
}

    //check product is in the cart
    const productName = page.locator('.name')
    await expect(productName).toHaveText(myProduct);
    //click the 'Add to cart' link
    //click the OK button in the alert
    const dialogPromise = page.waitForEvent('dialog')

    const addToCartBtn = page.locator('.btn.btn-success.btn-lg')
    await addToCartBtn.click();
    const dialog = await dialogPromise;
    console.log("Cart message:", dialog.message());
    expect(dialog.message()).toBe("Product added.");
    await page.waitForTimeout(2000)
    await dialog.accept();

})

test('Purchase a phone product',async({page})=>{

    
    await page.goto("https://demoblaze.com/index.html")
    const loginLink = page.locator('#login2')
    await loginLink.click()

    const usernameField = page.locator('#loginusername')
    await usernameField.fill('aswathyp')

    const passwordField = page.locator('#loginpassword')
    await passwordField.fill('123')

    const loginBtn = page.getByRole('button', {name:'Log in'})

    const loginDialogPromise = page.waitForEvent('dialog', {timeout:3000})
    .catch(() => null)

    await loginBtn.click()

    const loginDialog = await loginDialogPromise

if(loginDialog)
{
    console.log("Login error:", loginDialog.message())
    await loginDialog.accept()
}
else
{
    await expect(page.locator('#nameofuser'))
        .toContainText('Welcome aswathyp')

    console.log("Login successful")
}

const phonesLink = page.getByText('Phones', { exact: true })

// Wait for the category API response
const responsePromise = page.waitForResponse(response =>
    response.url().includes('/bycat') &&
    response.status() === 200
)

await phonesLink.click()

await responsePromise

const productCard = page.locator('.hrefch')

// Count products dynamically
const productCount = await productCard.count()

console.log("Number of phone products:", productCount)

//add product to cart
    const myProduct = "Iphone 6 32gb"

    for(let i=0;i<productCount;i++)
    {
        const currentProduct = await productCard.nth(i).textContent()
        if (myProduct==currentProduct)
        {
            console.log(currentProduct)
            const productLink = page.locator('.hrefch')
            await productLink.nth(i).click()
            await page.waitForTimeout(2000)
            break;
        }

    }

    //check product is in the cart
    const productName = page.locator('.name')
    await expect(productName).toHaveText(myProduct);
    //click the 'Add to cart' link
    //click the OK button in the alert
    const dialogPromise = page.waitForEvent('dialog')

    const addToCartBtn = page.locator('.btn.btn-success.btn-lg')
    await addToCartBtn.click();
    const dialog = await dialogPromise;
    console.log("Cart message:", dialog.message());
    expect(dialog.message()).toBe("Product added.");
    await page.waitForTimeout(2000)
    await dialog.accept();

    const cartLink = page.locator('#cartur')
    await cartLink.click()

    //cartpage
    await expect(page).toHaveURL("https://demoblaze.com/cart.html")
    await page.waitForTimeout(1000)
    const placeOrderBtn = page.getByRole('button',{name:'Place Order'})
    await placeOrderBtn.click()
    await page.waitForTimeout(1000)

    const name = page.locator('#name')
    await name.fill("AswathyP")

    const country = page.locator('#country')
    await country.fill("India")

    const city = page.locator('#city')
    await city.fill("Kochi")

    const card = page.locator('#card')
    await card.fill("354654329876")

    const month = page.locator('#month')
    await month.fill("March")

    const year = page.locator('#year')
    await year.fill("March")

    await page.waitForTimeout(2000)

    const purchaseBtn = page.getByRole('button',{name:'Purchase'})
    await purchaseBtn.click()
    await page.waitForTimeout(2000)

    // Verify success message
    const thankYouMsg = page.getByText('Thank you for your purchase!')
    await expect(thankYouMsg).toBeVisible()

    // Click OK
    const okBtn = page.getByRole('button', { name: 'OK' })
    await okBtn.click()
    await expect(page).toHaveURL("https://demoblaze.com/index.html")
})

test('Purchase a monitor product',async({page})=>{

    await page.goto("https://demoblaze.com/index.html")
    const loginLink = page.locator('#login2')
    await loginLink.click()

    const usernameField = page.locator('#loginusername')
    await usernameField.fill('aswathyp')

    const passwordField = page.locator('#loginpassword')
    await passwordField.fill('123')

    const loginBtn = page.getByRole('button', {name:'Log in'})

    const loginDialogPromise = page.waitForEvent('dialog', {timeout:3000})
    .catch(() => null)

    await loginBtn.click()

    const loginDialog = await loginDialogPromise

if(loginDialog)
{
    console.log("Login error:", loginDialog.message())
    await loginDialog.accept()
}
else
{
    await expect(page.locator('#nameofuser'))
        .toContainText('Welcome aswathyp')

    console.log("Login successful")
}

const monitorsLink = page.getByText('Monitors', { exact: true })

// Wait for the category API response
const responsePromise = page.waitForResponse(response =>
    response.url().includes('/bycat') &&
    response.status() === 200
)

await monitorsLink.click()

await responsePromise

const productCard = page.locator('.hrefch')

// Count products dynamically
const productCount = await productCard.count()

console.log("Number of monitor products:", productCount)

//add product to cart
    const myProduct = "Apple monitor 24"

    for(let i=0;i<productCount;i++)
    {
        const currentProduct = await productCard.nth(i).textContent()
        if (myProduct==currentProduct)
        {
            console.log(currentProduct)
            const productLink = page.locator('.hrefch')
            await productLink.nth(i).click()
            await page.waitForTimeout(2000)
            break;
        }

    }

    //check product is in the cart
    const productName = page.locator('.name')
    await expect(productName).toHaveText(myProduct);
    //click the 'Add to cart' link
    //click the OK button in the alert
    const dialogPromise = page.waitForEvent('dialog')

    const addToCartBtn = page.locator('.btn.btn-success.btn-lg')
    await addToCartBtn.click();
    const dialog = await dialogPromise;
    console.log("Cart message:", dialog.message());
    expect(dialog.message()).toBe("Product added.");
    await page.waitForTimeout(2000)
    await dialog.accept();

    const cartLink = page.locator('#cartur')
    await cartLink.click()

    //cartpage
    await expect(page).toHaveURL("https://demoblaze.com/cart.html")
    await page.waitForTimeout(1000)
    const placeOrderBtn = page.getByRole('button',{name:'Place Order'})
    await placeOrderBtn.click()
    await page.waitForTimeout(1000)

    const name = page.locator('#name')
    await name.fill("AswathyP")

    const country = page.locator('#country')
    await country.fill("India")

    const city = page.locator('#city')
    await city.fill("Kochi")

    const card = page.locator('#card')
    await card.fill("354654329876")

    const month = page.locator('#month')
    await month.fill("March")

    const year = page.locator('#year')
    await year.fill("March")

    await page.waitForTimeout(2000)

    const purchaseBtn = page.getByRole('button',{name:'Purchase'})
    await purchaseBtn.click()
    await page.waitForTimeout(2000)

    // Verify success message
    const thankYouMsg = page.getByText('Thank you for your purchase!')
    await expect(thankYouMsg).toBeVisible()

    // Click OK
    const okBtn = page.getByRole('button', { name: 'OK' })
    await okBtn.click()
    await expect(page).toHaveURL("https://demoblaze.com/index.html")
})

test('Logout',async({page})=>{

    await page.goto("https://demoblaze.com/index.html")
    const loginLink = page.locator('#login2')
    await loginLink.click()

    const usernameField = page.locator('#loginusername')
    await usernameField.fill('aswathyp')

    const passwordField = page.locator('#loginpassword')
    await passwordField.fill('123')

    const loginBtn = page.getByRole('button',{name:'Log in'})
    await loginBtn.click()

    const loggedInUser = page.locator('#nameofuser')
    await expect (loggedInUser).toHaveText('Welcome aswathyp')
    console.log("Logged in successfully")

    //logging out
    const logoutLink = page.locator('#logout2')
    await logoutLink.click()
    await expect(logoutLink).toBeHidden()
    await expect(loginLink).toBeVisible()
    console.log("Logged out successfully")
})