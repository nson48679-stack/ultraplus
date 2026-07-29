const fs = require('fs');

let js = fs.readFileSync('kimson_files/script.js', 'utf8');

// The switchAppTab function needs to support inject
const replaceMap = {
  "const tabNormal = document.getElementById('appTabNormal');\n  const tabVip = document.getElementById('appTabVip');\n  const tabSensi = document.getElementById('appTabSensi');": "const tabNormal = document.getElementById('appTabNormal');\n  const tabVip = document.getElementById('appTabVip');\n  const tabSensi = document.getElementById('appTabSensi');\n  const tabInject = document.getElementById('appTabInject');",
  
  "const navNormal = document.getElementById('navBtnNormal');\n  const navVip = document.getElementById('navBtnVip');\n  const navSensi = document.getElementById('navBtnSensi');": "const navNormal = document.getElementById('navBtnNormal');\n  const navVip = document.getElementById('navBtnVip');\n  const navSensi = document.getElementById('navBtnSensi');\n  const navInject = document.getElementById('navBtnInject');",
  
  "if (tabNormal) tabNormal.style.display = 'none';\n  if (tabVip) tabVip.style.display = 'none';\n  if (tabSensi) tabSensi.style.display = 'none';": "if (tabNormal) tabNormal.style.display = 'none';\n  if (tabVip) tabVip.style.display = 'none';\n  if (tabSensi) tabSensi.style.display = 'none';\n  if (tabInject) tabInject.style.display = 'none';",
  
  "if (navSensi) {\n    navSensi.classList.remove('active-normal');\n    navSensi.style.color = 'rgba(255, 255, 255, 0.4)';\n    const i = navSensi.querySelector('i');\n    if (i) i.style.color = 'rgba(255, 255, 255, 0.4)';\n  }": "if (navSensi) {\n    navSensi.classList.remove('active-normal');\n    navSensi.style.color = 'rgba(255, 255, 255, 0.4)';\n    const i = navSensi.querySelector('i');\n    if (i) i.style.color = 'rgba(255, 255, 255, 0.4)';\n  }\n  if (navInject) {\n    navInject.classList.remove('active-normal');\n    navInject.style.color = 'rgba(255, 255, 255, 0.4)';\n    const i = navInject.querySelector('i');\n    if (i) i.style.color = 'rgba(255, 255, 255, 0.4)';\n  }",
  
  "switch (tabName) {\n    case 'normal':\n      if (tabNormal) tabNormal.style.display = 'block';\n      if (navNormal) {\n        navNormal.classList.add('active-normal');\n        navNormal.style.color = '#fff';\n        const i = navNormal.querySelector('i');\n        if (i) i.style.color = '#42a5f5';\n      }\n      break;": "switch (tabName) {\n    case 'normal':\n      if (tabNormal) tabNormal.style.display = 'block';\n      if (navNormal) {\n        navNormal.classList.add('active-normal');\n        navNormal.style.color = '#fff';\n        const i = navNormal.querySelector('i');\n        if (i) i.style.color = '#42a5f5';\n      }\n      break;\n    case 'inject':\n      if (tabInject) tabInject.style.display = 'block';\n      if (navInject) {\n        navInject.classList.add('active-normal');\n        navInject.style.color = '#fff';\n        const i = navInject.querySelector('i');\n        if (i) i.style.color = '#ef5350'; // Red color for inject tab icon\n      }\n      break;"
};

for (const [key, value] of Object.entries(replaceMap)) {
    if (js.includes(key)) {
        js = js.replace(key, value);
    } else {
        console.log("Could not find key:\n", key);
    }
}

fs.writeFileSync('kimson_files/script.js', js);
console.log("script.js updated successfully");
