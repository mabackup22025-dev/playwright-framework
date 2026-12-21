import { BaseClass } from "../pages/basePage";

export class InventoryPage extends BaseClass{


    
// page class     
    constructor(page){
        super(page);
        this.page = page;
        this.menu =  page.locator('#react-burger-menu-btn'); 
        this.dynamicCatalogBtn = page.locator('[data-test="dynamic-catalog-sidebar-link"]')
        this.slider = page.getByText('Slider', {exact: true})
        this.logout = page.getByText('Logout', {exact: true})
    }

    async openmenu(){
        // await this.menu.click();
        await this.clickElement(this.menu);

    }
    async dynamicCatalogButton(){
        // await this.dynamicCatalogBtn.click();
        await this.clickElement(this.dynamicCatalogBtn);

    }

    async sliderbtn(){
        // await this.slider.click();
        await this.clickElement(this.slider);

    }

    async logoutBtn(){
        // await this.logout.click();
        await this.clickElement(this.logout);

    }
    
    


}