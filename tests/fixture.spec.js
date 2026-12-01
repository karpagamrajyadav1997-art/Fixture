import{test,expect} from '../fixture/fixture.js'

test ('validate fixture', async({loginpage})=>{
    const title=await loginpage.title()
    console.log(title)
    await loginpage
    


})