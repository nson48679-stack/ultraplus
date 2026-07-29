const fs = require('fs');

function updateVisibilityLogic() {
    let js = fs.readFileSync('kimson_files/script.js', 'utf8');

    // Make sure we haven't already added this logic
    if (!js.includes('document.getElementById(\'appBottomNav\').style.display = \'flex\';')) {
        // Show appBottomNav when showTab('app') is called (login success)
        js = js.replace(/showTab\('app'\);/g, "showTab('app');\n        const bottomNav = document.getElementById('appBottomNav');\n        if (bottomNav) bottomNav.style.display = 'flex';");

        // Hide appBottomNav when logoutApp is called
        js = js.replace(/document.getElementById\('keyInput'\).value = '';/g, "document.getElementById('keyInput').value = '';\n  const bottomNav = document.getElementById('appBottomNav');\n  if (bottomNav) bottomNav.style.display = 'none';");

        fs.writeFileSync('kimson_files/script.js', js);
        console.log("Added visibility logic for appBottomNav.");
    } else {
        console.log("Visibility logic already present.");
    }
}

updateVisibilityLogic();
