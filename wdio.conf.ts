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
        './Apptest/specs/Updated_ts.ts'
    ],
    exclude: [
        // 'path/to/excluded/files'
    ],
    maxInstances: 10,
    capabilities: [{
        "appium:udid": "NTF111NG1341D0074",
        "appium:deviceName": "Falcon",
        "platformName": "Android",
        "appium:platformVersion": "11",
        "appium:automationName": "UiAutomator2",
        "appium:app": join(process.cwd(),'apps/app31012025.apk'),
        "appium:appPackage": "com.plenome.ophub",
        "appium:appWaitActivity": "views.authentication.LoginActivity"



        // "appium:udid": "emulator-5554",
        // "appium:deviceName": "emulator-5554",
        // "platformName": "Android",
        // "appium:platformVersion": "12",
        // "appium:automationName": "UiAutomator2",
        // "appium:app": join(process.cwd(),'apps/app.18112024.apk'),
        // "appium:appPackage": "com.plenome.ophub",
        // "appium:appWaitActivity": ".views.LoginActivity",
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


