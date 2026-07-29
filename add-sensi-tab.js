const fs = require('fs');

function addSensiTab() {
    // 1. Update HTML files
    ['index.html', 'kimson.html'].forEach(file => {
        let html = fs.readFileSync(file, 'utf8');

        // Add navBtnSensi to bottom nav if it doesn't exist
        if (!html.includes('id="navBtnSensi"')) {
            const btnSensi = `
  <div class="ab-item" id="navBtnSensi" onclick="switchAppTab('sensi')">
    <i class="fa-solid fa-crosshairs" style="color: rgba(255, 255, 255, 0.4);"></i>
    <span style="color: rgba(255, 255, 255, 0.4);">Độ Nhạy</span>
  </div>`;
            // Insert it between navBtnNormal and navBtnVip
            html = html.replace('id="navBtnVip"', 'id="navBtnVip"'); // just checking it's there
            html = html.replace(/<div class="ab-item" id="navBtnVip"/, btnSensi.trim() + '\n  <div class="ab-item" id="navBtnVip"');
        }

        // Add appTabSensi if it doesn't exist
        if (!html.includes('id="appTabSensi"')) {
            const tabSensi = `
    <div id="appTabSensi" style="display: none; min-height: 100%; padding-bottom: 20px;">
       <div style="padding: 20px; text-align: center; color: #ff9800; font-weight: bold; font-size: 18px; margin-top: 20px;">
          Tùy Chỉnh Độ Nhạy (Sensitivity)
       </div>
       <div class="action-box">
          <div class="action-box-inner" style="flex-direction: column; gap: 15px;">
             <div style="display: flex; justify-content: space-between; width: 100%; color: white;">
                <span>Nhìn Xung Quanh</span>
                <span style="color: #ff9800; font-weight: bold;">100</span>
             </div>
             <input type="range" min="0" max="100" value="100" style="width: 100%; accent-color: #ff9800;">
             
             <div style="display: flex; justify-content: space-between; width: 100%; color: white; margin-top: 10px;">
                <span>Red Dot</span>
                <span style="color: #ff9800; font-weight: bold;">95</span>
             </div>
             <input type="range" min="0" max="100" value="95" style="width: 100%; accent-color: #ff9800;">

             <div style="display: flex; justify-content: space-between; width: 100%; color: white; margin-top: 10px;">
                <span>Ống Ngắm 2x</span>
                <span style="color: #ff9800; font-weight: bold;">90</span>
             </div>
             <input type="range" min="0" max="100" value="90" style="width: 100%; accent-color: #ff9800;">
             
             <button style="width: 100%; padding: 12px; background: linear-gradient(135deg, #ff9800, #f57c00); border: none; border-radius: 8px; color: white; font-weight: bold; margin-top: 15px; cursor: pointer;">Lưu Cấu Hình</button>
          </div>
       </div>
    </div> <!-- end appTabSensi -->
`;
            // Insert it before appTabVip
            html = html.replace('<div id="appTabVip"', tabSensi + '\n    <div id="appTabVip"');
        }

        fs.writeFileSync(file, html);
    });
    console.log("Updated HTML files.");

    // 2. Update script.js for switchAppTab
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');

    // Make sure we have references to sensi elements in switchAppTab
    if (js.includes('switchAppTab = function(tabName)') && !js.includes('appTabSensi')) {
        js = js.replace(/const tabVip = document\.getElementById\('appTabVip'\);/g, 
                        "const tabVip = document.getElementById('appTabVip');\n  const tabSensi = document.getElementById('appTabSensi');");
        js = js.replace(/const navVip = document\.getElementById\('navVip'\);/g, 
                        "const navVip = document.getElementById('navVip');\n  const navSensi = document.getElementById('navBtnSensi');"); // Wait, it's navBtnVip in HTML, but script.js uses navVip? 
        
        // Let's actually rewrite switchAppTab completely to be robust
        const newSwitchLogic = `
window.switchAppTab = function(tabName) {
  const tabNormal = document.getElementById('appTabNormal');
  const tabVip = document.getElementById('appTabVip');
  const tabSensi = document.getElementById('appTabSensi');
  
  const navNormal = document.getElementById('navBtnNormal');
  const navVip = document.getElementById('navBtnVip');
  const navSensi = document.getElementById('navBtnSensi');
  
  // Hide all tabs
  if (tabNormal) tabNormal.style.display = 'none';
  if (tabVip) tabVip.style.display = 'none';
  if (tabSensi) tabSensi.style.display = 'none';
  
  // Reset all nav buttons
  if (navNormal) {
    navNormal.classList.remove('active-normal');
    navNormal.style.color = 'rgba(255, 255, 255, 0.4)';
    const i = navNormal.querySelector('i');
    if (i) i.style.color = 'rgba(255, 255, 255, 0.4)';
    const span = navNormal.querySelector('span');
    if (span) span.style.color = 'rgba(255, 255, 255, 0.4)';
  }
  if (navVip) {
    navVip.classList.remove('active-vip');
    navVip.style.color = 'rgba(255, 255, 255, 0.4)';
    const i = navVip.querySelector('i');
    if (i) i.style.color = 'rgba(255, 255, 255, 0.4)';
    const span = navVip.querySelector('span');
    if (span) span.style.color = 'rgba(255, 255, 255, 0.4)';
  }
  if (navSensi) {
    navSensi.classList.remove('active-sensi');
    navSensi.style.color = 'rgba(255, 255, 255, 0.4)';
    const i = navSensi.querySelector('i');
    if (i) i.style.color = 'rgba(255, 255, 255, 0.4)';
    const span = navSensi.querySelector('span');
    if (span) span.style.color = 'rgba(255, 255, 255, 0.4)';
  }
  
  // Show active tab
  if (tabName === 'normal') {
    if (tabNormal) tabNormal.style.display = 'block';
    if (navNormal) {
      navNormal.classList.add('active-normal');
      navNormal.style.color = '#42a5f5';
      const i = navNormal.querySelector('i');
      if (i) i.style.color = '#42a5f5';
      const span = navNormal.querySelector('span');
      if (span) span.style.color = '#42a5f5';
    }
  } else if (tabName === 'sensi') {
    if (tabSensi) tabSensi.style.display = 'block';
    if (navSensi) {
      navSensi.classList.add('active-sensi');
      navSensi.style.color = '#ff9800';
      const i = navSensi.querySelector('i');
      if (i) i.style.color = '#ff9800';
      const span = navSensi.querySelector('span');
      if (span) span.style.color = '#ff9800';
    }
  } else if (tabName === 'vip') {
    if (tabVip) tabVip.style.display = 'block';
    if (navVip) {
      navVip.classList.add('active-vip');
      navVip.style.color = '#ef5350';
      const i = navVip.querySelector('i');
      if (i) i.style.color = '#ef5350';
      const span = navVip.querySelector('span');
      if (span) span.style.color = '#ef5350';
    }
    
    if (window.isVipUser) {
      const lockedScreen = document.getElementById('vipLockedScreen');
      const redBoxWrapper = document.getElementById('vipRedBoxWrapper');
      if (lockedScreen) lockedScreen.style.display = 'none';
      if (redBoxWrapper) redBoxWrapper.style.display = 'block';
    }
  }
};
`;
        
        // Replace the old switchAppTab
        const startIndex = js.indexOf('window.switchAppTab = function(tabName)');
        if (startIndex !== -1) {
            const endIndicator = 'window.unlockVipTab = function()';
            const endIndex = js.indexOf(endIndicator, startIndex);
            if (endIndex !== -1) {
                js = js.substring(0, startIndex) + newSwitchLogic + '\n' + js.substring(endIndex);
                fs.writeFileSync('kimson_files/script.js', js);
                console.log("Updated switchAppTab in script.js");
            }
        }
    }
}

addSensiTab();
