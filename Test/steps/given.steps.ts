import { Given, When, Then } from '@wdio/cucumber-framework';
import LoginPage from '../pageobjects/login.page';
import RegisterPage from '../pageobjects/register.page';
import GlobalPage from '../pageobjects/global.page';

const pages = {
    login: LoginPage,
    register: RegisterPage,
    globalPage: GlobalPage
};

Given (/^Presiono el boton de registro$/, async () => {
    await LoginPage.clickRegisterButton();
});

Given(/^Ingreso el texto: "([^"]*)" en el campo: "([^"]*)"$/, async (text, inputType) => {
    GlobalPage.waitForAppToLoad();
    await GlobalPage.setLoginData(text, inputType);
});


Given (/^Presiono el boton de nuevo registro$/, async () => {
    await RegisterPage.clickSingInButton();
});
