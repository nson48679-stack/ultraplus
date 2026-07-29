const fs = require('fs');

function restructureApp() {
    let html = fs.readFileSync('kimson.html', 'utf8');

    // 1. Wrap scroll-content
    if (!html.includes('<div id="appTabNormal">')) {
        html = html.replace('<div class="scroll-content">', '<div class="scroll-content">\n    <div id="appTabNormal" style="display: block;">');
    }

    // 2. Extract and remove red box
    const redBoxStartStr = '<!-- ═══════════════════════════════════════\r\n         RED FUNCTION BOX';
    const injectBoxStartStr = '<!-- ═══════════════════════════════════════\r\n         INJECT ULTRA PLUS v1 BOX';
    
    // Also try \n just in case
    const redBoxStartStr2 = '<!-- ═══════════════════════════════════════\n         RED FUNCTION BOX';
    const injectBoxStartStr2 = '<!-- ═══════════════════════════════════════\n         INJECT ULTRA PLUS v1 BOX';
    
    let redBoxStart = html.indexOf(redBoxStartStr);
    if (redBoxStart === -1) redBoxStart = html.indexOf(redBoxStartStr2);
    
    let injectBoxStart = html.indexOf(injectBoxStartStr);
    if (injectBoxStart === -1) injectBoxStart = html.indexOf(injectBoxStartStr2);
    
    let redBoxHTML = '';
    
    if (redBoxStart !== -1 && injectBoxStart !== -1 && injectBoxStart > redBoxStart) {
        redBoxHTML = html.substring(redBoxStart, injectBoxStart);
        // Remove from current position
        html = html.substring(0, redBoxStart) + html.substring(injectBoxStart);
        console.log("Extracted red box.");
    } else {
        console.log("Could not find red box or inject box boundaries.");
        console.log("redBoxStart:", redBoxStart, "injectBoxStart:", injectBoxStart);
        return;
    }

    // 3. Append appTabVip and bottom nav at the end of #app
    const scriptStart = html.indexOf('<!-- ══════════════════ SCRIPT ══════════════════ -->');
    if (scriptStart !== -1 && redBoxHTML !== '') {
        const endPart = html.substring(scriptStart - 50, scriptStart);
        const match = endPart.match(/<\/div>\s*<\/div>\s*$/);
        
        if (match) {
            const insertPos = scriptStart - endPart.length + match.index;
            
            const vipSection = `
    </div> <!-- end appTabNormal -->
    
    <div id="appTabVip" style="display: none; min-height: 100%; padding-bottom: 20px;">
       <div id="vipLockedScreen" class="vip-locked-screen">
          <i class="fa-solid fa-lock" style="font-size: 44px; color: #ef5350; margin-bottom: 15px; filter: drop-shadow(0 0 10px rgba(239,83,80,0.6));"></i>
          <div style="color: #ef5350; font-weight: bold; font-size: 20px; margin-bottom: 10px;">TÍNH NĂNG VIP</div>
          <div style="color: #aaa; font-size: 14px; margin-bottom: 25px; line-height: 1.5;">Vui lòng nhập Key VIP để truy cập<br>bảng chức năng ELICES PRIME.</div>
          <input id="vipSectionKeyTab" type="text" placeholder="Nhập Key VIP..." style="width: 100%; max-width: 280px; padding: 14px; border-radius: 8px; border: 1px solid rgba(239,83,80,0.5); background: rgba(0,0,0,0.5); color: #fff; text-align: center; margin-bottom: 15px; outline: none; font-size: 16px; font-family: monospace;">
          
          <button onclick="unlockVipTab()" style="width: 100%; max-width: 280px; padding: 14px; background: linear-gradient(135deg, #ef5350, #d32f2f); border: none; border-radius: 8px; color: white; font-weight: bold; font-size: 16px; margin-bottom: 12px; cursor: pointer; text-transform: uppercase; box-shadow: 0 4px 10px rgba(239,83,80,0.3);">Xác Nhận Mở Khóa</button>
          
          <button onclick="window.open(window.location.origin + '/store-vip.html', '_system')" style="width: 100%; max-width: 280px; padding: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; color: white; font-size: 14px; cursor: pointer; transition: background 0.3s;">Chưa có Key? Lấy Key VIP</button>
          
          <div id="vipTabMsg" style="color: #ff8a80; font-size: 13px; margin-top: 15px; display: none;">Key không hợp lệ!</div>
       </div>
       
       <div id="vipRedBoxWrapper" style="display: none;">
          ${redBoxHTML}
       </div>
    </div> <!-- end appTabVip -->
  </div> <!-- end scroll-content -->
  
  <div class="app-bottom-nav">
     <div class="app-nav-item active-normal" id="navNormal" onclick="switchAppTab('normal')">
        <i class="fa-solid fa-gamepad"></i>
        <span>Thường</span>
     </div>
     <div class="app-nav-item" id="navVip" onclick="switchAppTab('vip')">
        <i class="fa-solid fa-crown"></i>
        <span>VIP</span>
     </div>
  </div>
</div> <!-- end #app -->
`;
            html = html.substring(0, insertPos) + vipSection + html.substring(scriptStart);
            fs.writeFileSync('kimson.html', html);
            console.log("Restructured kimson.html successfully!");
        } else {
            console.log("Could not match the end of #app divs.");
        }
    } else {
        console.log("Script start not found or red box empty.");
    }
}

restructureApp();
