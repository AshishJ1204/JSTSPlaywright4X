let apiCall = new Promise(function(resolve, reject){
    // resolve({status: 200});
    reject("error");
});

apiCall.then(function(data){
    console.log(data)
})
       .catch(function(error){
    console.log(error)
})
       .finally(function(){
    //Always executed
    console.log("I will be executed anyhow !!");
});

// apiCall creates a Promise, but the resolve({status: 200}) line is commented out.
// Instead, it calls reject("error"), so the Promise is rejected with the value "error".
// The then() handler is for successful completion, so it does not run here.
//  The catch() handler receives the rejection value as error and logs "error".

// The finally() handler runs after the Promise settles, whether it succeeds or fails.
//  It logs "I will be executed anyhow !!". It does not receive the result or error;
//   it is typically used for cleanup or other actions that should happen either way.

// Explain no 2
// This code creates a Promise named apiCall. A Promise represents an eventual result: 
// it can be resolved successfully or rejected with an error.
// The resolve and reject functions are currently inactive at this point.
// The resolve({status: 200}); line is commented out, while reject("error"); rejects
//  the Promise immediately with the string "error".
// Because the Promise is rejected, the .then() callback is skipped and the .catch() 
// callback runs. It receives "error" and logs it to the console:
// Finally, .finally() always runs whether the Promise succeeds or fails. In this 
// example, it prints: I will be executed anyhow !!