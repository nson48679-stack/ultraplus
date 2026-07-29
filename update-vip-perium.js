const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const newVip = `<div id="appTabVip" style="display: none; min-height: 100%; padding: 10px 15px 20px;">
  <!-- Main Blue Container -->
  <div class="vip-perium-container" style="position: relative; border: 1px solid #19446e; border-radius: 16px; background: rgba(5, 10, 20, 0.4); box-shadow: 0 0 20px rgba(25, 68, 110, 0.2);">
    
    <!-- Header -->
    <div class="vip-perium-header" style="display: flex; align-items: center; justify-content: space-between; padding: 15px; border-bottom: 1px solid #19446e;">
      <div style="display: flex; align-items: center; gap: 10px;">
        <div style="width: 32px; height: 32px; border-radius: 50%; border: 1px solid #235d96; display: flex; align-items: center; justify-content: center; background: rgba(35, 93, 150, 0.2);">
          <i class="fa-solid fa-rocket" style="color: #42a5f5; font-size: 14px;"></i>
        </div>
        <div style="color: #42a5f5; font-weight: 900; letter-spacing: 1.5px; font-size: 16px;">FUNCTION PERIUMLOCK</div>
      </div>
      <div style="background: rgba(35, 93, 150, 0.3); border: 1px solid #235d96; color: #42a5f5; font-size: 11px; font-weight: bold; padding: 4px 10px; border-radius: 20px; letter-spacing: 1px;">SUPER</div>
    </div>

    <!-- Features List -->
    <div class="vip-perium-list" style="padding: 15px; display: flex; flex-direction: column; gap: 12px;">
      
      <!-- Item 1 -->
      <div class="perium-item">
        <div class="perium-toggle">
          <div class="perium-thumb"></div>
        </div>
        <div class="perium-text">
          <div class="perium-title">BOOST PERIUM</div>
          <div class="perium-desc">Boost khung hình cực đỉnh, giảm render load, gameplay mượt mà tối đa.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status">TẮT</span>
          <div class="perium-icon-box"><i class="fa-solid fa-rocket" style="color: #42a5f5;"></i></div>
        </div>
      </div>

      <!-- Item 2 -->
      <div class="perium-item">
        <div class="perium-toggle">
          <div class="perium-thumb"></div>
        </div>
        <div class="perium-text">
          <div class="perium-title">FIX LAG</div>
          <div class="perium-desc">Tối ưu mạng, giảm ping tức thì, loại bỏ lag đột ngột trong trận đấu.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status">TẮT</span>
          <div class="perium-icon-box"><i class="fa-solid fa-rocket" style="color: #42a5f5;"></i></div>
        </div>
      </div>

      <!-- Item 3 -->
      <div class="perium-item">
        <div class="perium-toggle">
          <div class="perium-thumb"></div>
        </div>
        <div class="perium-text">
          <div class="perium-title">AIMLOCK PRO</div>
          <div class="perium-desc">Hệ thống auto-aim thông minh, khoá mục tiêu cực nhanh, headshot tối đa.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status">TẮT</span>
          <div class="perium-icon-box" style="border-color: rgba(239,83,80,0.3); background: rgba(239,83,80,0.1);"><i class="fa-solid fa-skull" style="color: #ef5350;"></i></div>
        </div>
      </div>

      <!-- Item 4 -->
      <div class="perium-item">
        <div class="perium-toggle">
          <div class="perium-thumb"></div>
        </div>
        <div class="perium-text">
          <div class="perium-title">AUTO AIM</div>
          <div class="perium-desc">Khi kéo tâm tỉ lệ ghim đầu sẽ càng tăng, chơi càng lâu aim càng ghim mạnh.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status">TẮT</span>
          <div class="perium-icon-box" style="border-color: rgba(239,83,80,0.3); background: rgba(239,83,80,0.1);"><i class="fa-solid fa-skull" style="color: #ef5350;"></i></div>
        </div>
      </div>

      <!-- Item 5 -->
      <div class="perium-item">
        <div class="perium-toggle">
          <div class="perium-thumb"></div>
        </div>
        <div class="perium-text">
          <div class="perium-title">SENSI PRIME</div>
          <div class="perium-desc">Cảm biến nhạy màn hình trở nên nhanh chóng hơn khi kéo tâm.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status">TẮT</span>
          <div class="perium-icon-box" style="border-color: rgba(239,83,80,0.3); background: rgba(239,83,80,0.1);"><i class="fa-solid fa-skull" style="color: #ef5350;"></i></div>
        </div>
      </div>

      <!-- Item 6 -->
      <div class="perium-item">
        <div class="perium-toggle">
          <div class="perium-thumb"></div>
        </div>
        <div class="perium-text">
          <div class="perium-title">RECOIL CHECK</div>
          <div class="perium-desc">Giảm thiểu rung tâm khi kéo tâm, hiệu quả nhanh chóng.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status">TẮT</span>
          <div class="perium-icon-box"><i class="fa-solid fa-rocket" style="color: #42a5f5;"></i></div>
        </div>
      </div>

      <!-- Item 7 -->
      <div class="perium-item">
        <div class="perium-toggle">
          <div class="perium-thumb"></div>
        </div>
        <div class="perium-text">
          <div class="perium-title">PLUS ULTRA VIP</div>
          <div class="perium-desc">Hỗ trợ tỉ lệ kéo tâm súng và di chuyển theo địch cực mạnh.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status">TẮT</span>
          <div class="perium-icon-box"><i class="fa-solid fa-rocket" style="color: #42a5f5;"></i></div>
        </div>
      </div>

    </div>

    <!-- Lock Screen Overlay -->
    <div id="vipLockedScreen" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 50; display: flex; flex-direction: column; align-items: center; justify-content: center; background: rgba(5, 10, 20, 0.65); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); border-radius: 16px; transition: opacity 0.4s ease, visibility 0.4s ease; padding: 20px;">
      <i class="fa-solid fa-lock" style="font-size: 40px; color: #42a5f5; margin-bottom: 20px; filter: drop-shadow(0 0 10px rgba(66, 165, 245, 0.6));"></i>
      <div style="color: #42a5f5; font-weight: 900; font-size: 20px; margin-bottom: 10px; letter-spacing: 1px; text-shadow: 0 0 10px rgba(66, 165, 245, 0.4);">FUNCTION PERIUMLOCK</div>
      <div style="color: #8faecf; font-size: 14px; margin-bottom: 25px; line-height: 1.5; text-align: center;">Yêu cầu mã Key VIP để mở khóa<br>hệ thống chức năng SUPER.</div>
      
      <div style="width: 100%; max-width: 280px; position: relative; margin-bottom: 15px;">
        <i class="fa-solid fa-key" style="position: absolute; left: 15px; top: 50%; transform: translateY(-50%); color: #42a5f5; font-size: 16px;"></i>
        <input id="vipSectionKeyTab" type="text" placeholder="Nhập Key VIP..." style="width: 100%; box-sizing: border-box; padding: 14px 15px 14px 45px; border-radius: 10px; border: 1px solid #19446e; background: rgba(10, 20, 35, 0.8); color: #fff; outline: none; font-size: 15px; font-family: monospace;">
      </div>
      
      <button onclick="unlockVipTab()" style="width: 100%; max-width: 280px; padding: 14px; background: linear-gradient(135deg, #1976d2, #1565c0); border: 1px solid #1e88e5; border-radius: 10px; color: white; font-weight: bold; font-size: 15px; margin-bottom: 12px; cursor: pointer; text-transform: uppercase; box-shadow: 0 4px 15px rgba(25, 118, 210, 0.4); letter-spacing: 1px;">Xác Nhận</button>
      
      <button onclick="window.open(window.location.origin + '/store-vip.html', '_system')" style="width: 100%; max-width: 280px; padding: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; color: white; font-size: 13px; cursor: pointer; transition: background 0.3s;">Nhận Key VIP</button>
      
      <div id="vipTabMsg" style="color: #ff5252; font-size: 13px; margin-top: 15px; display: none; font-weight: bold;">Key không hợp lệ!</div>
    </div>
  </div>

  <!-- Console Log Box (outside lock screen) -->
  <div style="margin-top: 15px; border: 1px solid #19446e; border-radius: 10px; background: rgba(5, 10, 20, 0.8); overflow: hidden;">
    <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 15px; border-bottom: 1px solid #19446e; background: rgba(10, 20, 35, 0.5);">
      <div style="display: flex; align-items: center; gap: 6px;">
        <div style="width: 10px; height: 10px; border-radius: 50%; background: #ef5350;"></div>
        <div style="width: 10px; height: 10px; border-radius: 50%; background: #ffb300;"></div>
        <div style="width: 10px; height: 10px; border-radius: 50%; background: #66bb6a;"></div>
        <div style="color: #42a5f5; font-family: monospace; font-weight: bold; font-size: 12px; margin-left: 10px; letter-spacing: 1px;">CHEAT ENGINE V2.4 — LOG OUTPUT</div>
      </div>
      <div style="display: flex; align-items: center; gap: 8px;">
        <i class="fa-solid fa-terminal" style="color: #547799; font-size: 12px;"></i>
        <div style="width: 8px; height: 8px; border-radius: 50%; background: #547799;"></div>
      </div>
    </div>
    <div style="padding: 15px; font-family: monospace; font-size: 12px; color: #5c6b73; min-height: 80px;">
      <div style="margin-bottom: 6px;"><span style="color: #42a5f5;">>_</span> // Bật chức năng để khởi động module...</div>
    </div>
  </div>

</div> <!-- end appTabVip -->`;

