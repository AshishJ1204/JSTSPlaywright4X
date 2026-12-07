class Father {
    eat() {
        console.log("Hi eating")
    }
}
class Son extends Father { // single inheritance is widely is used POM
    walk() {
        console.log("Hi walking")
    }
}

const s = new Son();
const f = new Father();

s.eat();
s.walk();

f.eat();
// f.walk(); // this will give error because walk() method is not present in Father class