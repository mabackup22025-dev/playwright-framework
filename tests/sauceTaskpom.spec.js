import {test} from '@playwright/test'     //named import {}
import { LoginPage } from '../pages/loginpage';
import { InventoryPage } from '../pages/inventoryPage';
import { DynamicCatalogPage } from '../pages/dynamicCatalogPage';
import userdata from '../test-data/data.json'    //default import //username we are giving -anyname for reference 
import '../hooks/hooks'
import {config} from '../config/envConfig'




/*
• Rule: You are the author, so you decide! Just make sure the export in the page file matches the import in the test file:
	1)• If you wrote export class LoginPage → use import { LoginPage } from ... (Named)
	2) • If you wrote export default class LoginPage → use import LoginPage from ... (Default)
    for default flexible any reference name can give 
    
    3) namespace --> when we have multiple export in file 
    import * as  ref name  from   --> namespace import

*/




test('12Using pom ', async({page})=>{
    
    page.on('dialog', async(Dialog)=>{
        console.log(`Alert message: ${Dialog.message()}`)
        await Dialog.accept()
    })
    
    // await page.goto('https://www.saucedemo.com/');   
    await page.pause() 
    const loginPage = new LoginPage(page);
    // await loginPage.userlogin(userdata.validUser.username, userdata.validUser.password);
    await loginPage.userlogin(config.username, config.password);
    console.log('Printing crendentials Used', config.username, ' :', config.password)
    console.log('Login success')
    console.log(await page.title())

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.openmenu()

    await inventoryPage.dynamicCatalogButton()
    await inventoryPage.sliderbtn()
    const dynamicCatalog = new DynamicCatalogPage(page);
    const header1  = await dynamicCatalog.dynamicCatalogtext()
    console.log('printing header: ', header1);
    await inventoryPage.openmenu();
    await inventoryPage.logoutBtn();


    
    // await page.locator('#react-burger-menu-btn').click();
    // await page.waitForTimeout(3000);
    // await page.locator('[data-test="dynamic-catalog-sidebar-link"]').click();
    // await page.getByRole('link', {name: 'Dynamic Catalog'}).click()
    // await page.getByText('Slider', {exact: true}).click();
    // (await page.waitForSelector('Dynamic Catalog - Slider', {exact: true})).waitFor
    // await page.getByText('Dynamic Catalog - Slider', {exact: true}).waitFor({state: 'visible'});
    // // const header =await page.getByText('Dynamic Catalog - Slider', {exact: true}).textContent();
    // console.log('printing header: ',header);
    // await page.goBack();
    // await page.locator('#react-burger-menu-btn').click();
    // await page.getByText('Logout', {exact: true}).click()


    
    // console.log(await page.title())
    



})