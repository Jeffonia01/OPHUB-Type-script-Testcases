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
    const emailField = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/email"]'
    );
    // Enter an invalid email address (e.g., missing '@' symbol)
    await emailField.setValue("invalidemail.com"); // Use 'emailField', not 'email_Field'
    await driver.pause(2000);

    const Password = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]'
    );
    await Password.setValue("Venkat@123");
    await driver.pause(2000);

    const Signin = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_login"]'
    );
    await Signin.click();
    await driver.pause(2000);

    const okbutton = await $(
      '//android.widget.Button[@resource-id="android:id/button1"]'
    );
    await okbutton.click();
    await driver.pause(2000);

    // it("It Sholud inValidate the Email and Password", async () => {

    await emailField.clearValue();
    await driver.pause(1000);

    // const Email1id = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/email"]');
    // await Email1id.click();
    // await driver.pause(2000);

    await emailField.setValue("bv.abishek@gmail.com");
    await driver.pause(2000);

    const Password_i = await $(
      '//android.widget.CheckBox[@resource-id="com.plenome.ophub:id/chkPassword"]'
    );

    // await driver.pause(1000);
    const Password1 = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]'
    );
    await Password1.setValue("Shek@123");
    await driver.pause(2000);

    // const okbutton_i = await $('//android.widget.Button[@resource-id="android:id/button1"]');
    // await okbutton_i.click();
    // await driver.pause(5000);

    // const Password_i = await $('//android.widget.CheckBox[@resource-id="com.plenome.ophub:id/chkPassword"]');
    // await Password_i.click();
    // await driver.pause(2000);

    const Rememberme = await $(
      '//android.widget.CheckBox[@resource-id="com.plenome.ophub:id/chkRemPwd"]'
    );
    await Rememberme.click();
    await driver.pause(2000);

    // )};

    // it("Forgot password", async () => {

    //   const forgot_pas = await $('//android.widget.TextView[@resource-id="com.plenome.ophub:id/forgot_password"]');
    //   await forgot_pas.click();
    //   await driver.pause(2000);

    //   const forget_email= await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtEmail"]');
    //   await forget_email.click();
    //   await driver.pause(2000);

    //   // const forget_email = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]');
    //   await forget_email.setValue('venktrmn2114@gmail.com');
    //   await driver.pause(5000);

    //   const forgnxt= await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnNext"]');
    //   await forgnxt.click();
    //   await driver.pause(2000);

    //  const emailField1 = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/email"]');
    //  await emailField1.click();
    //  await driver.pause(2000);

    //  await emailField1.setValue('venktrmn2114@gmail.com');
    //  await driver.pause(2000);

    //   const Password_j = await $('//android.widget.CheckBox[@resource-id="com.plenome.ophub:id/chkPassword"]');
    //   await Password_j.click();
    //   await driver.pause(90000);

    //   // const Password11 = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]');
    //   // await Password11.setValue('Venkat@123');
    //   // await driver.pause(5000);

    //   const okbutton1 = await $('//android.widget.Button[@resource-id="android:id/button1"]');
    //   await okbutton1.click();
    //   await driver.pause(5000);

    //   const Enternewpassword = await $('//android.widget.CheckBox[@resource-id="com.plenome.ophub:id/chkPassword"]');
    //   await Enternewpassword.click();
    //   await driver.pause(90000);

    //   await Enternewpassword.setValue('Plenome');
    //  await driver.pause(2000);

    const Sign_in = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_login"]'
    );
    await Sign_in.click();
    await driver.pause(2000);
    // await okbutton.click();
    // await driver.pause(5000);
  });

  it("Book appointment", async () => {
    const bookAppointmentButton = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_book_appointment"]'
    );
    await bookAppointmentButton.click();
    await driver.pause(2000);

    const phone_number = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPhoneNo"]'
    );
    await phone_number.setValue("8778757957");
    await driver.pause(5000);

    const continue_b = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnContinue"]'
    );
    await continue_b.click();
    await driver.pause(2000);

    const permission_allow11 = await $(
      '//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_button"]'
    );
    await permission_allow11.click();
    await driver.pause(2000);

    const patientprofile_back = await $(
      '//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgBack"]'
    );
    await patientprofile_back.click();
    await driver.pause(2000);

    const phone_number1 = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPhoneNo"]'
    );
    await phone_number1.setValue("9876789943");
    await driver.pause(5000);

    const continue_be = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnContinue"]'
    );
    await continue_be.click();
    await driver.pause(2000);

    const dropdown_mr = await $(
      '//android.widget.Spinner[@resource-id="com.plenome.ophub:id/spinSalutation"]'
    );
    await dropdown_mr.click();
    await driver.pause(2000);

    const mrs_click = await $('//android.widget.TextView[@text="Ms"]');
    await mrs_click.click();
    await driver.pause(2000);

    const name = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtName"]'
    );
    await name.setValue("Jeffonia");
    await driver.pause(2000);

    const Age = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAge"]'
    );
    await Age.setValue("23");
    await driver.pause(2000);

    const DOB_calender = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtDob"]'
    );
    await DOB_calender.setValue("01-10-2001");
    await driver.pause(2000);
    // await DOB_calenderselect.click();

    // const DOB_calenderselect_ok= await $('//android.widget.Button[@resource-id="android:id/button1"]');
    // await DOB_calenderselect_ok.click();

    // const myage= await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAge"]');
    //await myage.setValue('23');
    //await driver.pause(2000);

    const dropdown = await $(
      '//android.widget.Spinner[@resource-id="com.plenome.ophub:id/spinGender"]'
    );
    await dropdown.click();
    await driver.pause(2000);

    const gender = await $('//android.widget.TextView[@text="Female"]');
    await gender.click();
    await driver.pause(2000);

    const Address_per = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPermenantAddr"]'
    );
    await Address_per.setValue("Tharamani");
    await driver.pause(2000);

    const submit_button = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]'
    );
    await submit_button.click();
    await driver.pause(2000);

    const Edit_profiel = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnEdit"]'
    );
    await Edit_profiel.click();
    await driver.pause(2000);

    const Edit_age = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAge"]'
    );
    await Edit_age.setValue("20");
    await driver.pause(2000);

    const Edit_submit = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]'
    );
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

    const Select_jayamani = await $(
      '(//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"])[2]'
    );
    await Select_jayamani.click();
    await driver.pause(2000);

    const confirm_jayamani = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnConfirm"]'
    );
    await confirm_jayamani.click();
    await driver.pause(2000);

    const Select_close = await $(
      '//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgClose"]'
    );
    await Select_close.click();
    await driver.pause(2000);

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

    const Doc_dhesin = await $(
      '(//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"])[1]'
    );
    await Doc_dhesin.click();
    await driver.pause(2000);

    const date1 = await $(
      '//android.widget.TextView[@resource-id="com.plenome.ophub:id/tvDay" and @text="20"]'
    );
    await date1.click();
    await driver.pause(2000);

    const slot = await $(
      '//android.widget.TextView[@text="10:00:00 - 12:00:00"]'
    );
    await slot.click();
    await driver.pause(2000);

    const confirmslot = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnConfirm"]'
    );
    await confirmslot.click();
    await driver.pause(4000);

   
    // Set screen dimensions based on the retrieved resolution
    // const screenWidth = 1280;
    // const screenHeight = 752;

    // // Set start and end points for the swipe
    // const startX = Math.floor(screenWidth / 2); // Center horizontally
    // const startY = Math.floor(screenHeight * 0.2); // Near the top
    // const endY = Math.floor(screenHeight * 0.8); // Near the bottom

    // // Perform swipe gesture using touchAction
    // await driver.touchAction([
    //     { action: "press", x: startX, y: startY },       // Press at the start position
    //     { action: "wait", ms: 500 },                     // Hold for a bit longer to register
    //     { action: "moveTo", x: startX, y: endY },        // Move to end position
    //     { action: "release" }                            // Release the touch
    // ]);



      // Locate bottom element (start of swipe)
      const bottomElement = await $('//android.widget.LinearLayout[@resource-id="com.plenome.ophub:id/linearApptInfo"]/android.widget.RelativeLayout[3]');
      const startLocation = await bottomElement.getLocation();
  
      // Locate top element (end of swipe)
      const topElement = await $('//android.widget.TextView[@resource-id="com.plenome.ophub:id/appt"]');
      const endLocation = await topElement.getLocation();
  
      // Perform swipe from bottom element to top element
      await driver.touchAction([
          { action: "press", x: startLocation.x, y: startLocation.y },  // Press at the bottom element
          { action: "wait", ms: 500 },                                  // Hold for a moment
          { action: "moveTo", x: endLocation.x, y: endLocation.y },     // Move to the top element
          { action: "release" }                                         // Release the touch
      ]);

    // Pause to allow the swipe to take effect
    await driver.pause(1000);

    const confirm_appoinment = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnConfirmAppt"]'
    );
    await confirm_appoinment.click();
    await driver.pause(2000);

    // const already_booked= await $('//android.widget.Button[@resource-id="android:id/button1"]');
    // await already_booked.click();
    // await driver.pause(2000);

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
    await Additional_charges.click();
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

    // const start_consultation = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnStartConsultation"]');
    // await start_consultation.click();
    // await driver.pause(2000);

    // const back_consult = await $('//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgBack"]');
    // await back_consult.click();
    // await driver.pause(2000);

    // const select_consult = await $('//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgFilter"]');
    // await select_consult.click();
    // await driver.pause(2000);

    // const select_filter = await $('//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgFilter"]');
    // await select_filter.click();
    // await driver.pause(2000);

    // const filter_date = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtFromDate"]');
    // await filter_date.click();
    // await driver.pause(2000);

    // const filter_todayok= await $('//android.widget.Button[@resource-id="android:id/button1"]');
    // await filter_todayok.click();
    // await driver.pause(2000);

    // const filter_endtoday= await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtToDate"]');
    // await filter_endtoday.click();
    // await driver.pause(2000);

    // const filter_end_ok= await $('//android.widget.Button[@resource-id="android:id/button1"]');
    // await filter_end_ok.click();
    // await driver.pause(2000);

    // const filter_doctordropdown= await $('//android.widget.FrameLayout[@resource-id="android:id/content"]/android.widget.LinearLayout/android.widget.RelativeLayout[2]/android.view.View');
    // await filter_doctordropdown.click();
    // await driver.pause(2000);

    // const filter_doctor1= await $('//android.widget.TextView[@text="Dr. Dhesingraja K"]');
    // await filter_doctor1.click();
    // await driver.pause(2000);

    // const Appointment_status = await $('//android.view.View[@resource-id="com.plenome.ophub:id/viewStatus"]');
    // await Appointment_status.click();
    // await driver.pause(2000);

    // const Appointment_statusselect = await $('//android.widget.TextView[@text="InProcess"]');
    // await Appointment_statusselect.click();
    // await driver.pause(2000);

    // const filter_submit= await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
    // await filter_submit.click();
    // await driver.pause(2000);

    // const Appn119= await $('//android.widget.TextView[@text="APPN184"]');
    // await driver.pause(2000);
    // // await Appn119.getText();
    // if(await Appn119.isDisplayed()){
    //   await Appn119.click();
    // } else
    // {
    // const second_page= await $('//android.widget.TextView[@text="2"]');
    // await  second_page.click();
    // await driver.pause(2000);

    // await  Appn119.click();
    // await driver.pause(2000);
    // }
  });
  it("Clinical notes", async () => {
    const Clinical_notes = await $(
      '//android.widget.TextView[@text="Clinical Notes"]'
    );
    await Clinical_notes.click();
    await driver.pause(2000);

    const Clinical_notesallow = await $(
      '//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_foreground_only_button"]'
    );
    await Clinical_notesallow.click();
    await driver.pause(2000);

    const add_clinical = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/add_new"]'
    );
    await add_clinical.click();
    await driver.pause(2000);

    const textbutton = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/text"]'
    );
    await textbutton.click();
    await driver.pause(2000);

    const complaint = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/complaint_name"]'
    );
    await complaint.click();
    await driver.pause(2000);

    await complaint.setValue("Headache"); //Manual Entry
    await driver.pause(2000);

    const duration_datedropdown = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/chief_day"]'
    );
    await duration_datedropdown.click();
    await duration_datedropdown.setValue("1"); //Manual Entry
    await driver.pause(2000);

    const duration_daysdropdown = await $(
      '//android.widget.Spinner[@resource-id="com.plenome.ophub:id/chief_date"]'
    );
    await duration_daysdropdown.click();
    await driver.pause(2000);

    const duration_daysdropdown11 = await $(
      '//android.widget.CheckedTextView[@resource-id="android:id/text1"]'
    );
    await duration_daysdropdown11.click();
    await driver.pause(2000);

    // await duration_dayselect.click();
    // await driver.pause(2000);

    // const duration_daysdropdown = await $('');
    // await duration_daysdropdown.click();
    // await driver.pause(2000);
    const remarks = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/complaint_remarks"]'
    );
    await remarks.click();
    await driver.pause(2000);

    await remarks.setValue("nothing to enter"); //Manual Entry
    await driver.pause(2000);

    const pasttreatment_history = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edt_past_treatment"]'
    );
    await pasttreatment_history.click();
    await driver.pause(2000);

    await pasttreatment_history.setValue("nothing to enter in past history"); //Manual Entry
    await driver.pause(2000);

    // const attachfile = await $('');
    // await attachfile.click();
    // await driver.pause(2000);

    const treatment_advice = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edt_treatment_advice"]'
    );
    await treatment_advice.click();
    await driver.pause(2000);

    await treatment_advice.setValue("About treatment history"); //Manual Entry
    await driver.pause(2000);

    const testcategory_dropdown = await $(
      '//android.widget.LinearLayout[@resource-id="com.plenome.ophub:id/diagnosis_spinner"]/android.widget.LinearLayout/android.widget.Spinner[1]'
    );
    await testcategory_dropdown.click();
    await driver.pause(2000);

    const testcategory_dropdownselect = await $(
      '//android.widget.CheckedTextView[@resource-id="android:id/text1" and @text="Clinical Chemistry"]'
    );
    await testcategory_dropdownselect.click();
    await driver.pause(2000);

    const subcategory_dropdown = await $(
      '//android.widget.LinearLayout[@resource-id="com.plenome.ophub:id/diagnosis_spinner"]/android.widget.LinearLayout/android.widget.Spinner[2]'
    );
    await subcategory_dropdown.click();
    await driver.pause(2000);

    const subcategory_select = await $(
      '//android.widget.TextView[@resource-id="android:id/text1" and @text="Fasting Blood Sugar (FBS)"]'
    );
    await subcategory_select.click();
    await driver.pause(2000);

    const laboratory = await $(
      '//android.widget.EditText[@text="Enter laboratory"]'
    );
    await laboratory.click();
    await driver.pause(2000);

    await laboratory.setValue("Medicine"); //Manual Entry
    await driver.pause(2000);

    const remarks_Diagosis = await $(
      '//android.widget.EditText[@text="Diagnosis Remarks"]'
    );
    await remarks_Diagosis.click();
    await driver.pause(2000);

    await remarks_Diagosis.setValue("Remarks in diagnosis"); //Manual Entry
    await driver.pause(2000);

    //   // const remarks_Diagosis= await $('');
    //   // await remarks_Diagosis .click();
    //   // await driver.pause(2000);

    const action_delete = await $(
      '//android.widget.LinearLayout[@resource-id="com.plenome.ophub:id/diagnosis_spinner"]/android.widget.LinearLayout/android.widget.ImageView'
    );
    await action_delete.click();
    await driver.pause(2000);

    const add_new = await $(
      '//android.widget.TextView[@resource-id="com.plenome.ophub:id/add_new_diagnosis"]'
    );
    await add_new.click();

    const testcategory1_dropdown = await $(
      '//android.widget.LinearLayout[@resource-id="com.plenome.ophub:id/diagnosis_spinner"]/android.widget.LinearLayout/android.widget.Spinner[1]'
    );
    await testcategory1_dropdown.click();
    await driver.pause(2000);

    const testcategory1_select = await $(
      '//android.widget.CheckedTextView[@resource-id="android:id/text1" and @text="Urinalysis"]'
    );
    await testcategory1_select.click();
    await driver.pause(2000);

    const subcategory1_dropdown = await $(
      '//android.widget.LinearLayout[@resource-id="com.plenome.ophub:id/diagnosis_spinner"]/android.widget.LinearLayout/android.widget.Spinner[2]'
    );
    await subcategory1_dropdown.click();
    await driver.pause(2000);

    const subcategory1_select = await $(
      '//android.widget.TextView[@resource-id="android:id/text1" and @text="Urine Protein"]'
    );
    await subcategory1_select.click();
    await driver.pause(2000);

    const laboratory1 = await $(
      '//android.widget.EditText[@text="Enter laboratory"]'
    );
    await laboratory1.click();
    await driver.pause(2000);

    await laboratory1.setValue("Medicine"); //Manual Entry
    await driver.pause(3000);

    const remarks_Diagosis1 = await $(
      '//android.widget.EditText[@text="Diagnosis Remarks"]'
    );
    await remarks_Diagosis1.click();
    await driver.pause(2000);

    await remarks_Diagosis1.setValue("Remarks in diagnosis"); //Manual Entry
    await driver.pause(2000);

    const deit_plan = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edt_diet_plan"]'
    );
    await deit_plan.setValue("something to write in deit plan"); //Manual Entry
    await driver.pause(2000);

    const followup_count = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/follow_days"]'
    );
    await followup_count.click();
    await followup_count.setValue("2"); //Manual Entry
    await driver.pause(2000);

    const day_calender = await $(
      '//android.widget.Spinner[@resource-id="com.plenome.ophub:id/follow_week"]'
    );
    await day_calender.click();
    await driver.pause(2000);

    const day_select = await $(
      '//android.widget.CheckedTextView[@resource-id="android:id/text1"]'
    );
    await day_select.click();
    await driver.pause(2000);

    const click_calender = await $(
      '//android.widget.TextView[@resource-id="com.plenome.ophub:id/follow_up_date"]'
    );
    await click_calender.click();
    await driver.pause(2000);

    const calender_select = await $(
      '//android.widget.Button[@resource-id="android:id/button1"]'
    );
    await calender_select.click();
    await driver.pause(2000);

    const remarks_1 = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/follow_up_remarks"]'
    );

    await remarks_1.setValue("something to write in deit plan"); //Manual Entry
    await driver.pause(2000);

    const savetextbutton = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/save_data"]'
    );
    await savetextbutton.click();
    await driver.pause(3000);

    // const view_option = await $('//android.widget.TextView[@text="View"]');
    // await view_option.click();
    // await driver.pause(5000);

    // const back_button11 = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/cancel"]');
    // await back_button11.click();
    // await driver.pause(2000);

    //   const voicebutton = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/voice"]');
    //   await voicebutton.click();
    //   await driver.pause(2000);

    //   const complaint_click = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/complaint_name"]');
    //   await complaint_click.setValue('headache');   //Manual Entry
    //   await driver.pause(2000);

    //   const durationdays = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/chief_day"]');
    //   await durationvoice_datedropdown.setValue('2');   //Manual Entry
    //   await driver.pause(2000);

    //   const duration_dropdown = await $('//android.widget.Spinner[@resource-id="com.plenome.ophub:id/chief_date"]');
    //   await duration_dropdown.click();
    //   await driver.pause(2000);

    // const duration_dayselect11 = await $('//android.widget.CheckedTextView[@resource-id="android:id/text1"]');
    // await duration_dayselect11.click();
    // await driver.pause(2000);

    // const remarks_voice = await $('//android.widget.ImageView[@resource-id="com.plenome.ophub:id/record"]');
    // await remarks_voice.click();
    // await driver.pause(10000);

    //   const remarks_voice = await $('//android.widget.ImageView[@resource-id="com.plenome.ophub:id/record"]');
    //   await remarks_voice.click();
    //   await driver.pause(2000);

    // const pasttreatment_history1 = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edt_past_treatment"]');
    // await pasttreatment_history1.click();
    // await driver.pause(2000);

    // const pasttreatment_historyvoice = await $('//android.widget.ImageView[@resource-id="com.plenome.ophub:id/record"]');
    // await pasttreatment_historyvoice.click();
    // await driver.pause(10000);

    // const treatment_advice1 = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edt_treatment_advice"]');
    // await treatment_advice1.click();
    // await driver.pause(2000);

    // const remarks_voice2 = await $('//android.widget.ImageView[@resource-id="com.plenome.ophub.dev.dev:id/record"]');
    // await remarks_voice2.click();
    // await driver.pause(2000);

    // const testcategory2_dropdown = await $('//android.widget.CheckedTextView[@resource-id="android:id/text1" and @text="Toxicology"]');
    // await testcategory2_dropdown .click();
    // await driver.pause(2000);

    // const testcategory_select3 = await $('//android.widget.CheckedTextView[@resource-id="android:id/text1" and @text="Hematology Tests"]');
    // await testcategory_select3 .click();
    // await driver.pause(2000);

    // const subcategory__dropdown = await $('//android.widget.LinearLayout[@resource-id="com.plenome.ophub.dev.dev:id/diagnosis_spinner"]/android.widget.LinearLayout[1]/android.widget.Spinner[2]');
    // await subcategory__dropdown .click();
    // await driver.pause(2000);

    // const subcategory__select = await $('//android.widget.TextView[@resource-id="android:id/text1" and @text="Erythrocyte Sedimentation Rate (ESR)"]');
    // await subcategory__select .click();
    // await driver.pause(2000);

    // const laboratory_2 = await $('(//android.widget.EditText[@text="Enter laboratory"])[2]');
    // await laboratory_2 .click();
    // await driver.pause(2000);

    // await laboratory_2.setValue('Medicine');   //Manual Entry
    // await driver.pause(2000);

    // const remarks_Diagosis3= await $('(//android.widget.EditText[@text="Diagnosis Remarks"])[1]');
    // await remarks_Diagosis3 .click();
    // await driver.pause(2000);

    // await remarks_Diagosis3.setValue('Remarks in diagnosis');   //Manual Entry
    // await driver.pause(2000);

    // const remarks_Diagosis0= await $('');
    // await remarks_Diagosis0 .click();
    // await driver.pause(2000);

    // const action_delete1 = await $('');
    // await action_delete1.click();
    // await driver.pause(2000);

    // const add_new1 = await $('');
    // await add_new1.click();

    // const testcategory_dropdown3 = await $('');
    // await testcategory_dropdown3 .click();
    // await driver.pause(2000);

    // const testcategory_select11 = await $('');
    // await testcategory_select11 .click();
    // await driver.pause(2000);

    // const subcategory_dropdown11= await $('');
    // await subcategory_dropdown11 .click();
    // await driver.pause(2000);

    // const subcategory_select31 = await $('');
    // await subcategory_select31 .click();
    // await driver.pause(2000);

    // const laboratory4 = await $('');
    // await laboratory4 .click();
    // await driver.pause(2000);

    // await laboratory4.setValue('Medicine');   //Manual Entry
    // await driver.pause(2000);

    // const remarks_Diagosis12= await $('');
    // await remarks_Diagosis 12.click();
    // await driver.pause(2000);

    // await remarks_Diagosis12.setValue('Remarks in diagnosis');   //Manual Entry
    // await driver.pause(2000);

    // const remarks_Diagosis= await $('');
    // await remarks_Diagosis .click();
    // await driver.pause(2000);

    // const deit_plan = await $('');
    // await deit_plan .click();
    // await driver.pause(2000);

    // await deit_plan.setValue('something to write in seit plan');   //Manual Entry
    // await driver.pause(2000);

    // const followup_dropdown = await $('');
    // await followup_dropdown.click();
    // await driver.pause(2000);
    // const followup_select = await $('');
    // await followup_select.click();
    // await driver.pause(2000);

    // const day_dropdown = await $('');
    // await day_dropdown.click();
    // await driver.pause(2000);

    // const day_select= await $('');
    // await day_select.click();
    // await driver.pause(2000);

    // const click_calender= await $('');
    // await click_calender.click();
    // await driver.pause(2000);

    // const calender_select= await $('');
    // await calender_select.click();
    // await driver.pause(2000);

    // const remarks= await $('');
    // await remarks.click();
    // await driver.pause(2000);

    // const save_button= await $('');
    // await save_button.click();
    // await driver.pause(2000);

    // const back_button= await $('');
    // await back_button.click();
    // await driver.pause(2000);

    // const back_button= await $('');
    // await back_button.click();
    // await driver.pause(2000);
  });

  it("prescreption tab", async () => {
    const prescriptiontab = await $(
      '//android.widget.LinearLayout[@content-desc="Prescription"]'
    );
    await prescriptiontab.click();
    await driver.pause(2000);

    const add_prescription = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnAddPrescription"]'
    );
    await add_prescription.click();
    await driver.pause(2000);

    const Medicine_name = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edt_medicine_name"]'
    );
    await Medicine_name.click();
    await driver.pause(2000);

    const enable_hour = await $(
      '//android.widget.Switch[@resource-id="com.plenome.ophub:id/custom_switch"]'
    );
    await enable_hour.click();
    await driver.pause(2000);

    const hour_select = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/button5"]'
    );
    await hour_select.click();
    await driver.pause(2000);

    const dosage = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/button5"]//android.widget.EditText[@resource-id="com.plenome.ophub:id/countDosage"]'
    );
    await dosage.setValue("1"); //Manual Entry
    await driver.pause(2000);

    const dosage_dropdown = await $(
      '//android.widget.TextView[@resource-id="android:id/text1" and @text="Syrup"]'
    );
    await dosage_dropdown.click();
    await driver.pause(2000);

    const duration_count = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/countDuration"]'
    );
    await duration_count.click();
    await duration_count.setValue("1"); //Manual Entry
    await driver.pause(2000);

    const duration_dropdown = await $(
      '//android.widget.Spinner[@resource-id="com.plenome.ophub:id/spinDuration"]'
    );
    await duration_dropdown.click();
    await driver.pause(2000);

    const duration_select = await $(
      '//android.widget.TextView[@resource-id="android:id/text1"]'
    );
    await duration_select.click();
    await driver.pause(2000);

    const quatity_count = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/countQuantity"]'
    );
    await quatity_count.click();
    await driver.pause(2000);

    const quatity_count1 = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/countQuantity"]'
    );
    await quatity_count1.click();
    await quatity_count1.setValue("10"); //Manual Entry
    await driver.pause(2000);

    const when_dropdown = await $(
      '//android.widget.Spinner[@resource-id="com.plenome.ophub:id/spinWhen"]'
    );
    await when_dropdown.click();
    await driver.pause(2000);

    const when_select = await $(
      '//android.widget.TextView[@resource-id="android:id/text1" and @text="Before Meal"]'
    );
    await when_select.click();
    await driver.pause(2000);

    const prescreption_remarks = await $(
      '//android.widget.EditText[@resource-id="com.plenome.ophub:id/remarks"]'
    );
    await prescreption_remarks.click();
    await duration_count.setValue("Hi i am jeffonia"); //Manual Entry
    await driver.pause(2000);

    const save_prescrption = await $(
      '//android.widget.Button[@resource-id="com.plenome.ophub:id/saveButton"]'
    );
    await save_prescrption.click();
    await driver.pause(4000);

    // //   // // const frequency_morning = await $('');
    // //   // // await frequency_morning.click();
    // //   // // await driver.pause(2000);

    // //   // // const frequency_afternoon = await $('');
    // //   // // await frequency_afternoon.click();
    // //   // // await driver.pause(2000);

    // //   // // const frequency_night = await $('');
    // //   // // await frequency_night.click();
    // //   // // await driver.pause(2000);

    // //   // const enable_hour = await $('');
    // //   // await enable_hour.click();
    // //   // await driver.pause(2000);

    // //   // const voice_button1 = await $('');
    // //   // await voice_button1 .click();
    // //   // await driver.pause(2000);

    // //   // // const selecthour = await $('');
    // //   // // await selecthour.click();
    // //   // // await driver.pause(2000);

    // //   // const tablet_dropdown = await $('');
    // //   // await tablet_dropdown .click();
    // //   // await driver.pause(2000);

    // //   // const voice_button1 = await $('');
    // //   // await voice_button1 .click();
    // //   // await driver.pause(2000);

    // //   // const duration_dropdown = await $('');
    // //   // await duration_dropdown .click();
    // //   // await driver.pause(2000);

    // //   // const voice_button1 = await $('');
    // //   // await voice_button1 .click();
    // //   // await driver.pause(2000);

    // //   // // const duration_select = await $('');
    // //   // // await duration_select .click();
    // //   // // await driver.pause(2000);

    // //   // const quantity = await $('');
    // //   // await quantity .click();
    // //   // await driver.pause(2000);

    // //   // const quantityvoice = await $('');
    // //   // await quantityvoice  .click();
    // //   // await driver.pause(2000);

    // //   // const when_dropdown = await $('');
    // //   // await when_dropdown .click();
    // //   // await driver.pause(2000);

    // //   // const when_selectvoice = await $('');
    // //   // await when_selectvoice .click();
    // //   // await driver.pause(2000);

    // //   // const voice_button1 = await $('');
    // //   // await voice_button1 .click();
    // //   // await driver.pause(2000);

    // //   // const when_remarks = await $('');
    // //   // await when_remarks .click();
    // //   // await driver.pause(2000);

    // //   // // await when_remarks.setValue('add something about the duration and quantity');   //Manual Entry
    // //   // // await driver.pause(2000);

    // //   // const submit_button= await $('');
    // //   // await submit_button .click();
    // //   // await driver.pause(2000);

    // //   // const casesheet_tab= await $('');
    // //   // await casesheet_tab .click();
    // //   // await driver.pause(2000);

    // //   // const casesheet_submit= await $('');
    // //   // await casesheet_submit .click();
    // //   // await driver.pause(2000);

    // //   // const close_yes= await $('');
    // //   // await close_yes .click();
    // //   // await driver.pause(2000);

    // //   // const preview= await $('');
    // //   // await preview .click();
    // //   // await driver.pause(2000);

    // //   // const backbutton= await $('');
    // //   // await backbutton .click();
    // //   // await driver.pause(2000);

    // //   // const payment_button= await $('');    //// TO according to the patient////
    // //   // await payment_button.click();
    // //   // await driver.pause(2000);

    // //   // const cash_option = await $('');
    // //   // await cash_option.click();
    // //   // await driver.pause(2000);

    // //   // const endconsultation_option = await $('');
    // //   // await endconsultation_option.click();
    // //   // await driver.pause(2000);

    // //   // const backtomenu = await $('');
    // //   // await backtomenu.click();
    // //   // await driver.pause(2000);

    // //   // const select_billing = await $('');
    // //   // await select_billing.click();
    // //   // await driver.pause(2000);

    // //   // const billinghistory_tab = await $('');
    // //   // await billinghistory_tab.click();
    // //   // await driver.pause(2000);

    // //   // const pdf_button = await $('');
    // //   // await pdf_button .click();
    // //   // await driver.pause(2000);

    // //   // const print_token = await $('');
    // //   // await  print_token .click();
    // //   // await driver.pause(2000);
    // //   // });
    // //   });
    // });
  });
});
