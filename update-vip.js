const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// The new VIP Tab structure
const newVip = `<div id="appTabVip" style="display: none; min-height: 100%; padding-bottom: 20px; position: relative;">
  
  <!-- Content is ALWAYS in the DOM, but covered by the locked screen if not unlocked -->
  <div id="vipRedBoxWrapper" style="padding: 10px;">
    <div class="func-red-box" style="margin-top: 0;">
      <!-- Header -->
      <div class="func-red-header">
        <div class="func-red-header-dot"></div>
        <div class="func-red-header-title">ULTRA PLUS v2.1</div>
        <div class="func-red-header-badge">ELICES PRIME</div>
      </div>

      <!-- 4 radio function rows -->
      <div class="func-radio-list">
        <!-- Item 0 -->
        <div class="func-radio-row" id="fRadio0" onclick="toggleFuncRadio(0)">
          <div class="func-radio-btn">
            <!-- Plus (default) -->
            <svg class="func-radio-plus" width="13" height="13" viewBox="0 0 13 13" fill="none">
              <line x1="6.5" y1="2" x2="6.5" y2="11" stroke="rgba(255,255,255,0.25)" stroke-width="1.8" stroke-linecap="round"></line>
              <line x1="2" y1="6.5" x2="11" y2="6.5" stroke="rgba(255,255,255,0.25)" stroke-width="1.8" stroke-linecap="round"></line>
            </svg>
            <!-- Skull (active) -->
            <svg class="func-radio-skull" width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 3C8.13 3 5 6.13 5 10C5 12.38 6.19 14.47 8 15.74V17C8 17.55 8.45 18 9 18H15C15.55 18 16 17.55 16 17V15.74C17.81 14.47 19 12.38 19 10C19 6.13 15.87 3 12 3Z" fill="#ef5350"></path>
              <rect x="9" y="18" width="6" height="2" rx="1" fill="#ef5350"></rect>
              <rect x="10" y="20" width="4" height="1.5" rx="0.75" fill="#ef5350"></rect>
              <ellipse cx="9.5" cy="10" rx="1.5" ry="2" fill="#06030a"></ellipse>
              <ellipse cx="14.5" cy="10" rx="1.5" ry="2" fill="#06030a"></ellipse>
            </svg>
          </div>
          <div class="func-radio-text">
            <div class="func-radio-name">Aimbot Precision</div>
            <div class="func-radio-desc">Tự động khóa & ngắm mục tiêu chính xác tuyệt đối.</div>
          </div>
        </div>

        <!-- Item 1 -->
        <div class="func-radio-row" id="fRadio1" onclick="toggleFuncRadio(1)">
          <div class="func-radio-btn">
            <svg class="func-radio-plus" width="13" height="13" viewBox="0 0 13 13" fill="none">
              <line x1="6.5" y1="2" x2="6.5" y2="11" stroke="rgba(255,255,255,0.25)" stroke-width="1.8" stroke-linecap="round"></line>
              <line x1="2" y1="6.5" x2="11" y2="6.5" stroke="rgba(255,255,255,0.25)" stroke-width="1.8" stroke-linecap="round"></line>
            </svg>
            <svg class="func-radio-skull" width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 3C8.13 3 5 6.13 5 10C5 12.38 6.19 14.47 8 15.74V17C8 17.55 8.45 18 9 18H15C15.55 18 16 17.55 16 17V15.74C17.81 14.47 19 12.38 19 10C19 6.13 15.87 3 12 3Z" fill="#ef5350"></path>
              <rect x="9" y="18" width="6" height="2" rx="1" fill="#ef5350"></rect>
              <rect x="10" y="20" width="4" height="1.5" rx="0.75" fill="#ef5350"></rect>
              <ellipse cx="9.5" cy="10" rx="1.5" ry="2" fill="#06030a"></ellipse>
              <ellipse cx="14.5" cy="10" rx="1.5" ry="2" fill="#06030a"></ellipse>
            </svg>
          </div>
          <div class="func-radio-text">
            <div class="func-radio-name">AntiRecoil Pro</div>
            <div class="func-radio-desc">Triệt tiêu hoàn toàn độ giật súng khi bắn liên tục.</div>
          </div>
        </div>

        <!-- Item 2 -->
        <div class="func-radio-row" id="fRadio2" onclick="toggleFuncRadio(2)">
          <div class="func-radio-btn">
            <svg class="func-radio-plus" width="13" height="13" viewBox="0 0 13 13" fill="none">
              <line x1="6.5" y1="2" x2="6.5" y2="11" stroke="rgba(255,255,255,0.25)" stroke-width="1.8" stroke-linecap="round"></line>
              <line x1="2" y1="6.5" x2="11" y2="6.5" stroke="rgba(255,255,255,0.25)" stroke-width="1.8" stroke-linecap="round"></line>
            </svg>
            <svg class="func-radio-skull" width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 3C8.13 3 5 6.13 5 10C5 12.38 6.19 14.47 8 15.74V17C8 17.55 8.45 18 9 18H15C15.55 18 16 17.55 16 17V15.74C17.81 14.47 19 12.38 19 10C19 6.13 15.87 3 12 3Z" fill="#ef5350"></path>
              <rect x="9" y="18" width="6" height="2" rx="1" fill="#ef5350"></rect>
              <rect x="10" y="20" width="4" height="1.5" rx="0.75" fill="#ef5350"></rect>
              <ellipse cx="9.5" cy="10" rx="1.5" ry="2" fill="#06030a"></ellipse>
              <ellipse cx="14.5" cy="10" rx="1.5" ry="2" fill="#06030a"></ellipse>
            </svg>
          </div>
          <div class="func-radio-text">
            <div class="func-radio-name">SHOTBOT PIKER</div>
            <div class="func-radio-desc">Nhẹ tâm cho các loại súng Shotgun .</div>
          </div>
        </div>

        <!-- Item 3 -->
        <div class="func-radio-row" id="fRadio3" onclick="toggleFuncRadio(3)">
          <div class="func-radio-btn">
            <svg class="func-radio-plus" width="13" height="13" viewBox="0 0 13 13" fill="none">
              <line x1="6.5" y1="2" x2="6.5" y2="11" stroke="rgba(255,255,255,0.25)" stroke-width="1.8" stroke-linecap="round"></line>
              <line x1="2" y1="6.5" x2="11" y2="6.5" stroke="rgba(255,255,255,0.25)" stroke-width="1.8" stroke-linecap="round"></line>
            </svg>
            <svg class="func-radio-skull" width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 3C8.13 3 5 6.13 5 10C5 12.38 6.19 14.47 8 15.74V17C8 17.55 8.45 18 9 18H15C15.55 18 16 17.55 16 17V15.74C17.81 14.47 19 12.38 19 10C19 6.13 15.87 3 12 3Z" fill="#ef5350"></path>
              <rect x="9" y="18" width="6" height="2" rx="1" fill="#ef5350"></rect>
              <rect x="10" y="20" width="4" height="1.5" rx="0.75" fill="#ef5350"></rect>
              <ellipse cx="9.5" cy="10" rx="1.5" ry="2" fill="#06030a"></ellipse>
              <ellipse cx="14.5" cy="10" rx="1.5" ry="2" fill="#06030a"></ellipse>
            </svg>
          </div>
          <div class="func-radio-text">
            <div class="func-radio-name">SMOOTH RIGHT</div>
            <div class="func-radio-desc">Tăng độ cảm biến khi trượt lên để kéo tâm.</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- The glassmorphism locked screen that covers the VIP items -->
  <div id="vipLockedScreen" class="vip-locked-screen">
    <i class="fa-solid fa-lock" style="font-size: 48px; color: #ef5350; margin-bottom: 20px; filter: drop-shadow(0 0 15px rgba(239,83,80,0.8));"></i>
    <div style="color: #ef5350; font-weight: bold; font-size: 22px; margin-bottom: 12px; letter-spacing: 1px; text-shadow: 0 0 10px rgba(239,83,80,0.5);">TÍNH NĂNG VIP</div>
    <div style="color: #e0e0e0; font-size: 15px; margin-bottom: 30px; line-height: 1.6; text-align: center; max-width: 90%;">Vui lòng nhập Key VIP để truy cập<br>bảng chức năng ELICES PRIME siêu cấp.</div>
    
    <div style="width: 100%; max-width: 300px; position: relative; margin-bottom: 20px;">
      <i class="fa-solid fa-key" style="position: absolute; left: 15px; top: 50%; transform: translateY(-50%); color: rgba(239,83,80,0.8); font-size: 18px;"></i>
      <input id="vipSectionKeyTab" type="text" placeholder="Nhập Key VIP..." style="width: 100%; box-sizing: border-box; padding: 16px 15px 16px 45px; border-radius: 12px; border: 1px solid rgba(239,83,80,0.5); background: rgba(20,20,25,0.7); color: #fff; text-align: left; outline: none; font-size: 16px; font-family: monospace; box-shadow: inset 0 2px 10px rgba(0,0,0,0.5);">
    </div>
    
    <button onclick="unlockVipTab()" style="width: 100%; max-width: 300px; padding: 16px; background: linear-gradient(135deg, #ef5350, #c62828); border: none; border-radius: 12px; color: white; font-weight: bold; font-size: 16px; margin-bottom: 15px; cursor: pointer; text-transform: uppercase; box-shadow: 0 6px 20px rgba(239,83,80,0.4); letter-spacing: 1px; transition: transform 0.2s;">
      Xác Nhận Mở Khóa
    </button>
    
    <button onclick="window.open(window.location.origin + '/store-vip.html', '_system')" style="width: 100%; max-width: 300px; padding: 14px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.15); border-radius: 12px; color: white; font-size: 14px; cursor: pointer; transition: background 0.3s;">
      Chưa có Key? Lấy Key VIP
    </button>
    
    <div id="vipTabMsg" style="color: #ff8a80; font-size: 14px; margin-top: 20px; display: none; font-weight: bold; background: rgba(2ef, 83, 80, 0.1); padding: 8px 15px; border-radius: 6px; border: 1px solid rgba(239, 83, 80, 0.3);">Key không hợp lệ!</div>
  </div>
</div> <!-- end appTabVip -->`;

