describe("OP Hub Login Application for Existing Patient", () => {
  var originalTimeout: number;

  beforeEach(function () {
    originalTimeout = jasmine.DEFAULT_TIMEOUT_INTERVAL;
    jasmine.DEFAULT_TIMEOUT_INTERVAL = 100000;
  });

  afterEach(function () {
    jasmine.DEFAULT_TIMEOUT_INTERVAL = originalTimeout;
  });

  //
  it("It Should Validate the Email and Password and Sign In", async () => {
    await driver.pause(10000);

    const permission= await $('//android.widget.Button[@resource-id="android:id/button1"]');
    await permission.click();
    await driver.pause(5000);

    // Enter an invalid email address
    await (await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/email"]')).setValue("invalidemail.com");
    await driver.pause(2000);

    // Enter the password
    await (await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]')).setValue("Venkat@123");
    await driver.pause(2000);

    // Locate and click the Sign In button
    await (await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_login"]')).click();
    await driver.pause(5000);

    // Retrieve the error message related to email validation
    // const error_message_Email = await (await $('//android.widget.TextView[@resource-id="android:id/message"]')).getText();
    // if (error_message_Email === "Enter correct username and password") {
    //   await driver.pause(2000);
      // await (await $('//android.widget.Button[@resource-id="android:id/button1"]')).click();
      // await driver.pause(5000);

      // Correct the email if an error is detected
      await (
        await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/email"]')).setValue("venktrmn2114@gmail.com");
    //   console.log(
    //     "Setting email to venktrmn2114@gmail.com based on Error text"
    //   );
    //   await driver.pause(2000);
    // // } else {
    //   console.log("No error message detected for email. Proceeding...");
    // }

    await (
      await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]')).setValue("Venkat@123");
    await driver.pause(2000);
    // Locate and click the Sign In button
    await (
      await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_login"]')).click();
    await driver.pause(5000);
  });

  // it("Forgot password", async () => {

  //     const forgot_pas = await $('//android.widget.TextView[@resource-id="com.plenome.ophub:id/forgot_password"]');
  //     await forgot_pas.click();
  //     await driver.pause(2000);

  //     const forget_email= await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtEmail"]');
  //     await forget_email.setValue('venktrmn2114@gmail.com');
  //     await driver.pause(5000);

  //     const forgnxt= await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnNext"]');
  //     await forgnxt.click();
  //     await driver.pause(2000);

  //     const reenter_email= await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/email"]');
  //     await reenter_email.click();
  //     await reenter_email.setValue('venktrmn2114@gmail.com');
  //     await driver.pause(2000);

  //     const reenter_password= await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]');
  //     await reenter_password.click();
  //     await driver.pause(60000);

  //     const sign_in= await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_login"]');
  //     await sign_in.click();
  //     await driver.pause(5000);

  //     // it("Forgot password", async () => {

  //     //   const forgot_pas = await $('//android.widget.TextView[@resource-id="com.plenome.ophub:id/forgot_password"]');
  //     //   await forgot_pas.click();
  //     //   await driver.pause(2000);

  //     //   const forget_email= await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtEmail"]');
  //     //   await forget_email.click();
  //     //   await driver.pause(2000);

  //     //   // const forget_email = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]');
  //     //   await forget_email.setValue('venktrmn2114@gmail.com');
  //     //   await driver.pause(5000);

  //     //   const forgnxt= await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnNext"]');
  //     //   await forgnxt.click();
  //     //   await driver.pause(2000);

  //     //  const emailField1 = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/email"]');
  //     //  await emailField1.click();
  //     //  await driver.pause(2000);

  //     //  await emailField1.setValue('venktrmn2114@gmail.com');
  //     //  await driver.pause(2000);

  //     //   const Password_j = await $('//android.widget.CheckBox[@resource-id="com.plenome.ophub:id/chkPassword"]');
  //     //   await Password_j.click();
  //     //   await driver.pause(90000);

  //     //   // const Password11 = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]');
  //     //   // await Password11.setValue('Venkat@123');
  //     //   // await driver.pause(5000);

  //     //   const okbutton1 = await $('//android.widget.Button[@resource-id="android:id/button1"]');
  //     //   await okbutton1.click();
  //     //   await driver.pause(5000);

  //     //   const Enternewpassword = await $('//android.widget.CheckBox[@resource-id="com.plenome.ophub:id/chkPassword"]');
  //     //   await Enternewpassword.click();
  //     //   await driver.pause(90000);

  //     //   await Enternewpassword.setValue('Plenome');
  //     //  await driver.pause(2000);

  //     // const Sign_in = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_login"]');
  //     // await Sign_in.click();
  //     // await driver.pause(2000);
  //     // // await okbutton.click();
  //     // // await driver.pause(5000);
  //   // });

  it("Book appointment", async () => {
    // const qrtouch = await $('//android.widget.ImageView[@resource-id="com.plenome.ophub:id/appBarQR"]');
    // await qrtouch.click();
    // await driver.pause(2000);

    // const allow_pic = await $('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_foreground_only_button"]');
    // await allow_pic.click();
    // await driver.pause(2000);

    // const again_allow = await $('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_button"]');
    // await  again_allow.click();
    // await driver.pause(2000);

    // const back = await $('//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgBack"]');
    // await back.click();
    // await driver.pause(2000);

    const bookAppointmentButton = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_book_appointment"]'
    );
    await bookAppointmentButton.click();
    await driver.pause(2000);
  });

  it("It Should Validate the phone number", async () => {
    
    const empty_number = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnContinue"]'
    );
    await empty_number.click();
    await driver.pause(2000);

    const mob_number = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPhoneNo"]'
    );
    await mob_number.click();
    await mob_number.setValue("877");
    await driver.pause(2000);

    const continue_button1 = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnContinue"]'
    );
    await continue_button1.click();
    await driver.pause(2000);

    const Existing_number = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPhoneNo"]');
    await Existing_number.click();
    await Existing_number.setValue("8778757957");
    await driver.pause(2000);

    const continue_button12 = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnContinue"]'
    );
    await continue_button12.click();
    await driver.pause(2000);

    const Existing_allow = await $(
      '//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_button"]'
    );
    await Existing_allow.click();
    await driver.pause(2000);

    const back_button = await $(
      '//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgBack"]'
    );
    await back_button.click();
    await driver.pause(2000);

    const correct_number = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPhoneNo"]'
    );
    await correct_number.click();
    await correct_number.setValue("6756575647");
    await driver.pause(2000);

    const continue_button11 = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnContinue"]'
    );
    await continue_button11.click();
    await driver.pause(2000);
  });

  it("validating the new patient profile", async () => {
    const dropdown_mr = await $('//android.widget.Spinner[@resource-id="com.plenome.ophub:id/spinSalutation"]');
    await dropdown_mr.click();
    await driver.pause(2000);

    const mrs_click = await $('//android.widget.TextView[@text="Mr"]');
    await mrs_click.click();
    await driver.pause(2000);

    const beforesubmit_button = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
    await beforesubmit_button.click();
    await driver.pause(2000);

    const name = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtName"]');
    await name.setValue("Udhay");
    await driver.pause(2000);

    const Age = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAge"]');
    await Age.setValue("27");
    await driver.pause(2000);

    const DOB_calender = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtDob"]');
    await DOB_calender.setValue("01-10-2001");
    await driver.pause(2000);
    // await DOB_calenderselect.click();

    // const DOB_calenderselect_ok= await $('//android.widget.Button[@resource-id="android:id/button1"]');
    // await DOB_calenderselect_ok.click();

    // const myage= await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAge"]');
    //await myage.setValue('23');
    //await driver.pause(2000);

    const dropdown = await $('//android.widget.Spinner[@resource-id="com.plenome.ophub:id/spinGender"]');
    await dropdown.click();
    await driver.pause(2000);

    const gender = await $('//android.widget.TextView[@text="Female"]');
    await gender.click();
    await driver.pause(2000);

    const submit_button1 = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
    await submit_button1.click();
    await driver.pause(2000);

    const Address_per = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPermenantAddr"]');
    await Address_per.setValue("Tharamani");
    await driver.pause(2000);

    const submit_button = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
    await submit_button.click();
    await driver.pause(2000);

    const Edit_profiel = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnEdit"]');
    await Edit_profiel.click();
    await driver.pause(2000);

    const Edit_age = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAge"]');
    await Edit_age.setValue("20");
    await driver.pause(2000);

    const Edit_submit = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
    await Edit_submit.click();
    await driver.pause(4000);
  });

  it("select doctor", async () => {
    // const permission_allow1 = await $('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_button"]');
    // await permission_allow1.click();
    // await driver.pause(2000);

    const Select_Docter1 = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSelDoctor"]'
    );
    await Select_Docter1.click();
    await driver.pause(2000);

    await driver.pause(10000);
    await (
      await $(
        '//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgFilter"]'
      )
    ).click();
    await driver.pause(5000);

    await (
      await $(
        '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtSelDate"]'
      )
    ).click();
    await driver.pause(5000);
    await (
      await $('//android.widget.Button[@resource-id="android:id/button1"]')
    ).click();
    await driver.pause(5000);
    await (await $('//android.widget.TextView[@text="Select Gender"]')).click();
    await driver.pause(5000);
    await (await $('//android.widget.TextView[@text="Others"]')).click();
    await driver.pause(5000);
    await (
      await $(
        '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]'
      )
    ).click();
    await driver.pause(5000);

    // Retrieve the error message related to email validation
    const error_message_records = await (
      await $(
        '//android.widget.TextView[@resource-id="com.plenome.ophub:id/txtNoData"]'
      )
    ).getText();
    if (error_message_records === "Looks like user do not have any records") {
      await (
        await $(
          '//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgFilter"]'
        )
      ).click();
      await driver.pause(5000);

      await (
        await $(
          '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtSelDate"]'
        )
      ).click();
      await driver.pause(5000);
      await (
        await $('//android.widget.Button[@resource-id="android:id/button1"]')
      ).click();
      await driver.pause(5000);
      await (
        await $('//android.widget.TextView[@text="Select Gender"]')
      ).click();
      await driver.pause(5000);
      await (await $('//android.widget.TextView[@text="Male"]')).click();
      await driver.pause(5000);
      await (
        await $(
          '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]'
        )
      ).click();
      await driver.pause(5000);
    } else {
      console.log("No error message detected for doctor. Proceeding...");
    }

    const filter_doctor = await $(
      '//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgFilter"]'
    );
    await filter_doctor.click();
    await driver.pause(2000);

    const filter_specialitydropdown = await $(
      '//android.view.View[@resource-id="com.plenome.ophub:id/viewSpeciality"]'
    );
    await filter_specialitydropdown.click();
    await driver.pause(2000);

    const filter_specialitycardio = await $(
      '(//android.widget.TextView[@text="Cardiologyist"])[1]'
    );
    await filter_specialitycardio.click();
    await driver.pause(2000);

    const filter_specialitysubmit = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]'
    );
    await filter_specialitysubmit.click();
    await driver.pause(2000);

    const Doc_desingaraja = await $(
      '(//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"])[1]'
    );
    await Doc_desingaraja.click();
    await driver.pause(2000);
  });

  it("validating by booking sunday slot", async () => {
    await driver.pause(10000);
    // clicking the sunday date
    await (
      await $(
        '//android.widget.TextView[@resource-id="com.plenome.ophub:id/tvDay" and @text="28"]'
      )
    ).click();
    await driver.pause(2000);

    // confirm slot
    await (
      await $(
        '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnConfirm"]'
      )
    ).click();
    await driver.pause(2000);

    // Retrieve the error message related to email validation
    const error_message_slot = await (
      await $(
        '//android.widget.TextView[@resource-id="com.plenome.ophub:id/txtNoSlot"]'
      )
    ).getText();
    if (error_message_slot === "No slots available!") {
      // Correct the email if an error is detected
      await (
        await $(
          '//android.widget.TextView[@resource-id="com.plenome.ophub:id/tvDay" and @text="26"]'
        )
      ).click();
      console.log("Setting date based on Error text");
      await driver.pause(2000);
    } else {
      console.log("No error message detected for selected date. Proceeding...");
    }

    const beforeconfirmslot = await $(
      '//android.widget.TextView[@text="10:00:00 - 11:00:00"]'
    );
    await beforeconfirmslot.click();
    await driver.pause(4000);

    const confirmslot = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnConfirm"]'
    );
    await confirmslot.click();
    await driver.pause(4000);

    /// Wait for the elements to be present
    await browser.pause(1000);

    const startElement22 = await $(
      '//android.widget.LinearLayout[@resource-id="com.plenome.ophub:id/linearApptInfo"]/android.widget.RelativeLayout[3]'
    );
    const startLocation22 = await startElement22.getLocation();

    // Locate the ending element (e.g., the element at the end of the swipe)
    const endElement22 = await $(
      '//android.widget.TextView[@resource-id="com.plenome.ophub:id/appt"]'
    );
    const endLocation22 = await endElement22.getLocation();
    // Log coordinates for debugging
    console.log("Start Location22:", startLocation22);
    console.log("End Location22:", endLocation22);

    // Perform swipe gesture
    await browser.performActions([
      {
        type: "pointer",
        id: "finger1",
        parameters: { pointerType: "touch" },
        actions: [
          {
            type: "pointerMove",
            duration: 0,
            x: startLocation22.x,
            y: startLocation22.y,
          },
          { type: "pointerDown", button: 0 },
          { type: "pause", duration: 500 },
          {
            type: "pointerMove",
            duration: 1000,
            x: endLocation22.x,
            y: endLocation22.y,
          },
          { type: "pointerUp", button: 0 },
        ],
      },
    ]);
    // });
    await browser.releaseActions();

    // Pause to allow the swipe to take effect
    await driver.pause(3000);
  });

  it("Confirm Appointment", async () => {

    await driver.pause(2000);

    // const Error_occured = await $(
    //   '//android.widget.Button[@resource-id="android:id/button1"]'
    // );
    // await Error_occured .click();
    // await driver.pause(4000);


   
    const confirm_appoinment = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnConfirmAppt"]'
    );
    await confirm_appoinment.click();
    await driver.pause(4000);

    const Tokencancel = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/cancel_button"]'
    );
    await Tokencancel.click();
    await driver.pause(2000);

    const edit_payment = await $(
      '//android.widget.TextView[@resource-id="com.plenome.ophub:id/txtEdit"]'
    );
    await edit_payment.click();
    await driver.pause(2000);

    const discount_rate = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtDiscountRate"]'
    );
    await discount_rate.setValue("100");
    await driver.pause(2000);

    const Additional_charges = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAdditCharges"]'
    );
    await Additional_charges.setValue("10");
    await driver.pause(2000);

    const submit_button = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]'
    );
    await submit_button.click();
    await driver.pause(2000);

    const start_consultation = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnStartConsultation"]'
    );
    await start_consultation.click();
    await driver.pause(2000);
  });

  it("It Should Validate the end consultation", async () => {
    await driver.pause(10000);
    // Click on end consultation
    await (
      await $(
        '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnCloseConsultation"]'
      )
    ).click();
    await driver.pause(2000);

    // Retrieve the error message related to End consultation
    const error_message_Endconsultaion = await (
      await $('//android.widget.TextView[@resource-id="android:id/message"]')
    ).getText();
    if (error_message_Endconsultaion === "Please complete payment process!") {
      await driver.pause(2000);
      await (
        await $('//android.widget.Button[@resource-id="android:id/button1"]')
      ).click();
      await driver.pause(5000);

      // Correct if it after end consultation
      await (
        await $(
          '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnMakePayment"]'
        )
      ).click();
      console.log("Setting payment based on Error text");
      await driver.pause(2000);
      // Locate and click cash
      await (
        await $(
          '//android.widget.TextView[@resource-id="android:id/text1" and @text="Cash"]'
        )
      ).click();
      await driver.pause(5000);
    } else {
      console.log(
        "No error message detected for end consultaion. Proceeding..."
      );
    }
  });
  it("case sheet", async () => {
    const case_sheet = await $(
      '//android.widget.LinearLayout[@content-desc="Case Sheet"]'
    );
    await case_sheet.click();
    await driver.pause(2000);

    const vital_temp = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/temperature"]'
    );
    await vital_temp.setValue("102");
    await driver.pause(2000);

    const vital_pulse = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/pulse"]'
    );
    await vital_pulse.setValue("68");
    await driver.pause(2000);

    const bloodpressure = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/blood_pressure"]'
    );
    await bloodpressure.setValue("80");
    await driver.pause(2000);

    const weight = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/weight"]'
    );
    await weight.setValue("60");
    await driver.pause(2000);

    const vital_height = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/height_measure"]'
    );
    await vital_height.setValue("172"); //Manual Entry
    await driver.pause(2000);

    const sp_02 = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/spo"]'
    );
    await sp_02.setValue("172");
    await driver.pause(2000);

    const complaint_type = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/complaint_name"]'
    );
    await complaint_type.click();
    await complaint_type.setValue("headache");
    await driver.pause(2000);

    const complaint_typeselect = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/complaint_name"]'
    );
    await complaint_typeselect.click();
    await driver.pause(2000);

    await browser.pause(1000);

    const startElement4 = await $('//android.widget.TextView[@text="Remarks"]');
    const startLocation4 = await startElement4.getLocation();

    // Locate the ending element (e.g., the element at the end of the swipe)
    const endElement4 = await $(
      '//android.widget.TextView[@text="Blood pressure"]'
    );
    const endLocation4 = await endElement4.getLocation();
    // Log coordinates for debugging
    console.log("Start Location:", startLocation4);
    console.log("End Location:", endLocation4);

    // Perform swipe gesture
    await browser.performActions([
      {
        type: "pointer",
        id: "finger1",
        parameters: { pointerType: "touch" },
        actions: [
          {
            type: "pointerMove",
            duration: 0,
            x: startLocation4.x,
            y: startLocation4.y,
          },
          { type: "pointerDown", button: 0 },
          { type: "pause", duration: 500 },
          {
            type: "pointerMove",
            duration: 1000,
            x: endLocation4.x,
            y: endLocation4.y,
          },
          { type: "pointerUp", button: 0 },
        ],
      },
    ]);

    await browser.releaseActions();

    // Pause to allow the swipe to take effect
    await driver.pause(1000);
  });
  it("Duration", async () => {
    const duration_days = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/chief_day"]'
    );
    await duration_days.setValue("4"); //Manual Entry
    await driver.pause(2000);

    const duration_dropdown11 = await $(
      '//android.widget.Spinner[@resource-id="com.plenome.ophub:id/chief_date"]'
    );
    await duration_dropdown11.click();
    await driver.pause(2000);

    const duration_dropdownselect = await $(
      '//android.widget.CheckedTextView[@resource-id="android:id/text1"]'
    );
    await duration_dropdownselect.click();
    await driver.pause(2000);

    const remarks = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/complaint_remarks"]'
    );
    await remarks.click();
    await remarks.setValue("For past 4 days");
    await driver.pause(2000);

    const past_treatment_history = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edt_past_treatment"]'
    );
    await past_treatment_history.click();
    await past_treatment_history.setValue("I have the cold for past 5 days");
    await driver.pause(2000);

    const treatment_advice = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edt_treatment_advice"]'
    );
    await treatment_advice.click();
    await treatment_advice.setValue("Drink plenty of water");
    await driver.pause(2000);

    const startElement7 = await $(
      '(//android.widget.TextView[@text="Treatment Advice"])[2]'
    );
    const startLocation7 = await startElement7.getLocation();

    // Locate the ending element (e.g., the element at the end of the swipe)
    const endElement7 = await $('//android.widget.TextView[@text="Remarks"]');
    const endLocation7 = await endElement7.getLocation();
    // Log coordinates for debugging
    console.log("Start Location:", startLocation7);
    console.log("End Location:", endLocation7);

    // Perform swipe gesture
    await browser.performActions([
      {
        type: "pointer",
        id: "finger1",
        parameters: { pointerType: "touch" },
        actions: [
          {
            type: "pointerMove",
            duration: 0,
            x: startLocation7.x,
            y: startLocation7.y,
          },
          { type: "pointerDown", button: 0 },
          { type: "pause", duration: 500 },
          {
            type: "pointerMove",
            duration: 1000,
            x: endLocation7.x,
            y: endLocation7.y,
          },
          { type: "pointerUp", button: 0 },
        ],
      },
    ]);
    await browser.releaseActions();
  });
  it("diagnosis", async () => {
    const add_new = await $('//android.widget.TextView[@resource-id="com.plenome.ophub:id/add_new_diagnosis"]'
    );
    await add_new.click();
    await driver.pause(2000);

    const test_categories = await $(
      '//android.widget.EditText[@text="Test Categories"]'
    );
    await test_categories.click();
    await test_categories.setValue("blood test");
    await driver.pause(2000);

    const sub_categories = await $(
      '//android.widget.EditText[@text="Sub Categories"]'
    );
    await sub_categories.click();
    await sub_categories.setValue("sub categories");
    await driver.pause(2000);

    const lab_txt1 = await $(
      '//android.widget.EditText[@text="Enter laboratory"]'
    );
    await lab_txt1.click();
    await lab_txt1.setValue("local lab");
    await driver.pause(2000);

    const diagnosis_remarks1 = await $(
      '//android.widget.EditText[@text="Diagnosis Remarks"]'
    );
    await diagnosis_remarks1.click();
    await diagnosis_remarks1.setValue("diagnosis rem");
    await driver.pause(2000);

    // const add_new1 = await $('//android.widget.TextView[@resource-id="com.plenome.ophub:id/add_new_diagnosis"]');
    // await add_new1 .click();
    // await driver.pause(2000);

    // const lab_txt2= await $('(//android.widget.EditText[@text="Enter laboratory"])[2]');
    // await lab_txt2.click();
    // await lab_txt2.setValue("local lab 2");
    // await driver.pause(2000);

    // const diagnosis_remarks2= await $('(//android.widget.EditText[@text="Diagnosis Remarks"])[2]');
    // await diagnosis_remarks2.click();
    // await diagnosis_remarks2.setValue("remarks");
    // await driver.pause(2000);

    // const delete_button1 = await $('//android.widget.LinearLayout[@resource-id="com.plenome.ophub:id/diagnosis_spinner"]/android.widget.LinearLayout[1]/android.widget.ImageView');
    // await delete_button1.click();
    // await driver.pause(2000);

    const startElement7 = await $(
      '//android.widget.TextView[@resource-id="com.plenome.ophub:id/dietplan"]'
    );
    const startLocation7 = await startElement7.getLocation();

    // Locate the ending element (e.g., the element at the end of the swipe)
    const endElement7 = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edt_treatment_advice"]'
    );
    const endLocation7 = await endElement7.getLocation();
    // Log coordinates for debugging
    console.log("Start Location:", startLocation7);
    console.log("End Location:", endLocation7);

    // Perform swipe gesture
    await browser.performActions([
      {
        type: "pointer",
        id: "finger1",
        parameters: { pointerType: "touch" },
        actions: [
          {
            type: "pointerMove",
            duration: 0,
            x: startLocation7.x,
            y: startLocation7.y,
          },
          { type: "pointerDown", button: 0 },
          { type: "pause", duration: 500 },
          {
            type: "pointerMove",
            duration: 1000,
            x: endLocation7.x,
            y: endLocation7.y,
          },
          { type: "pointerUp", button: 0 },
        ],
      },
    ]);

    await browser.releaseActions();
  });
  it("Deit plan", async () => {
    const deit_plan = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edt_diet_plan"]');
    await deit_plan.click();
    await deit_plan.setValue("Eat rich protien fruits and vegetables");
    await driver.pause(2000);

    const addnew_medication = await $('//android.widget.TextView[@resource-id="com.plenome.ophub:id/add_new_medication"]');
    await addnew_medication.click();
    await driver.pause(2000);

    const Medication_name = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/tvMedicineName"]');
    await Medication_name.click();
    await Medication_name.setValue("paracetomol");
    await driver.pause(2000);

    const dosage_medication = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/tvDosage"]');
    await dosage_medication.click();
    await dosage_medication.setValue("2");
    await driver.pause(2000);

    const Frequency = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/tvFrequency"]');
    await Frequency.click();
    await Frequency.setValue("1-0-0");
    await driver.pause(2000);

    const timing_medication = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/tvTiming"]');
    await timing_medication.click();
    await timing_medication.setValue("10pm");
    await driver.pause(2000);

    const duration_medication = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/tvDuration"]');
    await duration_medication.click();
    await duration_medication.setValue("after meal");
    await driver.pause(2000);

    const quantity_medication = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/tvQuantity"]');
    await quantity_medication.click();
    await quantity_medication.setValue("3");
    await driver.pause(2000);

    const remarks_medication = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/tvRemarks"]');
    await remarks_medication.click();
    await remarks_medication.setValue("Eat medicine thrice a day");
    await driver.pause(2000);

    const startElement7 = await $('//android.widget.TextView[@resource-id="com.plenome.ophub:id/follow_up"]');
    const startLocation7 = await startElement7.getLocation();

    // Locate the ending element (e.g., the element at the end of the swipe)
    const endElement7 = await $('//android.widget.TextView[@text="Quantity"]');
    const endLocation7 = await endElement7.getLocation();
    // Log coordinates for debugging
    console.log("Start Location:", startLocation7);
    console.log("End Location:", endLocation7);

    // Perform swipe gesture
    await browser.performActions([
      {
        type: "pointer",
        id: "finger1",
        parameters: { pointerType: "touch" },
        actions: [
          {
            type: "pointerMove",
            duration: 0,
            x: startLocation7.x,
            y: startLocation7.y,
          },
          { type: "pointerDown", button: 0 },
          { type: "pause", duration: 500 },
          {
            type: "pointerMove",
            duration: 1000,
            x: endLocation7.x,
            y: endLocation7.y,
          },
          { type: "pointerUp", button: 0 },
        ],
      },
    ]);

    await browser.releaseActions();
    await driver.pause(3000);
  });

  it("follow up", async () => {
    const followup_count = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/follow_days"]'
    );
    await followup_count.click();
    await followup_count.setValue("2");
    await driver.pause(2000);

    const followup_countdropdown = await $(
      '//android.widget.Spinner[@resource-id="com.plenome.ophub:id/follow_week"]'
    );
    await followup_countdropdown.click();
    await driver.pause(2000);

    const followup_dropdwonselect = await $(
      '//android.widget.CheckedTextView[@resource-id="android:id/text1"]'
    );
    await followup_dropdwonselect.click();
    await driver.pause(2000);

    const followup_date = await $(
      '//android.widget.TextView[@resource-id="com.plenome.ophub:id/follow_up_date"]'
    );
    await followup_date.click();
    await driver.pause(2000);

    const followup_dateok = await $(
      '//android.widget.Button[@resource-id="android:id/button1"]'
    );
    await followup_dateok.click();
    await driver.pause(2000);

    const followup_remarks = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/follow_up_remarks"]'
    );
    await followup_remarks.click();
    await followup_remarks.setValue("followup remarks");
    await driver.pause(2000);

    const followup_submit = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/save_data"]'
    );
    await followup_submit.click();
    await driver.pause(2000);

    const submit_yes = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnYes"]');
    await submit_yes.click();
    await driver.pause(2000);
  });

  it("Preview verification", async () => {

    await driver.pause(5000);
    const startElement8 = await $(
      '//android.widget.LinearLayout[@resource-id="com.plenome.ophub:id/linearDiagnosis"]'
    );
    const startLocation8 = await startElement8.getLocation();

    // Locate the ending element (e.g., the element at the end of the swipe)
    const endElement8 = await $(
      '//android.widget.LinearLayout[@resource-id="com.plenome.ophub:id/linearVitals"]'
    );
    const endLocation8 = await endElement8.getLocation();
    // Log coordinates for debugging
    console.log("Start Location:", startLocation8);
    console.log("End Location:", endLocation8);

    // Perform swipe gesture
    await browser.performActions([
      {
        type: "pointer",
        id: "finger1",
        parameters: { pointerType: "touch" },
        actions: [
          {
            type: "pointerMove",
            duration: 0,
            x: startLocation8.x,
            y: startLocation8.y,
          },
          { type: "pointerDown", button: 0 },
          { type: "pause", duration: 500 },
          {
            type: "pointerMove",
            duration: 1000,
            x: endLocation8.x,
            y: endLocation8.y,
          },
          { type: "pointerUp", button: 0 },
        ],
      },
    ]);

    const preview_submit = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]'
    );
    await preview_submit.click();
    await driver.pause(2000);

    const close_consultation = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnYes"]'
    );
    await close_consultation.click();
    await driver.pause(2000);
  });

  it("link abha", async () => {

    await driver.pause(3000);
    const link_now = await $(
      '//android.widget.TextView[@resource-id="com.plenome.ophub:id/txtLinkNow"]'
    );
    await link_now.click();
    await driver.pause(2000);

    const link_Mobile = await $(
      '//android.widget.RelativeLayout[@resource-id="com.plenome.ophub:id/relMobileNo"]'
    );
    await link_Mobile.click();
    await driver.pause(4000);

    const Mobile_numb = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtMobileNo"]'
    );

    // // Ensure the element is visible and interactable
    // await Mobile_numb.waitForDisplayed({ timeout: 5000 }); // Wait for up to 5 seconds

    // // Focus on the field (optional, useful for fields with focus-based interactions)
    // await Mobile_numb.click();

    // // Clear the current value
    // await Mobile_numb.clearValue();

    // // Wait briefly to allow the field to clear properly
    // await driver.pause(1000);

    // // Set the new value
    await Mobile_numb.setValue("8778757957");

    // // Verify the new value (optional, for validation)
    // const enteredValue = await Mobile_numb.getText();
    // if (enteredValue !== "8778757957") {
    //     throw new Error(`Failed to set the mobile number. Current value: ${enteredValue}`);
    // }

    // // Pause to let the UI process the input (if needed)
    await driver.pause(1000);

    const agree_terms = await $(
      '//android.widget.CheckBox[@resource-id="com.plenome.ophub:id/chk"]'
    );
    await agree_terms.click();
    await driver.pause(2000);

    const Next_terms = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_next"]'
    );
    await Next_terms.click();
    await driver.pause(2000);

    const click_otp = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/pinview"]'
    );
    await click_otp.click();
    await driver.pause(40000);

    const verify_otp = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_verify"]'
    );
    await verify_otp.click();
    await driver.pause(2000);

    const select_jeffo_24 = await $(
      '//android.widget.TextView[@resource-id="com.plenome.ophub:id/card_title" and @text="Jeffonia"]'
    );
    await select_jeffo_24.click();
    await driver.pause(3000);

    // const createnew_abha= await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_create_abha_addr"]');
    // await createnew_abha.click();
    // await driver.pause(2000);

    // const abha_fullname= await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtName"]');
    // await abha_fullname.click();
    // await abha_fullname.setValue("Jeffo");
    // await driver.pause(2000);

    // const abha_DOB= await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtDob"]');
    // await abha_DOB.setValue("01-10-2001");
    // await abha_DOB.click();
    // await driver.pause(2000);

    // const pin_code= await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPincode"]');
    // await pin_code.click();
    // await pin_code.setValue("632009");
    // await driver.pause(2000);

    // const agrree_terms= await $('//android.widget.CheckBox[@resource-id="com.plenome.ophub:id/chk"]');
    // await agrree_terms.click();
    // await driver.pause(2000);

    // const verify_button= await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_verify"]');
    // await verify_button.click();
    // await driver.pause(2000);

    // const ABHA_address= await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtName"]');
    // await ABHA_address.click();
    // await ABHA_address.setValue("Jeff_2001");
    // await driver.pause(2000);

    // const Continue_button= await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_continue"]');
    // await Continue_button.click();
    // await driver.pause(5000);

    const Print_close = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_close"]'
    );
    await Print_close.click();
    await driver.pause(2000);

    const back_Button = await $(
      '//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgBack"]'
    );
    await back_Button.click();
    await driver.pause(1000);

    const Book_appointment = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_book_appointment"]'
    );
    await Book_appointment.click();
    await driver.pause(1000);

    const Enter_samenumber = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPhoneNo"]'
    );
    await Enter_samenumber.setValue("2587411475");
    await Enter_samenumber.click();
    await driver.pause(3000);

    const continue_buton = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnContinue"]'
    );
    await continue_buton.click();
    await driver.pause(3000);

    // const click_consent= await $('//android.widget.LinearLayout[@content-desc="Consents"]');
    // await click_consent.click();
    // await driver.pause(2000);
  });

  it("Request consent", async () => {
    const request_consent = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/request_consent"]'
    );
    await request_consent.click();
    await driver.pause(2000);

    const purposeof_requestdropdown = await $(
      '//android.widget.Spinner[@resource-id="com.plenome.ophub:id/purposeRequest"]'
    );
    await purposeof_requestdropdown.click();
    await driver.pause(2000);

    const purposeof_requestselect = await $(
      '//android.widget.CheckedTextView[@resource-id="android:id/text1" and @text="Public Health"]'
    );
    await purposeof_requestselect.click();
    await driver.pause(2000);

    //Wait for the elements to be present
    await browser.pause(1000);

    const startElement9 = await $('//android.widget.TextView[@text="Consent Expiry"]');
    const startLocation9 = await startElement9.getLocation();

    // Locate the ending element (e.g., the element at the end of the swipe)
    const endElement9 = await $(
      '//android.widget.TextView[@text="Health info to"]'
    );
    const endLocation9 = await endElement9.getLocation();
    // Log coordinates for debugging
    console.log("Start Location:", startLocation9);
    console.log("End Location:", endLocation9);

    // Perform swipe gesture
    await browser.performActions([
      {
        type: "pointer",
        id: "finger1",
        parameters: { pointerType: "touch" },
        actions: [
          {
            type: "pointerMove",
            duration: 0,
            x: startLocation9.x,
            y: startLocation9.y,
          },
          { type: "pointerDown", button: 0 },
          { type: "pause", duration: 500 },
          {
            type: "pointerMove",
            duration: 1000,
            x: endLocation9.x,
            y: endLocation9.y,
          },
          { type: "pointerUp", button: 0 },
        ],
      },
    ]);

    await browser.releaseActions();

    const healthinfo_from = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtFromDate"]'
    );
    await healthinfo_from.click();
    await driver.pause(2000);

    const healthinfo_scroll = await $(
      '//android.widget.ImageButton[@content-desc="Previous month"]'
    );
    await healthinfo_scroll.click();
    await driver.pause(2000);

    const healthinfo_select = await $(
      '//android.view.View[@content-desc="01 October 2024"]'
    );
    await healthinfo_select.click();
    await driver.pause(2000);

    const healthinfo_selectok = await $(
      '//android.widget.Button[@resource-id="android:id/button1"]'
    );
    await healthinfo_selectok.click();
    await driver.pause(2000);

    const healthinfo_calender = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtToDate"]'
    );
    await healthinfo_calender.click();
    await driver.pause(2000);

    const healthinfo_to = await $(
      '//android.view.View[@content-desc="30 November 2024"]'
    );
    await healthinfo_to.click();
    await driver.pause(2000);

    const healthinfoto_ok = await $(
      '//android.widget.Button[@resource-id="android:id/button1"]'
    );
    await healthinfoto_ok.click();
    await driver.pause(2000);

    const healthinfoto_type = await $(
      '//android.widget.TextView[@text="OP Consultantion"]'
    );
    await healthinfoto_type.click();
    await driver.pause(2000);

    const healthinfoto_type2 = await $(
      '//android.widget.TextView[@text="Immunisation Record"]'
    );
    await healthinfoto_type2.click();
    await driver.pause(2000);

    const consent_expiry = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/consent_expiry"]'
    );
    await consent_expiry.click();
    await driver.pause(2000);

    const consent_expirydate = await $(
      '//android.view.View[@content-desc="30 November 2024"]'
    );
    await consent_expirydate.click();
    await driver.pause(2000);

    const consent_expirydateok = await $(
      '//android.widget.Button[@resource-id="android:id/button1"]'
    );
    await consent_expirydateok.click();
    await driver.pause(2000);

    const req_consent = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/request_consent"]'
    );
    await req_consent.click();
    await driver.pause(2000);
  });

  it("validating consents have been requested", async () => {
    await driver.pause(10000);
    // clicking 'consent' button
    await (
      await $('//android.widget.LinearLayout[@content-desc="Consents"]')
    ).click();
    await driver.pause(2000);

    // Retrieve the error message related to email validation
    const get_consent = await (
      await $('//android.widget.TextView[@text="REQUESTED"]')
    ).getText();
    if (get_consent === "REQUESTED") {
      // Correct the email if an error is detected

      console.log("successfully got requested");
      await driver.pause(2000);
    } else {
      console.log("cant able to get the request message...");
    }
  });
});
// it("Check for the requested consent", async () => {

