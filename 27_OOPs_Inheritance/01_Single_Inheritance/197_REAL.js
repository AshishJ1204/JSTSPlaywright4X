class Animal {
    constructor(name) {
        this.name = name;
}
    eat() {
        console.log(this.name + " is eating");
    }
    sleep() {
        console.log(this.name + " is sleeping");
    }
    foo() {
        console.log("foo called");
    }
}

    class Dog extends Animal{
        constructor(name, breed){
            super(name); // super is used to call the parent constructor
            this.breed = breed; // this step works only after calling super()
             //. It is used for the parent constructor. super means my 
            // parent/father.  when in child constructor you state super(name) 
            // means we are calling parent constructor by passing the name
        }
        bark(){
            super.foo(); // with super.fun() you can call function from parent class
            console.log(this.name + " is barking");  
            
        }
    }
    let dog = new Dog("Rex", "Labrador");
    dog.eat();
    dog.sleep();
    dog.bark();
    console.log(dog.breed);

    //Program Explanation:
//     Animal is the parent class. Its constructor stores the animal’s name, and its
//     eat(), sleep(), and foo() methods define behavior that animals can share.
// Dog extends Animal makes Dog a child class, so a dog inherits those methods.
//  The Dog constructor calls super(name) first to run the parent constructor and 
//  initialize name. It then stores the dog-specific breed. In a derived class 
//  constructor, super() must be called before using this.
// The bark() method demonstrates another use of super: super.foo() calls the parent
//  class’s foo() method. It then prints that the dog is barking. Creating new 
//  Dog("Rex", "Labrador") means dog.eat() and dog.sleep() use inherited methods,
//   dog.bark() prints the parent’s “foo called” message and Rex’s barking message, 
//   and dog.breed evaluates to "Labrador".