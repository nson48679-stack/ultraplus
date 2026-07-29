const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// The goal: Put all loose content inside .app-wrap (after appTabVip) back into appTabNormal!
// Wait, actually, let's just move everything between '</div> <!-- end appTabVip -->' and the modals or bottom nav INTO appTabNormal.
// What are the loose elements?
// <div class="action-box"> for Priority Mode
// <div class="action-box"> for Tối Ưu Bộ Nhớ RAM
// <div class="action-box"> for Tăng Tốc Kết Nối Mạng
// <div class="action-box" id="injectBtnBox"> for Inject ULTRA PLUS v1
// <div class="gp-box" onclick="openGameModal()"> for Game Picker

// To do this reliably, I'll extract appTabSensi and appTabVip, and then just wrap the REST in appTabNormal.

let sensiStart = html.indexOf('<div id="appTabSensi"');
let sensiEnd = html.indexOf('</div> <!-- end appTabSensi -->') + '</div> <!-- end appTabSensi -->'.length;
let vipStart = html.indexOf('<div id="appTabVip"');
let vipEnd = html.indexOf('</div> <!-- end appTabVip -->') + '</div> <!-- end appTabVip -->'.length;

if (sensiStart !== -1 && vipStart !== -1) {
    let sensiBlock = html.substring(sensiStart, sensiEnd);
    let vipBlock = html.substring(vipStart, vipEnd);
    
    // Remove them from the HTML temporarily
    html = html.substring(0, sensiStart) + html.substring(sensiEnd, vipStart) + html.substring(vipEnd);
    
    // Now HTML has `<div id="appTabNormal"` and `</div> <!-- end appTabNormal -->`
    // Let's remove the wrapper of appTabNormal entirely.
    html = html.replace('<div id="appTabNormal" style="display: block; width: 100%;">', '');
    html = html.replace('</div> <!-- end appTabNormal -->', '');
    
    // Now everything inside .app-wrap is "Normal".
    // I need to wrap all children of .app-wrap EXCEPT the modals.
    // Where do modals start?
    // <div class="modal-overlay" id="gameModal">
    let modalsStart = html.indexOf('<div class="modal-overlay" id="gameModal">');
    if (modalsStart === -1) {
        // Fallback: where does app-wrap end?
        modalsStart = html.indexOf('<!-- BOTTOM NAVIGATION -->');
    }
    
    let wrapStart = html.indexOf('<div class="app-wrap">') + '<div class="app-wrap">'.length;
    
    let beforeWrap = html.substring(0, wrapStart);
    let insideWrap = html.substring(wrapStart, modalsStart);
    let afterWrap = html.substring(modalsStart);
    
    // Construct the new HTML
    html = beforeWrap + 
           '\n<div id="appTabNormal" style="display: block; width: 100%;">\n' + 
           insideWrap + 
           '\n</div> <!-- end appTabNormal -->\n\n' +
           sensiBlock + '\n\n' +
           vipBlock + '\n\n' +
           afterWrap;
           
    fs.writeFileSync('index.html', html);
    fs.writeFileSync('kimson.html', html);
    console.log("Restructured correctly!");
} else {
    console.log("Could not find sensi or vip block.");
}
