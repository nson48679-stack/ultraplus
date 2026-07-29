const fs = require('fs');
let code = fs.readFileSync('kimson_files/script.js', 'utf8');

const target = 'window.onerror = function(m, s, l, c, e) { alert("Error: " + m + " at line " + l); };';
const replacement = 'window.onerror = function(m, s, l, c, e) { if (m.includes("ResizeObserver")) return false; alert("Error: " + m + " at line " + l); };';

code = code.replace(target, replacement);

fs.writeFileSync('kimson_files/script.js', code);
console.log('Fixed window.onerror');
