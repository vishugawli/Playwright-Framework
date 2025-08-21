import { Locator, Page } from "@playwright/test";
import CommonUtils from '../utils/CommonUtils';

export class LoginPage 
{
    readonly page: Page;
    readonly userNameInput: Locator;
    readonly nextBtn: Locator;
    readonly passdInput: Locator;
    readonly signInBtn: Locator;
    readonly entercode: Locator;
    readonly verifyBtn: Locator;
    readonly invalid_creds_pwd_msg: Locator;
    readonly invalid_creds_username_msg: Locator;

    constructor(page: Page)
    {
        this.page=page;
        this.userNameInput=page.getByRole('textbox', { name: 'username@iom.int' });
        this.nextBtn=page.getByRole('button', { name: 'Next' });
        this.passdInput=page.locator("//input[@name='passwd']"); 
        this.signInBtn=page.getByRole('button', { name: 'Sign in' });
        this.entercode=page.getByRole('textbox', { name: 'Enter code' });
        this.verifyBtn=page.getByRole('button', { name: 'Verify' });
        this.invalid_creds_pwd_msg=page.locator("//div[@id='passwordError']");
        this.invalid_creds_username_msg=page.locator("//div[@id='usernameError']");
    }
    /**
     * Open the application to Browser.
     */
    async gotoATOMS(){
        /*const commonutilsobj = new CommonUtils();
        console.log(commonutilsobj.encryptData('test_atoms_svc@iom.int'));
        console.log(commonutilsobj.encryptData('Windows@2025'));*/

        await this.page.goto(`${process.env.BASE_URL}`);
    }
    /**
     * 
     * @param userName Login to Application
     * @param password 
     */
    async loginATOMS(userName: string, password: string)
    {
        await this.userNameInput.fill(userName);
        await this.nextBtn.click();
        await this.page.waitForTimeout(3000);
        if(await this.invalid_creds_username_msg.isVisible())
        {
            console.warn('Login failed—test is stopping.');
            return;
        }
        else{
        await this.passdInput.fill(password);
       await this.signInBtn.click();
       
     //  await this.entercode.click();
 // await page.getByRole('textbox', { name: 'Enter code' }).fill(token);
  await this.page.waitForTimeout(3000);
 // await this.verifyBtn.click();
        }
    }
}