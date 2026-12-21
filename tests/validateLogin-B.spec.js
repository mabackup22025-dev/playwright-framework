import {test} from '@playwright/test'
import { LoginPage } from '../pages/loginPage';

import userdata from '../test-data/data.json'
// test files 

test('login B - test B1', async({page})=>{
    const a = new LoginPage(page);
    await page.goto('https://www.saucedemo.com/');    
    await a.userlogin(userdata.pUser1.username, userdata.pUser1.password);
    console.log('login B - test B1')

})


test('login B - test B2', async({page})=>{
    const a = new LoginPage(page);
    await page.goto('https://www.saucedemo.com/');    
    await a.userlogin(userdata.puser2.username, userdata.puser2.password);
    console.log('login B - test B1')

})

