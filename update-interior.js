const fs = require('fs');

function updateKeyLogic() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');
    
    // Just a very liberal regex
    const regex = /window\.isVipUser\s*=\s*true;\s*savedKeyCheckDone\s*=\s*true;\s*keyValidated\s*=\s*true;\s*keyInput\.classList\.add\('valid'\);\s*setStatus\('success',\s*'fa-solid fa-crown',\s*'VIP Đặc Quyền!',\s*'Chào mừng Chủ tịch Sơn! Đang chuyển vào ứng dụng…'\);/g;
    
    const replacement = `window.isVipUser = (val.toLowerCase() === 'sonvip');
      savedKeyCheckDone = true;
      keyValidated = true;
      keyInput.classList.add('valid');
      if (window.isVipUser) {
        setStatus('success', 'fa-solid fa-crown', 'VIP Đặc Quyền!', 'Chào mừng Chủ tịch Sơn! Đang chuyển vào ứng dụng…');
      } else {
        setStatus('success', 'fa-solid fa-circle-check', 'Key hợp lệ!', 'Chào mừng Sơn! Đang chuyển vào ứng dụng…');
      }`;
      
    if (regex.test(js)) {
        js = js.replace(regex, replacement);
        fs.writeFileSync('kimson_files/script.js', js);
        console.log("Replaced using liberal regex successfully!");
    } else {
        console.log("Still could not match with regex.");
    }
}

updateKeyLogic();
