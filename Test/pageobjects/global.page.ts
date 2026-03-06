import { $ } from '@wdio/globals'
import Page from './page';

class GlobalPage extends Page {

    getTypeInput (inputType: string) {
        this.waitForAppToLoad();
        return $(`id:com.sourcey.materialloginexample:id/${inputType}`);
    } 

    async setLoginData(text: string, inputType: string) {
         const validInputType= "input_"+inputType; 
        const inputField = this.getTypeInput(validInputType);
        //await inputField.waitForDisplayed({ timeout: 5000});
        await inputField.click(); 
        await inputField.clearValue();
        await inputField.setValue(text);
        
    }
    async getToastMessage(){
        this.waitForAppToLoad();
        const toast = await $('android.widget.Toast');
    
    await toast.waitForExist({ timeout: 5000 });
    
    const message = await toast.getText();
    return message.trim();
    }




    async waitForAppToLoad () {
        await this.appRoot.waitForDisplayed({
            timeout: 10000,
            timeoutMsg: 'La aplicación no cargó en 10 segundos'
        });
    }


}
export default new GlobalPage()