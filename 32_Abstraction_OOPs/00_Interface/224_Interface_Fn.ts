interface Calculator{
    add(a:number,b:number):number; // last 'number' return type
    subtract(a: number, b: number): number;
    // above are kind of incomplete functions in interfaces
}

const calc: Calculator = {
    add: (a,b) => a+b,
    subtract: (a, b) => a - b,
}

calc.add(3,4);


// If you want to make a normal function to arrow function, replace keywords 'function', 'return' and curly braces by => arrow operator between the parameter and the function body. e.g.
// Normal function:
// const add = function (a: number, b: number) {
//   return a+b }
// Arrow function:
// const add = (a: number, b: number) => a + b