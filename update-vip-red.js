const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
let css = fs.readFileSync('kimson_files/style.css', 'utf8');

// Replace hex colors
const hexMap = {
  '#19446e': '#6e1919', // dark blue border -> dark red border
  '#235d96': '#962323', // med blue -> med red
  '#42a5f5': '#ef5350', // bright blue -> bright red
  '#1976d2': '#d32f2f', // grad blue 1 -> grad red 1
  '#1565c0': '#b71c1c', // grad blue 2 -> grad red 2
  '#1e88e5': '#e53935', // button border blue -> button border red
  '#8faecf': '#ffcdd2', // light blue text -> light red text
  '#547799': '#e57373', // console top bar text -> console top bar red
  '#324a60': '#603232'  // off status border blue -> off status border red
};

// Replace RGB colors
const rgbMap = {
  '66, 165, 245': '239, 83, 80', // bright blue rgb -> bright red rgb
  '25, 68, 110': '110, 25, 25',  // dark blue rgb -> dark red rgb
  '35, 93, 150': '150, 35, 35'   // med blue rgb -> med red rgb
};

function replaceColors(text) {
  let newText = text;
  
  // Replace RGB first
  for (const [blue, red] of Object.entries(rgbMap)) {
    newText = newText.split(blue).join(red);
  }
  
  // Replace Hex
  for (const [blue, red] of Object.entries(hexMap)) {
    // case insensitive replace
    newText = newText.replace(new RegExp(blue, 'gi'), red);
  }
  
  return newText;
}

// Only replace colors in the VIP Tab block to avoid breaking other parts (like the blue theme of other tabs if any, although the whole app is red now? Wait, let's just replace inside VIP container)
let startIdx = html.indexOf('<div id="appTabVip"');
let endIdx = html.indexOf('</div> <!-- end appTabVip -->') + 29;

let vipHtml = html.substring(startIdx, endIdx);
vipHtml = replaceColors(vipHtml);
html = html.substring(0, startIdx) + vipHtml + html.substring(endIdx);

fs.writeFileSync('index.html', html);
fs.writeFileSync('kimson.html', html);

// For CSS, we only replace colors in the `.perium` related classes
let cssStart = css.indexOf('/* Perium VIP Styles */');
if (cssStart !== -1) {
    let periumCss = css.substring(cssStart);
    periumCss = replaceColors(periumCss);
    css = css.substring(0, cssStart) + periumCss;
    fs.writeFileSync('kimson_files/style.css', css);
}

// Wait, the active-vip nav button:
// `.app-nav-item.active-vip { color: #ef5350; }` is already red.
// So this is good.

console.log('Changed VIP theme to red');
