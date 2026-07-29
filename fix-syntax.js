const fs = require('fs');

function fixSyntax() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');

    const target = '// VIP overlay removed in favor of tab system      }';
    const replacement = '// VIP overlay removed in favor of tab system\n      }';

    if (js.includes(target)) {
        js = js.replace(target, replacement);
        fs.writeFileSync('kimson_files/script.js', js);
        console.log("Fixed syntax error.");
    } else {
        console.log("Could not find target syntax error.");
    }
}

fixSyntax();
