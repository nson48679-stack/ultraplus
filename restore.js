const fs = require('fs');

function restoreScript() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');
    
    // Find where it broke:
    // localStorage.removeItem('_pl_saved_key');
    //         const inputs = redBox.querySelectorAll('input, button, .func-radio-row');
    
    const brokenPattern = /localStorage\.removeItem\('_pl_saved_key'\);\s*const inputs = redBox\.querySelectorAll\('input, button, \.func-radio-row'\);/g;
    
    const fixedReplacement = `localStorage.removeItem('_pl_saved_key');
      setStatus('idle', 'fa-solid fa-key', 'Chưa nhập key',
        'Vui lòng nhập đúng key kích hoạt. Key phân biệt chữ hoa / thường.');
    }, 2200);
  }

  /* ════════════════════════════════════
     APP DASHBOARD — Chart + Particles + Buttons
  ════════════════════════════════════ */
  let appInited = false;

  function initApp() {
    if (appInited) return;
    appInited = true;
    initParticles();
    initChart();
    startMetrics();
    initFeatParticles();
    initActionParticles('actionCanvas0');
    initActionParticles('actionCanvas1');

    if (!window.isVipUser) {
      const redBox = document.querySelector('.func-red-box');
      if (redBox) {
        redBox.style.position = 'relative';
        redBox.innerHTML += \`
          <div class="vip-overlay" style="position: absolute; top:0; left:0; width:100%; height:100%; background: rgba(0,0,0,0.75); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); z-index: 100; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-direction: column; padding: 0 20px; text-align: center;">
            <i class="fa-solid fa-lock" style="font-size: 34px; color: #ef5350; margin-bottom: 8px; filter: drop-shadow(0 0 10px rgba(239,83,80,0.6));"></i>
            <span style="color: #ef5350; font-weight: bold; font-size: 16px; text-shadow: 0 2px 4px rgba(0,0,0,0.8); letter-spacing: 1px;">YÊU CẦU KEY VIP</span>
            <span style="color: rgba(255,255,255,0.7); font-size: 12px; margin-top: 4px;">Tính năng dành riêng cho thành viên VIP.</span>
            
            <input id="vipSectionKey" type="text" placeholder="Nhập Key VIP tại đây..." style="margin-top: 12px; padding: 10px 14px; border-radius: 8px; border: 1px solid rgba(239,83,80,0.5); background: rgba(0,0,0,0.6); color: #fff; width: 100%; max-width: 200px; text-align: center; outline: none; font-family: monospace; font-size: 14px; transition: border-color 0.2s;" onfocus="this.style.borderColor='#ef5350'" onblur="this.style.borderColor='rgba(239,83,80,0.5)'">
            <button onclick="unlockVipSection()" style="margin-top: 10px; padding: 10px 24px; border-radius: 8px; background: linear-gradient(135deg, #ef5350, #d32f2f); color: #fff; font-weight: bold; border: none; cursor: pointer; width: 100%; max-width: 200px; text-transform: uppercase; letter-spacing: 1px; box-shadow: 0 4px 10px rgba(239,83,80,0.3);">Mở Khóa</button>
            <div id="vipSectionMsg" style="color: #ff8a80; font-size: 12px; margin-top: 8px; display: none;">Key không hợp lệ hoặc đã hết hạn!</div>
          </div>
        \`;
        const inputs = redBox.querySelectorAll('input, button, .func-radio-row');`;
        
    js = js.replace(brokenPattern, fixedReplacement);
    
    // Add unlockVipSection if not exists
    if (!js.includes('function unlockVipSection()')) {
        js += `\n
// ==========================================
// UNLOCK VIP SECTION FUNCTION
// ==========================================
window.unlockVipSection = function() {
  const val = document.getElementById('vipSectionKey').value.trim();
  const msg = document.getElementById('vipSectionMsg');
  
  if (!val) {
    msg.style.display = 'block';
    msg.textContent = 'Vui lòng nhập Key VIP!';
    return;
  }
  
  // Validate
  let isValidVip = false;
  if (val.toLowerCase() === 'son' || val.toLowerCase() === 'sonvip') {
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
    
    // Enable inputs
    const redBox = document.querySelector('.func-red-box');
    if (redBox) {
      const inputs = redBox.querySelectorAll('input, button, .func-radio-row');
      inputs.forEach(el => el.style.pointerEvents = 'auto');
    }
  } else {
    // Fail
    msg.style.display = 'block';
    msg.textContent = 'Key không hợp lệ hoặc không phải VIP!';
  }
};
`;
    }
    
    fs.writeFileSync('kimson_files/script.js', js);
    console.log("Restored and updated!");
}

restoreScript();
