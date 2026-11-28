// drill down these programs as these are Imp
// async function riskyTest() {
//         try {
//             let data = await Promise.reject("Element not found"); // when you mention as reject
//             // then Element not found will get stored in 'err' parameter below in 'catch' and 
//          // wherever rejected means message in that sentence will be error
//         console.log(data);
//         }
//         catch (err) { 
//             console.log("Test Failed:", err );

//         }
//     }
//         riskyTest()

 async function apiTest(){
    try {
            let response = await Promise.resolve({Status: 201, body: "Created"});
            console.log("Status:", response.Status);
            console.log("Body:", response.body);
    }
    catch(error) {
        console.log("error is ");
    }
    finally{
        console.log("Test completed");
    }
 }
    apiTest();