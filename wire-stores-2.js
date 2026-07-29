const fs = require('fs');

function wireUpStores2() {
    let html = fs.readFileSync('kimson.html', 'utf8');
    
    // The button on login screen:
    // It might be onclick="showTab('shop')" or onclick="showTab(&#39;shop&#39;)"
    const targetRegex = /<div class="fi-buy-btn" onclick="showTab\([^)]+\)">/;
    const replacementLoginBtn = `<div class="fi-buy-btn" onclick="window.open(window.location.origin + '/store.html', '_system')">`;
    if (targetRegex.test(html)) {
        html = html.replace(targetRegex, replacementLoginBtn);
        console.log("Updated login screen button to point to store.html");
    } else {
        console.log("Regex didn't match login button.");
    }
    
    // Remove the entire shop tab from kimson.html
    const shopTabRegex = /<!-- ══════════════════ TAB 3\.5: SHOP ══════════════════ -->[\s\S]*?<!-- ══════════════════ TAB 4: APP ══════════════════ -->/;
    if (shopTabRegex.test(html)) {
        html = html.replace(shopTabRegex, '<!-- ══════════════════ TAB 4: APP ══════════════════ -->');
        console.log("Removed shop tab from kimson.html");
    } else {
        console.log("Regex didn't match shop tab.");
    }
    
    fs.writeFileSync('kimson.html', html);
    fs.writeFileSync('index.html', html);
}

wireUpStores2();
