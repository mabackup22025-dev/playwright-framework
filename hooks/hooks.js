import {test} from '@playwright/test'
import { logger } from '../utilis/loggerUtils'
import {config} from '../config/envConfig'


test.beforeAll(async({})=>{
    // console.log('Execution started')
    logger('Execution started')

})


test.beforeEach(async({page})=>{
    // console.log('launching the URL')
    logger('launching the URL')
    // await page.goto('https://www.saucedemo.com/')
    await page.goto(config.baseUrl)
})


test.afterEach(async({page}, testInfo)=>{

    if(testInfo.status != testInfo.expectedStatus){
        await page.screenshot({
            path: `screenshot/${testInfo.title}.png`
        })
    }

})


test.afterAll(async({})=>{
    console.log('test ended')
    
})