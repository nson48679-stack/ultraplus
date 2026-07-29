const fs = require('fs');

function updateGetKeys() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');
    
    const target1 = `function openLink4mKey() {
    const key = generate8HourKey();
    let destUrl = window.location.origin + window.location.pathname;
    if (!destUrl.startsWith('http')) {
      destUrl = 'https://kimson.vip/';
    }
    destUrl += "?received_key=" + key;
    const link4mUrl = "https://link4m.co/st?api=6a3f0b20e89cf358f4731e4d&url=" + encodeURIComponent(destUrl);
    window.open(link4mUrl, "_blank");
  }`;

    const target2 = `function openLink4mVipKey() {
    const key = generateVipKey();
    let destUrl = window.location.origin + window.location.pathname;
    if (!destUrl.startsWith('http')) {
      destUrl = 'https://kimson.vip/';
    }
    destUrl += "?received_key=" + key;
    const link4mUrl = "https://link4m.co/st?api=6a3f0b20e89cf358f4731e4d&url=" + encodeURIComponent(destUrl);
    window.open(link4mUrl, "_blank");
  }`;

    const replacement1 = `function openLink4mKey() {
    const key = generate8HourKey();
    let destUrl = window.location.origin + window.location.pathname;
    if (!destUrl.startsWith('http')) {
      destUrl = 'https://kimson.vip/';
    }
    destUrl += "?received_key=" + key;
    
    // API KEY CHO KEY THƯỜNG (Có thể đổi thành API của web khác nếu muốn)
    const API_KEY_NORMAL = "6a3f0b20e89cf358f4731e4d";
    
    const link4mUrl = "https://link4m.co/st?api=" + API_KEY_NORMAL + "&url=" + encodeURIComponent(destUrl);
    window.open(link4mUrl, "_blank");
  }`;

    const replacement2 = `function openLink4mVipKey() {
    const key = generateVipKey();
    let destUrl = window.location.origin + window.location.pathname;
    if (!destUrl.startsWith('http')) {
      destUrl = 'https://kimson.vip/';
    }
    destUrl += "?received_key=" + key;
    
    // API KEY CHO KEY VIP (Bạn hãy thay API Key của tài khoản VIP hoặc web rút gọn khác vào đây)
    // Tạm thời mình để giống API thường, bạn nhớ đổi nhé!
    const API_KEY_VIP = "6a3f0b20e89cf358f4731e4d";
    
    // Nếu bạn dùng web rút gọn khác (ví dụ link1s), hãy đổi domain link4m.co thành domain của web đó.
    const linkVipUrl = "https://link4m.co/st?api=" + API_KEY_VIP + "&url=" + encodeURIComponent(destUrl);
    window.open(linkVipUrl, "_blank");
  }`;
    
    // Replace CRLF and LF variations
    const t1LF = target1.replace(/\r\n/g, '\n');
    const t2LF = target2.replace(/\r\n/g, '\n');
    
    if (js.includes(target1)) {
        js = js.replace(target1, replacement1);
    } else if (js.includes(t1LF)) {
        js = js.replace(t1LF, replacement1);
    }
    
    if (js.includes(target2)) {
        js = js.replace(target2, replacement2);
    } else if (js.includes(t2LF)) {
        js = js.replace(t2LF, replacement2);
    }
    
    fs.writeFileSync('kimson_files/script.js', js);
    console.log("Updated API keys separation!");
}

updateGetKeys();
