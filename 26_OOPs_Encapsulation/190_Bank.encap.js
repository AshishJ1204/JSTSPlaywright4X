class ICICI {
    #balance;
    constructor(name, balance){
        this.name = name;
        this.#balance = balance; 
    }
    getBalance(){
        return this.#balance;
    }
    setBalance(balance, isCashier){
        if(isCashier){ // means if cashier is true then only we can change the balance
            this.#balance = balance; 
        } else {
            console.log("You are not authorized to change the balance");
        }
    }   
}
let Ashish = new ICICI("Ashish", 1000);
console.log(Ashish.getBalance());
Ashish.setBalance(10000, false); // we are outside instance of class so we can call
//  setBalance)
console.log(Ashish.getBalance());

let Cashier = new ICICI("Cashier", 2000);
console.log(Cashier.getBalance());
Cashier.setBalance(30000, true); // we are outside instance of class so we can call
//  setBalance)
console.log(Cashier.getBalance());