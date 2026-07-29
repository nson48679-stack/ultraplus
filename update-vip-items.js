const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const newList = `<div class="vip-perium-list" style="padding: 15px; display: flex; flex-direction: column; gap: 12px;">
      
      <!-- Item 0 -->
      <div class="perium-item" id="fRadio0" onclick="toggleFuncRadio(0)">
        <div class="perium-toggle">
          <div class="perium-thumb"></div>
        </div>
        <div class="perium-text">
          <div class="perium-title">Aimbot Precision</div>
          <div class="perium-desc">Tự động khóa & ngắm mục tiêu chính xác tuyệt đối.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status" data-on="BẬT" data-off="TẮT"></span>
          <div class="perium-icon-box"><i class="fa-solid fa-skull" style="color: #ef5350;"></i></div>
        </div>
      </div>

      <!-- Item 1 -->
      <div class="perium-item" id="fRadio1" onclick="toggleFuncRadio(1)">
        <div class="perium-toggle">
          <div class="perium-thumb"></div>
        </div>
        <div class="perium-text">
          <div class="perium-title">AntiRecoil Pro</div>
          <div class="perium-desc">Triệt tiêu hoàn toàn độ giật súng khi bắn liên tục.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status" data-on="BẬT" data-off="TẮT"></span>
          <div class="perium-icon-box"><i class="fa-solid fa-skull" style="color: #ef5350;"></i></div>
        </div>
      </div>

      <!-- Item 2 -->
      <div class="perium-item" id="fRadio2" onclick="toggleFuncRadio(2)">
        <div class="perium-toggle">
          <div class="perium-thumb"></div>
        </div>
        <div class="perium-text">
          <div class="perium-title">SHOTBOT PIKER</div>
          <div class="perium-desc">Nhẹ tâm cho các loại súng Shotgun .</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status" data-on="BẬT" data-off="TẮT"></span>
          <div class="perium-icon-box"><i class="fa-solid fa-skull" style="color: #ef5350;"></i></div>
        </div>
      </div>

      <!-- Item 3 -->
      <div class="perium-item" id="fRadio3" onclick="toggleFuncRadio(3)">
        <div class="perium-toggle">
          <div class="perium-thumb"></div>
        </div>
        <div class="perium-text">
          <div class="perium-title">SMOOTH RIGHT</div>
          <div class="perium-desc">Tăng độ cảm biến khi trượt lên để kéo tâm.</div>
        </div>
        <div class="perium-actions">
          <span class="perium-status" data-on="BẬT" data-off="TẮT"></span>
          <div class="perium-icon-box"><i class="fa-solid fa-skull" style="color: #ef5350;"></i></div>
        </div>
      </div>

    </div>`;

let startIdx = html.indexOf('<div class="vip-perium-list"');
let endIdx = html.indexOf('<!-- Lock Screen Overlay -->', startIdx);

html = html.substring(0, startIdx) + newList + '\n\n    ' + html.substring(endIdx);
fs.writeFileSync('index.html', html);
fs.writeFileSync('kimson.html', html);

let css = fs.readFileSync('kimson_files/style.css', 'utf8');

// Replace the <span class="perium-status">TẮT</span> logic in CSS
if (!css.includes('.perium-item.active')) {
  css += `
.perium-thumb {
  transition: transform 0.3s cubic-bezier(0.4, 0.0, 0.2, 1);
}
.perium-item.active {
  border-color: #42a5f5;
  background: rgba(66, 165, 245, 0.1);
  box-shadow: 0 0 15px rgba(66, 165, 245, 0.15);
}
.perium-item.active .perium-toggle {
  background: #42a5f5;
  border-color: #42a5f5;
}
.perium-item.active .perium-thumb {
  background: #fff;
  transform: translateX(14px);
}
.perium-status::after {
  content: attr(data-off);
}
.perium-item.active .perium-status::after {
  content: attr(data-on);
  color: #42a5f5;
}
.perium-item.active .perium-status {
  border-color: rgba(66, 165, 245, 0.5);
  background: rgba(66, 165, 245, 0.1);
}
.perium-item.active .perium-icon-box {
  border-color: rgba(66, 165, 245, 0.5);
  background: rgba(66, 165, 245, 0.2);
}
.perium-item.active .perium-icon-box i {
  color: #42a5f5 !important;
}
`;
  fs.writeFileSync('kimson_files/style.css', css);
}

console.log('Fixed VIP items to original 4 red items');
