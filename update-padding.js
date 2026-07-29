const fs = require('fs');

let css = fs.readFileSync('kimson_files/style.css', 'utf8');

// We want to replace the padding-bottom inside the #app selector.
// The selector starts around line 609:
// #app {
//   ...
//   padding-bottom: 28px;

const appRegex = /#app\s*\{[^}]+\}/;
const match = css.match(appRegex);

if (match) {
    let block = match[0];
    if (block.includes('padding-bottom: 28px;')) {
        block = block.replace('padding-bottom: 28px;', 'padding-bottom: 100px;');
    } else if (block.includes('padding-bottom:')) {
        block = block.replace(/padding-bottom:\s*\d+px;/, 'padding-bottom: 100px;');
    } else {
        // If it doesn't have it, just append it before the closing brace
        block = block.replace(/}\s*$/, '  padding-bottom: 100px;\n}');
    }
    
    css = css.replace(appRegex, block);
    
    // Let's also do it for .app-wrap just to be safe
    const wrapRegex = /\.app-wrap\s*\{[^}]+\}/;
    const wrapMatch = css.match(wrapRegex);
    if (wrapMatch) {
        let wrapBlock = wrapMatch[0];
        wrapBlock = wrapBlock.replace(/padding-bottom:\s*\d+px;/, 'padding-bottom: 100px;');
        css = css.replace(wrapRegex, wrapBlock);
    }

    fs.writeFileSync('kimson_files/style.css', css);
    console.log("Updated padding successfully.");
} else {
    console.log("Could not find #app block.");
}
