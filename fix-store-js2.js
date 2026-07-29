const fs = require('fs');

function fixStoreJsKeys() {
    const inlineScript = `
  <script>
  function generate8HourKey() {
    const now = Date.now();
    const expiresAt = now + (8 * 60 * 60 * 1000);
    const timeBase36 = expiresAt.toString(36).toUpperCase();
    const checksum = (expiresAt % 1291).toString(36).padStart(2, '0').toUpperCase();
    return "8HOUR-" + timeBase36 + checksum;
  }

  function generateVipKey() {
    const now = Date.now();
    const expiresAt = now + (24 * 60 * 60 * 1000);
    const timeBase36 = expiresAt.toString(36);
    const checksum = (expiresAt % 1291).toString(36).padStart(2, '0');
    return ("VIP-" + timeBase36 + checksum).toUpperCase();
  }

  function openLink4mKey() {
    const key = generate8HourKey();
    let destUrl = window.location.origin + "/getkey.html";
    if (!destUrl.startsWith('http')) {
      destUrl = 'https://kimson.vip/getkey.html';
    }
    destUrl += "?received_key=" + key;
    const API_KEY_NORMAL = "6a3f0b20e89cf358f4731e4d";
    const link4mUrl = "https://link4m.co/st?api=" + API_KEY_NORMAL + "&url=" + encodeURIComponent(destUrl);
    window.open(link4mUrl, "_system");
  }

  function openLink4mVipKey() {
    const key = generateVipKey();
    let destUrl = window.location.origin + "/getkey.html";
    if (!destUrl.startsWith('http')) {
      destUrl = 'https://kimson.vip/getkey.html';
    }
    destUrl += "?received_key=" + key;
    const API_KEY_VIP = "6a3f0b20e89cf358f4731e4d";
    const link4mUrl = "https://link4m.co/st?api=" + API_KEY_VIP + "&url=" + encodeURIComponent(destUrl);
    window.open(link4mUrl, "_system");
  }
  </script>
</body>
</html>`;

    // We already replaced it once. Let's find the current script and replace it.
    ['store.html', 'store-vip.html'].forEach(file => {
        let html = fs.readFileSync(file, 'utf8');
        html = html.replace(/<script>[\s\S]*?<\/script>\s*<\/body>\s*<\/html>/i, inlineScript);
        fs.writeFileSync(file, html);
    });
    console.log("Fixed store HTML scripts with key generators!");
}

fixStoreJsKeys();
