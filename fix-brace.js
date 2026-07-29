const fs = require('fs');
let code = fs.readFileSync('kimson_files/script.js', 'utf8');

const target = "    });\n  })();";
const target2 = "    });\r\n  })();";

if (code.includes(target)) {
  code = code.replace(target, "    }); }\n  })();");
} else if (code.includes(target2)) {
  code = code.replace(target2, "    }); }\r\n  })();");
}

fs.writeFileSync('kimson_files/script.js', code);
console.log('Fixed missing brace');
