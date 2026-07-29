const fs = require('fs');

function updateScript() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');

    // Remove old modal logic
    const oldModalStart = js.indexOf('// VIP MODAL & UNLOCK FUNCTION');
    if (oldModalStart !== -1) {
        // Just comment it out or replace it
        js = js.replace('// VIP MODAL & UNLOCK FUNCTION', '// OLD VIP MODAL (REMOVED)');
    }

    // Add new tab logic at the end
    const newLogic = `
// ==========================================
// APP BOTTOM NAV TABS
// ==========================================
window.switchAppTab = function(tabName) {
  const tabNormal = document.getElementById('appTabNormal');
  const tabVip = document.getElementById('appTabVip');
  const navNormal = document.getElementById('navNormal');
  const navVip = document.getElementById('navVip');
  
  if (tabName === 'normal') {
    if (tabNormal) tabNormal.style.display = 'block';
    if (tabVip) tabVip.style.display = 'none';
    
    if (navNormal) {
      navNormal.classList.add('active-normal');
      navNormal.style.color = '#42a5f5';
    }
    if (navVip) {
      navVip.classList.remove('active-vip');
      navVip.style.color = 'rgba(255, 255, 255, 0.4)';
    }
  } else if (tabName === 'vip') {
    if (tabNormal) tabNormal.style.display = 'none';
    if (tabVip) tabVip.style.display = 'block';
    
    if (navNormal) {
      navNormal.classList.remove('active-normal');
      navNormal.style.color = 'rgba(255, 255, 255, 0.4)';
    }
    if (navVip) {
      navVip.classList.add('active-vip');
      navVip.style.color = '#ef5350';
    }
    
    if (window.isVipUser) {
      const lockedScreen = document.getElementById('vipLockedScreen');
      const redBoxWrapper = document.getElementById('vipRedBoxWrapper');
      if (lockedScreen) lockedScreen.style.display = 'none';
      if (redBoxWrapper) redBoxWrapper.style.display = 'block';
    }
  }
};

window.unlockVipTab = function() {
  const val = document.getElementById('vipSectionKeyTab').value.trim();
  const msg = document.getElementById('vipTabMsg');
  
  if (!val) {
    if (msg) {
        msg.style.display = 'block';
        msg.textContent = 'Vui lòng nhập Key VIP!';
    }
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
    const lockedScreen = document.getElementById('vipLockedScreen');
    const redBoxWrapper = document.getElementById('vipRedBoxWrapper');
    if (lockedScreen) lockedScreen.style.display = 'none';
    if (redBoxWrapper) redBoxWrapper.style.display = 'block';
  } else {
    if (msg) {
        msg.style.display = 'block';
        msg.textContent = 'Key không hợp lệ hoặc đã hết hạn!';
    }
  }
};
`;

    if (!js.includes('switchAppTab')) {
        js += newLogic;
    }
    
    // We should also strip out the initApp injection of the old VIP overlay, 
    // because it will target .func-red-box and append a VIP overlay inside the VIP tab, which we don't want anymore.
    // The target in initApp looks like:
    // const overlay = document.createElement('div');
    // overlay.className = 'vip-overlay'; ...
    // redBox.appendChild(overlay);
    
    const initAppReplace = `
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
`;

    if (js.includes(initAppReplace)) {
        js = js.replace(initAppReplace, '        // VIP overlay removed in favor of tab system');
        console.log("Removed old VIP overlay from initApp.");
    } else {
        // Try line ending insensitive
        const tLF = initAppReplace.replace(/\\r\\n/g, '\\n');
        if (js.includes(tLF)) {
            js = js.replace(tLF, '        // VIP overlay removed in favor of tab system');
            console.log("Removed old VIP overlay from initApp (LF).");
        }
    }

    fs.writeFileSync('kimson_files/script.js', js);
    console.log("Added app tab switching logic.");
}

updateScript();
