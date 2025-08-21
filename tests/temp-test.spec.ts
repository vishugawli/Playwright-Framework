//import {test} from '../fixtures/pom-fixture';
//import CommonUtils from '../utils/CommonUtils';
import { expect } from '@playwright/test';
//import{test} from '../fixtures/common-fixture';
import { LoginPage } from '../pages/LoginPage';
import {test} from '../fixtures/hooks-fixture'

/*test.beforeEach('Before Each Hook', async({loginPage})=>{
 // await loginPage.gotoATOMS();
 console.log("Before Each");
})

test.afterEach('After Each Hook', async({})=>{
  console.log("After Each");
})*/
test("Temp Test", async({page, gotoUrl})=>{
  test.setTimeout(180_000);
    console.log(process.env.BASE_URL);
    console.log(process.env.USER_NAME);
    console.log(process.env.PASSWORD);

    //const commonutilsobj = new CommonUtils();
   // commonutilsobj.encryptData('EvaKiyansh@09'); //It encrypt the data give coomand SECRET_KEY=wishinfinite npm run test_dev_ch_headed

  // console.log(commonutilsobj.decryptData(process.env.USER_NAME!)); //It decrypt the data
  // console.log(commonutilsobj.decryptData(process.env.PASSWORD!)); //It decrypt the data

   // const decryptedUsername =commonUtils.decryptData(process.env.USER_NAME!);
   // const decryptedPassword = commonUtils.decryptData(process.env.PASSWORD!);
    
  //  await loginPage.gotoATOMS();
    //console.log(await page.title());
  //  await loginPage.loginATOMS(decryptedUsername, decryptedPassword);
    //await page.waitForTimeout(18000);
    console.log("Test 0");
})
test("Temp Test 1",async({page,gotoUrl})=>{
  //await expect(page).toHaveTitle('Home - Dynamics 365');
  console.log("Test 1");
})

test("Temp Test 2", async({page,gotoUrl,logout})=>{
  //await expect(page).toHaveTitle('Home - Dynamics 365');
  console.log("Test 2");
})