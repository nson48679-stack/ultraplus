const fs = require('fs');

function fixOverlayDuplication() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');

    const target = `    if (!window.isVipUser) {
      const redBox = document.querySelector('.func-red-box');
      if (redBox) {
        redBox.style.position = 'relative';
        redBox.innerHTML += \``;

    const replacement = `    if (!window.isVipUser) {
      const redBox = document.querySelector('.func-red-box');
      if (redBox) {
        const existingOverlay = redBox.querySelector('.vip-overlay');
        if (existingOverlay) existingOverlay.remove();
        redBox.style.position = 'relative';
        redBox.innerHTML += \``;

    const tLF = target.replace(/\r\n/g, '\n');
    let replaced = false;

    if (js.includes(target)) {
        js = js.replace(target, replacement);
        replaced = true;
    } else if (js.includes(tLF)) {
        js = js.replace(tLF, replacement);
        replaced = true;
    }

    if (replaced) {
        fs.writeFileSync('kimson_files/script.js', js);
        console.log("Fixed overlay duplication bug!");
    } else {
        console.log("Could not find target to replace.");
    }
}

fixOverlayDuplication();
