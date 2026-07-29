const fs = require('fs');

function restoreAndFix() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');
    
    // Find the broken spot
    const brokenPattern = `            <div id="vipSectionMsg" style="color: #ff8a80; font-size: 12px; margin-top: 8px; display: none;">Key không hợp lệ hoặc đã hết hạn!</div>\r\n          </div>\r\n        \` ;\r\n  function initParticles() {`;
    
    // Wait, let's just do a regex replace to insert the deleted block
    const regex = /<div id="vipSectionMsg"([^>]+)>([^<]+)<\/div>\s*<\/div>\s*`;\s*function initParticles\(\) \{/;
    
    const replacement = `<div id="vipSectionMsg"$1>$2</div>
          </div>
        \`;
        const inputs = redBox.querySelectorAll('input, button, .func-radio-row');
        inputs.forEach(el => el.style.pointerEvents = 'none');
        // Fix for overlay:
        const overlayInputs = redBox.querySelectorAll('.vip-overlay input, .vip-overlay button');
        overlayInputs.forEach(el => el.style.pointerEvents = 'auto');
      }
    }
  }

  /* ── Green falling particles (chart card) ── */
  function initParticles() {`;
  
    if (regex.test(js)) {
        js = js.replace(regex, replacement);
        fs.writeFileSync('kimson_files/script.js', js);
        console.log("Fixed the broken file and updated pointer events!");
    } else {
        console.log("Could not match the broken pattern with regex.");
    }
}

restoreAndFix();
