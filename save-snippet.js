const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const start = html.indexOf('<div class="app-wrap">');
const end = html.indexOf('<div id="appTabSensi"');
fs.writeFileSync('snippet.txt', html.substring(start, end));
console.log('Snippet saved');
