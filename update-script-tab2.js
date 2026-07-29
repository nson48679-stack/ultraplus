const fs = require('fs');
let js = fs.readFileSync('kimson_files/script.js', 'utf8');

const replaceMap = {
  "if (navSensi) {\n    navSensi.classList.remove('active-sensi');\n    navSensi.style.color = 'rgba(255, 255, 255, 0.4)';\n    const i = navSensi.querySelector('i');\n    if (i) i.style.color = 'rgba(255, 255, 255, 0.4)';\n    const span = navSensi.querySelector('span');\n    if (span) span.style.color = 'rgba(255, 255, 255, 0.4)';\n  }": "if (navSensi) {\n    navSensi.classList.remove('active-sensi');\n    navSensi.style.color = 'rgba(255, 255, 255, 0.4)';\n    const i = navSensi.querySelector('i');\n    if (i) i.style.color = 'rgba(255, 255, 255, 0.4)';\n    const span = navSensi.querySelector('span');\n    if (span) span.style.color = 'rgba(255, 255, 255, 0.4)';\n  }\n  if (navInject) {\n    navInject.classList.remove('active-inject');\n    navInject.style.color = 'rgba(255, 255, 255, 0.4)';\n    const i = navInject.querySelector('i');\n    if (i) i.style.color = 'rgba(255, 255, 255, 0.4)';\n    const span = navInject.querySelector('span');\n    if (span) span.style.color = 'rgba(255, 255, 255, 0.4)';\n  }",
  
  "switch (tabName) {\n    case 'normal':\n      if (tabNormal) tabNormal.style.display = 'block';\n      if (navNormal) {\n        navNormal.classList.add('active-normal');\n        navNormal.style.color = '#fff';\n        const i = navNormal.querySelector('i');\n        if (i) i.style.color = '#42a5f5';\n        const span = navNormal.querySelector('span');\n        if (span) span.style.color = '#42a5f5';\n      }\n      break;": "switch (tabName) {\n    case 'normal':\n      if (tabNormal) tabNormal.style.display = 'block';\n      if (navNormal) {\n        navNormal.classList.add('active-normal');\n        navNormal.style.color = '#fff';\n        const i = navNormal.querySelector('i');\n        if (i) i.style.color = '#42a5f5';\n        const span = navNormal.querySelector('span');\n        if (span) span.style.color = '#42a5f5';\n      }\n      break;\n    case 'inject':\n      if (tabInject) tabInject.style.display = 'block';\n      if (navInject) {\n        navInject.classList.add('active-inject');\n        navInject.style.color = '#fff';\n        const i = navInject.querySelector('i');\n        if (i) i.style.color = '#ef5350';\n        const span = navInject.querySelector('span');\n        if (span) span.style.color = '#ef5350';\n      }\n      break;"
};

for (const [key, value] of Object.entries(replaceMap)) {
    if (js.includes(key)) {
        js = js.replace(key, value);
    } else {
        console.log("Could not find key");
    }
}

fs.writeFileSync('kimson_files/script.js', js);
console.log("script.js updated again successfully");
