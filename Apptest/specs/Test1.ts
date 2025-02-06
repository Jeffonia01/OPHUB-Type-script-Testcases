// //"appium:appPackage": "com.plenome.ophub",
// //"appium:appWaitActivity": "com.plenome.ophub.views.MainActivity",
// // "app : app9.apk"
// //  specs: [ './Apptest/specs/Test1.ts']

// describe("My Login application", () => {
//   var originalTimeout: number;

//   beforeEach(function () {
//     originalTimeout = jasmine.DEFAULT_TIMEOUT_INTERVAL;
//     jasmine.DEFAULT_TIMEOUT_INTERVAL = 100000;
//   });

//   afterEach(function () {
//     jasmine.DEFAULT_TIMEOUT_INTERVAL = originalTimeout;
//   });

//   it("It Sholud Validate the Email and Password", async () => {
//     await driver.pause(1000);

//     const Email = await $(
//       '/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.ScrollView/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.EditText'
//     );
//     await Email.click();
//     await Email.setValue("venktrmn2114@gmail.com");
//     await driver.pause(1000);

//     const Password = await $(
//       '/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.ScrollView/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.RelativeLayout[1]/android.widget.EditText'
//     );
//     await Password.click();
//     await Password.setValue("Venkat@123");
//     await driver.pause(1000);

//     const Password_eye = await $(
//       '/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.ScrollView/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.RelativeLayout[1]/android.widget.CheckBox'
//     );
//     await Password_eye.click();
//     await driver.pause(1000);


//     const Signin = await $(
//       '/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.ScrollView/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.Button'
//     );
//     await Signin.click();
//     await driver.pause(1000);

//     // const Book_Appointment = await $(
//     //   '/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/androidx.drawerlayout.widget.DrawerLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.RelativeLayout[1]/android.widget.Button'
//     // );
//     // await Book_Appointment.click();
//     // await driver.pause(1000);



//       const Qr = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPatientId"]');
//       await Qr.click();
//       await driver.pause(10000);

//       const Select_Doctor = await $('/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/androidx.drawerlayout.widget.DrawerLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout[1]/android.widget.Button[2]');
//         await Select_Doctor.click();
//         await driver.pause(3000);

//         const Filter = await $('/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/androidx.drawerlayout.widget.DrawerLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.RelativeLayout[1]/android.widget.ImageView[2]');
//         await Filter.click();
//         await driver.pause(3000);

//         const Select_spec = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.RelativeLayout[3]/android.widget.Spinner/android.widget.TextView');
//         await Select_spec.click();
//         await driver.pause(3000);

//         const Cardio = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.ListView/android.widget.TextView[7]');
//         await Cardio.click();
//         await driver.pause(3000);

//         const Submit = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.Button[2]');
//         await Submit.click();
//         await driver.pause(3000);

//         const Doc_Venkat = await $('/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/androidx.drawerlayout.widget.DrawerLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.RelativeLayout[2]/androidx.recyclerview.widget.RecyclerView/android.widget.LinearLayout[2]/android.widget.Button');
//         await Doc_Venkat.click();
//         await driver.pause(3000);

        

//         const day_28_9 = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.FrameLayout[2]/androidx.recyclerview.widget.RecyclerView/android.widget.LinearLayout[2]/android.widget.TextView[1]');
//         await day_28_9.click();
//         await driver.pause(3000);

//         const evening = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.ScrollView/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.HorizontalScrollView/android.widget.LinearLayout/android.widget.TextView[2]');
//         await evening.click();
//         await driver.pause(3000);

//         const day_27_9 = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.FrameLayout[2]/androidx.recyclerview.widget.RecyclerView/android.widget.LinearLayout[1]/android.widget.TextView[2]');
//         await day_27_9.click();
//         await driver.pause(3000);

//         const Morning = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.ScrollView/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.HorizontalScrollView/android.widget.LinearLayout');
//         await Morning.click();
//         await driver.pause(3000);

        

        


//         const Confirm = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.Button');
//         await Confirm.click();
//         await driver.pause(9000);

//         const Paylater = await $('/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/androidx.drawerlayout.widget.DrawerLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.RelativeLayout/android.widget.ScrollView/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.LinearLayout[2]/android.widget.Button[1]');
//         await Paylater.click();
//         await driver.pause(3000);

//         const Print_Token_Cancel = await $('');
//         await Print_Token_Cancel.click();
//         await driver.pause(3000);

