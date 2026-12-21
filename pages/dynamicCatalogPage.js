import { BaseClass } from "../pages/basePage";

export class DynamicCatalogPage extends BaseClass{


    
// page class     
    constructor(page){
        super(page)
        this.page = page
        this.dynamicVisibleState =  page.getByText('Dynamic Catalog - Slider', {exact: true}).waitFor({state: 'visible'});
        this.dynamicCatalog= page.getByText('Dynamic Catalog - Slider', {exact: true})
        // this.menu =  page.locator('#react-burger-menu-btn'); 
        // this.dynamicCatalogBtn = page.locator('[data-test="dynamic-catalog-sidebar-link"]')
        // this.slider = page.getByText('Slider', {exact: true})
    }

    async dynamicCatalogtext(){
        await this.dynamicVisibleState
        // const header = await this.dynamicCatalog.textContent()
        const header = await this.getText(this.dynamicCatalog)
        return header

    }

    
    


}