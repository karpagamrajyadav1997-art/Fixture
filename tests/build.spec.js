import{test, expect} from '@playwright/test'

test('validate inbuild loactors', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    //using buildinlocators
    //1.getByRole
    await page.getByRole('button', {name:'Primary Action'}).click()
    await page.getByText('Toggle Button').click()
    await page.getByRole('menuitem',{name:"Home"}).click()
    await page.getByRole('menuitem', {name:"Products"}).click()
    await page.getByRole('menuitem', {name:'Contact'}).click()
    //getByText
    await page.getByText("Submit Form").click()
    //3.getByLabel() Locators
    await page.getByLabel("Email Address:").fill("karpagam97@gmail.com")
    await page.getByLabel("Password: ").fill("Swadhi1997#")
    await page.getByLabel('Your Age:').fill('29')
    await page.getByLabel(' Standard').click()
    //4. getByPlaceholder() Locators
    await page.getByPlaceholder("Enter your full name").fill("Karpagam")
    await page.getByPlaceholder("Phone number (xxx-xxx-xxxx)").fill("7558152820")
    await page.getByPlaceholder("Search products...").fill("Apple")
    //5. getByAltText() Locators
    const Alt=await page.getByAltText('logo image')
    await expect(Alt).toBeVisible()
    //6. getByTitle() Locators
    await page.getByTitle("Home page link").click()
    await page.getByTitle("Click to save your changes").click()
    //7. getByTestId() Locators
    await page.getByTestId("edit-profile-btn").click()
    await page.getByTestId('nav-home').click()
    await page.getByTestId('nav-products',{name:'Products'}).click()
    await page.getByTestId('nav-contact', {name: 'Contact'}).click()

    await page.getByTitle("Back to top").click()




})