let startIdx = html.indexOf('<div id="appTabVip"');
let endIdx = html.indexOf('</div> <!-- end appTabVip -->') + 29;

html = html.substring(0, startIdx) + newVip + html.substring(endIdx);
fs.writeFileSync('index.html', html);
fs.writeFileSync('kimson.html', html);

let css = fs.readFileSync('kimson_files/style.css', 'utf8');
css += `
/* Perium VIP Styles */
.perium-item {
  display: flex;
  align-items: center;
  padding: 12px 15px;
  background: rgba(10, 15, 25, 0.6);
  border: 1px solid #19446e;
  border-radius: 12px;
  transition: all 0.3s ease;
  cursor: pointer;
}
.perium-item:active {
  transform: scale(0.98);
}
.perium-toggle {
  width: 36px;
  height: 20px;
  border-radius: 10px;
  background: rgba(255,255,255,0.1);
  position: relative;
  margin-right: 15px;
  flex-shrink: 0;
  border: 1px solid rgba(255,255,255,0.05);
}
.perium-thumb {
  width: 16px;
  height: 16px;
  background: #6c7a89;
  border-radius: 50%;
  position: absolute;
  top: 1px;
  left: 2px;
}
.perium-text {
  flex: 1;
}
.perium-title {
  color: #fff;
  font-weight: 800;
  font-size: 14px;
  margin-bottom: 4px;
  letter-spacing: 0.5px;
}
.perium-desc {
  color: #63768d;
  font-size: 11px;
  line-height: 1.4;
}
.perium-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: 10px;
}
.perium-status {
  color: #5c6b73;
  font-size: 10px;
  font-weight: bold;
  border: 1px solid #324a60;
  padding: 2px 8px;
  border-radius: 6px;
  letter-spacing: 0.5px;
}
.perium-icon-box {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid rgba(66, 165, 245, 0.3);
  background: rgba(66, 165, 245, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}
`;
fs.writeFileSync('kimson_files/style.css', css);

console.log('Fixed VIP layout perium');
