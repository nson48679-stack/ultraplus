const fs = require('fs');
const { JSDOM } = require('jsdom');

function insertNav() {
    let html = fs.readFileSync('index.html', 'utf8');
    
    // Use JSDOM to safely manipulate the document
    const dom = new JSDOM(html);
    const document = dom.window.document;

    // Check if bottom nav already exists
    let bottomNav = document.getElementById('appBottomNav');
    
    if (!bottomNav) {
        bottomNav = document.createElement('div');
        bottomNav.id = 'appBottomNav';
        bottomNav.className = 'app-bottom-nav';
        bottomNav.style.display = 'none'; // We toggle this in JS
        bottomNav.innerHTML = `
  <div class="ab-item active" id="navBtnNormal" onclick="switchAppTab('normal')">
    <i class="fa-solid fa-gamepad"></i>
    <span>Thường</span>
  </div>
  <div class="ab-item" id="navBtnVip" onclick="switchAppTab('vip')">
    <i class="fa-solid fa-crown" style="color: #ef5350;"></i>
    <span style="color: #ef5350;">VIP</span>
  </div>
`;
        // Find #app
        const app = document.getElementById('app');
        if (app) {
            app.appendChild(bottomNav);
            console.log("Inserted appBottomNav inside #app");
        } else {
            console.log("Could not find #app!");
        }
        
        fs.writeFileSync('index.html', dom.serialize());
        console.log("Saved index.html");
    } else {
        console.log("appBottomNav already exists!");
    }
}

insertNav();
