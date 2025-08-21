import { expect, test } from '../fixtures/hooks-fixture';
import loginModuleData from '../data/login-module-data.json'
import manageproflightData from '../data/manage-proflight-data.json'

test.use({
    storageState: {
        cookies: [],
        origins: []
    }
})

test('Verify Manage Proflight', async ({ gotoUrl, loginPage, commonUtils, manageProflightPage, dashboardPage }) => {
    const username = commonUtils.decryptData(process.env.USER_NAME!);
    const password = commonUtils.decryptData(process.env.PASSWORD!);
    await loginPage.loginATOMS(username, password);
    //await dashboardPage.click_ManageProflight();
   // await manageProflightPage.searchByCreatedBy_manageProflight();
  //  await expect(manageProflightPage.createdByText).toContain(manageproflightData.expected_name);

});