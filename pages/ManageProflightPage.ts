import { Locator, Page } from '@playwright/test'
import manageproflightData from '../data/manage-proflight-data.json'

export class ManageProflightPage {
    readonly page: Page;
    readonly mission_dd: Locator;
    readonly createdBy_txt: Locator;
    readonly mission_dd_value: Locator;
    readonly goBtn: Locator;
    readonly gridResult: Locator;
    readonly gridfirstrow: Locator;
    createdByText?: string;



    constructor(page: Page) {
        this.page = page;
        const frame = page.frameLocator('iframe[name="atoms_/SearchProflightPage/index.html"]');
        this.mission_dd = frame.locator('span#Dropdown93-option');
        const frame1 = page.locator('iframe[name="atoms_/SearchProflightPage/index.html"]').contentFrame();
        this.mission_dd_value = frame1.locator('label').filter({ hasText: manageproflightData.mission_value }).locator('i');
        this.createdBy_txt = frame1.getByRole('textbox', { name: 'Created By:' });
        this.goBtn = frame1.getByRole('button', { name: 'Go' });
        //this.expected_name= page.locator("//*[@data-id='createdby.fieldControl-LookupResultsDropdown_createdby_selected_tag_text']");
        this.gridResult = frame1.locator(`xpath=//div[@data-automation-key="proflightNumber" and @role="gridcell"][1]//button`);
        this.gridfirstrow = frame.locator('div[data-automation-key="proflightNumber"] button');
    }

    async searchByCreatedBy_manageProflight() {
        await this.mission_dd.locator('nth=0').click({ timeout: 30_000 });
        await this.mission_dd_value.click();
        await this.mission_dd.locator('nth=0').click();
        await this.createdBy_txt.click();
        await this.createdBy_txt.fill(manageproflightData.created_by);
        await this.goBtn.click();
        await this.gridResult.nth(0).click();
        const page1Promise = this.page.waitForEvent('popup');
        await this.gridfirstrow.nth(0).click();
        const page1 = await page1Promise;
        const text = await page1.locator("//*[@data-id='createdby.fieldControl-LookupResultsDropdown_createdby_selected_tag_text']").first().textContent();
        this.createdByText = text ?? '';
    }

}
