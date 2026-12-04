class Credentials{
    #apiKey; // this is an Private(# means private) Variable/Attribute,here
    //need not use 'let' for this variable & currenly it's in unassigned state
// #apiKey is not initialised as of now.    
    constructor(user, key){ // 2 parameters means its Parameterised constructor
        this.user = user; //public in nature as there is no# & it's allowed outside class
        this.#apiKey = key; // value of private variable #apiKey will be 
        // whatever i.e. key given by constructor so key value will get 
        //  stored in #apiKey so #apiKey will be initialised here.
        // 'this' is current object reference. this is keyword which will say
        // that value of 'key' will be assigned to #apiKey, this.#apiKey means
        // my own variable
        // apiKey is private in nature means it will be available in above 
        // constructor, below function apiKey() but within class Credentials
    }
        apiKey(){ // no need to write function keyword here in class Credentials
            return this.#apiKey;
        }
}

let cred = new Credentials("admin", "#scret_key_1234"); // here we are creating a 
// new object and object ref as cred
console.log(cred.user);
//console.log(cred.#apiKey);

// Program explain:
// Credentials is a blueprint for making an object that stores a username and an API key.
//  The #apiKey line creates a private space for the key. It starts out empty, and you 
//  don’t need let to declare it.
// When new Credentials("admin", "#scret_key_1234") runs, the constructor receives
// "admin" as user and the key as key. It saves the username in this.user, which is
//  public, and saves the key in this.#apiKey, which is private. Here, this means “the 
//  particular credentials object being set up.”
// The apiKey() method can read that private value and return it. Code outside the 
// class can call cred.apiKey(), but it can’t directly read cred.#apiKey. In this 
// example, console.log(cred.user) prints admin; it doesn’t print the API key. 
// For a real API key, avoid putting it directly in source code—load it from an
//  environment variable instead.

// the whole flow:
// class Credentials
//        ↓
// Define the blueprint
//        ↓
// #apiKey
// Declare private property
//        ↓
// constructor(user, key)
// Define how values will be received
//        ↓
// this.user = user
// Store username
//        ↓
// this.#apiKey = key
// Store API key privately
//        ↓
// apiKey()
// Define method to retrieve private key
//        ↓
// new Credentials("admin", "...")
// Create object → constructor executes
//        ↓
// cred.user
//        ↓
// admin