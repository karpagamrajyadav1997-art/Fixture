import{test,expect} from '../fixture/fixture.js'

test ('validate fixture', async({loginpage})=>{
    const title=await loginpage.title()
    console.log(title)
    await expect(loginpage).toHaveTitle(/Search Hotel/)
    const URL= await loginpage.url()
    console.log(URL)
    await expect(loginpage).toHaveURL(/SearchHotel/)
    const button=await loginpage.locator('//input[@id="Submit"]')
    await expect(button).toBeVisible()
    const text=await loginpage.locator("//td[@class='welcome_menu'][1]")
    await expect(text).toHaveText("Welcome to Adactin Group of Hotels")

    
    


})