//         const Start_Consultation = await $('');
//         await Start_Consultation.click();
//         await driver.pause(3000);

//         const Close_Consultation = await $('');
//         await Close_Consultation.click();
//         await driver.pause(3000);

//         const ok = await $('');
//         await ok.click();
//         await driver.pause(3000);

//         const Payment = await $('');
//         await Payment.click();
//         await driver.pause(3000);

//         const Cash = await $('');
//         await Cash.click();
//         await driver.pause(3000);

//         const Payment_ID = await $('');
//         await Payment_ID.isDisplayed();
//         await driver.pause(3000);

//         const Menu = await $('');
//         await Menu.click();
//         await driver.pause(3000);

//         const Appointment = await $('');
//         await Appointment.click();
//         await driver.pause(3000);

//         // const Inprogress = await 



        



//     //   const Continue = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnContinue"]');
//     //   await Continue.click();
//     //   await driver.pause(6000);

//     //   const abhaNumberElement = await $('//android.widget.TextView[@text="ABHA Number"]');
//     //   const isAbhaNumberDisplayed = await abhaNumberElement.isDisplayed();

//     //   if (isAbhaNumberDisplayed) {
//     //     console.log('ABHA Number exists, pressing back button...');
//     //     await driver.back();
//     //     await driver.pause(1000);
//     // } else
//     // {
//     //   const Set_Value = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPatientId"]');
//     //   await Set_Value.setValue('9884294430');
//     //   await driver.pause(1000);

//     // }
//   });
// });

// describe("ABHA Number Verification and Patient Details Entry", () => {

  
//   const patients = [
    
//     // {
//     //   phoneNumber: "9840312321",
//     //   name: "Jacob Vinoth",
//     //   dob: "01-01-1979",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 45,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9444942001",
//     //   name: "Muthukamatchi",
//     //   dob: "01-01-1976",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 48,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9884241755",
//     //   name: "Usha",
//     //   dob: "01-01-1963",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 61,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9500676101",
//     //   name: "Purushothaman",
//     //   dob: "01-01-1988",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 36,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "8667229644",
//     //   name: "Logesh",
//     //   dob: "01-01-2002",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 22,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9962546011",
//     //   name: "Monish",
//     //   dob: "01-01-2011",
//     //   gender: "Male",
//     //   salutation: "Master.",
//     //   age: 13,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9176634345",
//     //   name: "Rajeshwari C",
//     //   dob: "01-01-1965",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 59,
//     //   place: "Chennai Andaman and Nicobar Islands",
//     // },
//     // {
//     //   phoneNumber: "9894284665",
//     //   name: "Sivabackiyam",
//     //   dob: "01-01-1959",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 65,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9941562388",
//     //   name: "Sathish Kumar",
//     //   dob: "01-01-1984",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 40,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9941162032",
//     //   name: "Jeeva",
//     //   dob: "01-01-1974",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 50,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9566034134",
//     //   name: "Saravin",
//     //   dob: "01-01-1993",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 31,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "8608787771",
//     //   name: "Abirami",
//     //   dob: "01-01-1992",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 32,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9788170669",
//     //   name: "Logabala Victor",
//     //   dob: "01-01-1989",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 35,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "7092149903",
//     //   name: "Rithish Kumar",
//     //   dob: "01-01-2007",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 17,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9962124433",
//     //   name: "Rajkumar",
//     //   dob: "01-01-2003",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 21,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9948851489",
//     //   name: "Pasupuleti Nageswara Rao",
//     //   dob: "01-01-1956",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 68,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "8072249221",
//     //   name: "Yamini",
//     //   dob: "01-01-1985",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 39,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "8884102663",
//     //   name: "Dhanaraj",
//     //   dob: "01-01-1990",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 34,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "7708550977",
//     //   name: "Janakiamma",
//     //   dob: "01-01-1938",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 86,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "8610205586",
//     //   name: "Gurusamy",
//     //   dob: "01-01-1940",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 84,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9941369035",
//     //   name: "Swetha",
//     //   dob: "01-01-2010",
//     //   gender: "Female",
//     //   salutation: "Ms.",
//     //   age: 14,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9841026976",
//     //   name: "Charles Edward",
//     //   dob: "01-01-1938",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 86,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9962171777",
//     //   name: "Seethalakshmi",
//     //   dob: "01-01-1991",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 33,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "6380957168",
//     //   name: "Gowtham",
//     //   dob: "01-01-2002",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 22,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "7845282021",
//     //   name: "Kanchana",
//     //   dob: "01-01-1947",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 77,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9884500965",
//     //   name: "Vaishnavi",
//     //   dob: "01-01-1995",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 29,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9840128673",
//     //   name: "Sundhararaman",
//     //   dob: "01-01-1973",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 51,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "7845282021",
//     //   name: "Ammu G",
//     //   dob: "01-01-1981",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 43,
//     //   place: "Chennai Tamil Nadu",
//     // },

