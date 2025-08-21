import { Console } from 'console';
import {test as baseTest} from './common-fixture';

type HookFixtureType = {

    gotoUrl: any;
    logout: any;
}

export const test = baseTest.extend<HookFixtureType>({

    gotoUrl: async({loginPage}, use)=>{
        await loginPage.gotoATOMS();
       console.log("Login");
        await use();
    },
    logout: async({}, use)=>{
        await use();
        console.log("Logout");
    }
})

export {expect} from '@playwright/test';