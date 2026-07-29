const fs = require('fs');

function fixHTML() {
    let html = fs.readFileSync('kimson.html', 'utf8');

    // Remove any incorrectly placed <div id="appTabNormal" ...> if it exists
    if (html.includes('<div id="appTabNormal" style="display: block;">')) {
        // Not there because it failed to replace.
    }

    if (!html.includes('<div id="appTabNormal"')) {
        html = html.replace('<div class="app-wrap">', '<div class="app-wrap">\n    <div id="appTabNormal" style="display: block; width: 100%;">');
        fs.writeFileSync('kimson.html', html);
        console.log("Added opening tag for appTabNormal.");
    } else {
        console.log("appTabNormal opening tag already exists.");
    }
}

fixHTML();
