const fs = require('fs');

// 1. Update index.html
let html = fs.readFileSync('index.html', 'utf8');

// Find the console log box
let consoleStart = html.indexOf('<div style="padding: 15px; font-family: monospace; font-size: 12px; color: #5c6b73; min-height: 80px;">');
if (consoleStart !== -1) {
    html = html.replace(
        '<div style="padding: 15px; font-family: monospace; font-size: 12px; color: #5c6b73; min-height: 80px;">',
        '<div id="vipConsoleLogBox" style="padding: 15px; font-family: monospace; font-size: 12px; color: #5c6b73; height: 120px; overflow-y: auto; display: flex; flex-direction: column; scroll-behavior: smooth;">'
    );
    fs.writeFileSync('index.html', html);
    fs.writeFileSync('kimson.html', html);
    console.log('Updated index.html with vipConsoleLogBox');
} else {
    console.log('Could not find console box in index.html');
}

// 2. Update kimson_files/script.js
let js = fs.readFileSync('kimson_files/script.js', 'utf8');

const newToggleLogic = `
  const VIP_FUNC_NAMES = ['Aimbot Precision', 'AntiRecoil Pro', 'SHOTBOT PIKER', 'SMOOTH RIGHT'];

  function addVipLog(msg, isError = false) {
    const box = document.getElementById('vipConsoleLogBox');
    if (!box) return;
    const div = document.createElement('div');
    div.style.marginBottom = '6px';
    div.innerHTML = \`<span style="color: #ef5350;">>_</span> <span style="color: \${isError ? '#e57373' : '#a0b3c1'};\${isError ? '' : ''}">\${msg}</span>\`;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function toggleFuncRadio(index) {
    funcRadioState.forEach((on, i) => {
      if (i !== index && on) {
        funcRadioState[i] = false;
        document.getElementById('fRadio' + i).classList.remove('active');
        addVipLog(\`[SYS] Đã TẮT: \${VIP_FUNC_NAMES[i]}\`, true);
      }
    });

    funcRadioState[index] = !funcRadioState[index];
    const row = document.getElementById('fRadio' + index);

    if (funcRadioState[index]) {
      row.classList.add('active');
      openFuncTopModal(index);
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
    js = js.substring(0, toggleStart) + newToggleLogic + js.substring(toggleEnd);
    fs.writeFileSync('kimson_files/script.js', js);
    console.log('Updated kimson_files/script.js with new toggle logic');
} else {
    console.log('Could not find toggleFuncRadio in script.js');
}
