describe("OP Hub Login Application for Existing Patient", () => {
  var originalTimeout: number;

  beforeEach(function () {
    originalTimeout = jasmine.DEFAULT_TIMEOUT_INTERVAL;
    jasmine.DEFAULT_TIMEOUT_INTERVAL = 1000000;
  });

  afterEach(function () {
    jasmine.DEFAULT_TIMEOUT_INTERVAL = originalTimeout;
  });

  it("It Should Validate the Email and Password and Sign In", async () => {
    await driver.pause(10000);

    // const permission= await $('//android.widget.Button[@resource-id="android:id/button1"]');
    // await permission.click();
    // await driver.pause(5000);

    //Enter an invalid email address
    await (
      await $(
        '//android.widget.EditText[@resource-id="com.plenome.ophub:id/email"]'
      )
    ).setValue("invalidemail.com");
    await driver.pause(2000);

    // Enter the password
    await (
      await $(
        '//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]'
      )
    ).setValue("Venkat@123");
    await driver.pause(2000);

    // Locate and click the Sign In button
    await (
      await $(
        '//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_login"]'
      )
    ).click();
    await driver.pause(5000);

    // Retrieve the error message related to email validation
    // const error_message_Email = await (await $('//android.widget.TextView[@resource-id="android:id/message"]')).getText();
    // if (error_message_Email === "Enter correct username and password") {
    //   await driver.pause(2000);
    // await (await $('//android.widget.Button[@resource-id="android:id/button1"]')).click();
    // await driver.pause(5000);

    // Correct the email if an error is detected
    await (
      await $(
        '//android.widget.EditText[@resource-id="com.plenome.ophub:id/email"]'
      )
    ).setValue("test1@gmail.com");
    //   console.log(
    //     "Setting email to venktrmn2114@gmail.com based on Error text"
    //   );
    //   await driver.pause(2000);
    // // } else {
    //   console.log("No error message detected for email. Proceeding...");
    // }

    await (
      await $(
        '//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]'
      )
    ).setValue("Test@123");
    await driver.pause(2000);
    // Locate and click the Sign In button
    await (
      await $(
        '//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_login"]'
      )
    ).click();
    await driver.pause(5000);
  });

  it("Book appointment", async () => {
    const bookAppointmentButton = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_book_appointment"]'
    );
    await bookAppointmentButton.click();
    await driver.pause(2000);

    const Enter_patientId = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPatientId"]'
    );
    await Enter_patientId.click();
    await Enter_patientId.setValue("7656423670");
    await driver.pause(2000);

    const add_newpatient = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/add_new"]');
    await add_newpatient.click();
    await driver.pause(2000);
  });

  it("validating the new patient profile", async () => {
    const dropdown_mr = await $('//android.widget.Spinner[@resource-id="com.plenome.ophub:id/spinSalutation"]');
    await dropdown_mr.click();
    await driver.pause(2000);

    const mrs_click = await $('//android.widget.TextView[@text="Ms"]');
    await mrs_click.click();
    await driver.pause(2000);

    // const beforesubmit_button = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
    // await beforesubmit_button.click();
    // await driver.pause(2000);

    const name = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtName"]');
    await name.setValue("Jeffo");
    await driver.pause(2000);

    const DOB_calender = await $('//android.widget.TextView[@resource-id="com.plenome.ophub:id/edtDob"]');
    await DOB_calender.setValue("01-10-2001");
    await driver.pause(2000);

    const Age = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAge"]');
    await Age.setValue("23");
    await driver.pause(2000);

    const dropdown = await $('//android.widget.Spinner[@resource-id="com.plenome.ophub:id/spinGender"]');
    await dropdown.click();
    await driver.pause(2000);

    const gender = await $('//android.widget.TextView[@text="Female"]');
    await gender.click();
    await driver.pause(2000);

    const blood_group = await $('//android.widget.Spinner[@resource-id="com.plenome.ophub:id/spinBloodGroup"]');
    await blood_group.click();
    await driver.pause(2000);

    const blood_groupselect = await $('//android.widget.TextView[@text="B+ve"]');
    await blood_groupselect.click();
    await driver.pause(2000);

    const Address_per = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPermenantAddr"]');
    await Address_per.setValue("Tharamani");
    await driver.pause(2000);

    const submit_button = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
    await submit_button.click();
    await driver.pause(5000);

    const allow_notification = await $('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_button"]');
    await allow_notification.click();
    await driver.pause(2000);
  });

  // // const Edit_profiel = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnEdit"]');
  // // await Edit_profiel.click();
  // // await driver.pause(2000);

  // // const Edit_age = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAge"]');
  // // await Edit_age.setValue("20");
  // // await driver.pause(2000);

  // // const Edit_submit = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
  // // await Edit_submit.click();
  // // await driver.pause(4000);

  // // const allow_notification = await $('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_button"]');
  // // await allow_notification.click();
  // // await driver.pause(2000);
  it("select doctor", async () => {
    // const permission_allow1 = await $('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_button"]');
    // await permission_allow1.click();
    // await driver.pause(2000);

    const Select_Docter1 = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSelDoctor"]'
    );
    await Select_Docter1.click();
    await driver.pause(2000);

    await driver.pause(2000);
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
        await $(
          '//android.widget.FrameLayout[@resource-id="android:id/content"]/android.widget.LinearLayout/android.widget.RelativeLayout[2]/android.view.View'
        )
      ).click();
      await driver.pause(5000);
      await (await $('//android.widget.TextView[@text="Female"]')).click();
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

    // const filter_doctor = await $(
    //   '//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgFilter"]'
    // );
    // await filter_doctor.click();
    // await driver.pause(2000);

    // const filter_specialitydropdown = await $(
    //   '//android.view.View[@resource-id="com.plenome.ophub:id/viewSpeciality"]'
    // );
    // await filter_specialitydropdown.click();
    // await driver.pause(2000);

    // const filter_specialitycardio = await $('//android.widget.TextView[@text="Cosmetic Dermatology,Dermatology"]');
    // await filter_specialitycardio.click();
    // await driver.pause(2000);

    // const filter_specialitysubmit = await $(
    //   '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]'
    // );
    // await filter_specialitysubmit.click();
    // await driver.pause(2000);

    const Doc_jeffo = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]'
    );
    await Doc_jeffo.click();
    await driver.pause(2000);
  });

  it("validating by booking sunday slot", async () => {
    await driver.pause(10000);
    // clicking the sunday date
    await (
      await $(
        '//android.widget.TextView[@resource-id="com.plenome.ophub:id/tvDay" and @text="9"]'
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
          '//android.widget.TextView[@resource-id="com.plenome.ophub:id/tvDay" and @text="6"]'
        )
      ).click();
      console.log("Setting date based on Error text");
      await driver.pause(2000);
    } else {
      console.log("No error message detected for selected date. Proceeding...");
    }

    const beforeconfirmslot = await $('//android.widget.TextView[@text="19:00:00 - 19:30:00"]');
    await beforeconfirmslot.click();
    await driver.pause(4000);

    const confirmslot = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnConfirm"]');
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

    // await browser.releaseActions();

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

    const confirm_appoinment = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnConfirmAppt"]');
    await confirm_appoinment.click();
    await driver.pause(4000);

    const Tokencancel = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/cancel_button"]');
    await Tokencancel.click();
    await driver.pause(2000);

    const edit_payment = await $('//android.widget.TextView[@resource-id="com.plenome.ophub:id/txtEdit"]');
    await edit_payment.click();
    await driver.pause(2000);

    const discount_rate = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtDiscountRate"]');
    await discount_rate.setValue("30");
    await driver.pause(2000);

    const Additional_charges = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAdditCharges"]');
    await Additional_charges.setValue("100");
    await driver.pause(2000);

    const submit_button = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
    await submit_button.click();
    await driver.pause(2000);

    const start_consultation = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnStartConsultation"]'
    );
    await start_consultation.click();
    await driver.pause(2000);
  });

  it("vitals tab", async () => {
    const vitals_tab = await $(
      '//android.widget.LinearLayout[@content-desc="Vitals"]'
    );
    await vitals_tab.click();
    await driver.pause(2000);

    const add_vitals = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/add_vitals"]'
    );
    await add_vitals.click();
    await driver.pause(2000);

    const vital_weight = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/weight"]'
    );
    await vital_weight.setValue("102");
    await driver.pause(2000);

    const vital_height = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/height_measure"]'
    );
    await vital_height.setValue("68");
    await driver.pause(2000);

    const vital_temperature = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/temperature"]'
    );
    await vital_temperature.setValue("80");
    await driver.pause(2000);

    const vital_pulse = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/pulse"]'
    );
    await vital_pulse.setValue("60");
    await driver.pause(2000);

    const vital_bp = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/blood_pressure"]'
    );
    await vital_bp.setValue("172"); //Manual Entry
    await driver.pause(2000);

    const sp_02 = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/spo"]'
    );
    await sp_02.setValue("172");
    await driver.pause(2000);

    const vitals_save = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/save_data"]'
    );
    await vitals_save.click();
    await driver.pause(2000);
  });

  it("clinical notes tab", async () => {
    const clinical_notes = await $(
      '//android.widget.LinearLayout[@content-desc="Clinical Notes"]'
    );
    await clinical_notes.click();
    await driver.pause(2000);

    const clinical_allow = await $(
      '//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_foreground_only_button"]'
    );
    await clinical_allow.click();
    await driver.pause(2000);

    const add_clinical_notes = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/add_new"]'
    );
    await add_clinical_notes.click();
    await driver.pause(2000);

    const complaint_type = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/complaint_name"]'
    );
    await complaint_type.click();
    await complaint_type.setValue("headache");
    await driver.pause(2000);

    const duration = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/chief_day"]'
    );
    await duration.click();
    await duration.setValue("2");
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

    const startElement123 = await $(
      '//android.widget.TextView[@resource-id="com.plenome.ophub:id/treatment"]'
    );
    const startLocation123 = await startElement123.getLocation();

    // Locate the ending element (e.g., the element at the end of the swipe)
    const endElement123 = await $(
      '//android.widget.TextView[@resource-id="com.plenome.ophub:id/chief_complaints"]'
    );
    const endLocation123 = await endElement123.getLocation();
    // Log coordinates for debugging
    console.log("Start Location22:", startLocation123);
    console.log("End Location22:", endLocation123);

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
            x: startLocation123.x,
            y: startLocation123.y,
          },
          { type: "pointerDown", button: 0 },
          { type: "pause", duration: 500 },
          {
            type: "pointerMove",
            duration: 1000,
            x: endLocation123.x,
            y: endLocation123.y,
          },
          { type: "pointerUp", button: 0 },
        ],
      },
    ]);
    // });
    // await browser.releaseActions();

    // Pause to allow the swipe to take effect
    await driver.pause(3000);

    const treatment_advice = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edt_treatment_advice"]'
    );
    await treatment_advice.click();
    await treatment_advice.setValue("Drink plenty of water");
    await driver.pause(2000);
  });

  it("diagnosis", async () => {
    const test_categorydropdown = await $(
      '//android.widget.LinearLayout[@resource-id="com.plenome.ophub:id/diagnosis_spinner"]/android.widget.LinearLayout/android.widget.Spinner[1]'
    );
    await test_categorydropdown.click();
    // await test_categorydropdown.setValue("clinical");
    await driver.pause(2000);

    const test_categoryselect = await $(
      '//android.widget.CheckedTextView[@resource-id="android:id/text1" and @text="Clinical Chemistry"]'
    );
    await test_categoryselect.click();
    await driver.pause(2000);

    const sub_categorydropdown = await $(
      '//android.widget.LinearLayout[@resource-id="com.plenome.ophub:id/diagnosis_spinner"]/android.widget.LinearLayout/android.widget.Spinner[2]'
    );
    await sub_categorydropdown.click();
    // await sub_categorydropdown.setValue("Free");
    await driver.pause(2000);

    const sub_categoryselect = await $(
      '//android.widget.TextView[@resource-id="android:id/text1" and @text="Blood Glucose"]'
    );
    await sub_categoryselect.click();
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

    const diet_plan = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edt_diet_plan"]'
    );
    await diet_plan.click();
    await diet_plan.setValue("drink plenty of water");
    await driver.pause(2000);

    const startElement7 = await $(
      '//android.widget.TextView[@resource-id="com.plenome.ophub:id/dietplan"]'
    );
    const startLocation7 = await startElement7.getLocation();

    // Locate the ending element (e.g., the element at the end of the swipe)
    const endElement7 = await $(
      '//android.widget.TextView[@resource-id="com.plenome.ophub:id/diagnosis"]'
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

    // await browser.releaseActions();
    await driver.pause(3000);
  });

  it("follow up", async () => {
    const followup_count = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/follow_days"]');
    await followup_count.click();
    await followup_count.setValue("2");
    await driver.pause(2000);

    const followup_countdropdown = await $('//android.widget.Spinner[@resource-id="com.plenome.ophub:id/follow_week"]');
    await followup_countdropdown.click();
    await driver.pause(2000);

    const followup_dropdwonselect = await $('//android.widget.CheckedTextView[@resource-id="android:id/text1"]');
    await followup_dropdwonselect.click();
    await driver.pause(2000);

    const followup_date = await $('//android.widget.TextView[@resource-id="com.plenome.ophub:id/follow_up_date"]');
    await followup_date.click();
    await driver.pause(2000);

    const followup_dateok = await $('//android.widget.Button[@resource-id="android:id/button1"]');
    await followup_dateok.click();
    await driver.pause(2000);

    const followup_remarks = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/follow_up_remarks"]');
    await followup_remarks.click();
    await followup_remarks.setValue("followup remarks");
    await driver.pause(2000);

    const startElement73 = await $(
      '//android.widget.TextView[@resource-id="com.plenome.ophub:id/follow_up"]'
    );
    const startLocation73 = await startElement73.getLocation();

    // Locate the ending element (e.g., the element at the end of the swipe)
    const endElement73 = await $(
      '//android.widget.TextView[@resource-id="com.plenome.ophub:id/dietplan"]'
    );
    const endLocation73 = await endElement73.getLocation();
    // Log coordinates for debugging
    console.log("Start Location:", startLocation73);
    console.log("End Location:", endLocation73);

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
            x: startLocation73.x,
            y: startLocation73.y,
          },
          { type: "pointerDown", button: 0 },
          { type: "pause", duration: 500 },
          {
            type: "pointerMove",
            duration: 1000,
            x: endLocation73.x,
            y: endLocation73.y,
          },
          { type: "pointerUp", button: 0 },
        ],
      },
    ]);

    // await browser.releaseActions();
    await driver.pause(3000);

    const followup_submit = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/save_data"]');
    await followup_submit.click();
    await driver.pause(4000);

    // const followup_submityes= await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnYes"]');
    // await followup_submityes.click();
    //await driver.pause(4000);

    const history_tab = await $('//android.widget.LinearLayout[@content-desc="History"]');
    await history_tab.click();
    await driver.pause(2000);

  });

    it("Billing", async() => {
      const menu_tab = await $('//android.widget.ImageButton[@content-desc="Open"]');
      await menu_tab.click();
      await driver.pause(2000);

      const billing_option = await $('//androidx.appcompat.widget.LinearLayoutCompat[@resource-id="com.plenome.ophub:id/nav_billing"]');
      await billing_option.click();
      await driver.pause(2000);

      const Billing_history = await $('//android.widget.LinearLayout[@content-desc="Billing History"]');
      await Billing_history .click();
      await driver.pause(2000);

      const Billing_history4 = await $('//android.widget.TextView[@text="4"]');
      await Billing_history4 .click();
      await driver.pause(2000);

      const view_pdf = await $('//android.widget.TableLayout[@resource-id="com.plenome.ophub:id/tblBilling"]/android.widget.TableRow[3]/android.widget.ImageView');
      await view_pdf .click();
      await driver.pause(4000);

      const view_pdfcancel = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/cancel_button"]');
      await view_pdfcancel .click();
      await driver.pause(2000);



      
    

    });
  
  
  
});

