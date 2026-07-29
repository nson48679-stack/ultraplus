const fs = require('fs');

function cleanAndRebuild(filename) {
    let html = fs.readFileSync(filename, 'utf8');
    
    // 1. Strip out the wrapper for appTabNormal entirely
    html = html.replace('<div id="appTabNormal" style="display: block; width: 100%;">\n', '');
    html = html.replace('</div> <!-- end appTabNormal -->\n', '');
    html = html.replace('</div> <!-- end appTabNormal -->', ''); // Just in case
    
    // 2. Extract Sensi and VIP blocks
    let sensiStart = html.indexOf('<div id="appTabSensi"');
    let sensiEnd = html.indexOf('</div> <!-- end appTabSensi -->') + '</div> <!-- end appTabSensi -->'.length;
    let sensiBlock = '';
    if (sensiStart !== -1) {
        sensiBlock = html.substring(sensiStart, sensiEnd);
        html = html.substring(0, sensiStart) + html.substring(sensiEnd);
    }
    
    let vipStart = html.indexOf('<div id="appTabVip"');
    let vipEnd = html.indexOf('</div> <!-- end appTabVip -->') + '</div> <!-- end appTabVip -->'.length;
    let vipBlock = '';
    if (vipStart !== -1) {
        vipBlock = html.substring(vipStart, vipEnd);
        html = html.substring(0, vipStart) + html.substring(vipEnd);
    }
    
    // 3. Find where the script section starts (this is OUTSIDE of app-wrap)
    let scriptMarker = '<!-- ══════════════════ SCRIPT ══════════════════ -->';
    let scriptStart = html.indexOf(scriptMarker);
    if (scriptStart === -1) {
        scriptMarker = '<script src="./kimson_files/script.js';
        scriptStart = html.indexOf(scriptMarker);
    }
    
    // 4. The closing tags for .app-wrap and #app are right before scriptStart.
    // They are typically two `</div>` tags.
    // Let's find the position of the last two `</div>` tags before scriptStart.
    let beforeScript = html.substring(0, scriptStart);
    let afterScript = html.substring(scriptStart);
    
    // Let's remove the two closing tags from beforeScript.
    let lastDiv1 = beforeScript.lastIndexOf('</div>');
    let beforeWrapClose = beforeScript;
    if (lastDiv1 !== -1) {
        beforeWrapClose = beforeScript.substring(0, lastDiv1);
        let lastDiv2 = beforeWrapClose.lastIndexOf('</div>');
        if (lastDiv2 !== -1) {
            beforeWrapClose = beforeWrapClose.substring(0, lastDiv2);
        }
    }
    
    // 5. Now beforeWrapClose contains the start of the document down to the last element of Normal tab.
    // Let's find `<div class="app-wrap">`
    let wrapStartMatch = beforeWrapClose.indexOf('<div class="app-wrap">');
    let wrapStart = wrapStartMatch + '<div class="app-wrap">'.length;
    
    let beforeWrap = beforeWrapClose.substring(0, wrapStart);
    let normalContent = beforeWrapClose.substring(wrapStart);
    
    // Construct new HTML!
    let newHtml = beforeWrap + '\n' +
        '<div id="appTabNormal" style="display: block; width: 100%;">\n' +
        normalContent + '\n' +
        '</div> <!-- end appTabNormal -->\n\n' +
        sensiBlock + '\n\n' +
        vipBlock + '\n\n' +
        '</div>\n</div>\n\n' +  // These close .app-wrap and #app!
        afterScript;
        
    fs.writeFileSync(filename, newHtml);
    console.log("Rebuilt " + filename);
}

cleanAndRebuild('index.html');
cleanAndRebuild('kimson.html');
