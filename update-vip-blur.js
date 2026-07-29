const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Find the start of appTabVip
let startIdx = html.indexOf('<div id="appTabVip"');
let endIdx = html.indexOf('</div> <!-- end appTabVip -->') + 29;
let vipHtml = html.substring(startIdx, endIdx);

// We want to extract the lock screen div, and remove it from vip-perium-container.
// Then wrap vip-perium-container and the console box in a new div with position relative.
// Then place the lock screen div inside that new wrapper.

let lockStart = vipHtml.indexOf('<!-- Lock Screen Overlay -->');
let lockEnd = vipHtml.indexOf('    </div>\n  </div>\n\n  <!-- Console Log Box');

if (lockStart !== -1 && lockEnd !== -1) {
  let lockContent = vipHtml.substring(lockStart, lockEnd + 10);
  
  // Remove lock screen from its current place
  vipHtml = vipHtml.substring(0, lockStart) + vipHtml.substring(lockEnd + 10);
  
  // Wrap the contents in a new relative container
  // Replace '<div class="vip-perium-container"' with '<div id="vipMasterWrapper" style="position: relative;"><div class="vip-perium-container"'
  vipHtml = vipHtml.replace(
    '<!-- Main Blue Container -->\n  <div class="vip-perium-container"',
    '<div id="vipMasterWrapper" style="position: relative;">\n  <!-- Main Blue Container -->\n  <div class="vip-perium-container"'
  );
  
  // Insert the lock screen right before the end of the new wrapper (which we will close right before '</div> <!-- end appTabVip -->')
  // We need to find the last </div> before '</div> <!-- end appTabVip -->'
  
  let beforeEnd = vipHtml.lastIndexOf('</div>\n\n</div> <!-- end appTabVip -->');
  if (beforeEnd === -1) beforeEnd = vipHtml.lastIndexOf('</div> <!-- end appTabVip -->');
  
  // Fix the border-radius of the lock screen so it covers the whole area nicely (no specific radius needed if it's over a combined area, or just a large border radius)
  // Let's remove the border-radius from the inline style of the lock screen just to be safe, or make it match the layout.
  // Actually, we can keep the border-radius: 16px if we want, or remove it so it's a generic overlay over both boxes.
  // Let's just append the lockContent and close vipMasterWrapper
  
  vipHtml = vipHtml.substring(0, beforeEnd) + lockContent + '\n</div><!-- end vipMasterWrapper -->\n' + vipHtml.substring(beforeEnd);
  
  html = html.substring(0, startIdx) + vipHtml + html.substring(endIdx);
  fs.writeFileSync('index.html', html);
  fs.writeFileSync('kimson.html', html);
  console.log('Restructured lock screen to cover console box');
} else {
  console.log('Could not find lock screen markers');
}
