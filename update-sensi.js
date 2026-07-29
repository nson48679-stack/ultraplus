const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
const start = '<div id="appTabSensi"';
const end = '</div> <!-- end appTabSensi -->';

let startIdx = html.indexOf(start);
let endIdx = html.indexOf(end) + end.length;

let newSensi = `<div id="appTabSensi" style="display: none; min-height: 100%; padding-bottom: 20px;">
  <div style="padding: 20px; text-align: center; color: #ff9800; font-weight: bold; font-size: 18px; margin-top: 10px;">
    TÙY CHỈNH ĐỘ NHẠY
  </div>
  <div class="action-box" style="margin-top: 0;">
    <div class="action-box-inner" style="flex-direction: column; gap: 20px;">
`;

const items = ['Nhìn xung quanh', 'Red Dot Sight', 'Ống ngắm 2x', 'Ống ngắm 4x', 'Ống ngắm súng ngắm', 'Nhìn'];
items.forEach(i => {
  newSensi += `      <div style="display: flex; flex-direction: column; gap: 8px;">
        <div style="display: flex; justify-content: space-between; width: 100%; color: white; font-weight: 500;">
          <span>${i}</span>
          <span style="color: #ff9800; font-weight: bold;">100</span>
        </div>
        <input type="range" min="0" max="100" value="100" style="width: 100%; accent-color: #ff9800;" oninput="this.previousElementSibling.lastElementChild.textContent=this.value">
      </div>\n`;
});

newSensi += `      <button style="width: 100%; padding: 14px; background: linear-gradient(135deg, #ff9800, #f57c00); border: none; border-radius: 8px; color: white; font-weight: bold; margin-top: 10px; cursor: pointer; text-transform: uppercase; font-size: 15px; box-shadow: 0 4px 15px rgba(255,152,0,0.3);" onclick="alert('Đã lưu cấu hình độ nhạy thành công!')">LƯU CẤU HÌNH</button>
    </div>
  </div>
</div> <!-- end appTabSensi -->`;

html = html.substring(0, startIdx) + newSensi + html.substring(endIdx);
fs.writeFileSync('index.html', html);

// Also copy to kimson.html
fs.writeFileSync('kimson.html', html);

console.log('Replaced Sensi Tab');
