const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

let startIdx = html.indexOf('<div class="vip-perium-list"');
let endIdx = html.indexOf('<!-- Console Log Box');

if (startIdx !== -1 && endIdx !== -1) {
    let listHtml = html.substring(startIdx, endIdx);
    
    // Replace all rocket icons in the list with skull icons and the red tinted background
    listHtml = listHtml.replace(
        /<div class="perium-icon-box">\s*<i class="fa-solid fa-rocket"/g,
        '<div class="perium-icon-box" style="border-color: rgba(239,83,80,0.3); background: rgba(239,83,80,0.1);"><i class="fa-solid fa-skull"'
    );

    html = html.substring(0, startIdx) + listHtml + html.substring(endIdx);
    fs.writeFileSync('index.html', html);
    fs.writeFileSync('kimson.html', html);
    console.log('Replaced rockets with skulls');
} else {
    console.log('Could not find vip-perium-list');
}
