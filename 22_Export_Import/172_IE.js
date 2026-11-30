import { BASE_URL, formatUpperCaseString} from './testutils.js';

console.log(BASE_URL);

let result = formatUpperCaseString("Ashish");
console.log(result);

// this above program was giving errors on running, asked in chat and github
//  chat selved as below:
// Yes—this is scoped to 22_Export_Import/, so it won’t change the root project’s CommonJS 
// setting or affect JavaScript files elsewhere. The files in this folder already use ES-module syntax.
// I added package.json with "type": "module" and verified 172_IE.js runs successfully,
// It shouldn’t affect anything elsewhere. The new package.json applies only inside 
// 22_Export_Import/ and its subfolders; the root project remains CommonJS. It will treat .js files 
// in that folder as ES modules, which matches the import/export syntax used there. We also verified 
// 172_IE.js runs successfully. printing the URL and ASHISH