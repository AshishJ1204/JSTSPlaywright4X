// Primitive types

let namee: string = "John";
let age: number = 30;
let pi: number = 3.14;
let distance_to_moon: number = 398765434567;

let isActive: boolean = true;
let nothing: null = null;

let notDefined: undefined = undefined;

//let pi: float = 3.14; we dont have float in TS/JS

//Arrays
let numbers: number[] = [1,2,3]; 
let names: Array<string> = ["John", "Jane"];

let message: string = "Hello, Typescript";
let count: number = 42;

// Any (avoid when possible)
let anything: any = "hello";

// Unknown (safer than any)
let unknown: unknown = "hello";