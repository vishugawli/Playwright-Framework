        import dotenv from 'dotenv';
dotenv.config(); // Load env vars before anything else
    import {test} from '../fixtures/common-fixture'
    import {expect} from '@playwright/test'





    test('Global setup for Auto Login', async({page,loginPage, dashboardPage, commonUtils})=>{
        test.setTimeout(180_000);
         test.setTimeout(180_000);
       //  const commonutilsobj = new CommonUtils();
        console.log("Test User"+commonUtils.encryptData('test_atoms_svc@iom.int'));
        console.log("Test User pwd"+commonUtils.encryptData('Windows@2025'));
      const decryptedUsername =commonUtils.decryptData(process.env.USER_NAME!);
        const decryptedPassword = commonUtils.decryptData(process.env.PASSWORD!);
        await loginPage.gotoATOMS();
        await loginPage.loginATOMS(decryptedUsername,decryptedPassword);
         await page.waitForTimeout(8000);
        await expect(dashboardPage.sandboxTitle).toHaveText('SANDBOX');

        await page.context().storageState({
            path: './playwright/.auth/auth.json'
        })
        
    })