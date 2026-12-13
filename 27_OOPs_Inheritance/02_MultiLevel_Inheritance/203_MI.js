// Grand Father -> Father -> Son

class BasePage{
    constructor(name){// name means pagename e.g. Homepage
        this.name = name;
    }
    open() {
        console.log("[OPEN] " + this.name); // open that page i.e. Homepage
    }
}
class AuthPage extends BasePage {
    login(user) {
        console.log("[LOGIN] " + user);
    }
}
class AdminPage extends AuthPage {
    constructor() {
        super("Admin Panel");
    }

    manageUsers() {
        console.log("[ADMIN] Managing users");
    }
}

let admin = new AdminPage();
admin.open();
admin.login("superadmin");
admin.manageUsers();

// Program explanation:
// This example demonstrates **multilevel inheritance**: `BasePage` is the parent of
// `AuthPage`, and `AuthPage` is the parent of `AdminPage`. As a result, `AdminPage` inherits
//  behavior from both classes in the chain.
// `BasePage` stores a page name and provides `open()`. `AuthPage` adds `login(user)`.
//  `AdminPage` adds `manageUsers()` and calls `super("Admin Panel")` in its constructor so 
//  the `BasePage` constructor can initialize the name.
// When the code creates an `AdminPage`, it can call all three methods: `admin.open()` 
// prints `[OPEN] Admin Panel`, `admin.login("superadmin")` prints `[LOGIN] superadmin`, 
// and `admin.manageUsers()` prints `[ADMIN] Managing users`.