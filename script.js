// Node.js script: extract script.jsContent from the chat TXT
// usage: node extract-script.js

const fs = require("fs");

// 1) Load your exported chat text file
const text = fs.readFileSync("chat-Below is the code you wrote for my project. i need to change the content because.txt", "utf8");

// 2) Extract all <script>...</script> blocks
const scripts = [...text.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1].trim());

console.log("Total script blocks found:", scripts.length);

// 3) Pick which one you want:
//    - scripts[0] = earliest/original
//    - scripts[scripts.length - 1] = latest in file
const scriptJsContent = scripts[0]; // change index if needed

// 4) Save to script.js
fs.writeFileSync("script.js", scriptJsContent, "utf8");
console.log("Saved script.js");
