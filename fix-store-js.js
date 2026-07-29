const fs = require('fs');

function fixStoreJs() {
    const inlineScript = `
  <script>
  function openLink4mKey() {
    let destUrl = window.location.origin + "/getkey.html";
    if (!destUrl.startsWith('http')) {
      destUrl = 'https://kimson.vip/getkey.html';
    }
    const API_KEY_NORMAL = "6a3f0b20e89cf358f4731e4d";
    const link4mUrl = "https://link4m.co/st?api=" + API_KEY_NORMAL + "&url=" + encodeURIComponent(destUrl);
    window.open(link4mUrl, "_system");
  }

  function openLink4mVipKey() {
    let destUrl = window.location.origin + "/getkey.html";
    if (!destUrl.startsWith('http')) {
      destUrl = 'https://kimson.vip/getkey.html';
    }
    const API_KEY_VIP = "6a3f0b20e89cf358f4731e4d";
    const link4mUrl = "https://link4m.co/st?api=" + API_KEY_VIP + "&url=" + encodeURIComponent(destUrl);
    window.open(link4mUrl, "_system");
  }
  </script>
</body>
</html>`;

    ['store.html', 'store-vip.html'].forEach(file => {
        let html = fs.readFileSync(file, 'utf8');
        html = html.replace('<script src="./kimson_files/script.js"></script>\n</body>\n</html>', inlineScript);
        html = html.replace('<script src="./kimson_files/script.js"></script>\r\n</body>\r\n</html>', inlineScript);
        fs.writeFileSync(file, html);
    });
    console.log("Fixed store HTML scripts!");
}

fixStoreJs();
