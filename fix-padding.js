const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// Fix appTabVip padding
html = html.replace('padding: 10px 15px 20px;', 'padding: 60px 15px 20px;');

// Fix appTabSensi padding
if (html.includes('appTabSensi" style="display: none; min-height: 100%; padding-bottom: 20px;"')) {
  html = html.replace(
    'appTabSensi" style="display: none; min-height: 100%; padding-bottom: 20px;"',
    'appTabSensi" style="display: none; min-height: 100%; padding-top: 60px; padding-bottom: 20px;"'
  );
}

// Fix appTabNormal top spacing?
// .app-page-title is inside appTabNormal. If we want it pushed down:
// We can just add margin-top to appTabNormal, or let .app-page-title have margin-top.
if (!html.includes('margin-top: 50px') && html.includes('class="app-page-title"')) {
    html = html.replace('<div class="app-page-title">', '<div class="app-page-title" style="margin-top: 50px;">');
}

fs.writeFileSync('index.html', html);
fs.writeFileSync('kimson.html', html);
console.log('Fixed padding');
