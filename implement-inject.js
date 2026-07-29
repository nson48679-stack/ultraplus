const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// I will just put the Game Picker Box back in correctly.
const gamePickerHTML = `
    <!-- ═══════════════════════════════════════
         GAME PICKER BOX
    ════════════════════════════════════════ -->
    <div class="game-picker-box" id="gamePickerBox">
      <!-- Corner stamp -->
      <div class="gp-stamp"></div>

      <!-- Circular button: + icon or selected game logo -->
      <div class="gp-circle-btn" id="gpCircleBtn" onclick="openGameModal()">
        <!-- Plus icon (default) -->
        <svg class="gp-plus-svg" width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="13" y1="4" x2="13" y2="22" stroke="#42a5f5" stroke-width="2.2" stroke-linecap="round"></line>
          <line x1="4" y1="13" x2="22" y2="13" stroke="#42a5f5" stroke-width="2.2" stroke-linecap="round"></line>
        </svg>
        <!-- Selected game icon (hidden by default) -->
        <img class="gp-selected-img" id="gpSelectedImg" src="https://kimson.vip/" alt="">
      </div>

      <!-- Label -->
      <div class="gp-label" id="gpLabel">Chọn Game</div>

      <!-- Info bar (shown after selection) -->
      <div class="gp-info-bar" id="gpInfoBar">
        <img class="gp-info-img" id="gpInfoImg" src="https://kimson.vip/" alt="">
        <div class="gp-info-text">
          <div class="gp-info-name" id="gpInfoName">—</div>
          <div class="gp-info-status">
            <div class="gp-info-dot"></div>
            <span id="gpInfoStatus">Đang Hoạt Động</span>
          </div>
        </div>
        <div class="gp-info-version" id="gpInfoVersion"></div>
      </div>
    </div>
`;

// Also, the Platform Modal
const platformModalHTML = `
<!-- Platform Selection Modal -->
<div class="platform-modal-overlay" id="platformModalOverlay" style="display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.85); backdrop-filter: blur(5px); z-index: 100000; align-items: center; justify-content: center;">
  <div class="platform-modal" style="background: rgba(10, 20, 35, 0.95); border: 1px solid #ef5350; border-radius: 16px; width: 90%; max-width: 340px; padding: 25px; text-align: center; box-shadow: 0 10px 40px rgba(0,0,0,0.8);">
    <div style="color: white; font-size: 20px; font-weight: 900; margin-bottom: 10px; letter-spacing: 1px;">CHỌN THIẾT BỊ</div>
    <div style="color: #aaa; font-size: 14px; margin-bottom: 25px;">Vui lòng chọn hệ điều hành của bạn để Inject.</div>
    <div style="display: flex; gap: 15px; justify-content: center;">
      <!-- Android -->
      <div style="flex: 1; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 20px 10px; cursor: pointer; transition: 0.3s;" onclick="selectPlatform('android')" onmouseover="this.style.background='rgba(164, 198, 57, 0.15)'; this.style.borderColor='#a4c639';" onmouseout="this.style.background='rgba(255,255,255,0.05)'; this.style.borderColor='rgba(255,255,255,0.1)';">
        <i class="fa-brands fa-android" style="font-size: 40px; color: #a4c639; margin-bottom: 10px; filter: drop-shadow(0 0 8px rgba(164,198,57,0.5));"></i>
        <div style="color: white; font-weight: bold; font-size: 15px;">Android</div>
      </div>
      <!-- iOS -->
      <div style="flex: 1; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 20px 10px; cursor: pointer; transition: 0.3s;" onclick="selectPlatform('ios')" onmouseover="this.style.background='rgba(255, 255, 255, 0.15)'; this.style.borderColor='#fff';" onmouseout="this.style.background='rgba(255,255,255,0.05)'; this.style.borderColor='rgba(255,255,255,0.1)';">
        <i class="fa-brands fa-apple" style="font-size: 40px; color: #fff; margin-bottom: 10px; filter: drop-shadow(0 0 8px rgba(255,255,255,0.5));"></i>
        <div style="color: white; font-weight: bold; font-size: 15px;">iOS</div>
      </div>
    </div>
    <button onclick="document.getElementById('platformModalOverlay').style.display='none'" style="margin-top: 25px; padding: 10px 20px; background: none; border: none; color: #888; cursor: pointer; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Hủy / Đóng</button>
  </div>
</div>
`;

// Insert the platformModal HTML right before the GAME PICKER MODAL
const targetForModal = html.indexOf('<!-- ══════════════════ GAME PICKER MODAL');
if (targetForModal !== -1) {
    html = html.substring(0, targetForModal) + platformModalHTML + '\n' + html.substring(targetForModal);
}

// Update the Inject Tab
const appTabInjectStart = html.indexOf('<div id="appTabInject"');
const appTabInjectEnd = html.indexOf('</div> <!-- end appTabInject -->', appTabInjectStart) + '</div> <!-- end appTabInject -->'.length;

