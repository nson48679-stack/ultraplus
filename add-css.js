const fs = require('fs');

function addCSS() {
    let css = fs.readFileSync('kimson_files/style.css', 'utf8');

    const newCSS = `

/* ==========================================
   APP BOTTOM NAVIGATION
   ========================================== */
.app-bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 65px;
  background: rgba(8, 8, 8, 0.95);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-around;
  z-index: 1000;
  padding-bottom: env(safe-area-inset-bottom);
  box-shadow: 0 -4px 20px rgba(0,0,0,0.5);
}

.app-nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  height: 100%;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
}

.app-nav-item i {
  font-size: 22px;
  margin-bottom: 4px;
  transition: transform 0.3s;
}

.app-nav-item span {
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 0.5px;
}

/* Normal Tab Active State */
.app-nav-item.active-normal {
  color: #42a5f5;
}
.app-nav-item.active-normal i {
  transform: translateY(-2px);
  filter: drop-shadow(0 0 8px rgba(66, 165, 245, 0.6));
}

/* VIP Tab Active State */
.app-nav-item.active-vip {
  color: #ef5350;
}
.app-nav-item.active-vip i {
  transform: translateY(-2px);
  filter: drop-shadow(0 0 8px rgba(239, 83, 80, 0.6));
}

/* Adjust scroll content inside app tab */
#app .scroll-content {
  padding-bottom: 85px; /* Leave space for bottom nav */
}

/* VIP Tab Locked Screen */
.vip-locked-screen {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  text-align: center;
  background: rgba(20, 10, 10, 0.4);
  border: 1px solid rgba(239, 83, 80, 0.3);
  border-radius: 16px;
  margin-top: 20px;
}
`;

    if (!css.includes('.app-bottom-nav')) {
        css += newCSS;
        fs.writeFileSync('kimson_files/style.css', css);
        console.log("Added bottom nav CSS.");
    } else {
        console.log("Bottom nav CSS already exists.");
    }
}

addCSS();
