import type { Options } from '@wdio/types'
import { join } from 'path'
 
export const config: Options.Testrunner = {
    // ====================
    // Runner Configuration
    // ====================
    autoCompileOpts: {
        autoCompile: true,
        tsNodeOpts: {
            transpileOnly: true,
            project: 'tsconfig.json'
        }
    },
    port: 4723,
    path: '/wd/hub/',
    specs: [
        './Apptest/specs/Medhub.ts'
    ],
    exclude: [
        // 'path/to/excluded/files'
    ],
    maxInstances: 10,
    capabilities: [{
        "appium:udid": "NTF111NG1341D0074",
        // "appium:udid": "192.168.0.10:37763",
        "appium:deviceName": "Falcon",
        "platformName": "Android",
        "appium:platformVersion": "11",
        "appium:automationName": "UiAutomator2",
        "appium:app": join(process.cwd(),'apps/Medhub0110.apk'),
        "appium:appPackage": "com.plenome.medhub",
        "appium:appWaitActivity": "com.plenome.medhub.view.authentication.LoginActivity"



        // "appium:udid": "emulator-5554",
        // "appium:deviceName": "emulator-5554",
        // "platformName": "Android",
        // "appium:platformVersion": "15",
        // "appium:automationName": "UiAutomator2",
        // "appium:app": join(process.cwd(),'apps/Dev_10052025.apk'),
        // "appium:appPackage": "com.plenome.ophub",
        // "appium:appWaitActivity": "views.authentication.LoginActivity"




        // "appium:udid": "f488c5ea",
        // "appium:deviceName": "POCO Pad",
        // "platformName": "Android",
        // "appium:platformVersion": "14",
        // "appium:automationName": "UiAutomator2",
        // "appium:app": join(process.cwd(),'apps/UAT04062025.apk'),
        // "appium:appPackage": "com.plenome.ophub",
        // "appium:appWaitActivity": "views.authentication.LoginActivity"
        

    }],
    logLevel: 'info',
    bail: 0,
    baseUrl: 'http://localhost',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    services: ['appium'],
    framework: 'jasmine',
    reporters: ['spec'],
    jasmineOpts: {
        defaultTimeoutInterval: 60000,
        expectationResultHandler: function(passed, assertion) {
            // do something
        }
    }
}


