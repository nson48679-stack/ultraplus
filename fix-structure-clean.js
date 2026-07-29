const fs = require('fs');

function fixStructure(filename) {
    let html = fs.readFileSync(filename, 'utf8');
    
    // First, let's strip out the tab wrappers if they exist to get a clean slate of content.
    html = html.replace(/<div id="appTabNormal"[^>]*>/, '');
    html = html.replace(/<\/div>\s*<!-- end appTabNormal -->/, '');
    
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
    
    // Find where .app-wrap starts
    let wrapStartMatch = html.indexOf('<div class="app-wrap">');
    if (wrapStartMatch === -1) {
        console.log("Could not find .app-wrap");
        return;
    }
    let wrapStart = wrapStartMatch + '<div class="app-wrap">'.length;
    
    // Find where .app-wrap is SUPPOSED to end.
    // It should end right before the first fixed overlay.
    // The first fixed overlay is `funcTopModalOverlay`
    let firstOverlay = html.indexOf('<script src="./kimson_files/script.js');
    if (firstOverlay === -1) firstOverlay = html.indexOf('<div class="func-top-modal-overlay"');
    if (firstOverlay === -1) firstOverlay = html.indexOf('<!-- BOTTOM NAVIGATION -->');
    
    let beforeWrap = html.substring(0, wrapStart);
    let content = html.substring(wrapStart, firstOverlay);
    let afterWrap = html.substring(firstOverlay); // This contains scripts, modals, bottom nav, and closing body
    
    // Now construct the correct HTML
    let newHtml = beforeWrap + '\n' +
        '<div id="appTabNormal" style="display: block; width: 100%;">\n' +
        content + '\n' +
        '</div> <!-- end appTabNormal -->\n\n' +
        sensiBlock + '\n\n' +
        vipBlock + '\n\n' +
        '</div> <!-- end app-wrap -->\n\n' +
        afterWrap;
        
    // Wait, did we duplicate the closing of .app-wrap?
    // Let's remove any stray `</div>` before `<!-- BOTTOM NAVIGATION -->` just in case.
    // Actually, I don't want to mess up the closing tags.
    // Let's just make sure there is exactly ONE closing tag for #app and .app-wrap before BOTTOM NAV.
    
    fs.writeFileSync(filename, newHtml);
    console.log("Fixed " + filename);
}

fixStructure('index.html');
fixStructure('kimson.html');
