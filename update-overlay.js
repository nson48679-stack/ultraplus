const fs = require('fs');

function updateOverlay() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');
    
    const target = `background: rgba(0,0,0,0.75); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);`;
    const replacement = `background: rgba(10,10,10,0.98); backdrop-filter: blur(15px); -webkit-backdrop-filter: blur(15px);`;
    
    if (js.includes(target)) {
        js = js.replace(target, replacement);
        fs.writeFileSync('kimson_files/script.js', js);
        console.log("Updated overlay opacity successfully!");
    } else {
        console.log("Could not find overlay styling.");
    }
}

updateOverlay();
