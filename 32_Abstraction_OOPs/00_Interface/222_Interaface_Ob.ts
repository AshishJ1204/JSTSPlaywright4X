interface BasePage {
    url: string
    title: string
}

interface LoginPage extends BasePage {
    usernameSelector: string;
    passwordSelector: string;
    loginButtonSelector: string;
}

interface FreeTrialPage extends BasePage {
    usernameSelector: string;
    submitButtonSelector: string;
}
const loginpage: LoginPage = {
    url: "/Login",
    title: "Login Page",
    usernameSelector: "#username",
    passwordSelector: "#password",
    loginButtonSelector: "#login-btn"
}
let freeTrialPage: FreeTrialPage = {
    url: "/free-trial",
    title: "Free Page",
    usernameSelector: "#username",
    submitButtonSelector: "#submit",
}

console.log("URL:", loginpage.url);
console.log("Title:", loginpage.title);
console.log("Username field:", loginpage.usernameSelector);

// These interfaces are like checklists for describing web pages. BasePage says 
// every page needs a url and a title. LoginPage and FreeTrialPage extend that 
// checklist, so they also need those two properties, plus their own selector 
// strings.
// loginpage follows the LoginPage checklist: it has the page URL and title, 
// and selectors for the username, password, and login button. freeTrialPage 
// follows the FreeTrialPage checklist, with selectors for the username and 
// submit button. TypeScript checks that these objects have the required 
// properties, but the interfaces don’t open a browser or interact with the 
// page by themselves.
// The three console.log lines print the login page’s URL, title, and username 
// selector. The free-trial page is created but isn’t printed or used 
// elsewhere in this example.