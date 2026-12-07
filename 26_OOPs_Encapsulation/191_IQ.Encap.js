// need to drill down this program, appeared difficult so just pasted here

class TestCase {
    #status = "not run";
    static #count = 0;
    constructor(name) {
        this.name = name;
        TestCase.#count++;
    }
    run(pass) {
       this.#status = pass ? "PASSED" : "FAILED";
    }
    getStatus() { 
        return this.#status; 
    }
    static getCount() { 
        return TestCase.#count; 
    }
    static setCount(v) {
        TestCase.#count = v;
    }
}
const tc = new TestCase("login");
tc.run(true);
console.log(tc.getStatus());
new TestCase("login");
new TestCase("login");
new TestCase("login");

console.log(TestCase.getCount())

// Program explanation:
// This JavaScript class demonstrates encapsulation with private instance and static 
// fields. The #status field belongs to each TestCase instance and can only be changed 
// or read through the class methods run() and getStatus().
// The static #count field belongs to the TestCase class itself rather than to 
// individual instances. It starts at 0, and the constructor increments it whenever a
// new test case is created. getCount() exposes the count, while setCount() allows
// controlled updates.
// The code creates tc, runs it with true, and updates #status to "PASSED" using the
// ternary expression pass ? "PASSED" : "FAILED". Therefore, console.log(tc.getStatus()) 
// prints PASSED.
// Three more instances are then created. Since the original instance also counts, 
// the static count becomes 4. Consequently, console.log(TestCase.getCount()) prints
// 4. The private fields cannot be accessed directly from outside the class, so code 
// must use the provided methods instead.