const fs = require('fs');

// 1. Update index.html to make fRadio0 and fRadio1 rockets
let html = fs.readFileSync('index.html', 'utf8');

const rocketIconHtml = '<div class="perium-icon-box"><i class="fa-solid fa-rocket" style="color: #ef5350;"></i></div>';

// Using regex to carefully replace ONLY the icon-box for fRadio0 and fRadio1
let fRadio0Idx = html.indexOf('<div class="perium-item" id="fRadio0"');
let fRadio0EndIdx = html.indexOf('</div>\n      </div>', fRadio0Idx);
if (fRadio0Idx !== -1) {
    let section = html.substring(fRadio0Idx, fRadio0EndIdx);
    section = section.replace(/<div class="perium-icon-box" style=.*?<\/div>/, rocketIconHtml);
    html = html.substring(0, fRadio0Idx) + section + html.substring(fRadio0EndIdx);
}

let fRadio1Idx = html.indexOf('<div class="perium-item" id="fRadio1"');
let fRadio1EndIdx = html.indexOf('</div>\n      </div>', fRadio1Idx);
if (fRadio1Idx !== -1) {
    let section = html.substring(fRadio1Idx, fRadio1EndIdx);
    section = section.replace(/<div class="perium-icon-box" style=.*?<\/div>/, rocketIconHtml);
    html = html.substring(0, fRadio1Idx) + section + html.substring(fRadio1EndIdx);
}

fs.writeFileSync('index.html', html);
fs.writeFileSync('kimson.html', html);
console.log('Restored rockets for first 2 items');

// 2. Update script.js for the toggle logic
let js = fs.readFileSync('kimson_files/script.js', 'utf8');

const newToggleLogic = `
  const ROCKET_INDICES = [0, 1];
  const SKULL_INDICES = [2, 3, 4, 5, 6];

  function toggleFuncRadio(index) {
    const isTurningOn = !funcRadioState[index];

    if (isTurningOn) {
      if (ROCKET_INDICES.includes(index)) {
        // Enforce max 1 rocket
        ROCKET_INDICES.forEach(i => {
          if (i !== index && funcRadioState[i]) {
            funcRadioState[i] = false;
            document.getElementById('fRadio' + i).classList.remove('active');
            addVipLog(\`[SYS] Đã TẮT: \${VIP_FUNC_NAMES[i]}\`, true);
          }
        });
      } else if (SKULL_INDICES.includes(index)) {
        // Enforce max 2 skulls
        const activeSkulls = SKULL_INDICES.filter(i => funcRadioState[i]);
        if (activeSkulls.length >= 2) {
          // Turn off the oldest one (the first in the active array)
          const oldest = activeSkulls[0];
          funcRadioState[oldest] = false;
          document.getElementById('fRadio' + oldest).classList.remove('active');
          addVipLog(\`[SYS] Đã TẮT: \${VIP_FUNC_NAMES[oldest]}\`, true);
        }
      }
    }

    funcRadioState[index] = isTurningOn;
    const row = document.getElementById('fRadio' + index);

    if (isTurningOn) {
      row.classList.add('active');
      addVipLog(\`[SYS] Injecting \${VIP_FUNC_NAMES[index]}...\`);
      
      setTimeout(() => {
        if (funcRadioState[index]) {
          addVipLog(\`[OK] Kích hoạt thành công \${VIP_FUNC_NAMES[index]}\`);
        }
      }, 1500);
    } else {
      row.classList.remove('active');
      addVipLog(\`[SYS] Đã TẮT: \${VIP_FUNC_NAMES[index]}\`, true);
    }
  }
`;

// Replace toggleFuncRadio
let toggleStart = js.indexOf('function toggleFuncRadio(index) {');
let toggleEnd = js.indexOf('const FUNC_NAMES', toggleStart);

if (toggleStart !== -1 && toggleEnd !== -1) {
    js = js.substring(0, toggleStart) + newToggleLogic.trim() + '\n' + js.substring(toggleEnd);
    fs.writeFileSync('kimson_files/script.js', js);
    console.log('Updated toggle logic for 1 rocket + 2 skulls');
}
