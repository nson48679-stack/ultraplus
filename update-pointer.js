const fs = require('fs');

function fixPointerEvents() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');
    
    const target = `const inputs = redBox.querySelectorAll('input, button, .func-radio-row');
        inputs.forEach(el => el.style.pointerEvents = 'none');`;
        
    const replacement = `const inputs = redBox.querySelectorAll('input, button, .func-radio-row');
        inputs.forEach(el => el.style.pointerEvents = 'none');
        // RE-ENABLE pointers for the overlay elements so user can actually type and click!
        const overlayInputs = redBox.querySelectorAll('.vip-overlay input, .vip-overlay button');
        overlayInputs.forEach(el => el.style.pointerEvents = 'auto');`;
        
    if (js.includes(target)) {
        js = js.replace(target, replacement);
        console.log("Fixed pointer events!");
    } else {
        console.log("Could not find pointer events logic.");
    }
    
    fs.writeFileSync('kimson_files/script.js', js);
}

fixPointerEvents();
