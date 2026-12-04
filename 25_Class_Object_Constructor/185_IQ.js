// in JavaScript, you can access a static variable using ClassName.variableName
let a = 10;
class TestRunner {
    static totalTests = 0;
    static passCount = 0;

        constructor(name, passed){
            this.name = name;
            TestRunner.totalTests++; // 1
            if(passed){
                TestRunner.passCount++; // 1
            }
            console.log(a); // this variable defined outside class can be called 
            // inside constructor only else gives red underline
        }  
       
// non static function
ashish_fn() {
    return this.name;
}
// static function
    static summary() {
      return  TestRunner.passCount + "/" + TestRunner.totalTests +"Passed" ;
    }
        
} // class end

let t1 = new TestRunner("Login", true);
t1.ashish_fn();
console.log(TestRunner.summary());

let t2 = new TestRunner("Signup", false);
let t3 = new TestRunner("Cart", true);
let t4 = new TestRunner("Checkout", true);
console.log(TestRunner.summary());
// console.log(TestRunner.ashish_fn());