let startIdx = html.indexOf('<div id="appTabVip"');
let endIdx = html.indexOf('</div> <!-- end appTabVip -->') + 29;

html = html.substring(0, startIdx) + newVip + html.substring(endIdx);
fs.writeFileSync('index.html', html);
fs.writeFileSync('kimson.html', html);

let css = fs.readFileSync('kimson_files/style.css', 'utf8');
// Custom CSS for VIP locked screen glassmorphism and nicer VIP boxes
css += `
/* VIP Tab Custom Styling */
.vip-locked-screen {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 50;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding-top: 60px;
  background: rgba(10, 10, 14, 0.55);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-sizing: border-box;
  transition: opacity 0.4s ease, visibility 0.4s ease;
}

.func-red-box {
  background: rgba(25, 10, 10, 0.6);
  border: 1px solid rgba(239, 83, 80, 0.4);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05);
}
.func-red-header {
  background: linear-gradient(90deg, rgba(239, 83, 80, 0.2), transparent);
  border-bottom: 1px solid rgba(239, 83, 80, 0.3);
  padding: 12px 15px;
  display: flex;
  align-items: center;
}
.func-red-header-title {
  color: #fff;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
  font-size: 14px;
}
.func-radio-row {
  border-bottom: 1px solid rgba(239, 83, 80, 0.15);
  padding: 15px;
  transition: background 0.3s;
}
.func-radio-row:hover {
  background: rgba(239, 83, 80, 0.05);
}
.func-radio-row:last-child {
  border-bottom: none;
}
.func-radio-name {
  color: #ef5350;
  font-weight: bold;
  font-size: 15px;
  letter-spacing: 0.5px;
  margin-bottom: 4px;
}
.func-radio-desc {
  color: #aaa;
  font-size: 12px;
  line-height: 1.4;
}
`;
fs.writeFileSync('kimson_files/style.css', css);

console.log('Fixed VIP layout');
