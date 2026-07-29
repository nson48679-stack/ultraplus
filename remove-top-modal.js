const fs = require('fs');

let js = fs.readFileSync('kimson_files/script.js', 'utf8');

if (js.includes('openFuncTopModal(index);')) {
  // Remove the call to openFuncTopModal inside toggleFuncRadio
  // We only want to remove it inside toggleFuncRadio, but it's probably only there anyway.
  js = js.replace(/openFuncTopModal\(index\);\s*/g, '');
  fs.writeFileSync('kimson_files/script.js', js);
  console.log('Removed openFuncTopModal from script');
} else {
  console.log('Could not find openFuncTopModal in script.js');
}
