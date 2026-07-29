const fs = require('fs');

function refactor() {
    let html = fs.readFileSync('kimson.html', 'utf8');

    // Replace strings
    html = html.replace(/toanpham241997-cmyk\.github\.io_files/g, 'kimson_files');
    html = html.replace(/https:\/\/toanpham241997-cmyk\.github\.io\/PRIMELOCK-VIP\//g, 'https://kimson.vip/');

    let styleMatch = html.match(/<style>([\s\S]*?)<\/style>/g);
    if (styleMatch && styleMatch.length > 1) {
        let bigStyleBlock = styleMatch[1];
        let innerCss = bigStyleBlock.substring(7, bigStyleBlock.length - 8); 
        fs.writeFileSync('kimson_files/style.css', innerCss.trim());
        
        html = html.replace(bigStyleBlock, '<link rel="stylesheet" href="./kimson_files/style.css">');
        console.log('Extracted style.css');
    }

    let scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
    if (scriptMatch && scriptMatch.length > 0) {
        let biggestScriptBlock = '';
        for (let block of scriptMatch) {
            if (block.length > biggestScriptBlock.length) {
                biggestScriptBlock = block;
            }
        }
        
        let innerJs = biggestScriptBlock.substring(8, biggestScriptBlock.length - 9);
        fs.writeFileSync('kimson_files/script.js', innerJs.trim());
        
        html = html.replace(biggestScriptBlock, '<script src="./kimson_files/script.js"></script>');
        console.log('Extracted script.js');
    }

    fs.writeFileSync('kimson.html', html);
    console.log('Refactor complete.');
}

refactor();
