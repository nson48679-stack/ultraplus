const fs = require('fs');

function restructureApp() {
    let html = fs.readFileSync('index.html', 'utf8');

    // Remove the previously incorrectly inserted tags if any
    html = html.replace('<div id="appTabNormal" style="display: block; width: 100%;">', '');

    // 1. Wrap scroll-content
    if (!html.includes('<div id="appTabNormal"')) {
        html = html.replace('<div class="app-wrap">', '<div class="app-wrap">\n    <div id="appTabNormal" style="display: block; width: 100%;">');
    }

    // 2. Wrap red box
    if (!html.includes('<div id="appTabVip"')) {
        const redBoxStartStr = '<div class="func-red-box">';
        const injectBoxStartStr = '<div class="inject-box"';

        const redBoxStart = html.indexOf(redBoxStartStr);
        const injectBoxStart = html.indexOf(injectBoxStartStr);

        if (redBoxStart !== -1 && injectBoxStart !== -1) {
            // Find the preceding comment for redBox
            const beforeRedBoxStr = html.substring(0, redBoxStart);
            const redBoxCommentStart = beforeRedBoxStr.lastIndexOf('<!--');
            
            // Find the preceding comment for injectBox
            const beforeInjectBoxStr = html.substring(0, injectBoxStart);
            const injectBoxCommentStart = beforeInjectBoxStr.lastIndexOf('<!--');

            const beforeRedBox = html.substring(0, redBoxCommentStart);
            const redBoxContent = html.substring(redBoxCommentStart, injectBoxCommentStart);
            const afterRedBox = html.substring(injectBoxCommentStart);

            html = beforeRedBox + 
                   `</div> <!-- end appTabNormal -->\n    \n    <div id="appTabVip" style="display: none; min-height: 100%; padding-bottom: 20px;">\n       <div id="vipLockedScreen" class="vip-locked-screen">\n          <i class="fa-solid fa-lock" style="font-size: 44px; color: #ef5350; margin-bottom: 15px; filter: drop-shadow(0 0 10px rgba(239,83,80,0.6));"></i>\n          <div style="color: #ef5350; font-weight: bold; font-size: 20px; margin-bottom: 10px;">TÍNH NĂNG VIP</div>\n          <div style="color: #aaa; font-size: 14px; margin-bottom: 25px; line-height: 1.5;">Vui lòng nhập Key VIP để truy cập<br>bảng chức năng ELICES PRIME.</div>\n          <input id="vipSectionKeyTab" type="text" placeholder="Nhập Key VIP..." style="width: 100%; max-width: 280px; padding: 14px; border-radius: 8px; border: 1px solid rgba(239,83,80,0.5); background: rgba(0,0,0,0.5); color: #fff; text-align: center; margin-bottom: 15px; outline: none; font-size: 16px; font-family: monospace;">\n          \n          <button onclick="unlockVipTab()" style="width: 100%; max-width: 280px; padding: 14px; background: linear-gradient(135deg, #ef5350, #d32f2f); border: none; border-radius: 8px; color: white; font-weight: bold; font-size: 16px; margin-bottom: 12px; cursor: pointer; text-transform: uppercase; box-shadow: 0 4px 10px rgba(239,83,80,0.3);">Xác Nhận Mở Khóa</button>\n          \n          <button onclick="window.open(window.location.origin + \'/store-vip.html\', \'_system\')" style="width: 100%; max-width: 280px; padding: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; color: white; font-size: 14px; cursor: pointer; transition: background 0.3s;">Chưa có Key? Lấy Key VIP</button>\n          \n          <div id="vipTabMsg" style="color: #ff8a80; font-size: 13px; margin-top: 15px; display: none;">Key không hợp lệ!</div>\n       </div>\n       \n       <div id="vipRedBoxWrapper" style="display: none;">\n          ` + redBoxContent + `       </div>\n    </div> <!-- end appTabVip -->\n\n` + 
                   afterRedBox;
        }
    }

    // 3. Add bottom navigation
    if (!html.includes('<div class="app-bottom-nav">')) {
        const bottomNavHTML = `
<!-- BOTTOM NAVIGATION -->
<div class="app-bottom-nav" id="appBottomNav" style="display: none;">
  <div class="ab-item active" id="navBtnNormal" onclick="switchAppTab('normal')">
    <i class="fa-solid fa-gamepad"></i>
    <span>Thường</span>
  </div>
  <div class="ab-item" id="navBtnVip" onclick="switchAppTab('vip')">
    <i class="fa-solid fa-crown" style="color: #ef5350;"></i>
    <span style="color: #ef5350;">VIP</span>
  </div>
</div>
`;
        html = html.replace('</div> <!-- end app-wrap -->', bottomNavHTML + '\n  </div> <!-- end app-wrap -->');
        if(!html.includes('app-bottom-nav')) {
            html = html.replace('  </div>\n</div>\n\n<!-- ══════════════════ MODALS', bottomNavHTML + '\n  </div>\n</div>\n\n<!-- ══════════════════ MODALS');
        }
    }

    fs.writeFileSync('index.html', html);
    console.log("Restructured index.html");
}

restructureApp();
