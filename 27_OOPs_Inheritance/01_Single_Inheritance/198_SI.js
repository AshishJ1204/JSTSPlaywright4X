class BaseTest{
    setup(){
        console.log("Base: open browser");
    }
}
class APITest extends BaseTest{
    setup(){
        console.log("APITest: open browser");
    }
}
    let test = new APITest();
    test.setup(); // whoever object is created that function will be called
    //  automatically so here APITest class object is created so setup() of APITest 
    // will be called
