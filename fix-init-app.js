const fs = require('fs');

function fixInitApp() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');

    const targetInit = `    if (!window.isVipUser) {
      const redBox = document.querySelector('.func-red-box');
      if (redBox) {
        const existingOverlay = redBox.querySelector('.vip-overlay');
        if (existingOverlay) existingOverlay.remove();
        redBox.style.position = 'relative';
        redBox.innerHTML += \`
          <div class="vip-overlay" style="position: absolute; top:0; left:0; width:100%; height:100%; background: rgba(10,10,10,0.98); backdrop-filter: blur(15px); -webkit-backdrop-filter: blur(15px); z-index: 100; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-direction: column; padding: 0 20px; text-align: center;">
            <i class="fa-solid fa-lock" style="font-size: 34px; color: #ef5350; margin-bottom: 8px; filter: drop-shadow(0 0 10px rgba(239,83,80,0.6));"></i>
            <span style="color: #ef5350; font-weight: bold; font-size: 16px; text-shadow: 0 2px 4px rgba(0,0,0,0.8); letter-spacing: 1px;">YÊU CẦU KEY VIP</span>
            <span style="color: rgba(255,255,255,0.7); font-size: 12px; margin-top: 4px;">Tính năng dành riêng cho thành viên VIP.</span>
            
            <input id="vipSectionKey" type="text" placeholder="Nhập Key VIP tại đây..." style="margin-top: 12px; padding: 10px 14px; border-radius: 8px; border: 1px solid rgba(239,83,80,0.5); background: rgba(0,0,0,0.6); color: #fff; width: 100%; max-width: 200px; text-align: center; outline: none; font-family: monospace; font-size: 14px; transition: border-color 0.2s;" onfocus="this.style.borderColor='#ef5350'" onblur="this.style.borderColor='rgba(239,83,80,0.5)'">
            <button onclick="unlockVipSection()" style="margin-top: 10px; padding: 10px 24px; border-radius: 8px; background: linear-gradient(135deg, #ef5350, #d32f2f); color: #fff; font-weight: bold; border: none; cursor: pointer; width: 100%; max-width: 200px; text-transform: uppercase; letter-spacing: 1px; box-shadow: 0 4px 10px rgba(239,83,80,0.3);">Mở Khóa</button>
            <button onclick="window.open(window.location.origin + '/store-vip.html', '_system')" style="margin-top: 8px; padding: 8px 24px; border-radius: 8px; background: rgba(255,255,255,0.1); color: #fff; font-size: 12px; border: 1px solid rgba(255,255,255,0.2); cursor: pointer; width: 100%; max-width: 200px; transition: background 0.3s;" onmouseover="this.style.background='rgba(255,255,255,0.2)'" onmouseout="this.style.background='rgba(255,255,255,0.1)'">Lấy Key VIP</button>
            <div id="vipSectionMsg" style="color: #ff8a80; font-size: 12px; margin-top: 8px; display: none;">Key không hợp lệ hoặc đã hết hạn!</div>
          </div>
        \`;
        // pointer-events logic removed
      }
    }`;

    const replacementInit = `    if (!window.isVipUser) {
      const redBox = document.querySelector('.func-red-box');
      if (redBox) {
        const existingOverlay = redBox.querySelector('.vip-overlay');
        if (existingOverlay) existingOverlay.remove();
        redBox.style.position = 'relative';
        
        const overlay = document.createElement('div');
        overlay.className = 'vip-overlay';
        overlay.style = 'position: absolute; top:0; left:0; width:100%; height:100%; background: rgba(10,10,10,0.9); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); z-index: 100; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-direction: column; cursor: pointer; transition: background 0.3s;';
        overlay.onclick = window.showVipModal;
        
        overlay.innerHTML = \`
            <i class="fa-solid fa-lock" style="font-size: 34px; color: #ef5350; margin-bottom: 12px; filter: drop-shadow(0 0 10px rgba(239,83,80,0.6));"></i>
            <span style="color: #ef5350; font-weight: bold; font-size: 18px; text-shadow: 0 2px 4px rgba(0,0,0,0.8); letter-spacing: 1px; margin-bottom: 8px;">TÍNH NĂNG VIP</span>
            <div style="background: linear-gradient(135deg, #ef5350, #d32f2f); padding: 8px 24px; border-radius: 20px; color: white; font-size: 13px; font-weight: bold; box-shadow: 0 4px 10px rgba(239,83,80,0.4); text-transform: uppercase;">Nhấn để mở khóa</div>
        \`;
        redBox.appendChild(overlay);
      }
    }`;

    const tLF = targetInit.replace(/\r\n/g, '\n');
    let replaced = false;

    if (js.includes(targetInit)) {
        js = js.replace(targetInit, replacementInit);
        replaced = true;
    } else if (js.includes(tLF)) {
        js = js.replace(tLF, replacementInit);
        replaced = true;
    }

    if (replaced) {
        fs.writeFileSync('kimson_files/script.js', js);
        console.log("Successfully replaced initApp VIP logic!");
    } else {
        console.log("Could not find initApp VIP logic to replace.");
    }
}

fixInitApp();
