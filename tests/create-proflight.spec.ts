import { expect, test } from '../fixtures/hooks-fixture';
import loginModuleData from '../data/login-module-data.json'
import manageproflightData from '../data/manage-proflight-data.json'
import createproflightData from '../data/create-proflight-data.json'

test.use({
    storageState: {
        cookies: [],
        origins: []
    }
})

test('Verify Create Proflight', async ({ gotoUrl, loginPage, commonUtils, createProflightPage, dashboardPage }) => {
    const username = commonUtils.decryptData(process.env.USER_NAME!);
    const password = commonUtils.decryptData(process.env.PASSWORD!);
    await loginPage.loginATOMS(username, password);
    await dashboardPage.click_CreateProflight();
    await createProflightPage.create_proflight_migrant();
    await expect(createProflightPage.createdProlightText).toContain('Proflight Details');
    
    

});