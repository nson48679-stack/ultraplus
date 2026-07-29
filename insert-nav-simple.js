const fs = require('fs');

function insertNav() {
    let html = fs.readFileSync('index.html', 'utf8');
    
    // Check if bottom nav already exists
    if (!html.includes('id="appBottomNav"')) {
        const bottomNavHTML = `
<!-- BOTTOM NAVIGATION -->
<div class="app-bottom-nav" id="appBottomNav" style="display: none;">
  <div class="ab-item active" id="navBtnNormal" onclick="switchAppTab('normal')">
    <i class="fa-solid fa-gamepad"></i>
    <span>Thường</span>
  </div>
  <div class="ab-item" id="navBtnVip" onclick="switchAppTab('vip')">
    <i class="fa-solid fa-crown" style="color: #ef5350;"></i>
    <span style="color: #ef5350;">VIP</span>
  </div>
</div>
`;
        // Inject before </body>
        html = html.replace('</body>', bottomNavHTML + '\n</body>');
        fs.writeFileSync('index.html', html);
        console.log("Inserted appBottomNav before </body> in index.html");
    } else {
        console.log("appBottomNav already exists!");
    }
}

insertNav();
