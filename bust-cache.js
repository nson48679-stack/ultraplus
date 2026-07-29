const fs = require('fs');

function bustCache() {
    ['kimson.html', 'index.html'].forEach(file => {
        let html = fs.readFileSync(file, 'utf8');
        html = html.replace(/src="\.\/kimson_files\/script\.js(\?v=[0-9]+)?"/g, 'src="./kimson_files/script.js?v=' + Date.now() + '"');
        fs.writeFileSync(file, html);
    });
    console.log("Cache busted in kimson.html and index.html");
}

bustCache();
