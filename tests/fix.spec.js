import{test,expect} from '../fixture/fixtureUser.js';


test('validate mutiple users', async({page,user })=>{

    for(let users of user){

        await page.goto('https://adactinhotelapp.com/')
        await page.locator('//input[@id="username"]').fill(users.username)
        await page.locator('//input[@id="password"]').fill(users.password)
        await page.locator('//input[@id="login"]').click()

    }



})