class Basepage{
    constructor(pagename){ // even if we don't pass any argumentit will print statements
       this.pagename = pagename;
}
    open(){
        console.log("opening the page");
    }
    close(){
        console.log("closing the page");
    }

}
    class Loginpage extends Basepage{
    
    }

    let page = new Loginpage();
    page.open();
    page.close();

