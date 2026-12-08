class TestCase {
    execute() {
        console.log("Running generic test");
    }
}
    class UnitTest extends TestCase { // child class 1
        execute() {
        console.log("Running unit test — checking one function");
    }

    }
    class APITest extends TestCase { // child class 2
         execute() {
        console.log("Running API test — sending HTTP request");
    }
    }
    class E2ETest extends TestCase { // child class 3
        execute() {
        console.log("Running E2E test — opening browser");
     }
    }
    let tests = [new UnitTest(), new APITest(), new E2ETest()]; // array of objects of
    //  different classes
    tests.forEach(function(test){
        test.execute();
    });
    
    // output will be
// Running unit test — checking one function
// Running API test — sending HTTP request
// Running E2E test — opening browser