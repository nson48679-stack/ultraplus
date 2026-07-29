const fs = require('fs');

function movePickerAndEditJS() {
    // 1. Move Game Picker
    let html = fs.readFileSync('kimson.html', 'utf8');
    
    const pickerRegex = /<!-- ═══════════════════════════════════════\s*GAME PICKER BOX\s*════════════════════════════════════════ -->\s*<div class="game-picker-box" id="gamePickerBox">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*/;
    
    let match = html.match(pickerRegex);
    if (match) {
        let pickerBlock = match[0];
        // Remove from original position
        html = html.replace(pickerBlock, '');
        
        // Find injectBox end which is followed by </div>\n    </div>\n\n  </div>
        // Let's just insert it right before the scripts block.
        const scriptMarker = '<!-- ══════════════════ SCRIPT ══════════════════ -->';
        html = html.replace(scriptMarker, pickerBlock + '\n\n' + scriptMarker);
        
        fs.writeFileSync('kimson.html', html);
        console.log('Moved game picker in HTML.');
    } else {
        console.log('Could not find Game Picker Box in HTML.');
    }

    // 2. Add Auto Open Game logic to JS
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');
    const targetJs = `/* Close modal */
    closeGameModal();`;
    
    const replacementJs = `/* Close modal */
    closeGameModal();

    /* Auto open game using intent */
    if (idx === 0) {
      // Free Fire MAX
      window.location.href = "intent://#Intent;package=com.dts.freefiremax;scheme=launcher;end;";
    } else {
      // Free Fire
      window.location.href = "intent://#Intent;package=com.dts.freefireth;scheme=launcher;end;";
    }`;
    
    if (js.includes(targetJs)) {
        js = js.replace(targetJs, replacementJs);
        fs.writeFileSync('kimson_files/script.js', js);
        console.log('Added auto open logic in JS.');
    } else {
        console.log('Could not find target JS to replace.');
    }
}

movePickerAndEditJS();