//     // {
//     //   phoneNumber: "8754510720",
//     //   name: "Padmanaban",
//     //   dob: "01-01-1998",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 26,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9659062659",
//     //   name: "Ravichandran",
//     //   dob: "01-01-1985",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 39,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9003005039",
//     //   name: "Devi",
//     //   dob: "01-01-1982",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 42,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9841026741",
//     //   name: "Pattammal",
//     //   dob: "01-01-1948",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 76,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9884235975",
//     //   name: "Madhan Kumar",
//     //   dob: "01-01-1987",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 37,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9841026742",
//     //   name: "Paramasivam",
//     //   dob: "01-01-1956",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 68,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9841026743",
//     //   name: "Ananthalakshmi",
//     //   dob: "01-01-1959",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 65,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9962112345",
//     //   name: "Premnath",
//     //   dob: "01-01-1995",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 29,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "8754510721",
//     //   name: "Sridevi",
//     //   dob: "01-01-1993",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 31,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9841054321",
//     //   name: "Saravanan",
//     //   dob: "01-01-1980",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 44,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9087654321",
//     //   name: "Madhavi",
//     //   dob: "01-01-1981",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 43,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9789898989",
//     //   name: "Rajan",
//     //   dob: "01-01-1978",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 46,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9445123456",
//     //   name: "Lakshmi",
//     //   dob: "01-01-1968",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 56,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "7890123456",
//     //   name: "Subramanian",
//     //   dob: "01-01-1955",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 69,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9876543210",
//     //   name: "Ramesh",
//     //   dob: "01-01-1970",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 54,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9001234567",
//     //   name: "Sudha",
//     //   dob: "01-01-1965",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 59,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9845012345",
//     //   name: "Sundari",
//     //   dob: "01-01-1947",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 77,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9998765432",
//     //   name: "Manikandan",
//     //   dob: "01-01-1988",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 36,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "8765432190",
//     //   name: "Nirmala",
//     //   dob: "01-01-1990",
//     //   gender: "Female",
//     //   salutation: "Mrs.",
//     //   age: 34,
//     //   place: "Chennai Tamil Nadu",
//     // },
//     // {
//     //   phoneNumber: "9876012345",
//     //   name: "Balaji",
//     //   dob: "01-01-1976",
//     //   gender: "Male",
//     //   salutation: "Mr.",
//     //   age: 48,
//     //   place: "Chennai Tamil Nadu",
//     // },

//     {
//         phoneNumber: "9876012345",
//         name: "Balaji",
//         dob: "01-01-1976",
//         gender: "Male",
//         salutation: "Mr.",
//         age: 48,
//         place: "Chennai Tamil Nadu",
//       },

//       {
//         phoneNumber: "9344269524",
        
//       },



//   ];

//   patients.forEach((patient) => {
//     it(`should enter phone number ${patient.phoneNumber}, validate Upcoming_Consultation or enter patient details for ${patient.name}`, async () => {
     
//      const Book_Appointment = await $(
//       '/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/androidx.drawerlayout.widget.DrawerLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.RelativeLayout[1]/android.widget.Button'
//     );
//     await Book_Appointment.click();
//     await driver.pause(1000);

//       const phoneNumberField = await $(
//         '/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/androidx.drawerlayout.widget.DrawerLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.ScrollView/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.EditText[2]'
//       );
//       await phoneNumberField.setValue(patient.phoneNumber);
//       await driver.pause(1000);

//       const Continue = await $(
//         '/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/androidx.drawerlayout.widget.DrawerLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.ScrollView/android.widget.LinearLayout/android.widget.Button[1]'
//       );
//       await Continue.click();
//       await driver.pause(1000);

//       const Upcoming_Consultation = await $(
//         '//android.widget.LinearLayout[@content-desc="Upcoming Consultation"]/android.widget.TextView'
//       );

