const fs = require('fs');

function fixPointerEventsLogic() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');

    const target = `        const inputs = redBox.querySelectorAll('input, button, .func-radio-row');
        inputs.forEach(el => el.style.pointerEvents = 'none');
        // Fix for overlay:
        const overlayInputs = redBox.querySelectorAll('.vip-overlay input, .vip-overlay button');
        overlayInputs.forEach(el => el.style.pointerEvents = 'auto');`;

    const target2 = `    // Enable inputs
    const redBox = document.querySelector('.func-red-box');
    if (redBox) {
      const inputs = redBox.querySelectorAll('input, button, .func-radio-row');
      inputs.forEach(el => el.style.pointerEvents = 'auto');
    }`;

    let replaced = false;

    if (js.includes(target)) {
        js = js.replace(target, '        // pointer-events logic removed');
        replaced = true;
    } else {
        const tLF = target.replace(/\r\n/g, '\n');
        if (js.includes(tLF)) {
            js = js.replace(tLF, '        // pointer-events logic removed');
            replaced = true;
        }
    }

    if (js.includes(target2)) {
        js = js.replace(target2, '    // Enable inputs logic removed');
    } else {
        const t2LF = target2.replace(/\r\n/g, '\n');
        if (js.includes(t2LF)) {
            js = js.replace(t2LF, '    // Enable inputs logic removed');
        }
    }

    if (replaced) {
        fs.writeFileSync('kimson_files/script.js', js);
        console.log("Removed pointer-events manipulation logic!");
    } else {
        console.log("Could not find target pointer-events logic to replace.");
    }
}

fixPointerEventsLogic();
