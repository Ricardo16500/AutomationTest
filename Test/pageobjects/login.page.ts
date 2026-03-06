import { $ } from '@wdio/globals'
import Page from './page';
import globalPage from './global.page';

/**
 * sub page containing specific selectors and methods for a specific page
 */
class LoginPage extends Page {
     
    getLoginButton () {
        return $('id:com.sourcey.materialloginexample:id/btn_login');
    }
    getRegisterButton(){
        return $('id:com.sourcey.materialloginexample:id/link_signup');
    }
    getPop(){
        return $('id:android:id/content')
    }
    getNotificationPopUp(){
        return $('id:com.android.permissioncontroller:id/grant_singleton')
    }
   

    async clickPopUpButton(){
        const popUp = await this.getPop();
        await popUp.isDisplayed? await $('id:android:id/button1').click(): null;
        
    }
    async clickNotificationPopUpButton(){
        const popUpNotification = await this.getNotificationPopUp();
       
        await popUpNotification.isDisplayed()? await $('id:com.android.permissioncontroller:id/permission_deny_button').click(): null;
    }
    async setLoginButton(){
        await this.getLoginButton().click();
        this.waitForAppToLoad();
    }
    
   
    async clickRegisterButton(){
        
        const registerButton = await this.getRegisterButton();
        await registerButton.waitForDisplayed({
            timeout: 5000,});
        await registerButton.click();
    }
    

}
export default new LoginPage();
