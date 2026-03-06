import { $ } from '@wdio/globals'
import Page from './page';

/**
 * sub page containing specific selectors and methods for a specific page
 */
class RegisterPage extends Page {

    
    
    getRegisterButton(){
        return $('id:com.sourcey.materialloginexample:id/btn_signup');
    }

    async clickSingInButton(){
        await this.getRegisterButton().click();
    }

}
export default new RegisterPage()