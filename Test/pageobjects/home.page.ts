import { $ } from '@wdio/globals'
import Page from './page';


class HomePage extends Page {
    async getMessage(){
        const time = await $('id:android:id/content').$('android.widget.TextView')
        await time.waitForDisplayed({
            timeout: 5000,
            timeoutMsg: 'El mensaje no apareció en 5 segundos'
        });
        await browser.waitUntil(
            async () => (await time.getText()) !== "",
            {
                timeout: 5000,
                timeoutMsg: 'El elemento apareció pero el texto sigue vacío'
            }
        );
        return time.getText();
    }
    async getMessageText(){
        const messageElement = await this.getMessage();
       
        
        return await messageElement.trim();
    }



}export default new HomePage()