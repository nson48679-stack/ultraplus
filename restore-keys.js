const fs = require('fs');

function restoreOriginalApis() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');
    
    // We already have the same API in there, let's just make sure both functions are clean.
    // Replace the block of openLink4mKey and openLink4mVipKey
    
    const regex = /function openLink4mKey\(\) \{[\s\S]*?function openLink4mVipKey\(\) \{[\s\S]*?window\.open\(.*?,\s*"_blank"\);\s*\}/;
    
    const replacement = `function openLink4mKey() {
    const key = generate8HourKey();
    let destUrl = window.location.origin + window.location.pathname;
    if (!destUrl.startsWith('http')) {
      destUrl = 'https://kimson.vip/';
    }
    destUrl += "?received_key=" + key;
    const link4mUrl = "https://link4m.co/st?api=6a3f0b20e89cf358f4731e4d&url=" + encodeURIComponent(destUrl);
    window.open(link4mUrl, "_blank");
  }

  function openLink4mVipKey() {
    const key = generateVipKey();
    let destUrl = window.location.origin + window.location.pathname;
    if (!destUrl.startsWith('http')) {
      destUrl = 'https://kimson.vip/';
    }
    destUrl += "?received_key=" + key;
    const link4mUrl = "https://link4m.co/st?api=6a3f0b20e89cf358f4731e4d&url=" + encodeURIComponent(destUrl);
    window.open(link4mUrl, "_blank");
  }`;

    if (regex.test(js)) {
        js = js.replace(regex, replacement);
        console.log("Restored API keys!");
    } else {
        console.log("Regex didn't match.");
    }

    fs.writeFileSync('kimson_files/script.js', js);
}

restoreOriginalApis();
