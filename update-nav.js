const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const newNav = `<div class="app-bottom-nav" id="appBottomNav" style="display: none;">
  <div class="app-nav-item active-normal" id="navBtnNormal" onclick="switchAppTab('normal')">
    <i class="fa-solid fa-gamepad"></i>
    <span>Thường</span>
  </div>
  <div class="app-nav-item" id="navBtnSensi" onclick="switchAppTab('sensi')">
    <i class="fa-solid fa-crosshairs"></i>
    <span>Độ Nhạy</span>
  </div>
  <div class="app-nav-item" id="navBtnVip" onclick="switchAppTab('vip')">
    <i class="fa-solid fa-crown"></i>
    <span>V.I.P</span>
  </div>
</div>`;

let startIdx = html.indexOf('<div class="app-bottom-nav"');
let endIdx = html.indexOf('</div>', html.indexOf('navBtnVip')) + 6;

html = html.substring(0, startIdx) + newNav + html.substring(endIdx);

fs.writeFileSync('index.html', html);
fs.writeFileSync('kimson.html', html);

let css = fs.readFileSync('kimson_files/style.css', 'utf8');
// Add background highlight for active tabs
css += `
/* Background Highlight for Active Tabs */
.app-nav-item {
  border-radius: 12px;
  margin: 4px;
  transition: all 0.3s ease;
}
.app-nav-item.active-normal {
  background: rgba(66, 165, 245, 0.15);
  border: 1px solid rgba(66, 165, 245, 0.3);
}
.app-nav-item.active-sensi {
  background: rgba(255, 152, 0, 0.15);
  border: 1px solid rgba(255, 152, 0, 0.3);
}
.app-nav-item.active-vip {
  background: rgba(239, 83, 80, 0.15);
  border: 1px solid rgba(239, 83, 80, 0.3);
}
`;
fs.writeFileSync('kimson_files/style.css', css);

console.log('Fixed nav HTML and added CSS highlights');
