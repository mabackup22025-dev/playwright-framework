import {test} from '@playwright/test'
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { DynamicCatalogPage } from '../pages/dynamicCatalogPage';

import userdata from '../test-data/data.json'
// test files 

test('login A - test A1', async({page})=>{
    
    page.on('dialog', async(Dialog)=>{
        console.log(`Alert message: ${Dialog.message()}`)
        await Dialog.accept()
    })
    const a = new LoginPage(page);
    await page.goto('https://www.saucedemo.com/');    
    await a.userlogin(userdata.validUser.username, userdata.validUser.password);
    
    console.log('Login success')
    console.log(await page.title())

    await page.locator('#react-burger-menu-btn').click();
    // await page.waitForTimeout(3000);
    await page.locator('[data-test="dynamic-catalog-sidebar-link"]').click();
    // await page.getByRole('link', {name: 'Dynamic Catalog'}).click()
    await page.getByText('Slider', {exact: true}).click();
    // (await page.waitForSelector('Dynamic Catalog - Slider', {exact: true})).waitFor
    await page.getByText('Dynamic Catalog - Slider', {exact: true}).waitFor({state: 'visible'});
    const header =await page.getByText('Dynamic Catalog - Slider', {exact: true}).textContent();
    console.log('printing header: ',header);
    await page.goBack();
    await page.locator('#react-burger-menu-btn').click();
    await page.getByText('Logout', {exact: true}).click()


    
    // console.log(await page.title())
    



})


test('using pom ', async({page})=>{
    
    page.on('dialog', async(Dialog)=>{
        console.log(`Alert message: ${Dialog.message()}`)
        await Dialog.accept()
    })
    const a = new LoginPage(page);
    await page.goto('https://www.saucedemo.com/');    
    await a.userlogin(userdata.validUser.username, userdata.validUser.password);
    
    console.log('Login success')
    console.log(await page.title())


    await page.locator('#react-burger-menu-btn').click();
    // await page.waitForTimeout(3000);
    await page.locator('[data-test="dynamic-catalog-sidebar-link"]').click();
    // await page.getByRole('link', {name: 'Dynamic Catalog'}).click()
    await page.getByText('Slider', {exact: true}).click();
    // (await page.waitForSelector('Dynamic Catalog - Slider', {exact: true})).waitFor
    await page.getByText('Dynamic Catalog - Slider', {exact: true}).waitFor({state: 'visible'});
    const header =await page.getByText('Dynamic Catalog - Slider', {exact: true}).textContent();
    console.log('printing header: ',header);
    await page.goBack();
    await page.locator('#react-burger-menu-btn').click();
    await page.getByText('Logout', {exact: true}).click()


    
    // console.log(await page.title())
    



})