class TestCase{ // step 1: create a Class

    constructor(name_given, status_given, priority_given){ // create a Paramaterised 
    // constructor under this class
        this.name = name_given; // assign object this.variablename = 1st parameter
        this.status = status_given; // same as above for 2nd parameter
        this.priority = priority_given; // same as above for 3rd parameter

    }
    display(){ // a function is created in this case
        console.log(this.name + " -> " + this.status + " ->" + this.priority);
    }
}

let loginTest_ref = new TestCase("Login Test","PASS","P0");
let signupTest_ref = new TestCase("Signup Test","FAIL","P1");

loginTest_ref.display();
signupTest_ref.display();

// Program explain:
// TestCase is a blueprint for keeping information about a test. Each test has a name,
// a status, and a priority. The constructor runs when a new test is created and stores
// the three values on that particular test object.
// The first new TestCase(...) makes a login test marked PASS with priority P0. 
// The second makes a signup test marked FAIL with priority P1. The names loginTest_ref
// and signupTest_ref each point to their own separate test object.
// The display() method prints that object’s details, joined with arrows. Calling it 
// for both objects prints Login Test -> PASS ->P0 and Signup Test -> FAIL ->P1.