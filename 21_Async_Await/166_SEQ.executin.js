// IMP : need to understand this program in proper way

function apiCall(name){ 
    return new Promise(function(resolve){ 
                        setTimeout(function() { 
                            resolve(name, "200 ok");
}, 1000);
})
}
// setTimeout() is a built-in method that schedules a function to run once after a specified
// delay in milliseconds. const timeoutId = setTimeout(callback, delay, arg1, arg2, ...);

// apiCall(name) creates and returns a Promise, which represents a result that will be available 
// later.The Promise executor schedules a callback with setTimeout; after one second, that callback 
// calls resolve, marking the Promise as fulfilled.
// The Promise’s fulfilled value is name. Although resolve is passed "200 ok" as a second argument,
// Promise resolution uses only the first argument. To return both the name and status, pass
// one combined value, such as an object, to resolve.
async function sequentialTest(){
    console.log("Starting of test");
    let start = Date.now(); // starting point
let r1 = await apiCall("Login"); // here we are calling above function apiCall so using
//  await and assigned to r1
console.log(r1);
let r2 = await apiCall("Dashboard");
console.log(r2);
let r3 = await apiCall("Support");
console.log(r3);

console.log("Time: ~" + (Date.now() - start) + "ms"); // ending point
}
sequentialTest();