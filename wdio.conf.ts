import allureReporter from '@wdio/allure-reporter'
export const config: WebdriverIO.Config = {

    runner: 'local',
    tsConfigPath: './tsconfig.json',
    
    port: 4723,
    path: '/',
    logLevel: 'info',
    maxInstances: 1,
    bail: 0,
   
    waitforTimeout: 10000,
   
    connectionRetryTimeout: 120000,
    
    connectionRetryCount: 3,
   
    services: [],

    capabilities: [{
        platformName: 'Android',
        'appium:deviceName': 'Automation_test',
        'appium:platformVersion': '15',
        'appium:automationName': 'UiAutomator2',
        'appium:appActivity': 'com.sourcey.materiallogindemo.LoginActivity',
        'appium:appPackage': 'com.sourcey.materialloginexample',
        'appium:newCommandTimeout': 3600,
        'appium:noReset': false,      
        'appium:fullReset': false,     
        'appium:dontStopAppOnReset': false,
        'appium:ensureWebviewsHavePages': true,
        'appium:nativeWebScreenshot': true,
        'appium:autoGrantPermissions': true,

    }],

  
    

   specs: [
    './Test/features/login.feature',
    './Test/features/login_failed.feature',
     './Test/features/signInSuccess.feature',
     './Test/features/signInFailed.feature'
   ],

    framework: 'cucumber',
    
 reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
            useCucumberStepReporter: true 
        }]
    ],
    
   
    afterStep: async function (step, scenario, result, context) {
       
        
        const screenshot = await browser.takeScreenshot();
        
       
        allureReporter.addAttachment('Captura de pantalla', Buffer.from(screenshot, 'base64'), 'image/png');
    
    },

   cucumberOpts: {
    require: ['./Test/steps/**/*.ts'],
    backtrace: true, 

},
before: async function () {
    console.log("Ejecutando antes de todos los tests")
}
   
}
