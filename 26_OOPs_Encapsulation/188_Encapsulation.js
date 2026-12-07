class Person{
    // hide my varable
    #child1;
    #child2;

        constructor(name,child1,child2) {
            this.name = name;
            this.#child1 = child1;
            this.#child2 = child2;
        }
            getchild(){ // get function is mother fuction
                return this.#child1;
            }
            setchild(changed_name){ // wife
                this.#child1 = changed_name;
            }

            
} // constructor outside class body
    let p = new Person( "Baba", "Ashish", "Prat");
    console.log(p.getchild()); // console.log(p.#child1); // gives red underline as
    // it is private variable. Error shown is : // Property '#child1' is not 
    // accessible outside class 'Person' because it has a private identifier.
    p.setchild("Ash");
    console.log(p.getchild());

    console.log(p.name); // name is available as it is public variable.
    p.name = "Amit";