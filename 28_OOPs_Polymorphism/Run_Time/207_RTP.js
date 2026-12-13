// Runtime Polymorphism (Method Overriding)
class BaseTest {
    setup(){ 
        console.log("BaseTest: Open Browser");
    }
}

class APITest extends BaseTest{ // extends help to call setup functios if needed
    setup() {  // Parent class and child class both have same function. i.e. children 
    // can have a same class as father which is called as runtime polymorphism.
        console.log("APITest: Open Browser");
    }
}

let btest = new BaseTest(); // as we know compilation starts here. here new BaseTest() 
// is an object created dor base class
// btest is an object ref 
let test = new APITest();

test.setup(); // this will call setup function from API page obviously
btest.setup();


// Program explanation
// BaseTest defines a setup() method that prints BaseTest: Open Browser. APITest extends 
// BaseTest and provides its own setup() method with the same name. This is called method 
// overriding; it demonstrates runtime polymorphism because the method that runs depends on
//  the object’s actual class.
// test is an APITest object, so test.setup() calls the overridden method and prints 
// APITest: Open Browser. btest is a BaseTest object, so btest.setup() calls the base 
// implementation and prints BaseTest: Open Browser. The comments about compilation are
//  a little misleading here: JavaScript creates the objects when it executes the 
//  new expressions, and method selection happens when each method is called.