const fs = require('fs');

let css = fs.readFileSync('kimson_files/style.css', 'utf8');

const newAnimations = `
/* =========================================
   VIP HACKER EFFECTS
========================================= */

@keyframes lockPulse {
  0% { filter: drop-shadow(0 0 5px rgba(239, 83, 80, 0.4)); transform: scale(1); }
  50% { filter: drop-shadow(0 0 25px rgba(239, 83, 80, 1)); transform: scale(1.1); }
  100% { filter: drop-shadow(0 0 5px rgba(239, 83, 80, 0.4)); transform: scale(1); }
}
#vipLockedScreen i.fa-lock {
  animation: lockPulse 2s infinite ease-in-out;
}

@keyframes sweepShine {
  0% { left: -100%; }
  20% { left: 200%; }
  100% { left: 200%; }
}
.vip-perium-container {
  overflow: hidden;
}
.vip-perium-container::after {
  content: '';
  position: absolute;
  top: 0; left: -100%;
  width: 50%; height: 100%;
  background: linear-gradient(to right, transparent, rgba(239,83,80,0.15), transparent);
  transform: skewX(-25deg);
  animation: sweepShine 5s infinite linear;
  pointer-events: none;
}

@keyframes scanline {
  0% { top: 0%; opacity: 0; }
  10% { opacity: 0.5; }
  90% { opacity: 0.5; }
  100% { top: 100%; opacity: 0; }
}
#vipConsoleLogBox {
  position: relative;
}
#vipConsoleLogBox::after {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: rgba(239, 83, 80, 0.5);
  box-shadow: 0 0 10px rgba(239, 83, 80, 0.8);
  animation: scanline 3s infinite linear;
  pointer-events: none;
  z-index: 10;
}

@keyframes activeBgPulse {
  0% { background: rgba(239, 83, 80, 0.08); box-shadow: 0 0 10px rgba(239, 83, 80, 0.1); }
  50% { background: rgba(239, 83, 80, 0.2); box-shadow: 0 0 20px rgba(239, 83, 80, 0.3); }
  100% { background: rgba(239, 83, 80, 0.08); box-shadow: 0 0 10px rgba(239, 83, 80, 0.1); }
}
.perium-item.active {
  animation: activeBgPulse 1.5s infinite ease-in-out !important;
}

@keyframes textFlicker {
  0%, 100% { opacity: 1; text-shadow: 0 0 8px rgba(239,83,80,0.6); }
  50% { opacity: 0.8; text-shadow: 0 0 2px rgba(239,83,80,0.2); }
}
.vip-perium-header div:nth-child(2) {
  animation: textFlicker 3s infinite;
}
`;

if (!css.includes('VIP HACKER EFFECTS')) {
    css += newAnimations;
    fs.writeFileSync('kimson_files/style.css', css);
    console.log('Added CSS effects');
}

// Now update script.js for typing effect
let js = fs.readFileSync('kimson_files/script.js', 'utf8');

const newAddVipLog = `
  function addVipLog(msg, isError = false) {
    const box = document.getElementById('vipConsoleLogBox');
    if (!box) return;
    const div = document.createElement('div');
    div.style.marginBottom = '6px';
    
    const prefix = document.createElement('span');
    prefix.style.color = '#ef5350';
    prefix.textContent = '>_ ';
    div.appendChild(prefix);

    const textSpan = document.createElement('span');
    textSpan.style.color = isError ? '#e57373' : '#a0b3c1';
    if (isError) textSpan.style.fontWeight = 'bold';
    div.appendChild(textSpan);
    box.appendChild(div);

    let i = 0;
    function typeChar() {
      if (i < msg.length) {
        textSpan.textContent += msg.charAt(i);
        i++;
        box.scrollTop = box.scrollHeight;
        setTimeout(typeChar, 10);
      }
    }
    typeChar();
  }
`;

// Find existing addVipLog and replace it
let jsStart = js.indexOf('function addVipLog(msg, isError');
let jsEnd = js.indexOf('function toggleFuncRadio(index)', jsStart);

if (jsStart !== -1 && jsEnd !== -1) {
    js = js.substring(0, jsStart) + newAddVipLog.trim() + '\n\n  ' + js.substring(jsEnd);
    fs.writeFileSync('kimson_files/script.js', js);
    console.log('Added typing effect to script.js');
}

