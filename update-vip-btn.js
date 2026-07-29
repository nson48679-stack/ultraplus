const fs = require('fs');

function fixVipOverlay() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');
    
    // Find the button and replace to add another button below it
    const target = `<button onclick="unlockVipSection()" style="margin-top: 10px; padding: 10px 24px; border-radius: 8px; background: linear-gradient(135deg, #ef5350, #d32f2f); color: #fff; font-weight: bold; border: none; cursor: pointer; width: 100%; max-width: 200px; text-transform: uppercase; letter-spacing: 1px; box-shadow: 0 4px 10px rgba(239,83,80,0.3);">Mở Khóa</button>`;
    
    const replacement = `<button onclick="unlockVipSection()" style="margin-top: 10px; padding: 10px 24px; border-radius: 8px; background: linear-gradient(135deg, #ef5350, #d32f2f); color: #fff; font-weight: bold; border: none; cursor: pointer; width: 100%; max-width: 200px; text-transform: uppercase; letter-spacing: 1px; box-shadow: 0 4px 10px rgba(239,83,80,0.3);">Mở Khóa</button>
            <button onclick="window.openLink4mVipKey && window.openLink4mVipKey()" style="margin-top: 8px; padding: 8px 24px; border-radius: 8px; background: rgba(255,255,255,0.1); color: #fff; font-size: 12px; border: 1px solid rgba(255,255,255,0.2); cursor: pointer; width: 100%; max-width: 200px; transition: background 0.3s;" onmouseover="this.style.background='rgba(255,255,255,0.2)'" onmouseout="this.style.background='rgba(255,255,255,0.1)'">Lấy Key VIP</button>`;
            
    if (js.includes(target)) {
        js = js.replace(target, replacement);
        console.log("Added Get VIP Key button!");
    } else {
        console.log("Target button not found.");
    }
    
    fs.writeFileSync('kimson_files/script.js', js);
}

fixVipOverlay();
