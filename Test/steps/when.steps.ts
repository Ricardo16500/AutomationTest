import { Given, When, Then } from '@wdio/cucumber-framework';
import LoginPage from '../pageobjects/login.page';
import RegisterPage from '../pageobjects/register.page';
import HomePage from '../pageobjects/home.page';


const pages = {
    login: LoginPage,
    register: RegisterPage,
    homePage: HomePage
};



When(/^Presiono el botón de login$/, async () => {
    await LoginPage.getLoginButton().click();
});

When (/^Presiono el botón de registro$/, async () => {
    await LoginPage.clickRegisterButton();
});

