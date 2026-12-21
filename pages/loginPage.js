import { BaseClass } from "../pages/basePage"

export class LoginPage extends BaseClass{






// page class     
    constructor(page){
        super(page)                     // const base =new BaseClass(page) 
        this.page = page
        this.userInput = page.locator('#user-name');
        // this.userPassword = page.locator('[placeholder="Password"]');
        this.userPassword= page.locator('[placeholder="Password"]')
        this.loginButn = page.locator('[type="submit"]');
    }

    async userlogin(username, password){
        // await this.userInput.fill(username)  
        await this.fillText(this.userInput, username)
        // await this.userPassword.fill(password)
        await this.fillText(this.userPassword, password)
        // await this.loginButn.click()
        await this.clickElement(this.loginButn)
        
        
    }

    


}