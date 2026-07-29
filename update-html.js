const fs = require('fs');

function updateLoginGetKeys() {
    let html = fs.readFileSync('kimson.html', 'utf8');
    
    // 1. Rename 'Get Key VIP' on login screen
    const loginFeatureTarget = `<div class="fi-title">Get Key VIP</div>
            <div class="fi-inner-sep"></div>
            <div class="fi-desc">Lấy key VIP để mở khoá toàn bộ tính năng cao cấp ngay lập tức.</div>`;
            
    const loginFeatureReplacement = `<div class="fi-title">Lấy Key Kích Hoạt</div>
            <div class="fi-inner-sep"></div>
            <div class="fi-desc">Nhận key sử dụng miễn phí hàng ngày để đăng nhập ứng dụng.</div>`;
            
    // Replace CRLF just in case
    const lfTarget1 = loginFeatureTarget.replace(/\r\n/g, '\n');
    
    if (html.includes(loginFeatureTarget)) {
        html = html.replace(loginFeatureTarget, loginFeatureReplacement);
    } else if (html.includes(lfTarget1)) {
        html = html.replace(lfTarget1, loginFeatureReplacement);
    } else {
        console.log("Could not find 'Get Key VIP' text on login feature list.");
    }
    
    // 2. Remove VIP card from shop tab
    const vipCardRegex = /<!-- VIP Card -->[\s\S]*?<div class="shop-vip-card">[\s\S]*?<\/button>\s*<\/div>\s*<\/div>\s*<\/div>/;
    
    if (vipCardRegex.test(html)) {
        html = html.replace(vipCardRegex, '');
        console.log("Removed VIP card from shop tab.");
    } else {
        console.log("Could not find VIP card regex.");
    }
    
    fs.writeFileSync('kimson.html', html);
    console.log("Completed HTML updates.");
}

updateLoginGetKeys();
