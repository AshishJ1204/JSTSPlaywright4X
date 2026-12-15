// Arrow function annotations

// const multiply = function (a: number,b: number){
//     return a*b }

// If you want to make a normal function to arrow function, replace keywords 'function', 'return'
//  and curly braces by => arrow operator between the parameter and the function body.

const multiply = (a: number, b: number) => a * b;

// Object annotations
let userr: {name : string ; age: number} = { name: "John" , age: 30 };

function sayHello(msg: string): void { // void means return is empty
    console.log(msg)
}

// Function annotations
function greett(name:string) : string {
    return `Hello, ${name}!`;
}

function throwError(message: string): never {
    throw new Error(message);
}