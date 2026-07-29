const fs = require('fs');

function fixStoreStyles() {
    const cssLinks = `
  <meta name="theme-color" content="#000000">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="./kimson_files/style.css">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
  <style>
    body { background-color: #050505; color: #fff; font-family: 'Inter', sans-serif; margin: 0; }
    .app-container { max-width: 500px; margin: 0 auto; min-height: 100vh; display: flex; flex-direction: column; background: #0a0a0c; }
    .header { padding: 15px; display: flex; align-items: center; justify-content: center; border-bottom: 1px solid rgba(255,255,255,0.05); }
    .logo { font-size: 20px; font-weight: 900; letter-spacing: 1px; color: #42a5f5; }
    .logo span { background: #fff; color: #000; padding: 2px 6px; border-radius: 4px; font-size: 12px; margin-left: 5px; vertical-align: middle; }
    .content { flex: 1; overflow-y: auto; padding-bottom: 30px; }
    .shop-wrap { padding: 20px; }
  </style>
</head>`;

    ['store.html', 'store-vip.html'].forEach(file => {
        let html = fs.readFileSync(file, 'utf8');
        html = html.replace('</head>', cssLinks);
        fs.writeFileSync(file, html);
    });
    console.log("Injected proper styles into store pages.");
}

fixStoreStyles();
