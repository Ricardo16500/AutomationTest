import { Before } from '@wdio/cucumber-framework';
import LoginPage from '../../pageobjects/login.page.js';
import Page from '../../pageobjects/page.js';

const pages = {
    login: LoginPage,
    page: Page
};
Before({ name: 'Solo si no tiene tag especial', tags: 'not @noBefore'} ,async () => {
    
    
    await LoginPage.waitForAppToLoad();
    await LoginPage.clickPopUpButton();

    //await LoginPage.clickNotificationPopUpButton();
});