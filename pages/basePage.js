import { waitForElement } from "../utilis/waitUtil";

export class BaseClass{

    constructor(page){
        this.page = page;
    }
    async clickElement(locator){
        waitForElement(locator)
        await locator.click();
    }

    async fillText(locator, value){
        waitForElement(locator)
        await locator.fill(value);
    }

    async getText(locator){
        waitForElement(locator)
        return await locator.textContent();  //camelCase
    }

}



