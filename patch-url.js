const fs = require('fs');

function patchScriptUrl() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');

    const target1 = `    let destUrl = window.location.origin + window.location.pathname;
    if (!destUrl.startsWith('http')) {
      destUrl = 'https://kimson.vip/';
    }
    destUrl += "?received_key=" + key;`;

    const replacement1 = `    let destUrl = window.location.origin + "/getkey.html";
    if (!destUrl.startsWith('http')) {
      destUrl = 'https://kimson.vip/getkey.html';
    }
    destUrl += "?received_key=" + key;`;

    // Normalizing newlines just in case
    const t1LF = target1.replace(/\r\n/g, '\n');

    let count = 0;
    while (js.includes(target1)) {
        js = js.replace(target1, replacement1);
        count++;
    }
    if (count === 0) {
        while (js.includes(t1LF)) {
            js = js.replace(t1LF, replacement1);
            count++;
        }
    }
    
    if (count > 0) {
        fs.writeFileSync('kimson_files/script.js', js);
        console.log("Updated destination URL to getkey.html! Replaced " + count + " occurrences.");
    } else {
        console.log("Could not find the target code in script.js");
    }
}

patchScriptUrl();