const newAppTabInject = `
<div id="appTabInject" style="display: none; min-height: 100%; padding: 60px 15px 20px;">
  <div class="app-page-title" style="margin-top: 10px; margin-bottom: 20px; text-align: center;">INJECT GAME</div>
  
  \${gamePickerHTML}
  
  <!-- Nút Inject -->
  <button id="btnEnterGame" style="width: 100%; margin-top: 25px; padding: 15px; background: linear-gradient(135deg, #ef5350, #b71c1c); color: white; border: none; border-radius: 12px; font-weight: 900; font-size: 16px; letter-spacing: 1px; box-shadow: 0 5px 20px rgba(239, 83, 80, 0.4); display: flex; align-items: center; justify-content: center; gap: 10px; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;" onclick="enterGame()">
    <i class="fa-solid fa-power-off" style="font-size: 20px;"></i> INJECT MODULES
  </button>
  
  <div style="text-align: center; margin-top: 15px; color: rgba(255,255,255,0.4); font-size: 12px;">
    Vui lòng chọn game và nhấn Inject để bắt đầu.
  </div>
</div> <!-- end appTabInject -->
`.replace('${gamePickerHTML}', gamePickerHTML);

html = html.substring(0, appTabInjectStart) + newAppTabInject + html.substring(appTabInjectEnd);

fs.writeFileSync('index.html', html);
fs.writeFileSync('kimson.html', html);
console.log('Fixed Inject Tab HTML');

let js = fs.readFileSync('kimson_files/script.js', 'utf8');
const oldEnterGameStart = js.indexOf('function enterGame() {');
const oldEnterGameEnd = js.indexOf('}', oldEnterGameStart + 200) + 1;

const newEnterGameJS = `
  function enterGame() {
    if (!document.getElementById('gpCircleBtn').classList.contains('selected')) {
      alert('Vui lòng chọn phiên bản Game trước khi inject!');
      return;
    }
    
    // Show platform selection modal
    const overlay = document.getElementById('platformModalOverlay');
    if (overlay) {
        overlay.style.display = 'flex';
    }
  }

  function selectPlatform(os) {
    document.getElementById('platformModalOverlay').style.display = 'none';
    
    const btn = document.getElementById('btnEnterGame');
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ĐANG INJECT (' + os.toUpperCase() + ')...';
    btn.style.opacity = '0.7';
    btn.style.pointerEvents = 'none';
    
    showInjectTerminalOverlay(os);
  }

  function showInjectTerminalOverlay(os) {
    let term = document.getElementById('injectTermOverlay');
    if (!term) {
        term = document.createElement('div');
        term.id = 'injectTermOverlay';
        term.style = 'position: fixed; inset: 0; background: rgba(0,0,0,0.92); z-index: 200000; padding: 20px; padding-top: 60px; display: flex; flex-direction: column; font-family: monospace; font-size: 14px; color: #69f0ae; overflow-y: auto; text-shadow: 0 0 5px rgba(105, 240, 174, 0.5);';
        document.body.appendChild(term);
    }
    term.style.display = 'flex';
    term.innerHTML = '<div style="margin-bottom: 20px; text-align: center; color: #ef5350; font-size: 18px; font-weight: bold; letter-spacing: 2px;">ULTRA PLUS INJECTOR</div>';
    
    const lines = [
        '[SYSTEM] Connecting to ' + os.toUpperCase() + ' server... [OK]',
        '[SYSTEM] Bypassing security protocols... [OK]',
        '[SYSTEM] Injecting payload to memory... [OK]',
        '[SYSTEM] Initializing Sensi Prime... [OK]',
        '[SYSTEM] Initializing Aimlock Pro... [OK]',
        '[SYSTEM] Modifying game values... [OK]',
        '[SUCCESS] Modules loaded successfully.',
        '[SYSTEM] Launching game in 2 seconds...'
    ];
    
    let i = 0;
    const interval = setInterval(() => {
        if (i < lines.length) {
            const div = document.createElement('div');
            div.style.marginBottom = '8px';
            div.innerHTML = '<span style="color:#ef5350;">>_</span> ' + lines[i];
            term.appendChild(div);
            term.scrollTop = term.scrollHeight;
            i++;
        } else {
            clearInterval(interval);
            setTimeout(() => {
                term.style.display = 'none';
                
                // Open Game Logic
                const selImgAlt = document.getElementById('gpSelectedImg').alt;
                const idx = selImgAlt === 'Free Fire MAX' ? 0 : 1;
                
                var userAgent = navigator.userAgent || navigator.vendor || window.opera;
                if (/iPad|iPhone|iPod/.test(userAgent) || os === 'ios') {
                    if (idx === 0) {
                        window.location.href = "freefiremax://";
                        setTimeout(function() { window.location.href = "https://apps.apple.com/app/id1480516829"; }, 1500);
                    } else {
                        window.location.href = "freefire://";
                        setTimeout(function() { window.location.href = "https://apps.apple.com/app/id1300146617"; }, 1500);
                    }
                } else {
                    if (idx === 0) {
                        window.location.href = "intent://#Intent;package=com.dts.freefiremax;scheme=launcher;end;";
                    } else {
                        window.location.href = "intent://#Intent;package=com.dts.freefireth;scheme=launcher;end;";
                    }
                }
                
                // Reset button
                const btn = document.getElementById('btnEnterGame');
                btn.innerHTML = '<i class="fa-solid fa-power-off" style="font-size: 20px;"></i> INJECT MODULES';
                btn.style.opacity = '1';
                btn.style.pointerEvents = 'auto';
            }, 2000);
        }
    }, 400);
  }
`;

js = js.substring(0, oldEnterGameStart) + newEnterGameJS + js.substring(oldEnterGameEnd);
fs.writeFileSync('kimson_files/script.js', js);
console.log('Fixed Inject Tab JS');
