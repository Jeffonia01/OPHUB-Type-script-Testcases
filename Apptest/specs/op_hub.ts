import { actions } from "webdriverio/build/commands/browser";

describe("OP hub Login application", () => {
    var originalTimeout: number;
  
    beforeEach(function () {
      originalTimeout = jasmine.DEFAULT_TIMEOUT_INTERVAL;
      jasmine.DEFAULT_TIMEOUT_INTERVAL = 100000;
    });
  
    afterEach(function () {
      jasmine.DEFAULT_TIMEOUT_INTERVAL = originalTimeout;
    });
  
    it("It Sholud Validate the Email and Password", async () => {

        const Emailid = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/email"]');
        await Emailid.click();
        await driver.pause(2000);

        await Emailid.setValue('venktrmn2114@gmail.com');
        await driver.pause(2000);

        const Password = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]');
        await Password.setValue('Venkat@123');
        await driver.pause(5000);

        const Password_i = await $('//android.widget.CheckBox[@resource-id="com.plenome.ophub:id/chkPassword"]');
        await Password_i.click();
        await driver.pause(2000);

        const Rememberme = await $('//android.widget.CheckBox[@resource-id="com.plenome.ophub:id/chkRemPwd"]');
        await Rememberme.click();
        await driver.pause(2000);

        const Signin = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_login"]');
        await Signin.click();
        await driver.pause(5000);

        // const Age = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAge"]');
        // await Age.click();
        // await driver.pause(2000);

        // await Age.setValue('venktrmn2114@gmail.com');
        // await driver.pause(2000);

        const bookappointment = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_book_appointment"]');
        await bookappointment.click();
        await driver.pause(2000);

        const phone_number = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPatientId"]');
        await phone_number.setValue('8731717123'); 
        await driver.pause(5000);

        const continue_b = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnContinue"]');
        await continue_b.click();
        await driver.pause(2000);

        const dropdown_mr = await $('//android.widget.Spinner[@resource-id="com.plenome.ophub:id/spinSalutation"]');
        await dropdown_mr.click();
        await driver.pause(2000);

        const mrs_click = await $('//android.widget.TextView[@text="Ms"]');
        await mrs_click.click();
        await driver.pause(2000);

        const name = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtName"]');
        await name.setValue('Jeffonia');
        await driver.pause(2000);

        const Age = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAge"]');
        await Age.click();
        await Age.setValue('23');
        await driver.pause(2000);



       // const myage= await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAge"]');
        //await myage.setValue('23');
        //await driver.pause(2000);
 
        const dropdown = await $('//android.widget.Spinner[@resource-id="com.plenome.ophub:id/spinGender"]');
        await dropdown.click();
        await driver.pause(2000);

        const gender = await $('//android.widget.TextView[@text="Female"]');
        await gender.click();
        await driver.pause(2000);

        const submit_button = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
        await submit_button .click();
        await driver.pause(2000);

        const doctorselect = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSelDoctor"]');
        await doctorselect .click();
        await driver.pause(2000);

        const schedule = await $('(//android.widget.LinearLayout[@resource-id="com.plenome.ophub:id/baseView"]/android.widget.FrameLayout[2]/android.widget.LinearLayout/android.widget.FrameLayout[1]');
        await schedule .click();
        await driver.pause(2000);

        // const Thursday = await $('//android.widget.LinearLayout[@resource-id="com.plenome.ophub:id/baseView"]/android.widget.FrameLayout[2]/android.widget.LinearLayout/android.widget.FrameLayout[2]');
        // await Thursday .click();
        // await driver.pause(2000);


        const Time = await $('//android.widget.TextView[@text="14:39:00 - 19:10:00"]"]');
        await Time .click();
        await driver.pause(2000);

        // const Time_slot = await $('//android.widget.TextView[@text="14:39:00 - 19:10:00"]');
        // await Time_slot .click();
        // await driver.pause(2000);

        const confirm_slot = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnConfirm"]');
        await confirm_slot .click();
        await driver.pause(2000);

       
        
        const dragElement = await $('/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/androidx.drawerlayout.widget.DrawerLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.RelativeLayout/android.widget.ScrollView/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.RelativeLayout[3]');
 
        // Get the coordinates of the element (if needed, but the element can be used directly)
        const location = await dragElement.getLocation();
   
        // Perform the scroll action using touchAction
        await driver.touchAction([
            { action: 'press', x: location.x, y: location.y },  // Press at the coordinates of the element
            { action: 'moveTo', x: location.x, y: location.y - 500 }, // Move down by 500 pixels
            'release'  // Release the touch action
        ]);
 
    });

});



    