//       if (await Upcoming_Consultation.isDisplayed()) {
//         console.log(
//           `Upcoming_Consultation exists for phone number ${patient.phoneNumber}. Pressing back.`
//         );

//         const Select_Doctor = await $('/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/androidx.drawerlayout.widget.DrawerLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout[1]/android.widget.Button[2]');
//         await Select_Doctor.click();
//         await driver.pause(3000);

//         const Filter = await $('/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/androidx.drawerlayout.widget.DrawerLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.RelativeLayout[1]/android.widget.ImageView[2]');
//         await Filter.click();
//         await driver.pause(3000);

//         const Select_spec = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.RelativeLayout[3]/android.widget.Spinner/android.widget.TextView');
//         await Select_spec.click();
//         await driver.pause(3000);

//         const Cardio = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.ListView/android.widget.TextView[7]');
//         await Cardio.click();
//         await driver.pause(3000);

//         const Submit = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.Button[2]');
//         await Submit.click();
//         await driver.pause(3000);

//         const Doc_Venkat = await $('/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/androidx.drawerlayout.widget.DrawerLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.RelativeLayout[2]/androidx.recyclerview.widget.RecyclerView/android.widget.LinearLayout[2]/android.widget.Button');
//         await Doc_Venkat.click();
//         await driver.pause(3000);

//         // const day_27_9 = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.FrameLayout[2]/androidx.recyclerview.widget.RecyclerView/android.widget.LinearLayout[1]/android.widget.TextView[2]');
//         // await day_27_9.click();
//         // await driver.pause(3000);

//         // const Morning = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.ScrollView/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.HorizontalScrollView/android.widget.LinearLayout');
//         // await Morning.click();
//         // await driver.pause(3000);

//         // const day_28_9 = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.FrameLayout[2]/androidx.recyclerview.widget.RecyclerView/android.widget.LinearLayout[2]/android.widget.TextView[1]');
//         // await day_28_9.click();
//         // await driver.pause(3000);

//         // const evening = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.ScrollView/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.HorizontalScrollView/android.widget.LinearLayout/android.widget.TextView[2]');
//         // await evening.click();
//         // await driver.pause(3000);

        

//         const day_28_9 = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.FrameLayout[2]/androidx.recyclerview.widget.RecyclerView/android.widget.LinearLayout[1]/android.widget.TextView[1]');
//         await day_28_9.click();
//         await driver.pause(3000);

//         const evening = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.ScrollView/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.HorizontalScrollView/android.widget.LinearLayout/android.widget.TextView[2]');
//         await evening.click();
//         await driver.pause(3000);

//         const day_27_9 = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.FrameLayout[2]/androidx.recyclerview.widget.RecyclerView/android.widget.LinearLayout[2]/android.widget.TextView[2]');
//         await day_27_9.click();
//         await driver.pause(3000);

//         const Morning = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.ScrollView/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.HorizontalScrollView/android.widget.LinearLayout');
//         await Morning.click();
//         await driver.pause(3000);


//         const Confirm = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.Button');
//         await Confirm.click();
//         await driver.pause(9000);

//         const Paylater = await $('/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/androidx.drawerlayout.widget.DrawerLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.RelativeLayout/android.widget.ScrollView/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.LinearLayout[2]/android.widget.Button[1]');
//         await Paylater.click();
//         await driver.pause(3000);

//         const Print_Token = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.ScrollView/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.LinearLayout[6]/android.widget.Button[1]');
//         await Print_Token.click();
//         await driver.pause(3000);





//         const Doc_Dhesingaraja = await $('/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/androidx.drawerlayout.widget.DrawerLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.LinearLayout/android.widget.RelativeLayout[2]/androidx.recyclerview.widget.RecyclerView/android.widget.LinearLayout[1]/android.widget.Button');
//         await Doc_Dhesingaraja.click();
//         await driver.pause(3000);




//         const back_button = await $(
//           '//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgBack"]'
//         );


//         await back_button.click();
//         await driver.pause(1000);
//       } else {
//         console.log(
//           `Upcoming_Consultation not found for phone number ${patient.phoneNumber}. Entering patient details.`
//         );

