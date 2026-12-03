import{test as base, expect} from '@playwright/test'
import { user } from '../setupData/user.js'

export const test=base.extend({
    user: async({},use)=>{
        await use (user)

    }
})
export {expect} from '@playwright/test'