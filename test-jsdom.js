const fs = require('fs');
const jsdom = require("jsdom");
const { JSDOM } = jsdom;

const html = fs.readFileSync('kimson.html', 'utf8');
const dom = new JSDOM(html, {
    url: "http://localhost/",
    runScripts: "dangerously"
});

const scriptContent = fs.readFileSync('kimson_files/script.js', 'utf8');
try {
    dom.window.eval(scriptContent);
    console.log("Script executed without top-level errors.");
} catch(e) {
    console.log("Top-level execution error:", e);
}
