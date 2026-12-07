class Car{ // class body start
    #Engine; // private variable
        constructor(name, Enginename){ // constructor is a special function which runs
            // automatically when object is created
            this.name = name;
            this.#Engine = Enginename;
        }
    getEngine(){
        return this.#Engine;
    }
    setEngine(changed_name){
        this.#Engine = changed_name;
}

} // Class body ends

let tesla = new Car("Tesla", "V8");
//console.log(tesla.#Engine); // Error
console.log(tesla.getEngine());
tesla.setEngine("V9"); // we are outside instance of class so we can call setEngine 
// function to change the value of private variable #Engine
console.log(tesla.getEngine());

// output is :
// V8
// V9