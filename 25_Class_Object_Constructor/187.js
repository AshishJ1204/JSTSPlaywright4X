let a = 10; // this variable defined outside class can be called inside constructor only else gives red underline
class Car{
    b; // this variable (not static in nature) defined inside class does not require 
    // declaration as let can be called inside constructor only else gives red underline
    constructor(){
        console.log(a);
        this.b = 10;
    }
}
let obj= new Car();
let obj2= new Car();