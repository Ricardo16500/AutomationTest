import { Given, When, Then } from '@wdio/cucumber-framework';
import LoginPage from '../pageobjects/login.page';
import RegisterPage from '../pageobjects/register.page';
import HomePage from '../pageobjects/home.page';
import Global from '../pageobjects/global.page';


const pages = {
    login: LoginPage,
    register: RegisterPage,
    homePage: HomePage
};


Then(/^Deberia ver un mensaje en la nueva pantalla$/, async () => {
    await HomePage.waitForAppToLoad();
    
    await HomePage.getMessageText().then((messageText) => {
        expect(messageText).toBe('Hello world!');
    });
})

Then (/^No cambia de pantalla$/, async () => {
   const isStillhere = await LoginPage.getLoginButton().isDisplayed();
    expect(isStillhere).toBe(true);
 

});
Then (/^No registra el usuario$/, async () => {
    const isStillhere = await RegisterPage.getRegisterButton().isDisplayed();
     expect(isStillhere).toBe(true);
});