const fs = require('fs');
let code = fs.readFileSync('kimson_files/script.js', 'utf8');

// The exact string to replace
const target = `
  // ── Free Key Link ──
  (function() {
    var freeKeyRef = _db.ref('settings/freeKeyLink');
    freeKeyRef.on('value', function(snap) {
      var link = snap.val() || '';
      var input = document.getElementById('freeKeyLinkInput');
      if (input) {
        input.value = link;
        input.placeholder = link ? '' : 'Chưa có link';
      }
    });
  })();`;

const replacement = `
  // ── Free Key Link ──
  (function() {
    if (typeof _db !== 'undefined') {
      var freeKeyRef = _db.ref('settings/freeKeyLink');
      freeKeyRef.on('value', function(snap) {
        var link = snap.val() || '';
        var input = document.getElementById('freeKeyLinkInput');
        if (input) {
          input.value = link;
          input.placeholder = link ? '' : 'Chưa có link';
        }
      });
    }
  })();`;

// Wait, the formatting might not exactly match. Let's do string replacement based on `_db.ref`.
code = code.replace("var freeKeyRef = _db.ref('settings/freeKeyLink');", "if (typeof _db !== 'undefined') { var freeKeyRef = _db.ref('settings/freeKeyLink'); }");
code = code.replace("freeKeyRef.on('value', function(snap) {", "if (typeof freeKeyRef !== 'undefined') { freeKeyRef.on('value', function(snap) {");
code = code.replace("    });\n  })();", "    }); }\n  })();");

fs.writeFileSync('kimson_files/script.js', code);
console.log('Fixed _db error');
