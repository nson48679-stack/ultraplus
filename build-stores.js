const fs = require('fs');

function buildStores() {
    let html = fs.readFileSync('kimson.html', 'utf8');

    // Extract the header and CSS to make standalone pages
    const headMatch = html.match(/<head>[\s\S]*?<\/head>/);
    if (!headMatch) return console.log("No head found");
    let head = headMatch[0];
    
    // We need the shop-wrap content. 
    // Wait, the shop-wrap is currently in kimson.html but the VIP card was deleted from it!
    // I need to recreate the VIP card for store-vip.html.

    const vipCardHTML = `
    <!-- VIP Card -->
    <div class="shop-vip-card">
      <div class="shop-vip-header">
        <div class="shop-vip-badge">VIP</div>
        <div class="shop-vip-name">ULTRA PLUS</div>
        <div class="shop-vip-status">
          <div class="shop-vip-dot"></div>
          Đang mở
        </div>
      </div>
      <div class="shop-vip-body">
        <div class="shop-vip-desc">
          Phần mềm hỗ trợ game chuyên nghiệp hàng đầu. Tích hợp công nghệ AI tự động,
          bypass hệ thống chống gian lận, tối ưu hiệu suất toàn diện cho mọi thiết bị Android.
          Cập nhật liên tục, tương thích Free Fire MAX & Free Fire phiên bản mới nhất.
        </div>
        <div class="shop-vip-features">
          <div class="shop-vip-feat">
            <div class="shop-vip-feat-icon">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 2C12 2 6.5 6.5 6.5 13C6.5 16.038 8.462 18.5 12 18.5C15.538 18.5 17.5 16.038 17.5 13C17.5 6.5 12 2 12 2Z" stroke="#42a5f5" stroke-width="1.8"></path></svg>
            </div>
            <span class="shop-vip-feat-label">Tăng FPS</span>
          </div>
          <div class="shop-vip-feat">
            <div class="shop-vip-feat-icon">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#42a5f5" stroke-width="1.8"></path><path d="M9 12L11 14L15 10" stroke="#42a5f5" stroke-width="1.8" stroke-linecap="round"></path></svg>
            </div>
            <span class="shop-vip-feat-label">Aimbot</span>
          </div>
          <div class="shop-vip-feat">
            <div class="shop-vip-feat-icon">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><rect x="5" y="5" width="14" height="14" rx="3" stroke="#42a5f5" stroke-width="1.8"></rect><path d="M9 12H15M12 9V15" stroke="#42a5f5" stroke-width="1.8" stroke-linecap="round"></path></svg>
            </div>
            <span class="shop-vip-feat-label">Anti-Recoil</span>
          </div>
          <div class="shop-vip-feat">
            <div class="shop-vip-feat-icon">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#42a5f5" stroke-width="1.8"></path><path d="M12 8V12L14 14" stroke="#42a5f5" stroke-width="1.8" stroke-linecap="round"></path></svg>
            </div>
            <span class="shop-vip-feat-label">24/7 Online</span>
          </div>
        </div>
        <div style="margin-top: 15px;">
          <button id="btnGetLink4mVip" style="width:100%; padding: 14px; background: linear-gradient(135deg, #0d47a1, #1976d2); color: white; border: none; border-radius: 8px; cursor: pointer; text-transform: uppercase; font-size: 15px; font-weight: bold; box-shadow: 0 4px 15px rgba(13,71,161,0.3);" onclick="openLink4mVipKey()">
            <i class="fa-solid fa-crown" style="margin-right: 8px;"></i> Lấy Key VIP (24h)
          </button>
        </div>
      </div>
    </div>
    `;

    // Extract the common shop pieces from kimson.html
    const shopWrapMatch = html.match(/<div class="shop-wrap">([\s\S]*?)<\/div>\s*<\/div>\s*<!--/);
    let shopWrapInner = shopWrapMatch ? shopWrapMatch[1] : '';

    // Remove the back button since this is a standalone browser page, they can just use browser back or close tab.
    shopWrapInner = shopWrapInner.replace(/<div class="shop-back-btn"[\s\S]*?<\/div>/, '');

    // For store.html (Normal): Extract Free Key Card, Admin Card, About Card
    // The current shopWrapInner already has Free Key Card, Admin Card, About Card (because we removed VIP earlier).
    
    // Base layout wrapper
    const layout = (content) => `<!DOCTYPE html>
<html lang="vi">
${head}
<body>
  <div class="app-container">
    <div class="header" style="justify-content: center;">
      <div class="logo">ULTRA PLUS <span>VIP</span></div>
    </div>
    <div class="content">
      <div class="shop-wrap" style="padding-top: 20px;">
        ${content}
      </div>
    </div>
  </div>
  
  <script src="./kimson_files/script.js"></script>
</body>
</html>`;

    const storeHtmlContent = layout(shopWrapInner);

    // For store-vip.html: We want to replace the Free Key Card with the VIP card.
    // The Free Key Card starts at <!-- Free Key Card --> and ends before <!-- Admin Card -->
    const freeCardRegex = /<!-- Free Key Card -->[\s\S]*?(?=<!-- Admin Card -->)/;
    let vipShopInner = shopWrapInner.replace(freeCardRegex, vipCardHTML);
    const storeVipHtmlContent = layout(vipShopInner);

    fs.writeFileSync('store.html', storeHtmlContent);
    fs.writeFileSync('store-vip.html', storeVipHtmlContent);
    console.log("Created store.html and store-vip.html");
}

buildStores();
