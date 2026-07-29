const fs = require('fs');

function updateJS() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');
    
    // Add logic to show logout button on successful login
    const targetSuccess1 = `setTimeout(() => { showTab('app'); initApp(); }, 1500);`;
    const replaceSuccess1 = `setTimeout(() => { 
        showTab('app'); 
        initApp(); 
        document.getElementById('headerLogout').style.display = 'flex';
        document.getElementById('headerSpacer').style.display = 'none';
      }, 1500);`;
      
    // Replace all occurrences of targetSuccess1
    js = js.split(targetSuccess1).join(replaceSuccess1);
    
    // Add logoutApp function
    if (!js.includes('function logoutApp')) {
        js += `\n
// ==========================================
// LOGOUT FUNCTION
// ==========================================
function logoutApp() {
  // Clear stored key
  localStorage.removeItem('_pl_saved_key');
  
  // Reset UI
  document.getElementById('keyInput').value = '';
  document.getElementById('keyInput').classList.remove('valid');
  keyValidated = false;
  
  // Update status UI
  document.getElementById('keyBtnText').textContent = 'Kích Hoạt & Đăng Nhập';
  setStatus('idle', 'fa-solid fa-key', 'Chưa nhập key', 'Vui lòng lấy key và dán vào ô bên trên để tiếp tục.');
  
  // Hide logout button, show spacer
  document.getElementById('headerLogout').style.display = 'none';
  document.getElementById('headerSpacer').style.display = 'block';
  
  // Go back to login tab
  showTab('login');
}
`;
    }
    
    fs.writeFileSync('kimson_files/script.js', js);
    console.log("Updated script.js with logout logic!");
}

updateJS();
