const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const newNav = `<div id="appTabSensi" style="display: none; min-height: 100%; padding-bottom: 20px;">
  <div style="padding: 15px 20px 10px; border-left: 4px solid #ffb300; margin-bottom: 10px; background: rgba(255,255,255,0.03);">
    <span style="color: white; font-weight: bold; font-size: 16px; letter-spacing: 1px;">ĐỘ NHẠY</span>
  </div>
  <div style="display: flex; flex-direction: column; padding: 0 10px;">
`;

const items = ['Nhìn xung quanh', 'Red Dot Sight', 'Ống ngắm 2x', 'Ống ngắm 4x', 'Ống ngắm súng ngắm', 'Nhìn'];
const defaultVals = [160, 145, 164, 151, 100, 71];

let sensiContent = newNav;
items.forEach((item, idx) => {
  const val = defaultVals[idx];
  const percent = (val / 200) * 100;
  sensiContent += `    <div class="sensi-row">
      <div class="sensi-label">${item}</div>
      <div class="sensi-value">${val}</div>
      <div class="sensi-slider-container">
        <input type="range" min="0" max="200" value="${val}" class="sensi-slider" style="--val: ${percent}%" oninput="this.parentElement.previousElementSibling.textContent=this.value; this.style.setProperty('--val', (this.value/2) + '%')">
      </div>
    </div>\n`;
});

sensiContent += `    <button style="width: 100%; padding: 12px; background: rgba(255, 179, 0, 0.15); border: 1px solid rgba(255, 179, 0, 0.3); border-radius: 4px; color: #ffb300; font-weight: bold; margin-top: 15px; cursor: pointer; text-transform: uppercase; font-size: 14px; transition: all 0.3s;" onclick="alert('Đã lưu cấu hình độ nhạy!')" onmouseover="this.style.background='rgba(255, 179, 0, 0.25)'" onmouseout="this.style.background='rgba(255, 179, 0, 0.15)'">LƯU CẤU HÌNH</button>
  </div>
</div> <!-- end appTabSensi -->`;

let startIdx = html.indexOf('<div id="appTabSensi"');
let endIdx = html.indexOf('</div> <!-- end appTabSensi -->') + 31;

html = html.substring(0, startIdx) + sensiContent + html.substring(endIdx);

fs.writeFileSync('index.html', html);
fs.writeFileSync('kimson.html', html);

let css = fs.readFileSync('kimson_files/style.css', 'utf8');

// Custom CSS for Sensi tab to match Free Fire
css += `
/* Sensitivity Custom Layout */
.sensi-row {
  display: flex;
  align-items: center;
  background: #1a1a1c;
  border-bottom: 1px solid #2a2a2c;
  padding: 12px 15px;
}
.sensi-row:first-child {
  border-top: 1px solid #2a2a2c;
}
.sensi-label {
  color: #f1f1f1;
  font-size: 14px;
  font-weight: 500;
  flex: 0 0 140px; /* Fixed width for label */
}
.sensi-value {
  color: #f1f1f1;
  font-size: 14px;
  font-weight: bold;
  flex: 0 0 40px;
  text-align: right;
  margin-right: 15px;
}
.sensi-slider-container {
  flex: 1;
  display: flex;
  align-items: center;
}
.sensi-slider {
  -webkit-appearance: none;
  width: 100%;
  height: 6px;
  background: linear-gradient(to right, #ffb300 var(--val), #000000 var(--val));
  outline: none;
  border-radius: 0;
  margin: 0;
}
/* Thumb for Chrome/Safari */
.sensi-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 8px;
  height: 20px;
  background: #ffffff;
  border: 1px solid #ccc;
  border-radius: 1px;
  cursor: pointer;
  /* Two vertical lines to match game UI */
  background-image: linear-gradient(to right, transparent 2px, #333 2px, #333 3px, transparent 3px, transparent 5px, #333 5px, #333 6px, transparent 6px);
  box-shadow: 0 0 4px rgba(0,0,0,0.5);
}
/* Thumb for Firefox */
.sensi-slider::-moz-range-thumb {
  width: 8px;
  height: 20px;
  background: #ffffff;
  border: 1px solid #ccc;
  border-radius: 1px;
  cursor: pointer;
  background-image: linear-gradient(to right, transparent 2px, #333 2px, #333 3px, transparent 3px, transparent 5px, #333 5px, #333 6px, transparent 6px);
  box-shadow: 0 0 4px rgba(0,0,0,0.5);
}
`;
fs.writeFileSync('kimson_files/style.css', css);

console.log('Fixed sensi UI');
