const fs = require('fs');
let css = fs.readFileSync('kimson_files/style.css', 'utf8');

// Match the exact .app-bottom-nav block
const navRegex = /\.app-bottom-nav\s*\{[^}]+\}/;
const match = css.match(navRegex);

if (match) {
    let block = match[0];
    
    // Replace width, left, right, transform
    block = block.replace(/width:\s*100%;/g, 'width: min(100vw, 480px);');
    
    if (!block.includes('left: 50%')) {
        block = block.replace(/left:\s*0;/, 'left: 50%;\n  transform: translateX(-50%);');
    }
    
    if (!block.includes('border-radius')) {
        block = block.replace(/display:\s*flex;/, 'border-radius: 20px 20px 0 0;\n  border-bottom: none;\n  display: flex;');
    }
    
    css = css.replace(navRegex, block);
    
    // Add sensitivity tab styles if needed
    if (!css.includes('.active-sensi')) {
        css += `
.active-sensi {
  color: #ff9800 !important;
}
.active-sensi i {
  color: #ff9800 !important;
  text-shadow: 0 0 10px rgba(255,152,0,0.6);
  transform: scale(1.15) translateY(-2px);
}
`;
    }

    fs.writeFileSync('kimson_files/style.css', css);
    console.log("Updated CSS correctly.");
} else {
    console.log("Could not find .app-bottom-nav block.");
}
