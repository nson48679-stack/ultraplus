const fs = require('fs');

function fixPickerHTML() {
    let html = fs.readFileSync('kimson.html', 'utf8');
    
    // The game picker box is currently placed after line 891 `</div>\n</div>\n\n<!-- ════`
    // We want to extract it and place it before the closing of the func-list / app-container.
    
    const pickerRegex = /<!-- ═══════════════════════════════════════\s*GAME PICKER BOX\s*════════════════════════════════════════ -->\s*<div class="game-picker-box" id="gamePickerBox">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/;
    
    let match = html.match(pickerRegex);
    if (match) {
        let pickerBlock = match[0];
        
        // Remove from current position
        html = html.replace(pickerBlock, '');
        
        // Find the inject-box closing tags
        // It looks like:
        //           Inject thành công — 7/7 modules loaded!
        //         </div>
        //       </div>
        //     </div>
        const injectEndRegex = /(Inject thành công — 7\/7 modules loaded!\s*<\/div>\s*<\/div>\s*<\/div>)/;
        
        html = html.replace(injectEndRegex, '$1\n\n' + pickerBlock);
        
        fs.writeFileSync('kimson.html', html);
        console.log('Fixed game picker position.');
    } else {
        console.log('Could not find game picker to move.');
    }
}

fixPickerHTML();