//         const nameField = await $(
//           '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtName"]'
//         );
//         const dobField = await $(
//           '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtDob"]'
//         );
//         const genderDropdown = await $(
//           '//android.widget.Spinner[@resource-id="com.plenome.ophub:id/spinGender"]'
//         );
//         const Agefield = await $(
//           '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAge"]'
//         );
//         const salutation = await $(
//           '/hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/androidx.drawerlayout.widget.DrawerLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.RelativeLayout/android.widget.ScrollView/android.widget.LinearLayout/android.widget.LinearLayout/android.widget.LinearLayout[2]/android.widget.LinearLayout/android.widget.Spinner'
//         );
//         const address = await $(
//           '//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPermenantAddr"]'
//         );

//         await nameField.setValue(patient.name);
//         await dobField.setValue(patient.dob);
//         await Agefield.setValue(patient.age);
//         await address.setValue(patient.place);

//         await salutation.click();

//         if (patient.salutation === "Mr.") {
//           const salutationMr = await $('/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.ListView/android.widget.TextView[1]');
//           await salutationMr.click();
//           await driver.pause(1000);
//         } else {
//           const salutationMrs = await $(
//             '/hierarchy/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.ListView/android.widget.TextView[2]'
//           );
//           await salutationMrs.click();
//           await driver.pause(1000);
//         }

//         await genderDropdown.click();

//         await driver.pause(1000);

//         if (patient.gender === "Male") {
//           const genderMale = await $('//android.widget.TextView[@text="Male"]');
//           await genderMale.click();
//           await driver.pause(1000);
//         } else {
//           const genderFemale = await $(
//             '//android.widget.TextView[@text="Female"]'
//           );
//           await genderFemale.click();
//           await driver.pause(1000);
//         }

//         await driver.pause(1000);
//         const Submit = await $(
//           '//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]'
//         );
//         await Submit.click();
//         await driver.pause(1000);

//         const Upcoming_Consultation = await $(
//           '//android.widget.LinearLayout[@content-desc="Upcoming Consultation"]'
//         );
//         expect(Upcoming_Consultation.isDisplayed());
//         await driver.pause(1000);

//         const back_button = await $(
//           '//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgBack"]'
//         );
//         await back_button.click();
//         await driver.pause(1000);

