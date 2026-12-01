import {test as  base, expect} from '@playwright/test'

export const test =base.extend({
    loginpage: async({page},use)=>{
        await page.goto('https://adactinhotelapp.com/')
        await page.locator('//input[@id="username"]').fill('karpagamBalu')
        await page.locator('//input[@id="password"]').fill('Swadhi1997#')
        await page.locator('//input[@id="login"]').click()
        await use(page)




    }
})
export {expect} from '@playwright/test'