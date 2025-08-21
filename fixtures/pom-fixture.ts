import {test as baseTest} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { ManageProflightPage } from '../pages/ManageProflightPage';
import { CreateProflightPage } from '../pages/CreateProflightPage';


type PomFixtureType = {
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    manageProflightPage: ManageProflightPage;
    createProflightPage: CreateProflightPage;
}

export const test = baseTest.extend<PomFixtureType>({
    loginPage: async({page},use) =>{
        await use(new LoginPage(page));
    },
     dashboardPage: async({page},use) =>{
        await use(new DashboardPage(page));
    },
    manageProflightPage: async({page},use) =>{
        await use(new ManageProflightPage(page));
    },
    createProflightPage: async({page},use) =>{
        await use(new CreateProflightPage(page));
    }

})