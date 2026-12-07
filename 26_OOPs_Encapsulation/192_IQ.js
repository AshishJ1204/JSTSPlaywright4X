class Bug {
    constructor(title, severity) {
        this.title = title;
        this.severity = severity;
}
    display() {
        console.log ("[" + this.severity + "] " + this.title); 
      //  return [ this.severity ] + " : " + this.title; // if we use this return 
      // statement then we can use console.log(b1.display()) and 
      // console.log(b2.display()) to print the output as another way of printing the O/p

    }

}
let b1 = new Bug ("Login crash", "Critical");
let b2 = new Bug ("Typo in footer", "Low");

b1.display();
b2.display();
// console.log(b1.display());
// console.log(b2.display());

// 1. when there is console statement in getURL() method then we can call the
// method and it will print the output
// 2. when there is return statement in getURL() method then we can call the method
// and it will return the output and we can print it using console.log()