const fs = require('fs');

function updateKeyLogic() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');
    
    const regexCheckKey = /\/\* --- SPECIAL VIP KEY FOR SON ---\*\/[\s\S]*?return;\s*\}/;
    
    const replacement1 = `/* --- SPECIAL VIP KEY FOR SON --- */
    if (val.toLowerCase() === 'son' || val.toLowerCase() === 'sonvip') {
      window.isVipUser = (val.toLowerCase() === 'sonvip');
      savedKeyCheckDone = true;
      keyValidated = true;
      keyInput.classList.add('valid');
      if (window.isVipUser) {
        setStatus('success', 'fa-solid fa-crown', 'VIP Đặc Quyền!', 'Chào mừng Chủ tịch Sơn! Đang chuyển vào ứng dụng…');
      } else {
        setStatus('success', 'fa-solid fa-circle-check', 'Key hợp lệ!', 'Chào mừng Sơn! Đang chuyển vào ứng dụng…');
      }
      localStorage.setItem('_pl_saved_key', val);
      setTimeout(() => { 
        showTab('app'); 
        initApp(); 
        document.getElementById('headerLogout').style.display = 'flex';
        document.getElementById('headerSpacer').style.display = 'none';
      }, 1500);
      return;
    }`;
    
    if (regexCheckKey.test(js)) {
        js = js.replace(regexCheckKey, replacement1);
        console.log("Updated checkKey logic successfully!");
    } else {
        console.log("Could not find checkKey block");
    }
    
    const regexUnlock = /if \(val\.toLowerCase\(\) === 'son' \|\| val\.toLowerCase\(\) === 'sonvip'\) {\s*isValidVip = true;\s*}/;
    
    const replacement2 = `if (val.toLowerCase() === 'sonvip') {\n    isValidVip = true;\n  }`;
    
    if (regexUnlock.test(js)) {
        js = js.replace(regexUnlock, replacement2);
        console.log("Updated unlockVipSection logic successfully!");
    } else {
        console.log("Could not find unlockVipSection block");
    }
    
    fs.writeFileSync('kimson_files/script.js', js);
}

updateKeyLogic();
