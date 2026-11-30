import { BASE_URL as bul_util, formatTestName } from "./utils.js";
import { BASE_URL as bul_testtul } from "./testutils.js";

console.log(bul_util);
console.log(bul_testtul);
console.log(formatTestName("login"));

// for missing inline suggestions advice by chat was as below:
// That extension is required for native Node.js ES modules. Also, VS Code’s inline suggestions 
// (ghost text) are different from IntelliSense completions; try Ctrl+Space after 
// typing ./ or inside the import braces. If completions still don’t appear, run “TypeScript:
//  Restart TS Server” from the Command Palette.