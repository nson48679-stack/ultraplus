const fs = require('fs');

function refactorVipLogic() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');

    // 1. Replace initApp VIP overlay injection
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
        // Fix for overlay:
        const overlayInputs = redBox.querySelectorAll('.vip-overlay input, .vip-overlay button');
        overlayInputs.forEach(el => el.style.pointerEvents = 'auto');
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

    // 2. Replace unlockVipSection
    const targetUnlock = `// ==========================================
// UNLOCK VIP SECTION FUNCTION
// ==========================================
window.unlockVipSection = function() {
  const val = document.getElementById('vipSectionKey').value.trim();
  const msg = document.getElementById('vipSectionMsg');
  
  if (val.toLowerCase() === 'sonvip') {
    alert("Bạn đã nhập sonvip! Tiến hành mở khóa...");
  }
  
  if (!val) {
    msg.style.display = 'block';
    msg.textContent = 'Vui lòng nhập Key VIP!';
    return;
  }
  
  // Validate
  let isValidVip = false;
  if (val.toLowerCase() === 'sonvip') {
    isValidVip = true;
  } else {
    if (typeof validateVipKey === 'function') {
       const res = validateVipKey(val);
       if (res === true) isValidVip = true;
    }
  }
  
  if (isValidVip) {
    // Success
    window.isVipUser = true;
    const overlay = document.querySelector('.vip-overlay');
    if (overlay) overlay.remove();
    
    // Enable inputs logic removed
  } else {
    // Fail
    msg.style.display = 'block';
    msg.textContent = 'Key không hợp lệ hoặc không phải VIP!';
  }
}`;

    const replacementUnlock = `// ==========================================
// VIP MODAL & UNLOCK FUNCTION
// ==========================================
window.showVipModal = function() {
    const existing = document.getElementById('vipModalWrapper');
    if (existing) existing.remove();
    
    const modal = document.createElement('div');
    modal.id = 'vipModalWrapper';
    modal.style = 'position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.85); backdrop-filter: blur(5px); z-index: 99999; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.3s;';
    
    modal.innerHTML = \`
        <div style="background: #111; border: 1px solid #ef5350; border-radius: 16px; padding: 25px; text-align: center; width: 90%; max-width: 320px; box-shadow: 0 10px 30px rgba(0,0,0,0.8); transform: translateY(20px); transition: transform 0.3s;" id="vipModalBox">
            <div style="text-align: right; margin-bottom: -15px;">
                <i class="fa-solid fa-xmark" style="color: #888; font-size: 24px; cursor: pointer; padding: 5px;" onclick="closeVipModal()"></i>
            </div>
            <i class="fa-solid fa-crown" style="font-size: 44px; color: #ef5350; margin-bottom: 15px;"></i>
            <div style="color: #ef5350; font-weight: bold; font-size: 20px; margin-bottom: 5px;">MỞ KHÓA VIP</div>
            <div style="color: #aaa; font-size: 14px; margin-bottom: 20px;">Vui lòng nhập Key VIP để sử dụng.</div>
            
            <input id="vipSectionKey" type="text" placeholder="Nhập Key VIP..." style="width: 100%; padding: 14px; border-radius: 8px; border: 1px solid rgba(239,83,80,0.5); background: rgba(0,0,0,0.5); color: #fff; text-align: center; margin-bottom: 15px; outline: none; font-size: 16px; box-sizing: border-box; font-family: monospace;">
            
            <button onclick="unlockVipSection()" style="width: 100%; padding: 14px; background: linear-gradient(135deg, #ef5350, #d32f2f); border: none; border-radius: 8px; color: white; font-weight: bold; font-size: 16px; margin-bottom: 12px; cursor: pointer; box-shadow: 0 4px 10px rgba(239,83,80,0.3); text-transform: uppercase;">Xác Nhận Mở Khóa</button>
            <button onclick="window.open(window.location.origin + '/store-vip.html', '_system')" style="width: 100%; padding: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; color: white; font-size: 14px; cursor: pointer; transition: background 0.3s;">Chưa có Key? Lấy Key VIP</button>
            
            <div id="vipSectionMsg" style="color: #ff8a80; font-size: 13px; margin-top: 15px; display: none;">Key không hợp lệ!</div>
        </div>
    \`;
    
    document.body.appendChild(modal);
    
    setTimeout(() => {
        modal.style.opacity = '1';
        document.getElementById('vipModalBox').style.transform = 'translateY(0)';
    }, 10);
};

window.closeVipModal = function() {
    const modal = document.getElementById('vipModalWrapper');
    if (modal) {
        modal.style.opacity = '0';
        document.getElementById('vipModalBox').style.transform = 'translateY(20px)';
        setTimeout(() => modal.remove(), 300);
    }
};

window.unlockVipSection = function() {
  const val = document.getElementById('vipSectionKey').value.trim();
  const msg = document.getElementById('vipSectionMsg');
  
  if (!val) {
    msg.style.display = 'block';
    msg.textContent = 'Vui lòng nhập Key VIP!';
    return;
  }
  
  let isValidVip = false;
  if (val.toLowerCase() === 'sonvip') {
    isValidVip = true;
  } else {
    if (typeof validateVipKey === 'function') {
       const res = validateVipKey(val);
       if (res === true) isValidVip = true;
    }
  }
  
  if (isValidVip) {
    window.isVipUser = true;
    closeVipModal();
    const overlay = document.querySelector('.vip-overlay');
    if (overlay) overlay.remove();
  } else {
    msg.style.display = 'block';
    msg.textContent = 'Key không hợp lệ hoặc đã hết hạn!';
  }
}`;

    // Apply replacements
    const replaceHelper = (target, replacement, desc) => {
        if (js.includes(target)) {
            js = js.replace(target, replacement);
            console.log("Replaced " + desc);
        } else {
            const tLF = target.replace(/\r\n/g, '\n');
            if (js.includes(tLF)) {
                js = js.replace(tLF, replacement);
                console.log("Replaced " + desc + " (LF)");
            } else {
                console.log("WARNING: Could not find " + desc);
                console.log("Target preview:", target.substring(0, 100));
            }
        }
    };

    replaceHelper(targetInit, replacementInit, "initApp VIP logic");
    replaceHelper(targetUnlock, replacementUnlock, "unlockVipSection");

    fs.writeFileSync('kimson_files/script.js', js);
}

refactorVipLogic();
