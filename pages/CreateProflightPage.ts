import { Locator, Page } from '@playwright/test'
import manageproflightData from '../data/manage-proflight-data.json'
import { test, expect } from '@playwright/test';
import createproflightData from '../data/create-proflight-data.json'

export class CreateProflightPage {
    readonly page: Page;
    readonly proflight_number_txt: Locator;
    readonly project_num_txt: Locator;
    readonly task_num_DD: Locator;
    readonly task_num_DD_value: Locator;
    readonly implementation_mission_DD: Locator;
    readonly implementation_mission_DD_value: Locator;
    readonly flight_num_txt: Locator;
    readonly depart_from_txt: Locator;
    readonly depart_date: Locator;
    readonly arrive_to_txt: Locator;
    readonly arrival_date: Locator;
    readonly supplier_DD: Locator;
    readonly supplier_DD_value: Locator;
    readonly migrant_Lname_txt: Locator;
    readonly migrant_Fname_txt: Locator;
    readonly migrant_DOB: Locator;
    readonly migrant_gender_DD: Locator;
    readonly migrant_gender_DD_value: Locator;
    readonly save_Btn: Locator;
    readonly add_btn_wbl: Locator;
    readonly add_btn_legs: Locator;
    readonly add_btn_migrant: Locator;
    readonly date1:Locator;
    readonly dateDOB:Locator;
    readonly ok_btn_popup: Locator;
    createdProlightText?: string;
    readonly proflightexisterrormessage: Locator;
    


    constructor(page: Page) {
        this.page = page;
        const frame = page.locator('iframe[title="/ProflightCreateEditPage/index.html"]').contentFrame();
        this.proflight_number_txt = frame.locator('#TextField8');
        this.add_btn_wbl = frame.locator('#WBL').getByRole('button', { name: 'Add' });
        this.project_num_txt = frame.locator('#TextField58');
        this.task_num_DD = frame.getByRole('combobox', { name: 'Select an option' });
        this.task_num_DD_value = frame.getByRole('option', { name: createproflightData.task_num });  //Data
        this.implementation_mission_DD = frame.getByRole('cell', { name: 'Open', exact: true }).getByPlaceholder('Select an option');
        this.implementation_mission_DD_value = frame.getByRole('option', { name: createproflightData.implementation_mission }); //Data
        this.add_btn_legs = frame.locator('#Legs').getByRole('button', { name: 'Add' });
        this.flight_num_txt = frame.locator('#TextField75');
        this.depart_from_txt = frame.locator('#TextField80');
        this.depart_date = frame.locator('#DatePicker85-label');
        this.arrive_to_txt = frame.locator('#TextField92');
       this.arrival_date = frame.locator('#DatePicker97-label');
       this.supplier_DD = frame.locator("xpath=//div[@dir='ltr' and contains(@class, 'fui-FluentProvider')]//input[@role='combobox' and @placeholder='Select an option']");
       this.supplier_DD_value = frame.getByRole('option', { name: createproflightData.supplier_dd });  //Data
       this.add_btn_migrant = frame.locator('[id="Migrant Passengers"]').getByRole('button', { name: 'Add' });
        this.migrant_Fname_txt = frame.locator('[id="Migrant Passengers"]').locator("xpath=//td[contains(@style, 'width: 12%')]//input[contains(@class, 'ms-TextField-field') and @type='text']");
        this.migrant_Lname_txt = frame.locator('#TextField73');
        this.migrant_DOB = frame.locator('[id="Migrant Passengers"]').locator("xpath=//input[@role='combobox' and @placeholder='DD-MMM-YYYY']");
        this.migrant_gender_DD = frame.locator('[id="Migrant Passengers"]').locator("xpath=//input[@role='combobox' and @placeholder='Select an option']");
        this.migrant_gender_DD_value = frame.getByRole('option', { name: 'Male' });
        this.date1=frame.getByRole('button', { name: createproflightData.arrival_dep_date });  //Data
         this.dateDOB=frame.getByRole('button', { name: createproflightData.date_of_birth }); //Data
         this.save_Btn=page.getByRole('menuitem', { name: 'Save' });
         this.ok_btn_popup=page.getByRole('button', { name: 'OK' });
         this.proflightexisterrormessage=frame.locator("xpath=//span[@id='TextFieldDescription9']//span[@data-automation-id='error-message']");
        

    
    }

    async create_proflight_migrant(){

        await this.proflight_number_txt.fill(createproflightData.proflight_num); //Data
        await this.proflight_number_txt.press('Tab');
        await this.page.waitForTimeout(5000);
        await expect(this.proflightexisterrormessage, 'Proflight Already exist').not.toBeVisible({ timeout: 5000 });
        await this.add_btn_wbl.click();
        await this.page.waitForTimeout(3000);
        await this.project_num_txt.fill(createproflightData.project_num); //Data
        await this.project_num_txt.click();
        await this.page.waitForTimeout(3000);
        await this.task_num_DD.first().click();
        await this.task_num_DD_value.click();
        await this.page.waitForTimeout(8000);
        await this.implementation_mission_DD.click();
        await this.implementation_mission_DD_value.click();
        await this.page.waitForTimeout(3000);
        await this.add_btn_legs.click();
        await this.flight_num_txt.click();
        await this.flight_num_txt.fill(createproflightData.flight_num);  //Data
        await this.page.waitForTimeout(3000);
        await this.depart_from_txt.click();
        await this.depart_from_txt.fill(createproflightData.dept_from);  //Data
        await this.page.waitForTimeout(2000);
        await this.depart_date.click(); 
        await this.date1.click();            
     
        await this.page.waitForTimeout(3000);
        await this.arrive_to_txt.click();
        await this.arrive_to_txt.fill(createproflightData.arrive_to);  //Data
       // await this.arrival_date.type('10-10-2025');
       await this.arrival_date.click();
       await this.date1.click();
        await this.supplier_DD.nth(2).click();
        await this.supplier_DD_value.click();
        await this.page.waitForTimeout(3000);

       // await this.add_btn_migrant.click();
         await this.add_btn_migrant.click();
        await this.page.waitForTimeout(3000);
        await this.migrant_Fname_txt.nth(3).fill(createproflightData.migrant_fname);  //Data
        await this.migrant_Fname_txt.nth(2).fill(createproflightData.migrant_lname);  //Data
      //  await this.migrant_DOB.fill('10-10-2000');
      await this.migrant_DOB.click();
      await this.dateDOB.click();
        await this.migrant_gender_DD.click();
        await this.migrant_gender_DD_value.first().click();
        await this.page.waitForTimeout(3000);
        await this.save_Btn.click();
        await this.page.waitForTimeout(8000);
        await this.ok_btn_popup.click();
         await this.page.waitForTimeout(8000);
         const text = await this.page.getByRole('tab', { name: 'Proflight Details' }).first().textContent();
        this.createdProlightText = text ?? '';
    }

    

}
