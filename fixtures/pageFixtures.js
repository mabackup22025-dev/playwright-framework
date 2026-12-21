import {test as base} from '@playwright/test';

import { LoginPage } from '../pages/loginpage';


export const test = base.extend({
    LoginPage : async({page}, use)=>{
        // const loginPage = new LoginPage(page);
        await use(new LoginPage(page));
    }

})