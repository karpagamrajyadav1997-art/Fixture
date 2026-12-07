import {test} from '@playwright/test'

test('file uploading', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    const fileUpload=await page.locator('//input[@id="singleFileInput"]')
    await fileUpload.scrollIntoViewIfNeeded()// scrolling 
    await fileUpload.setInputFiles('test-results/fixture-validate-fixture-chromium/test-finished-1.png')//single file upload
    

    const multiFile=await page.locator('//input[@id="multipleFilesInput"]')
    await multiFile.setInputFiles('test-results/fixture-validate-fixture-chromium/test-finished-1.png',"C:/Users/LENOVO/Pictures/Screenshots")
    
    await page.waitForTimeout(3000)
})