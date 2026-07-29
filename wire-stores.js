const fs = require('fs');

function wireUpStores() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');
    
    // In script.js, the VIP overlay button currently says:
    // <button onclick="window.openLink4mVipKey && window.openLink4mVipKey()" style="...">Lấy Key VIP</button>
    // Let's replace it to open store-vip.html
    const targetOverlayBtn = `onclick="window.openLink4mVipKey && window.openLink4mVipKey()"`;
    const replacementOverlayBtn = `onclick="window.open(window.location.origin + '/store-vip.html', '_system')"`;
    if (js.includes(targetOverlayBtn)) {
        js = js.replace(targetOverlayBtn, replacementOverlayBtn);
        console.log("Updated VIP overlay button to point to store-vip.html");
    }
    
    fs.writeFileSync('kimson_files/script.js', js);
    
    // Now update kimson.html to point the login screen button to store.html and remove shop tab.
    let html = fs.readFileSync('kimson.html', 'utf8');
    
    // The button on login screen:
    // <div class="fi-buy-btn" onclick="showTab('shop')">
    const targetLoginBtn = `<div class="fi-buy-btn" onclick="showTab('shop')">`;
    const replacementLoginBtn = `<div class="fi-buy-btn" onclick="window.open(window.location.origin + '/store.html', '_system')">`;
    if (html.includes(targetLoginBtn)) {
        html = html.replace(targetLoginBtn, replacementLoginBtn);
        console.log("Updated login screen button to point to store.html");
    }
    
    // Remove the entire shop tab from kimson.html
    const shopTabRegex = /<!-- ══════════════════ TAB 3\.5: SHOP ══════════════════ -->[\s\S]*?<!-- ══════════════════ TAB 4: APP ══════════════════ -->/;
    if (shopTabRegex.test(html)) {
        html = html.replace(shopTabRegex, '<!-- ══════════════════ TAB 4: APP ══════════════════ -->');
        console.log("Removed shop tab from kimson.html");
    }
    
    fs.writeFileSync('kimson.html', html);
    // Also copy to index.html since we established index.html is what CF serves
    fs.writeFileSync('index.html', html);
}

wireUpStores();