//         await back_button.click();
//         await driver.pause(1000);
//       }
//     });
//   });
// });



 
describe("OP Hub Login Application for Existing Patient", () => {
    let originalTimeout: number;
    beforeEach(function () {
      originalTimeout = jasmine.DEFAULT_TIMEOUT_INTERVAL;
      jasmine.DEFAULT_TIMEOUT_INTERVAL = 100000;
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
    await emailField.click();
    await driver.pause(2000);
 
    // Enter an invalid email address (e.g., missing '@' symbol)
    await emailField.setValue('invalidemail.com');  // Use 'emailField', not 'email_Field'
    await driver.pause(2000);
 
        const Password = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]');
        await Password.setValue('Venkat@123');
        await driver.pause(5000);
 
        const Signin = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_login"]');
        await Signin.click();
        await driver.pause(5000);
 
        const okbutton = await $('//android.widget.Button[@resource-id="android:id/button1"]');
        await okbutton.click();
        await driver.pause(5000);
 
 
   
 
        // it("It Sholud inValidate the Email and Password", async () => {
 
        await emailField.clearValue();
        await driver.pause(1000);
       
        // const Email1id = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/email"]');
        // await Email1id.click();
        // await driver.pause(2000);
 
        await emailField.setValue('bv.abishek@gmail.com');
        await driver.pause(2000);
 
        const Password_i = await $('//android.widget.CheckBox[@resource-id="com.plenome.ophub:id/chkPassword"]');
        await Password_i.click();
        await driver.pause(2000);
 
        // await password_i.clearValue();
        // await driver.pause(1000);
 
 
        const Password1 = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/password"]');
        await Password1.setValue('Shek@123');
        await driver.pause(5000);
 
        // const okbutton_i = await $('//android.widget.Button[@resource-id="android:id/button1"]');
        // await okbutton_i.click();
        // await driver.pause(5000);
 
        // const Password_i = await $('//android.widget.CheckBox[@resource-id="com.plenome.ophub:id/chkPassword"]');
        // await Password_i.click();
        // await driver.pause(2000);
 
        const Rememberme = await $('//android.widget.CheckBox[@resource-id="com.plenome.ophub:id/chkRemPwd"]');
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
 
        const Sign_in = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_login"]');
        await Sign_in.click();
        await driver.pause(5000);
 
        // const okbutton = await $('//android.widget.Button[@resource-id="android:id/button1"]');
        // await okbutton.click();
        // await driver.pause(5000);
      });
 
    it("Book appointment", async () => {
 
        const bookAppointmentButton = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btn_book_appointment"]');
        await bookAppointmentButton.click();
        await driver.pause(5000);
 
        const phone_number = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPhoneNo"]');
        await phone_number.setValue('8778757957');
        await driver.pause(5000);
 
        const continue_b = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnContinue"]');
        await continue_b.click();
        await driver.pause(2000);
 
        const patientprofile_back = await $('//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgBack"]');
        await patientprofile_back.click();
        await driver.pause(2000);
 
        const add_new_patient = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnAddNewPatient"]');
        await add_new_patient .click();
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
 
        const DOB_calender= await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtDob"]');
        await DOB_calender.click();
        await DOB_calender.setValue('01-10-2001');
        await driver.pause(2000);
 
 
        // const DOB_calenderselect= await $('//android.view.View[@content-desc="23 October 2024"]');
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
 
        const Address_per = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPermenantAddr"]');
        await Address_per .click();
        await Address_per.setValue('Tharamani');
        await driver.pause(2000);
       
        const submit_button = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
        await submit_button .click();
        await driver.pause(2000);
 
        const permission_allow11 = await $('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_button"]');
        await permission_allow11.click();
        await driver.pause(2000);
 
 
        const Edit_profiel = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnEdit"]');
        await Edit_profiel .click();
        await driver.pause(2000);
 
        const Edit_age = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtAge"]');
        await Edit_age .click();
        await Edit_age.setValue('20');
        await driver.pause(2000);
 
        const phone_number1 = await $('//android.widget.EditText[@resource-id="com.plenome.ophub:id/edtPrimaryNo"]');
        await phone_number1 .click();
        await phone_number.setValue('9443786955');
        await driver.pause(2000);
 
        const Edit_submit = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
        await Edit_submit .click();
        await driver.pause(4000);
 
      });
 
 
    it("selectdoctor", async () => {
 
        const permission_allow1 = await $('//android.widget.Button[@resource-id="com.android.permissioncontroller:id/permission_allow_button"]');
        await permission_allow1.click();
        await driver.pause(2000);
 
 
 
        const Select_Docter1 = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSelDoctor"]');
        await Select_Docter1.click();
        await driver.pause(2000);
 
        const Select_jayamani = await $('(//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"])[2]');
        await Select_jayamani.click();
        await driver.pause(2000);
 
        const confirm_jayamani = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnConfirm"]');
        await confirm_jayamani.click();
        await driver.pause(2000);
 
 
 
        const Select_close = await $('//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgClose"]');
        await Select_close.click();
        await driver.pause(2000);
 
        const filter_doctor = await $('//android.widget.ImageView[@resource-id="com.plenome.ophub:id/imgFilter"]');
        await filter_doctor.click();
        await driver.pause(2000);
 
        const filter_specialitydropdown = await $('//android.view.View[@resource-id="com.plenome.ophub:id/viewSpeciality"]');
        await filter_specialitydropdown.click();
        await driver.pause(2000);
 
        const filter_specialitycardio = await $('(//android.widget.TextView[@text="Cardiologyist"])[1]');
        await filter_specialitycardio.click();
        await driver.pause(2000);
 
        const filter_specialitysubmit = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"]');
        await filter_specialitysubmit.click();
        await driver.pause(2000);
 
       const Doc_dhesin = await $('(//android.widget.Button[@resource-id="com.plenome.ophub:id/btnSubmit"])[1]');
        await Doc_dhesin.click();
        await driver.pause(2000);
 
        const date1 = await $('//android.widget.TextView[@resource-id="com.plenome.ophub:id/tvWeekDay" and @text="SAT"]');
        await date1.click();
        await driver.pause(2000);
 
        const slot = await $('//android.widget.TextView[@text="14:30:00 - 14:55:00"]');
        await slot.click();
        await driver.pause(2000);
 
        const confirmslot = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnConfirm"]');
        await confirmslot.click();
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

 
 
        const confirm_appoinment = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnConfirmAppt"]');
        await confirm_appoinment.click();
        await driver.pause(5000);
 
        const Tok_cancel = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/cancel_button"]');
        await Tok_cancel.click();
        await driver.pause(2000);
 
 
 
 
 
        const start_consultation = await $('//android.widget.Button[@resource-id="com.plenome.ophub:id/btnStartConsultation"]');
        await start_consultation.click();
        await driver.pause(2000);

});

});
