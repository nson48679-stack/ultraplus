const fs = require('fs');

function addDebugAlert() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');

    const target = `window.unlockVipSection = function() {
  const val = document.getElementById('vipSectionKey').value.trim();
  const msg = document.getElementById('vipSectionMsg');`;

    const replacement = `window.unlockVipSection = function() {
  const val = document.getElementById('vipSectionKey').value.trim();
  const msg = document.getElementById('vipSectionMsg');
  
  if (val.toLowerCase() === 'sonvip') {
    alert("Bạn đã nhập sonvip! Tiến hành mở khóa...");
  }`;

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
        console.log("Added debug alert to unlockVipSection!");
    } else {
        console.log("Could not find target to replace.");
    }
}

addDebugAlert();
