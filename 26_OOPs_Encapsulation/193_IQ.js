class Environment {
    constructor(name = "Staging", port = 3000) {
        this.name = name;
        this.port = port;
    }
        getURL() {
           return "http://" + this.name + ":" + this.port ;
         //console.log("http://" + "this.name" + ":" + "this.port");// optional another way
        }
}
let env1 = new Environment(); // default values will be used if no arguments are passed
let env2 = new Environment("production", "8080");

console.log(env1.getURL());
console.log(env2.getURL());

// 1.  when there is return statement in getURL() method then we can call the method
// and it will return the output and we can print it using console.log()
// 2. when there is console statement in getURL() method then we can call the
// method and it will print the output
