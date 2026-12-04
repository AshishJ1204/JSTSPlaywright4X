class Browser {

    constructor(name){ // one parameterised constructor
        this.name = name; // 1st attribute
        this.isOpen = true; // 2nd attribute, so total 2 attributes
        console.log(name, "browser launched");
    }
        startBrowser(){  // 1st behaviour
            console.log("Starting the browser");
        }

        closeBrowser(){  // 2nd behaviour, so total 2 behaviours
            console.log("Closing the browser");
        }
}

let chrome = new Browser("Chrome");
let firefox = new Browser("firefox");
console.log(chrome.isOpen);
chrome.closeBrowser();
chrome.startBrowser();