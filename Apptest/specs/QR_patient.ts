import { execSync } from 'child_process';

describe("OP hub Login application", () => {
    let originalTimeout;

    beforeEach(function () {
        originalTimeout = jasmine.DEFAULT_TIMEOUT_INTERVAL;
        jasmine.DEFAULT_TIMEOUT_INTERVAL = 100000;
    });

    afterEach(function () {
        jasmine.DEFAULT_TIMEOUT_INTERVAL = originalTimeout;
    });

    it("Should Validate the Email and Password", async () => {
        const emailid = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/email"]');
        await emailid.click();
        await emailid.waitForDisplayed({ timeout: 5000 });
        await emailid.setValue('bv.abishek@gmail.com');

        const Password = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]');
        await Password.waitForDisplayed({ timeout: 5000 });
        await Password.setValue('Shek@123');

        const Signin = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_login"]');
        await Signin.click();

        const qr = await $('//android.widget.ImageView[@resource-id="com.plenome.ophub:id/appBarQR"]');
        await qr.waitForDisplayed({ timeout: 2000 });
        await qr.click();

        const qr_allow = await $('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_foreground_only_button"]');
        await qr_allow.waitForDisplayed({ timeout: 2000 });
        await qr_allow.click();


    });
});

     
       