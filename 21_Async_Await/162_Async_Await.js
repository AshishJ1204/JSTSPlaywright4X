// An async function always returns a promise.
// await reads the resolved value inside another async function.

function apiRequest(){ // this is function which returns a promise
    return new Promise(function(resolve){
        response({status : 200});
    });
}

async function runAPIRequest() { // when you see we are using await below then this
// function becomes async in nature
    let response = await apiRequest(); // whenever you have to wait for promise to
    //  finish you have to use await keyword previous to it
    console.log("API status :", response.status);
}
    runAPIRequest();

  //  Explain:
// apiRequest is a function that returns a Promise. Inside it, resolve should be
//  used to complete the Promise successfully:
// The selected code instead calls response(...), which is undefined and may cause a 
// ReferenceError. The line would need to use resolve(...).
// runAPIRequest is declared with async, which means it always returns a Promise.
// The await apiRequest() expression waits for apiRequest to resolve and assigns the
//  resolved object to response. JavaScript can then access response.status and print:


    