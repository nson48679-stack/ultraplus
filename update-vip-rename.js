const fs = require('fs');

// 1. Update index.html
let html = fs.readFileSync('index.html', 'utf8');

const newList = `<div class="vip-perium-list" style="padding: 15px; display: flex; flex-direction: column; gap: 12px;">
      
      <!-- Item 0 -->
      <div class="perium-item" id="fRadio0" onclick="toggleFuncRadio(0)">
        <div class="perium-toggle"><div class="perium-thumb"></div></div>
        <div class="perium-text">
          <div class="perium-title">BOOST PERIUM</div>
          <div class="perium-desc">Boost khung hình cực đỉnh, giảm render load, gameplay mượt mà tối đa.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status" data-on="BẬT" data-off="TẮT"></span>
          <div class="perium-icon-box"><i class="fa-solid fa-rocket" style="color: #ef5350;"></i></div>
        </div>
      </div>

      <!-- Item 1 -->
      <div class="perium-item" id="fRadio1" onclick="toggleFuncRadio(1)">
        <div class="perium-toggle"><div class="perium-thumb"></div></div>
        <div class="perium-text">
          <div class="perium-title">FIX LAG</div>
          <div class="perium-desc">Tối ưu mạng, giảm ping tức thì, loại bỏ lag đột ngột trong trận đấu.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status" data-on="BẬT" data-off="TẮT"></span>
          <div class="perium-icon-box"><i class="fa-solid fa-rocket" style="color: #ef5350;"></i></div>
        </div>
      </div>

      <!-- Item 2 -->
      <div class="perium-item" id="fRadio2" onclick="toggleFuncRadio(2)">
        <div class="perium-toggle"><div class="perium-thumb"></div></div>
        <div class="perium-text">
          <div class="perium-title">REG PRO</div>
          <div class="perium-desc">Hệ thống auto-aim thông minh, khoá mục tiêu cực nhanh, headshot tối đa.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status" data-on="BẬT" data-off="TẮT"></span>
          <div class="perium-icon-box" style="border-color: rgba(239,83,80,0.3); background: rgba(239,83,80,0.1);"><i class="fa-solid fa-skull" style="color: #ef5350;"></i></div>
        </div>
      </div>

      <!-- Item 3 -->
      <div class="perium-item" id="fRadio3" onclick="toggleFuncRadio(3)">
        <div class="perium-toggle"><div class="perium-thumb"></div></div>
        <div class="perium-text">
          <div class="perium-title">EXTRACLY</div>
          <div class="perium-desc">Khi kéo tâm tỉ lệ ghim đầu sẽ càng tăng, chơi càng lâu aim càng ghim mạnh.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status" data-on="BẬT" data-off="TẮT"></span>
          <div class="perium-icon-box" style="border-color: rgba(239,83,80,0.3); background: rgba(239,83,80,0.1);"><i class="fa-solid fa-skull" style="color: #ef5350;"></i></div>
        </div>
      </div>

      <!-- Item 4 -->
      <div class="perium-item" id="fRadio4" onclick="toggleFuncRadio(4)">
        <div class="perium-toggle"><div class="perium-thumb"></div></div>
        <div class="perium-text">
          <div class="perium-title">SENSI PRIME</div>
          <div class="perium-desc">Cảm biến nhạy màn hình trở nên nhanh chóng hơn khi kéo tâm.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status" data-on="BẬT" data-off="TẮT"></span>
          <div class="perium-icon-box" style="border-color: rgba(239,83,80,0.3); background: rgba(239,83,80,0.1);"><i class="fa-solid fa-skull" style="color: #ef5350;"></i></div>
        </div>
      </div>

      <!-- Item 5 -->
      <div class="perium-item" id="fRadio5" onclick="toggleFuncRadio(5)">
        <div class="perium-toggle"><div class="perium-thumb"></div></div>
        <div class="perium-text">
          <div class="perium-title">RECOIL CHECK</div>
          <div class="perium-desc">Giảm thiểu rung tâm khi kéo tâm, hiệu quả nhanh chóng.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status" data-on="BẬT" data-off="TẮT"></span>
          <div class="perium-icon-box"><i class="fa-solid fa-rocket" style="color: #ef5350;"></i></div>
        </div>
      </div>

      <!-- Item 6 -->
      <div class="perium-item" id="fRadio6" onclick="toggleFuncRadio(6)">
        <div class="perium-toggle"><div class="perium-thumb"></div></div>
        <div class="perium-text">
          <div class="perium-title">PLUS ULTRA VIP</div>
          <div class="perium-desc">Hỗ trợ tỉ lệ kéo tâm súng và di chuyển theo địch cực mạnh.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status" data-on="BẬT" data-off="TẮT"></span>
          <div class="perium-icon-box"><i class="fa-solid fa-rocket" style="color: #ef5350;"></i></div>
        </div>
      </div>

    </div>`;

let startIdx = html.indexOf('<div class="vip-perium-list"');
let endIdx = html.indexOf('</div>\n\n  <!-- Console Log Box');

if (startIdx !== -1 && endIdx !== -1) {
  html = html.substring(0, startIdx) + newList + '\n    ' + html.substring(endIdx);
  fs.writeFileSync('index.html', html);
  fs.writeFileSync('kimson.html', html);
  console.log('Restored 7 items and renamed them');
} else {
  console.log('Could not find list in html');
}

// 2. Update script.js
let js = fs.readFileSync('kimson_files/script.js', 'utf8');

// Update funcRadioState array length
if (js.includes('const funcRadioState = [false, false, false, false];')) {
  js = js.replace(
    'const funcRadioState = [false, false, false, false];',
    'const funcRadioState = [false, false, false, false, false, false, false];'
  );
}

// Update VIP_FUNC_NAMES array
const newNames = "const VIP_FUNC_NAMES = ['BOOST PERIUM', 'FIX LAG', 'REG PRO', 'EXTRACLY', 'SENSI PRIME', 'RECOIL CHECK', 'PLUS ULTRA VIP'];";
if (js.includes('const VIP_FUNC_NAMES =')) {
  let vStart = js.indexOf('const VIP_FUNC_NAMES =');
  let vEnd = js.indexOf(';', vStart) + 1;
  js = js.substring(0, vStart) + newNames + js.substring(vEnd);
  fs.writeFileSync('kimson_files/script.js', js);
  console.log('Updated script.js with 7 func names');
} else {
  console.log('Could not find VIP_FUNC_NAMES');
}
