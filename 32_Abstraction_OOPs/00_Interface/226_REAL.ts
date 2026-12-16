// Imp and real world example

interface TestConfig{
    browser: string; // during definition of property value ; to be used
    headless: boolean;
    baseURL: string;
    timeOut?: number;
    retries?: number;
}

let LocalConfig: TestConfig = {
    browser: "Chrome", // during assigning value to a property value , to be used
    headless: true ,
    baseURL: "http://localhost:3000"
}

let ciConfig: TestConfig = { // CI means when we are running on Jenkins
    browser: "Firefox",
    headless: false ,
    baseURL: "https://staging.app.com",
    timeOut: 10000,
    retries: 3
}

console.log("CI:", ciConfig.browser, "|", "TimeOut: ",ciConfig.timeOut);
console.log("Local:", LocalConfig.browser, "|", "TimeOut: ",LocalConfig.timeOut);