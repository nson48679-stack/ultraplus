const fs = require('fs');

function updateKeyLogic() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');
    
    // Replace in checkKey
    const target1 = `    /* --- SPECIAL VIP KEY FOR SON --- */\r\n    if (val.toLowerCase() === 'son' || val.toLowerCase() === 'sonvip') {\r\n      window.isVipUser = true;\r\n      savedKeyCheckDone = true;\r\n      keyValidated = true;\r\n      keyInput.classList.add('valid');\r\n      setStatus('success', 'fa-solid fa-crown', 'VIP Đặc Quyền!',\r\n        'Chào mừng Chủ tịch Sơn! Đang chuyển vào ứng dụng…');\r\n      localStorage.setItem('_pl_saved_key', val);\r\n      setTimeout(() => { \r\n        showTab('app'); \r\n        initApp(); \r\n        document.getElementById('headerLogout').style.display = 'flex';\r\n        document.getElementById('headerSpacer').style.display = 'none';\r\n      }, 1500);\r\n      return;\r\n    }`;
    
    const target1_lf = target1.replace(/\r\n/g, '\n');
    
    const replacement1 = `    /* --- SPECIAL VIP KEY FOR SON --- */\n    if (val.toLowerCase() === 'son' || val.toLowerCase() === 'sonvip') {\n      window.isVipUser = (val.toLowerCase() === 'sonvip');\n      savedKeyCheckDone = true;\n      keyValidated = true;\n      keyInput.classList.add('valid');\n      if (window.isVipUser) {\n        setStatus('success', 'fa-solid fa-crown', 'VIP Đặc Quyền!', 'Chào mừng Chủ tịch Sơn! Đang chuyển vào ứng dụng…');\n      } else {\n        setStatus('success', 'fa-solid fa-circle-check', 'Key hợp lệ!', 'Chào mừng Sơn! Đang chuyển vào ứng dụng…');\n      }\n      localStorage.setItem('_pl_saved_key', val);\n      setTimeout(() => { \n        showTab('app'); \n        initApp(); \n        document.getElementById('headerLogout').style.display = 'flex';\n        document.getElementById('headerSpacer').style.display = 'none';\n      }, 1500);\n      return;\n    }`;
    
    if (js.includes(target1)) {
        js = js.split(target1).join(replacement1);
        console.log("Updated target1 (CRLF) successfully!");
    } else if (js.includes(target1_lf)) {
        js = js.split(target1_lf).join(replacement1);
        console.log("Updated target1 (LF) successfully!");
    } else {
        console.log("Could not find target1 in script.js");
    }
    
    // Replace in unlockVipSection
    const target2 = `  if (val.toLowerCase() === 'son' || val.toLowerCase() === 'sonvip') {\r\n    isValidVip = true;\r\n  }`;
    const target2_lf = target2.replace(/\r\n/g, '\n');
    
    const replacement2 = `  if (val.toLowerCase() === 'sonvip') {\n    isValidVip = true;\n  }`;
    
    if (js.includes(target2)) {
        js = js.split(target2).join(replacement2);
        console.log("Updated target2 (CRLF) successfully!");
    } else if (js.includes(target2_lf)) {
        js = js.split(target2_lf).join(replacement2);
        console.log("Updated target2 (LF) successfully!");
    } else {
        console.log("Could not find target2 in script.js");
    }
    
    fs.writeFileSync('kimson_files/script.js', js);
}

updateKeyLogic();