//     const click_consent= await $('//android.widget.LinearLayout[@content-desc="Consents"]');
//     await click_consent.click();
//     await driver.pause(2000);

// //      // Wait for the elements to be present
// // await browser.pause(1000);

// // const startElement1 = await $('//android.widget.TextView[@resource-id="com.plenome.ophub:id/diagnosis"]');
// // const startLocation1 = await startElement.getLocation();

// // // Locate the ending element (e.g., the element at the end of the swipe)
// // const endElement1 = await $('//android.widget.TableLayout[@resource-id="com.plenome.ophub:id/tblHead"]');
// // const endLocation1 = await endElement.getLocation();
// // // Log coordinates for debugging
// // console.log('Start Location:', startLocation);
// // console.log('End Location:', endLocation);

// // // Perform swipe gesture
// // await browser.performActions([
// //     {
// //         type: 'pointer',
// //         id: 'finger1',
// //         parameters: { pointerType: 'touch' },
// //         actions: [
// //             { type: 'pointerMove', duration: 0, x: startLocation.x, y: startLocation.y },
// //             { type: 'pointerDown', button: 0 },
// //             { type: 'pause', duration: 500 },
// //             { type: 'pointerMove', duration: 1000, x: endLocation.x, y: endLocation.y },
// //             { type: 'pointerUp', button: 0 }
// //         ]
// //     }
// // ]);

// // await browser.releaseActions();
