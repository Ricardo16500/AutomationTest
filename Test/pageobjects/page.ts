import { $ } from '@wdio/globals'

export default class Page {
   /**
     * Selector del contenedor raíz de la app. 
     * En Android suele ser un FrameLayout o el decorView.
     */
    public get appRoot () {
        // Selector genérico que suele estar presente al abrir cualquier app Android
        return $('android=new UiSelector().resourceId("android:id/content")');
    }

    /**
     * Espera a que la aplicación esté cargada y visible
     */
    public async waitForAppToLoad () {
        await this.appRoot.waitForDisplayed({
            timeout: 10000,
            timeoutMsg: 'La aplicación no cargó en 10 segundos'
        });
    }

}
