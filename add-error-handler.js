const fs = require('fs');
let js = fs.readFileSync('kimson_files/script.js', 'utf8');
if (!js.includes('window.onerror')) {
    js = 'window.onerror = function(m, s, l, c, e) { alert("Error: " + m + " at line " + l); };\n' + js;
    fs.writeFileSync('kimson_files/script.js', js);
    console.log('Error handler added');
} else {
    console.log('Already added');
}
