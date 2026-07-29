const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// The Game Picker Box is from <div class="game-picker-box" id="gamePickerBox">
// to the end of appTabNormal which is </div> <!-- end appTabNormal -->
let gpStartIdx = html.indexOf('<div class="game-picker-box" id="gamePickerBox">');
let gpEndIdx = html.indexOf('</div> <!-- end appTabNormal -->');

// Also remove the comment before it if possible
let commentIdx = html.lastIndexOf('<!-- ═══════════════════════════════════════', gpStartIdx);
if (commentIdx !== -1 && commentIdx > gpStartIdx - 200) {
    gpStartIdx = commentIdx;
}

if (gpStartIdx !== -1 && gpEndIdx !== -1) {
    // The code of the game picker box
    const gpCode = html.substring(gpStartIdx, gpEndIdx);
    
    // Create new Inject Tab HTML
    const injectTabHtml = `
<div id="appTabInject" style="display: none; min-height: 100%; padding: 60px 15px 20px;">
  <div class="app-page-title" style="margin-top: 10px; margin-bottom: 20px; text-align: center;">VÀO GAME</div>
  
  \${gpCode}
  
  <!-- Nút Vào Game -->
  <button id="btnEnterGame" style="width: 100%; margin-top: 25px; padding: 15px; background: linear-gradient(135deg, #ef5350, #b71c1c); color: white; border: none; border-radius: 12px; font-weight: 900; font-size: 16px; letter-spacing: 1px; box-shadow: 0 5px 20px rgba(239, 83, 80, 0.4); display: flex; align-items: center; justify-content: center; gap: 10px; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;" onclick="enterGame()">
    <i class="fa-solid fa-gamepad" style="font-size: 20px;"></i> BẮT ĐẦU VÀO GAME
  </button>
  
  <div style="text-align: center; margin-top: 15px; color: rgba(255,255,255,0.4); font-size: 12px;">
    Vui lòng chọn game trước khi bắt đầu
  </div>
</div> <!-- end appTabInject -->
`;

    // Remove from Normal Tab
    html = html.substring(0, gpStartIdx) + html.substring(gpEndIdx);
    
    // Insert new Inject Tab before the Game Picker Modal
    const modalIdx = html.indexOf('<!-- ══════════════════ GAME PICKER MODAL');
    if (modalIdx !== -1) {
        html = html.substring(0, modalIdx) + injectTabHtml + '\n' + html.substring(modalIdx);
        fs.writeFileSync('index.html', html);
        fs.writeFileSync('kimson.html', html);
        console.log('Successfully moved Game Picker to Inject Tab');
    } else {
        console.log('Could not find GAME PICKER MODAL');
    }
} else {
    console.log('Could not find gpStartIdx or gpEndIdx');
}

// Ensure the switchAppTab function inside script.js supports 'inject'
let js = fs.readFileSync('kimson_files/script.js', 'utf8');

// The switchAppTab function probably looks like:
// function switchAppTab(tabName) { ... }
// Let's modify switchAppTab if needed
const tabNamesArrayMatch = js.match(/const TABS = \['normal', 'sensi', 'vip'\];/);
if (tabNamesArrayMatch) {
    js = js.replace(/const TABS = \['normal', 'sensi', 'vip'\];/, "const TABS = ['normal', 'sensi', 'vip', 'inject'];");
    fs.writeFileSync('kimson_files/script.js', js);
    console.log('Updated TABS array in script.js');
} else {
    // If not found, let's just log
    console.log('Could not find TABS array in script.js, maybe it is hardcoded differently');
}
