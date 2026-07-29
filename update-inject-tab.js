const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Remove Game Picker Box from Normal Tab
const gpStartIdx = html.indexOf('<!-- GAME PICKER BOX');
const gpEndIdx = html.indexOf('</div> <!-- end appTabNormal -->');

if (gpStartIdx !== -1 && gpEndIdx !== -1) {
    const gpCode = html.substring(gpStartIdx, gpEndIdx);
    
    // Create new Inject Tab HTML
    const injectTabHtml = `
<div id="appTabInject" style="display: none; min-height: 100%; padding: 60px 15px 20px;">
  <div class="app-page-title" style="margin-top: 10px; margin-bottom: 20px; text-align: center;">VÀO GAME</div>
  
  \${gpCode}
  
  <!-- Nút Vào Game -->
  <button id="btnEnterGame" style="width: 100%; margin-top: 25px; padding: 15px; background: linear-gradient(135deg, #ef5350, #b71c1c); color: white; border: none; border-radius: 12px; font-weight: 900; font-size: 16px; letter-spacing: 1px; box-shadow: 0 5px 20px rgba(239, 83, 80, 0.4); display: flex; align-items: center; justify-content: center; gap: 10px; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;" onclick="enterGame()">
    <i class="fa-solid fa-gamepad" style="font-size: 20px;"></i> BẮT ĐẦU VÀO GAME
  </button>
  
  <div style="text-align: center; margin-top: 15px; color: rgba(255,255,255,0.4); font-size: 12px;">
    Vui lòng chọn game trước khi bắt đầu
  </div>
</div> <!-- end appTabInject -->
`;

    // Remove from Normal Tab
    html = html.substring(0, gpStartIdx) + html.substring(gpEndIdx);
    
    // Insert new Inject Tab before the Game Picker Modal
    const modalIdx = html.indexOf('<!-- ══════════════════ GAME PICKER MODAL');
    html = html.substring(0, modalIdx) + injectTabHtml + '\n' + html.substring(modalIdx);
}

// 2. Add Inject Tab to Bottom Navigation
if (html.includes('<div class="app-bottom-nav"')) {
    const navItem = `
  <div class="app-nav-item" id="navBtnInject" onclick="switchAppTab('inject')">
    <i class="fa-solid fa-power-off"></i>
    <span>Inject</span>
  </div>`;
    
    // Insert before VIP
    html = html.replace('<div class="app-nav-item" id="navBtnVip"', navItem + '\n    <div class="app-nav-item" id="navBtnVip"');
}

fs.writeFileSync('index.html', html);
fs.writeFileSync('kimson.html', html);
console.log('Moved Game Picker to new Inject Tab');

// 3. Update script.js for the new tab and "Vào Game" button
let js = fs.readFileSync('kimson_files/script.js', 'utf8');

const newJsCode = `
  function enterGame() {
    if (!document.getElementById('gpCircleBtn').classList.contains('selected')) {
      alert('Vui lòng chọn phiên bản Game trước khi vào!');
      return;
    }
    
    const btn = document.getElementById('btnEnterGame');
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ĐANG KHỞI ĐỘNG...';
    btn.style.opacity = '0.7';
    
    setTimeout(() => {
      alert('Khởi động game thành công! Hệ thống đang inject modules...');
      btn.innerHTML = '<i class="fa-solid fa-check"></i> ĐÃ VÀO GAME';
      btn.style.background = 'linear-gradient(135deg, #43a047, #1b5e20)';
      btn.style.boxShadow = '0 5px 20px rgba(67, 160, 71, 0.4)';
    }, 2000);
  }
`;

// Insert the new function at the end
js += '\n' + newJsCode;
fs.writeFileSync('kimson_files/script.js', js);
console.log('Added enterGame logic to script.js');
