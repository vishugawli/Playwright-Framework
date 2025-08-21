import {expect, test} from '../fixtures/hooks-fixture';
import loginModuleData from '../data/login-module-data.json'

test.use({storageState:{
    cookies:[],
    origins:[]
}})

test('Verify User Can not login with invalid password', async({gotoUrl, loginPage, commonUtils})=>{
    const username = commonUtils.decryptData(process.env.USER_NAME!);
    await loginPage.loginATOMS(username, loginModuleData.wrong_password);
    await expect(loginPage.invalid_creds_pwd_msg).toHaveText(loginModuleData.invalid_creds_pwd);
    await expect(loginPage.passdInput).toBeVisible();
});

test('Verify User Can not login with invalid Username', async({gotoUrl, loginPage, commonUtils})=>{
    const pwd = commonUtils.decryptData(process.env.PASSWORD!);
    await loginPage.loginATOMS(loginModuleData.wrong_username, pwd);
    await expect(loginPage.invalid_creds_username_msg).toHaveText(loginModuleData.invalid_creds_username);
    await expect(loginPage.userNameInput).toBeVisible();
})