const fs = require('fs');
let js = fs.readFileSync('kimson_files/script.js', 'utf8');

const targetStr = `  } else if (tabName === 'vip') {
    if (tabVip) tabVip.style.display = 'block';
    if (navVip) {
      navVip.classList.add('active-vip');
      navVip.style.color = '#ef5350';
      const i = navVip.querySelector('i');
      if (i) i.style.color = '#ef5350';
      const span = navVip.querySelector('span');
      if (span) span.style.color = '#ef5350';
    }
    
    if (window.isVipUser) {
      const lockedScreen = document.getElementById('vipLockedScreen');
      const redBoxWrapper = document.getElementById('vipRedBoxWrapper');
      if (lockedScreen) lockedScreen.style.display = 'none';
      if (redBoxWrapper) redBoxWrapper.style.display = 'block';
    }
  }`;

const injectStr = `  } else if (tabName === 'inject') {
    if (tabInject) tabInject.style.display = 'block';
    if (navInject) {
      navInject.classList.add('active-inject');
      navInject.style.color = '#ef5350';
      const i = navInject.querySelector('i');
      if (i) i.style.color = '#ef5350';
      const span = navInject.querySelector('span');
      if (span) span.style.color = '#ef5350';
    }
  }`;

if (js.includes(targetStr)) {
    js = js.replace(targetStr, targetStr + '\n' + injectStr);
    fs.writeFileSync('kimson_files/script.js', js);
    console.log('Successfully added inject tab logic to switchAppTab');
} else {
    console.log('Could not find targetStr');
}
