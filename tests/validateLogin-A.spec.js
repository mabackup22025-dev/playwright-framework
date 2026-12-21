import {test} from '@playwright/test'
import { LoginPage } from '../pages/loginPage';

import userdata from '../test-data/data.json'
// test files 

test('login A - test A1', async({page})=>{
    const a = new LoginPage(page);
    await page.goto('https://www.saucedemo.com/');    
    await a.userlogin(userdata.validUser.username, userdata.validUser.password);
    console.log('login A - test A1')

})



test('login A - test A2', async({page})=>{
    const a = new LoginPage(page);
    await page.goto('https://www.saucedemo.com/');    
    await a.userlogin(userdata.invalidUser.username, userdata.invalidUser.password);
    console.log('login A - test A2')

})

