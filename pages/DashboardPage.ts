import { Locator, Page } from '@playwright/test'

export class DashboardPage {
    readonly page: Page;
    readonly sandboxTitle: Locator;
    readonly manageProflightTile: Locator;
    readonly createProflightTile: Locator;

    constructor(page: Page){
        this.page= page;
        this.sandboxTitle= page.locator("//*[contains(text(),'SANDBOX')]");
        this.manageProflightTile= page.locator('iframe[name="atoms_/MissionHomePage/index.html"]').contentFrame().getByRole('button', { name: 'Manage Proflight ' });
        this.createProflightTile= page.locator('iframe[name="atoms_/MissionHomePage/index.html"]').contentFrame().getByRole('button', { name: 'Create Proflight ' });
    }

    async click_ManageProflight()
    {
        this.manageProflightTile.click();
        
    }

    async click_CreateProflight(){
        this.createProflightTile.click();
    }

}