describe("OP Hub Login Application for Existing Patient", () => {
    let originalTimeout: number;
    beforeEach(function () {
      originalTimeout = jasmine.DEFAULT_TIMEOUT_INTERVAL;
      jasmine.DEFAULT_TIMEOUT_INTERVAL = 1000000;
    });
  
    afterEach(function () {
      jasmine.DEFAULT_TIMEOUT_INTERVAL = originalTimeout;
    });
  
    it("It Should Validate the Email and Password", async () => {
      // const Emailid = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/email"]');
      // await Emailid.click();
      // await driver.pause(2000);
  
      // await Emailid.setValue('venktrmn2114@gmail.com');
      // await driver.pause(2000);
  
      // Locate the email input field
      const emailField = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/email"]');
      // Enter an invalid email address (e.g., missing '@' symbol)
      await emailField.setValue("invalidemail.com"); // Use 'emailField', not 'email_Field'
      await driver.pause(2000);
  
      const Password = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]');
      await Password.setValue("Venkat@123");
      await driver.pause(2000);
  
      const Signin = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_login"]');
      await Signin.click();
      await driver.pause(2000);
  
      const okbutton = await $('//android.widget.Button[@resource-id="android:id/button1"]');
      await okbutton.click();
      await driver.pause(2000);
  
      // it("It Sholud inValidate the Email and Password", async () => {
  
      await emailField.clearValue();
      await driver.pause(1000);
  
      // const Email1id = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/email"]');
      // await Email1id.click();
      // await driver.pause(2000);
  
      await emailField.setValue("venktrmn2114@gmail.com");
      await driver.pause(2000);
  
      
  
      // await driver.pause(1000);
      const Password1 = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]');
      await Password1.setValue("Venkat@123");
      await driver.pause(2000);
  
      const Password_i = await $('//android.widget.CheckBox[@resource-id="com.plenome.ophub:id/chkPassword"]');
      await Password_i.click();
      await driver.pause(2000);
  
  
      const Rememberme = await $('//android.widget.CheckBox[@resource-id="com.plenome.ophub:id/chkRemPwd"]');
      await Rememberme.click();
      await driver.pause(2000);
  
      
  
      const Sign_in = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_login"]');
      await Sign_in.click();
      await driver.pause(2000);
      // await okbutton.click();
      // await driver.pause(5000);
    });
  
  
    it("Book appointment", async () => {
  
      
      
      const bookAppointmentButton = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_book_appointment"]');
      await bookAppointmentButton.click();
      await driver.pause(2000);
  
      const phone_number = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPhoneNo"]');
      await phone_number.setValue("87");
      await driver.pause(5000);
  
      const continue_be = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnContinue"]');
      await continue_be.click();
      await driver.pause(2000);
  
  
  
      // await phone_number.clearValue();
      await driver.pause(1000);
  
      const phone_number1 = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPhoneNo"]');
      await phone_number1.setValue("8778757957");
      await driver.pause(5000);
  
     const continue_b = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnContinue"]');
      await continue_b.click();
      await driver.pause(2000);
  
      const permission_allow11 = await $('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_button"]');
      await permission_allow11.click();
      await driver.pause(2000);
  
      const patientprofile_back = await $('//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgBack"]');
      await patientprofile_back.click();
      await driver.pause(2000);
  
      const Phone_number1 = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPhoneNo"]');
      await Phone_number1.setValue("3465586400");
      await driver.pause(5000);
  
      const Continue_be = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnContinue"]');
      await Continue_be.click();
      await driver.pause(2000);
  
      const dropdown_mr = await $('//android.widget.Spinner[@resource-id="com.plenome.ophub:id/spinSalutation"]');
      await dropdown_mr.click();
      await driver.pause(2000);
  
      const mrs_click = await $('//android.widget.TextView[@text="Ms"]');
      await mrs_click.click();
      await driver.pause(2000);
  
    //   const beforesubmit_button = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
    //   await beforesubmit_button.click();
    //   await driver.pause(2000);
  
    //   const name = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtName"]');
    //   await name.setValue("Jeffonia");
    //   await driver.pause(2000);
  
    //   const Age = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAge"]');
    //   await Age.setValue("23");
    //   await driver.pause(2000);
  
    //   const DOB_calender = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtDob"]');
    //   await DOB_calender.setValue("01-10-2001");
    //   await driver.pause(2000);
    //   // await DOB_calenderselect.click();
  
    //   // const DOB_calenderselect_ok= await $('//android.widget.Button[@resource-id="android:id/button1"]');
    //   // await DOB_calenderselect_ok.click();
  
    //   // const myage= await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAge"]');
    //   //await myage.setValue('23');
    //   //await driver.pause(2000);
  
    //   const dropdown = await $('//android.widget.Spinner[@resource-id="com.plenome.ophub:id/spinGender"]');
    //   await dropdown.click();
    //   await driver.pause(2000);
  
    //   const gender = await $('//android.widget.TextView[@text="Female"]');
    //   await gender.click();
    //   await driver.pause(2000);
  
    //   const submit_button1 = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
    //   await submit_button1.click();
    //   await driver.pause(2000);
  
    //   const Address_per = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPermenantAddr"]');
    //   await Address_per.setValue("Tharamani");
    //   await driver.pause(2000);
  
    //   const submit_button = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
    //   await submit_button.click();
    //   await driver.pause(2000);
  
    //   const Edit_profiel = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnEdit"]');
    //   await Edit_profiel.click();
    //   await driver.pause(2000);
  
    //   const Edit_age = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAge"]');
    //   await Edit_age.setValue("20");
    //   await driver.pause(2000);
  
    //   const Edit_submit = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
    //   await Edit_submit.click();
    //   await driver.pause(4000);
    // });

});
});

