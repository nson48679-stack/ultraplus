/* Generate 8-Hour Key */
  window.isVipUser = false; // Global flag for VIP

  function generate8HourKey() {
    const expiresAt = Date.now() + (8 * 60 * 60 * 1000); // 8 hours from now
    const timeBase36 = expiresAt.toString(36);
    const checksum = (expiresAt % 1291).toString(36).padStart(2, '0');
    return ("PL-" + timeBase36 + checksum).toUpperCase();
  }

  function validate8HourKey(val) {
    val = val.toLowerCase();
    if (!val.startsWith("pl-")) return false;
    const data = val.substring(3);
    if (data.length < 5) return false;
    const timeBase36 = data.substring(0, data.length - 2);
    const checksum = data.substring(data.length - 2);
    const expiresAt = parseInt(timeBase36, 36);
    if (isNaN(expiresAt)) return false;
    const expectedChecksum = (expiresAt % 1291).toString(36).padStart(2, '0');
    if (checksum !== expectedChecksum) return false;
    if (Date.now() > expiresAt) return "EXPIRED";
    return true;
  }

  function generateVipKey() {
    const expiresAt = Date.now() + (24 * 60 * 60 * 1000); // 24 hours from now
    const timeBase36 = expiresAt.toString(36);
    const checksum = (expiresAt % 1291).toString(36).padStart(2, '0');
    return ("VIP-" + timeBase36 + checksum).toUpperCase();
  }

  function validateVipKey(val) {
    val = val.toLowerCase();
    if (!val.startsWith("vip-")) return false;
    const data = val.substring(4);
    if (data.length < 5) return false;
    const timeBase36 = data.substring(0, data.length - 2);
    const checksum = data.substring(data.length - 2);
    const expiresAt = parseInt(timeBase36, 36);
    if (isNaN(expiresAt)) return false;
    const expectedChecksum = (expiresAt % 1291).toString(36).padStart(2, '0');
    if (checksum !== expectedChecksum) return false;
    if (Date.now() > expiresAt) return "EXPIRED";
    return true;
  }

  function openLink4mKey() {
    const key = generate8HourKey();
    let destUrl = window.location.origin + window.location.pathname;
    if (!destUrl.startsWith('http')) {
      destUrl = 'https://kimson.vip/';
    }
    destUrl += "?received_key=" + key;
    const link4mUrl = "https://link4m.co/st?api=6a3f0b20e89cf358f4731e4d&url=" + encodeURIComponent(destUrl);
    window.open(link4mUrl, "_blank");
  }

  function openLink4mVipKey() {
    const key = generateVipKey();
    let destUrl = window.location.origin + window.location.pathname;
    if (!destUrl.startsWith('http')) {
      destUrl = 'https://kimson.vip/';
    }
    destUrl += "?received_key=" + key;
    const link4mUrl = "https://link4m.co/st?api=6a3f0b20e89cf358f4731e4d&url=" + encodeURIComponent(destUrl);
    window.open(link4mUrl, "_blank");
  }

  /* Device fingerprint — nhận dạng thiết bị */
  function getDeviceId() {
    let did = localStorage.getItem('_pl_device');
    if (!did) {
      const raw = [navigator.userAgent, screen.width, screen.height,
                   navigator.language, navigator.hardwareConcurrency || 0].join('|');
      did = btoa(unescape(encodeURIComponent(raw))).replace(/[^a-zA-Z0-9]/g,'').slice(0, 28);
      localStorage.setItem('_pl_device', did);
    }
    return did;
  }

  /* ══════════════════════════════════════
     CLICK SOUND — Mechanical tick (tạch)
  ══════════════════════════════════════ */
  function playTick() {
    try {
      const ctx  = new (window.AudioContext || window.webkitAudioContext)();
      const buf  = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.038), ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        const t = i / data.length;
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.2) * 0.55;
      }
      const src  = ctx.createBufferSource();
      const gain = ctx.createGain();
      const hp   = ctx.createBiquadFilter();
      hp.type = 'highpass'; hp.frequency.value = 700;
      src.buffer = buf;
      src.connect(hp); hp.connect(gain); gain.connect(ctx.destination);
      gain.gain.value = 1;
      src.start();
      setTimeout(() => { try { ctx.close(); } catch(e){} }, 200);
    } catch(e) {}
  }

  /* Attach click sound to ALL interactive elements globally */
  document.addEventListener('click', function(e) {
    const SELECTORS = [
      'button', '[onclick]', 'label', 'a',
      '.func-btn', '.feat-switch', '.action-btn',
      '.func-radio-row', '.inject-row', '.inject-radio-btn',
      '.gp-circle-btn', '.gp-game-option', '.gp-modal-close',
      '.splash-drop-btn', '.eye-btn', '.fi-buy-btn',
      '.shop-back-btn', '.shop-social-link',
      '.action-gear-wrap', '.gp-stamp'
    ].join(',');
    if (e.target.closest(SELECTORS)) playTick();
  }, true);

  /* ── Tab switch ── */
  function showTab(id) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active', 'fade-in'));
    const next = document.getElementById(id);
    next.classList.add('active', 'fade-in');
  }

  /* ── Dropdown toggle ── */
  function toggleDrop() {
    const panel = document.getElementById('dropPanel');
    const arrow = document.getElementById('dropArrow');
    const isOpen = panel.classList.toggle('open');
    arrow.classList.toggle('open', isOpen);
  }

  /* ── Splash countdown → Login or App ── */
  let countdown = 5;
  const timerLabel = document.getElementById('timerLabel');

  /* Called after countdown ends — routes to app or login based on key state */
  function goAfterSplash() {
    if (keyValidated) {
      /* Key already validated during splash — already redirected to app, nothing to do */
      return;
    }
    if (!savedKeyCheckDone) {
      /* Firebase still checking saved key — keep waiting */
      timerLabel.textContent = 'Đang xác thực key đã lưu…';
      setTimeout(goAfterSplash, 400);
      return;
    }
    /* No saved key or saved key invalid - go to login */
    showTab('login');
    startBrandAnimation();
  }

  function tick() {
    const hasSaved = !!localStorage.getItem('_pl_saved_key');
    if (countdown > 0) {
      if (hasSaved && !savedKeyCheckDone) {
        timerLabel.textContent = 'Đang xác thực key đã lưu…';
      } else {
        timerLabel.textContent = `Chuyển đăng nhập sau ${countdown}s…`;
      }
      countdown--;
      setTimeout(tick, 1000);
    } else {
      timerLabel.textContent = 'Đang chuyển hướng…';
      setTimeout(goAfterSplash, 380);
    }
  }
  setTimeout(tick, 1700);

  /* ── Header brand letter reveal loop ── */
  (function headerAnim() {
    const el  = document.getElementById('headerBrand');
    const txt = 'ULTRA PLUS';
    let i = 0;
    function next() {
      if (i <= txt.length) {
        el.textContent = txt.slice(0, i);
        i++;
        setTimeout(next, 88);
      } else {
        setTimeout(() => { i = 0; next(); }, 1500);
      }
    }
    next();
  })();

  /* ── Brand letter-by-letter animation (loops) ── */
  const BRAND_WORDS   = ['ULTRA PLUS', 'APP'];

  function startBrandAnimation() { animateBrandPhase(); }

  function animateBrandPhase() {
    const container = document.getElementById('brandTitle');
    container.innerHTML = '';
    let delay = 0;
    BRAND_WORDS.forEach((word, wi) => {
      const row = document.createElement('div');
      row.className = 'animated-word ' + (wi === 0 ? 'word-prime' : 'word-app');
      word.split('').forEach((ch) => {
        const span = document.createElement('span');
        span.className = 'animated-char';
        span.textContent = ch;
        span.style.animationDelay = delay + 'ms';
        row.appendChild(span);
        delay += 60;
      });
      container.appendChild(row);
      delay += 100;
    });
    setTimeout(animateBrandPhase, delay + 2500);
  }

  /* ── Key input logic ── */
  const keyInput    = document.getElementById('keyInput');
  const eyeBtn      = document.getElementById('eyeBtn');
  const eyeIcon     = document.getElementById('eyeIcon');
  const capsWarn    = document.getElementById('capsWarn');
  const statusBox   = document.getElementById('keyStatusBox');
  const statusIcon  = document.getElementById('keyStatusIcon');
  const statusTitle = document.getElementById('keyStatusTitle');
  const statusDesc  = document.getElementById('keyStatusDesc');

  let keyValidated      = false;
  let keyTimer          = null;
  let savedKeyCheckDone = false;

  /* Eye toggle */
  eyeBtn.addEventListener('click', () => {
    const showing = keyInput.classList.toggle('show-text');
    eyeIcon.className = showing ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
  });

  /* Caps Lock */
  document.addEventListener('keydown', e => {
    if (e.getModifierState) {
      capsWarn.classList.toggle('visible', e.getModifierState('CapsLock'));
    }
  });

  /* Set status state */
  function setStatus(state, icon, title, desc) {
    statusBox.className  = 'key-status-box ' + state;
    statusIcon.className = icon + ' key-status-icon';
    statusTitle.textContent = title;
    statusDesc.textContent  = desc;
  }

  /* Input handler */
  keyInput.addEventListener('input', () => {
    if (keyValidated) return;
    const val = keyInput.value.trim();
    keyInput.classList.remove('valid', 'invalid');

    if (!val) {
      setStatus('idle', 'fa-solid fa-key', 'Chưa nhập key',
        'Vui lòng nhập đúng key kích hoạt. Key phân biệt chữ hoa / thường.');
      return;
    }

    setStatus('idle', 'fa-solid fa-keyboard', 'Đã nhập key',
      'Vui lòng nhấn nút "Kích Hoạt & Đăng Nhập" bên dưới.');
  });

  /* Paste */
  keyInput.addEventListener('paste', () => {
    setTimeout(() => {
      const val = keyInput.value.trim();
      if (val) {
        setStatus('idle', 'fa-solid fa-keyboard', 'Đã nhập key',
          'Vui lòng nhấn nút "Kích Hoạt & Đăng Nhập" bên dưới.');
      }
    }, 50);
  });

  /* Submit handler via Button */
  window.handleLoginClick = function() {
    if (keyValidated) return;
    const val = keyInput.value.trim();
    if (!val) {
      setStatus('idle', 'fa-solid fa-key', 'Chưa nhập key',
        'Vui lòng nhập đúng key kích hoạt. Key phân biệt chữ hoa / thường.');
      return;
    }
    
    setStatus('checking', 'fa-solid fa-spinner fa-spin', 'Đang xác thực key…',
      'Hệ thống đang kiểm tra key của bạn, vui lòng chờ…');
    setTimeout(() => checkKey(val), 600);
  };

  /* Auto-fill key đã lưu hoặc từ URL */
  (function autoFillSavedKey() {
    const urlParams = new URLSearchParams(window.location.search);
    const receivedKey = urlParams.get('received_key');
    if (receivedKey) {
      keyInput.value = receivedKey;
      setStatus('idle', 'fa-solid fa-key', 'Đã lấy key thành công',
        'Vui lòng nhấn nút "Kích Hoạt & Đăng Nhập" để vào ứng dụng.');
      window.history.replaceState({}, document.title, window.location.pathname);
      savedKeyCheckDone = true;
      return;
    }

    const saved = localStorage.getItem('_pl_saved_key');
    if (saved) {
      keyInput.value = saved;
      setStatus('idle', 'fa-solid fa-key', 'Đã tìm thấy key lưu trước đó',
        'Vui lòng nhấn nút "Kích Hoạt & Đăng Nhập" để vào ứng dụng.');
      savedKeyCheckDone = true;
    } else {
      savedKeyCheckDone = true;
    }
  })();

  /* Check key — API Link4m / Daily Key */
  async function checkKey(val) {
    if (keyValidated) return;

    /* --- SPECIAL VIP KEY FOR SON --- */
    if (val.toLowerCase() === 'son' || val.toLowerCase() === 'sonvip') {
      window.isVipUser = (val.toLowerCase() === 'sonvip');
      savedKeyCheckDone = true;
      keyValidated = true;
      keyInput.classList.add('valid');
      if (window.isVipUser) {
        setStatus('success', 'fa-solid fa-crown', 'VIP Đặc Quyền!', 'Chào mừng Chủ tịch Sơn! Đang chuyển vào ứng dụng…');
      } else {
        setStatus('success', 'fa-solid fa-circle-check', 'Key hợp lệ!', 'Chào mừng Sơn! Đang chuyển vào ứng dụng…');
      }
      localStorage.setItem('_pl_saved_key', val);
      setTimeout(() => { 
        showTab('app'); 
        initApp(); 
        document.getElementById('headerLogout').style.display = 'flex';
        document.getElementById('headerSpacer').style.display = 'none';
      }, 1500);
      return;
    }
    /* ------------------------------- */

    setStatus('checking', 'fa-solid fa-spinner fa-spin', 'Đang kiểm tra key…',
      'Hệ thống đang xác thực key của bạn…');
      
    setTimeout(() => {
      const valid8 = validate8HourKey(val);
      const validVip = validateVipKey(val);
      
      if (valid8 === true || validVip === true) {
        window.isVipUser = (validVip === true);
        savedKeyCheckDone = true;
        keyValidated = true;
        keyInput.classList.add('valid');
        setStatus('success', 'fa-solid fa-circle-check', 'Key hợp lệ!',
          'Xác thực thành công. Đang chuyển vào ứng dụng…');
        localStorage.setItem('_pl_saved_key', val);
        setTimeout(() => { 
        showTab('app'); 
        initApp(); 
        document.getElementById('headerLogout').style.display = 'flex';
        document.getElementById('headerSpacer').style.display = 'none';
      }, 1500);
      } else if (valid8 === "EXPIRED" || validVip === "EXPIRED") {
        savedKeyCheckDone = true;
        _showKeyError('fa-solid fa-clock', 'Key đã hết hạn',
          'Thời hạn của key đã kết thúc. Vui lòng lấy key mới.');
      } else {
        savedKeyCheckDone = true;
        _showKeyError('fa-solid fa-circle-xmark', 'Key không hợp lệ',
          'Key này không đúng định dạng hoặc đã bị sửa đổi. Vui lòng lấy key mới.');
      }
    }, 800);
  }

  /* Helper: show key error + clear sau 2.2s */
  function _showKeyError(icon, title, desc) {
    keyInput.classList.add('invalid');
    setStatus('error', icon, title, desc);
    setTimeout(() => {
      keyInput.classList.remove('invalid');
      keyInput.value = '';
      localStorage.removeItem('_pl_saved_key');
      setStatus('idle', 'fa-solid fa-key', 'Chưa nhập key',
        'Vui lòng nhập đúng key kích hoạt. Key phân biệt chữ hoa / thường.');
    }, 2200);
  }

  /* ════════════════════════════════════
     APP DASHBOARD — Chart + Particles + Buttons
  ════════════════════════════════════ */
  let appInited = false;

  function initApp() {
    if (appInited) return;
    appInited = true;
    initParticles();
    initChart();
    startMetrics();
    initFeatParticles();
    initActionParticles('actionCanvas0');
    initActionParticles('actionCanvas1');

    if (!window.isVipUser) {
      const redBox = document.querySelector('.func-red-box');
      if (redBox) {
        redBox.style.position = 'relative';
        redBox.innerHTML += `
          <div class="vip-overlay" style="position: absolute; top:0; left:0; width:100%; height:100%; background: rgba(0,0,0,0.75); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); z-index: 100; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-direction: column; padding: 0 20px; text-align: center;">
            <i class="fa-solid fa-lock" style="font-size: 34px; color: #ef5350; margin-bottom: 8px; filter: drop-shadow(0 0 10px rgba(239,83,80,0.6));"></i>
            <span style="color: #ef5350; font-weight: bold; font-size: 16px; text-shadow: 0 2px 4px rgba(0,0,0,0.8); letter-spacing: 1px;">YÊU CẦU KEY VIP</span>
            <span style="color: rgba(255,255,255,0.7); font-size: 12px; margin-top: 4px;">Tính năng dành riêng cho thành viên VIP.</span>
            
            <input id="vipSectionKey" type="text" placeholder="Nhập Key VIP tại đây..." style="margin-top: 12px; padding: 10px 14px; border-radius: 8px; border: 1px solid rgba(239,83,80,0.5); background: rgba(0,0,0,0.6); color: #fff; width: 100%; max-width: 200px; text-align: center; outline: none; font-family: monospace; font-size: 14px; transition: border-color 0.2s;" onfocus="this.style.borderColor='#ef5350'" onblur="this.style.borderColor='rgba(239,83,80,0.5)'">
            <button onclick="unlockVipSection()" style="margin-top: 10px; padding: 10px 24px; border-radius: 8px; background: linear-gradient(135deg, #ef5350, #d32f2f); color: #fff; font-weight: bold; border: none; cursor: pointer; width: 100%; max-width: 200px; text-transform: uppercase; letter-spacing: 1px; box-shadow: 0 4px 10px rgba(239,83,80,0.3);">Mở Khóa</button>
            <div id="vipSectionMsg" style="color: #ff8a80; font-size: 12px; margin-top: 8px; display: none;">Key không hợp lệ hoặc đã hết hạn!</div>
          </div>
        `;
        const inputs = redBox.querySelectorAll('input, button, .func-radio-row');
        inputs.forEach(el => el.style.pointerEvents = 'none');
      }
    }
  }

  /* ── Green falling particles (chart card) ── */
  function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    const card   = canvas.parentElement;
    const ctx    = canvas.getContext('2d');

    function resize() {
      canvas.width  = card.offsetWidth;
      canvas.height = card.offsetHeight;
    }
    resize();
    new ResizeObserver(resize).observe(card);

    const DOTS = 38;
    const dots = Array.from({ length: DOTS }, () => makeDot(canvas));

    function makeDot(c, fromTop) {
      return {
        x:     Math.random() * c.width,
        y:     fromTop ? -6 : Math.random() * c.height,
        r:     Math.random() * 1.8 + 0.6,
        speed: Math.random() * 0.55 + 0.2,
        alpha: Math.random() * 0.45 + 0.1
      };
    }

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach(d => {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(76,175,80,${d.alpha})`;
        ctx.fill();
        d.y += d.speed;
        if (d.y > canvas.height + 8) {
          Object.assign(d, makeDot(canvas, true));
        }
      });
      requestAnimationFrame(drawParticles);
    }
    drawParticles();
  }

  /* ── Red falling particles (features panel) ── */
  function initFeatParticles() {
    const canvas = document.getElementById('featParticleCanvas');
    const panel  = canvas.parentElement;
    const ctx    = canvas.getContext('2d');

    function resize() {
      canvas.width  = panel.offsetWidth;
      canvas.height = panel.offsetHeight;
    }
    resize();
    new ResizeObserver(resize).observe(panel);

    const DOTS = 55;
    const dots = Array.from({ length: DOTS }, () => makeFeatDot(canvas));

    function makeFeatDot(c, fromTop) {
      const r = Math.random() * 2.2 + 0.5;
      return {
        x:     Math.random() * c.width,
        y:     fromTop ? -r * 2 : Math.random() * c.height,
        r:     r,
        speed: Math.random() * 0.7 + 0.25,
        alpha: Math.random() * 0.5 + 0.1,
        drift: (Math.random() - 0.5) * 0.3
      };
    }

    function drawFeatParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach(d => {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(229,57,53,${d.alpha})`;
        ctx.fill();
        d.y += d.speed;
        d.x += d.drift;
        if (d.y > canvas.height + 10 || d.x < -10 || d.x > canvas.width + 10) {
          Object.assign(d, makeFeatDot(canvas, true));
        }
      });
      requestAnimationFrame(drawFeatParticles);
    }
    drawFeatParticles();
  }

  /* ── Live line chart ── */
  function initChart() {
    const canvas = document.getElementById('chartCanvas');
    const card   = canvas.closest('.chart-card');
    const ctx    = canvas.getContext('2d');

    function resize() {
      canvas.width  = card.offsetWidth;
      canvas.height = 140;
    }
    resize();
    new ResizeObserver(resize).observe(card);

    const MAX_POINTS = 60;
    const series = {
      cpu:  Array.from({ length: MAX_POINTS }, () => randMetric(25, 75)),
      ram:  Array.from({ length: MAX_POINTS }, () => randMetric(40, 80)),
      ping: Array.from({ length: MAX_POINTS }, () => randMetric(8, 35))
    };

    function randMetric(min, max) {
      return min + Math.random() * (max - min);
    }

    function nudge(arr, min, max) {
      const last = arr[arr.length - 1];
      let next = last + (Math.random() - 0.5) * 8;
      next = Math.max(min, Math.min(max, next));
      arr.push(next);
      if (arr.length > MAX_POINTS) arr.shift();
    }

    function drawLine(data, color, fillColor, min, max) {
      const W = canvas.width, H = canvas.height;
      const pad = { t: 8, b: 6 };
      const range = max - min;

      const points = data.map((v, i) => ({
        x: (i / (MAX_POINTS - 1)) * W,
        y: H - pad.b - ((v - min) / range) * (H - pad.t - pad.b)
      }));

      ctx.beginPath();
      ctx.moveTo(points[0].x, H - pad.b);
      points.forEach(p => ctx.lineTo(p.x, p.y));
      ctx.lineTo(points[points.length - 1].x, H - pad.b);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, fillColor);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        const cp = {
          x: (points[i - 1].x + points[i].x) / 2,
          y: (points[i - 1].y + points[i].y) / 2
        };
        ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, cp.x, cp.y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth   = 1.5;
      ctx.stroke();
    }

    function drawChart() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = 'rgba(21,101,192,0.1)';
      ctx.lineWidth   = 1;
      [0.25, 0.5, 0.75].forEach(t => {
        const y = t * canvas.height;
        ctx.beginPath();
        ctx.moveTo(0, y); ctx.lineTo(canvas.width, y);
        ctx.stroke();
      });

      drawLine(series.cpu,  '#42a5f5', 'rgba(66,165,245,0.12)', 0, 100);
      drawLine(series.ram,  '#fb8c00', 'rgba(251,140,0,0.09)',   0, 100);
      drawLine(series.ping, '#43a047', 'rgba(67,160,71,0.09)',   0, 50);

      nudge(series.cpu,  20, 85);
      nudge(series.ram,  35, 85);
      nudge(series.ping, 5,  45);

      const cpu  = Math.round(series.cpu[series.cpu.length - 1]);
      const ram  = Math.round(series.ram[series.ram.length - 1]);
      const ping = Math.round(series.ping[series.ping.length - 1]);

      document.getElementById('cpuVal').textContent  = cpu  + '%';
      document.getElementById('ramVal').textContent  = ram  + '%';
      document.getElementById('pingVal').textContent = ping + 'ms';

      setTimeout(drawChart, 600);
    }
    drawChart();
  }

  /* ── Metric bar ── */
  function startMetrics() {
    function update() {
      const cpu  = document.getElementById('cpuVal').textContent;
      const ram  = document.getElementById('ramVal').textContent;
      const ping = document.getElementById('pingVal').textContent;
      document.getElementById('cmCpu').textContent  = cpu;
      document.getElementById('cmRam').textContent  = ram;
      document.getElementById('cmPing').textContent = ping;
      setTimeout(update, 650);
    }
    update();
  }

  /* ── Function button toggle ── */
  const funcState = { rocket: false, cpu: false };
  const funcTimers = {};

  function toggleFunc(id) {
    if (funcTimers[id]) return;

    const btn    = document.getElementById('btn' + id.charAt(0).toUpperCase() + id.slice(1));
    const label  = document.getElementById('label' + id.charAt(0).toUpperCase() + id.slice(1));
    const status = document.getElementById('status' + id.charAt(0).toUpperCase() + id.slice(1));

    btn.classList.add('loading');
    btn.classList.remove('active');
    status.textContent = 'Đang xử lý…';

    const delay = 2000 + Math.random() * 1000;

    funcTimers[id] = setTimeout(() => {
      funcTimers[id] = null;
      btn.classList.remove('loading');
      funcState[id] = !funcState[id];

      if (funcState[id]) {
        btn.classList.add('active');
        status.textContent = 'BẬT';
      } else {
        btn.classList.remove('active');
        status.textContent = 'TẮT';
      }
    }, delay);
  }

  /* ══════════════════════════════════════════
     CODER CONSOLE — Feature panel switch logic
  ══════════════════════════════════════════ */

  /* Cheat code lines per feature index */
  const FEAT_CODE_LINES = [
    /* 0 — Tăng Tốc FPS */
    [
      { cls: 'cl-cyan',   prefix: '[SYS]',  text: 'Initializing FPS_BOOSTER module...' },
      { cls: 'cl-blue',   prefix: '[MEM]',  text: 'Allocating render buffer: 0xFF4A2C → 0xFF8E00' },
      { cls: 'cl-green',  prefix: '[OK]',   text: 'Frame limiter DISABLED — unlock_fps(true)' },
      { cls: 'cl-yellow', prefix: '[PATCH]',text: 'Injecting: d3d11.dll → hook_present() ✓' },
      { cls: 'cl-green',  prefix: '[RUN]',  text: 'FPS cap removed. Target: UNLIMITED ∞' },
    ],
    /* 1 — Chống Giật Lag */
    [
      { cls: 'cl-cyan',   prefix: '[NET]',  text: 'Scanning network stack...' },
      { cls: 'cl-blue',   prefix: '[UDP]',  text: 'Intercepting packets: port 7777 → patched' },
      { cls: 'cl-yellow', prefix: '[QOS]',  text: 'Priority override: GAME_TRAFFIC = REALTIME' },
      { cls: 'cl-green',  prefix: '[OK]',   text: 'Anti-lag active. Ping reduced by ~62%' },
      { cls: 'cl-cyan',   prefix: '[LOOP]', text: 'Buffer flush interval: 1ms ← 16ms' },
    ],
    /* 2 — Tự Động Ngắm */
    [
      { cls: 'cl-red',    prefix: '[AIM]',  text: 'Loading aimbot_core.dll...' },
      { cls: 'cl-yellow', prefix: '[SCAN]', text: 'Entity scan radius: 360° / range: 9999u' },
      { cls: 'cl-red',    prefix: '[LOCK]', text: 'Target lock acquired: bone_head priority' },
      { cls: 'cl-green',  prefix: '[OK]',   text: 'Auto-aim ARMED — smooth: 0.12, fov: 180' },
      { cls: 'cl-cyan',   prefix: '[FOV]',  text: 'Crosshair correction: active ✓' },
    ],
    /* 3 — Chống Phát Hiện */
    [
      { cls: 'cl-yellow', prefix: '[HIDE]', text: 'Anti-cheat bypass initializing...' },
      { cls: 'cl-blue',   prefix: '[SPY]',  text: 'Hooking: EasyAntiCheat → spoofed handle' },
      { cls: 'cl-cyan',   prefix: '[CLK]',  text: 'Timestamp forging: QueryPerformanceCounter ✓' },
      { cls: 'cl-green',  prefix: '[OK]',   text: 'Stealth mode ON — detection probability: 0.0%' },
      { cls: 'cl-gray',   prefix: '[LOG]',  text: 'Erasing telemetry traces...' },
    ],
    /* 4 — Radar Bản Đồ */
    [
      { cls: 'cl-red',    prefix: '[MAP]',  text: 'Hooking minimap render thread...' },
      { cls: 'cl-yellow', prefix: '[READ]', text: 'Reading entity list from game memory...' },
      { cls: 'cl-cyan',   prefix: '[DRAW]', text: 'Injecting radar overlay: ESP_radar_v3' },
      { cls: 'cl-green',  prefix: '[OK]',   text: 'All enemies visible. Refresh: 16ms ✓' },
      { cls: 'cl-blue',   prefix: '[POS]',  text: 'Coords streaming: x,y,z → radar HUD' },
    ],
    /* 5 — Khuếch Đại Sát Thương */
    [
      { cls: 'cl-red',    prefix: '[DMG]',  text: 'Damage multiplier module loading...' },
      { cls: 'cl-yellow', prefix: '[HOOK]', text: 'Patching: DealDamage() → multiplier x3.5' },
      { cls: 'cl-cyan',   prefix: '[PTR]',  text: 'Writing: 0x00C3F2A0 = 0x41600000 (14.0f)' },
      { cls: 'cl-green',  prefix: '[OK]',   text: 'One-shot mode ENABLED — damage cap OFF' },
      { cls: 'cl-red',    prefix: '[BOOM]', text: 'Bullet spread = 0.0 / recoil = nullified' },
    ],
    /* 6 — Bảo Vệ Tài Khoản */
    [
      { cls: 'cl-cyan',   prefix: '[SEC]',  text: 'Account shield initializing...' },
      { cls: 'cl-blue',   prefix: '[AUTH]', text: 'Spoofing HWID: original → random_hash_x9' },
      { cls: 'cl-yellow', prefix: '[BAN]',  text: 'Intercepting ban_check() → return false' },
      { cls: 'cl-green',  prefix: '[OK]',   text: 'Shield ACTIVE. Ban probability: 0.0% ✓' },
      { cls: 'cl-gray',   prefix: '[CLR]',  text: 'Log history sanitized. Account clean.' },
    ],
  ];

  const FEAT_NAMES = [
    'FPS_BOOSTER', 'ANTI_LAG', 'AUTO_AIM',
    'STEALTH', 'RADAR_ESP', 'DMG_AMP', 'ACC_SHIELD'
  ];

  let coderActiveCount = 0;

  /* Timestamp helper */
  function coderTs() {
    const d = new Date();
    const h = String(d.getHours()).padStart(2,'0');
    const m = String(d.getMinutes()).padStart(2,'0');
    const s = String(d.getSeconds()).padStart(2,'0');
    return `${h}:${m}:${s}`;
  }

  /* Push a single line into the coder body */
  function pushCoderLine(ts, cls, prefix, text) {
    const idle = document.getElementById('coderIdle');
    if (idle) idle.remove();

    const body = document.getElementById('coderBody');
    const line = document.createElement('div');
    line.className = 'coder-line';
    line.innerHTML =
      `<span class="coder-line-ts">[${ts}]</span>` +
      `<span class="coder-line-prefix ${cls}">${prefix}</span>` +
      `<span class="coder-line-text ${cls}">${text}</span>`;
    body.appendChild(line);
    body.scrollTop = body.scrollHeight;
  }

  /* Push lines with staggered delay */
  function pushFeatureLines(index, isOn) {
    const body = document.getElementById('coderBody');
    const led  = document.getElementById('coderLed');
    const ts   = coderTs();
    const name = FEAT_NAMES[index];

    if (isOn) {
      /* Header separator */
      pushCoderLine(ts, 'cl-gray', '─────', `Module ${name} activating ─────────────`);
      FEAT_CODE_LINES[index].forEach((ln, i) => {
        setTimeout(() => {
          pushCoderLine(coderTs(), ln.cls, ln.prefix, ln.text);
        }, i * 120);
      });
      /* Final cursor line */
      setTimeout(() => {
        const idle2 = document.createElement('span');
        idle2.innerHTML = `<span class="coder-line-ts">[${coderTs()}]</span> <span class="coder-line-prefix cl-green">[DONE]</span> <span class="coder-line-text cl-green">${name} fully loaded<span class="coder-cursor"></span></span>`;
        idle2.className = 'coder-line';
        idle2.style.opacity = '0';
        idle2.style.animation = 'codeLineIn 0.18s ease forwards';
        body.appendChild(idle2);
        body.scrollTop = body.scrollHeight;
      }, FEAT_CODE_LINES[index].length * 120 + 80);
    } else {
      pushCoderLine(ts, 'cl-gray', '[OFF]', `Module ${name} deactivated.`);
    }

    /* Update LED */
    if (coderActiveCount > 0) {
      led.classList.add('active');
    } else {
      led.classList.remove('active');
      /* Show idle if no lines */
      if (body.children.length === 0) {
        body.innerHTML = '<div class="coder-idle" id="coderIdle"><svg class="coder-idle-icon" width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="2" y="3" width="20" height="16" rx="2" stroke="#42a5f5" stroke-width="1.5"/><path d="M6 8L10 12L6 16" stroke="#42a5f5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 16H18" stroke="#42a5f5" stroke-width="1.5" stroke-linecap="round"/></svg><span class="coder-idle-text">// Bật chức năng để khởi động module...<span class="coder-cursor"></span></span></div>';
      }
    }
  }

  /* ── Yellow falling particles (action boxes) ── */
  function initActionParticles(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const box = canvas.parentElement;
    const ctx  = canvas.getContext('2d');

    function resize() {
      canvas.width  = box.offsetWidth;
      canvas.height = box.offsetHeight;
    }
    resize();
    new ResizeObserver(resize).observe(box);

    const DOTS = 32;
    const dots = Array.from({ length: DOTS }, () => makeYDot(canvas));

    function makeYDot(c, fromTop) {
      return {
        x:     Math.random() * c.width,
        y:     fromTop ? -4 : Math.random() * c.height,
        r:     Math.random() * 1.6 + 0.5,
        speed: Math.random() * 0.5 + 0.18,
        alpha: Math.random() * 0.5 + 0.08,
        drift: (Math.random() - 0.5) * 0.25
      };
    }

    function drawYellow() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach(d => {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,214,0,${d.alpha})`;
        ctx.fill();
        d.y += d.speed;
        d.x += d.drift;
        if (d.y > canvas.height + 6 || d.x < -8 || d.x > canvas.width + 8) {
          Object.assign(d, makeYDot(canvas, true));
        }
      });
      requestAnimationFrame(drawYellow);
    }
    drawYellow();
  }

  /* ── Action button toggle (rocket → checkmark) ── */
  const actionBtnState = [false, false];

  function toggleActionBtn(index) {
    const btn   = document.getElementById('actionBtn' + index);
    const label = document.getElementById('actionBtnLabel' + index);
    if (!btn) return;

    actionBtnState[index] = !actionBtnState[index];

    if (actionBtnState[index]) {
      btn.classList.add('done');
      label.textContent = 'Đã Bật';
    } else {
      btn.classList.remove('done');
      label.textContent = 'Kích Hoạt';
    }
  }

  /* ── Feature panel switch toggle ── */
  function toggleFeat(index, checkbox) {
    const item = document.getElementById('feat-' + index);
    const tag  = document.getElementById('feat-tag-' + index);
    const led  = document.getElementById('coderLed');

    if (checkbox.checked) {
      item.classList.add('feat-on');
      tag.textContent = 'BẬT';
      coderActiveCount++;
      led.classList.add('active');
      pushFeatureLines(index, true);
    } else {
      item.classList.remove('feat-on');
      tag.textContent = 'TẮT';
      coderActiveCount = Math.max(0, coderActiveCount - 1);
      pushFeatureLines(index, false);
      if (coderActiveCount === 0) {
        led.classList.remove('active');
      }
    }
  }

  /* ════════════════════════════════════
     GAME PICKER LOGIC
  ════════════════════════════════════ */
  const GP_GAMES = [
    {
      name: 'Free Fire MAX',
      desc: 'Phiên bản đồ họa cao cấp nhất',
      version: 'v2.104.1',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzmHWwLgfeON7QGc4SXIJyDX9-GOPPqOlJVw&s',
      badge: 'MAX ULTRA'
    },
    {
      name: 'Free Fire',
      desc: 'Phiên bản chuẩn phổ biến nhất',
      version: 'v1.104.1',
      img: 'https://yt3.ggpht.com/TzJtq9aNxISDxweM00n29oyf1BNQygKmVk5wFoHpTr0_wSc7zN77UZvtckVqu5TQLU1X_juIF5Hc_oU=s1024-c-fcrop64=1,007b0000ff84ffff-nd-v1',
      badge: 'STANDARD'
    }
  ];

  let gpModalOpen  = false;
  let gpCanvasAnim = null;

  function openGameModal() {
    const overlay = document.getElementById('gpModalOverlay');
    overlay.classList.add('open');
    gpModalOpen = true;
    startLightningCanvas();
  }

  function closeGameModal() {
    const overlay = document.getElementById('gpModalOverlay');
    overlay.classList.remove('open');
    gpModalOpen = false;
  }

  function handleModalOverlayClick(e) {
    if (e.target === document.getElementById('gpModalOverlay')) {
      closeGameModal();
    }
  }

  function selectGame(idx) {
    const game = GP_GAMES[idx];
    if (!game) return;

    /* Update circle button */
    const circleBtn = document.getElementById('gpCircleBtn');
    const selImg    = document.getElementById('gpSelectedImg');
    circleBtn.classList.add('selected');
    selImg.src = game.img;
    selImg.alt = game.name;

    /* Update label */
    document.getElementById('gpLabel').textContent = game.name;

    /* Show info bar */
    document.getElementById('gpInfoImg').src        = game.img;
    document.getElementById('gpInfoImg').alt        = game.name;
    document.getElementById('gpInfoName').textContent    = game.name;
    document.getElementById('gpInfoStatus').textContent  = 'Đang Hoạt Động';
    document.getElementById('gpInfoVersion').textContent = game.version;
    document.getElementById('gpInfoBar').classList.add('visible');

    /* Close modal */
    closeGameModal();

    /* Auto open game using intent (Android) or URI (iOS) */
    var userAgent = navigator.userAgent || navigator.vendor || window.opera;
    if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
        // iOS App Store links (fallback if app URI fails)
        if (idx === 0) {
            window.location.href = "freefiremax://";
            setTimeout(function() { window.location.href = "https://apps.apple.com/app/id1480516829"; }, 1000);
        } else {
            window.location.href = "freefire://";
            setTimeout(function() { window.location.href = "https://apps.apple.com/app/id1300146617"; }, 1000);
        }
    } else {
        // Android intents
        if (idx === 0) {
            window.location.href = "intent://#Intent;package=com.dts.freefiremax;scheme=launcher;end;";
        } else {
            window.location.href = "intent://#Intent;package=com.dts.freefireth;scheme=launcher;end;";
        }
    }
  }

  /* ── Lightning + purple dots canvas ── */
  function startLightningCanvas() {
    const canvas = document.getElementById('gpModalCanvas');
    if (!canvas) return;
    const modal = canvas.parentElement;
    const ctx   = canvas.getContext('2d');

    canvas.width  = modal.offsetWidth;
    canvas.height = modal.offsetHeight;

    const W = canvas.width;
    const H = canvas.height;

    /* Purple falling dots */
    const PDOTS = 45;
    const pdots = Array.from({ length: PDOTS }, () => ({
      x:     Math.random() * W,
      y:     Math.random() * H,
      r:     Math.random() * 1.5 + 0.4,
      speed: Math.random() * 0.7 + 0.2,
      alpha: Math.random() * 0.45 + 0.06,
      drift: (Math.random() - 0.5) * 0.18
    }));

    /* Lightning bolts */
    let lightningTimer = 0;
    let activeBolts   = [];

    function makeBolt() {
      const x  = Math.random() * W;
      const segs = Math.floor(Math.random() * 5) + 4;
      const pts  = [{ x, y: 0 }];
      for (let i = 1; i <= segs; i++) {
        pts.push({
          x: pts[i-1].x + (Math.random() - 0.5) * 60,
          y: (H / segs) * i
        });
      }
      return { pts, life: 12, alpha: 0.7 + Math.random() * 0.3 };
    }

    let lastTime = 0;
    function draw(ts) {
      if (!gpModalOpen) return;
      const dt = ts - lastTime;
      lastTime = ts;

      ctx.clearRect(0, 0, W, H);

      /* Draw purple dots */
      pdots.forEach(d => {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(167,139,250,${d.alpha})`;
        ctx.fill();
        d.y += d.speed;
        d.x += d.drift;
        if (d.y > H + 6 || d.x < -6 || d.x > W + 6) {
          d.y = -4;
          d.x = Math.random() * W;
        }
      });

      /* Lightning */
      lightningTimer -= dt;
      if (lightningTimer <= 0) {
        activeBolts.push(makeBolt());
        if (Math.random() < 0.35) activeBolts.push(makeBolt());
        lightningTimer = 900 + Math.random() * 1200;
      }
      activeBolts = activeBolts.filter(b => b.life > 0);
      activeBolts.forEach(b => {
        ctx.save();
        ctx.globalAlpha = (b.life / 12) * b.alpha * 0.65;
        ctx.strokeStyle = `rgba(167,139,250,${ctx.globalAlpha})`;
        ctx.shadowColor = 'rgba(167,139,250,0.8)';
        ctx.shadowBlur  = 6;
        ctx.lineWidth   = 1;
        ctx.beginPath();
        ctx.moveTo(b.pts[0].x, b.pts[0].y);
        b.pts.slice(1).forEach(p => ctx.lineTo(p.x, p.y));
        ctx.stroke();
        ctx.restore();
        b.life--;
      });

      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ════════════════════════════════════
     RED FUNCTION BOX — Radio + Top Modal
  ════════════════════════════════════ */
  const funcRadioState = [false, false, false, false];

  function toggleFuncRadio(index) {
    funcRadioState.forEach((on, i) => {
      if (i !== index && on) {
        funcRadioState[i] = false;
        document.getElementById('fRadio' + i).classList.remove('active');
      }
    });

    funcRadioState[index] = !funcRadioState[index];
    const row = document.getElementById('fRadio' + index);

    if (funcRadioState[index]) {
      row.classList.add('active');
      openFuncTopModal(index);
    } else {
      row.classList.remove('active');
    }
  }

  const FUNC_NAMES = ['Aimbot Precision', 'Anti-Recoil Pro', 'Speed Hack X2', 'Wall-Hack ESP'];

  function openFuncTopModal(index) {
    const overlay  = document.getElementById('funcTopModalOverlay');
    const gear     = document.getElementById('ftmGear');
    const check    = document.getElementById('ftmCheck');
    const label    = document.getElementById('ftmLabel');
    const sub      = document.getElementById('ftmSub');
    const barFill  = document.getElementById('ftmBarFill');

    /* Reset state */
    gear.classList.remove('hide');
    check.classList.remove('show');
    barFill.style.transition = 'none';
    barFill.style.width = '0%';
    label.textContent = 'Đang kích hoạt module…';
    sub.textContent   = FUNC_NAMES[index] + ' — initializing…';

    overlay.classList.add('open');

    /* Kick off progress bar */
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        barFill.style.transition = 'width 1.5s cubic-bezier(0.4,0,0.2,1)';
        barFill.style.width = '100%';
      });
    });

    /* Switch to checkmark after 1.55s */
    setTimeout(() => {
      gear.classList.add('hide');
      check.classList.add('show');
      label.textContent = 'Kích hoạt thành công!';
      sub.textContent   = FUNC_NAMES[index] + ' — đang chạy';
    }, 1550);

    /* Auto-close after 2.7s */
    setTimeout(() => overlay.classList.remove('open'), 2700);
  }

  /* ════════════════════════════════════
     INJECT ULTRA PLUS v1
  ════════════════════════════════════ */
  const GUNS = [
    { name: 'MP40',   color: '#42a5f5' },
    { name: 'UMP',    color: '#66bb6a' },
    { name: 'SCAR',   color: '#ffa726' },
    { name: 'AK47',   color: '#ef5350' },
    { name: 'P90',    color: '#ab47bc' },
    { name: 'M1887',  color: '#26c6da' },
    { name: 'M1014',  color: '#ffee58' }
  ];

  let injectActive = false;
  const injectTimers = [];

  /* Build gun grid once */
  (function buildGunGrid() {
    const grid = document.getElementById('injectGuns');
    if (!grid) return;
    GUNS.forEach((g, i) => {
      const slot = document.createElement('div');
      slot.className = 'gun-slot';
      slot.id = 'gunSlot' + i;
      slot.innerHTML = `
        <div class="gun-icon-wrap" id="gunWrap${i}">
          <svg width="44" height="30" viewBox="0 0 44 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="9" width="22" height="9" rx="2.5" fill="${g.color}" opacity="0.85"/>
            <rect x="26" y="11" width="16" height="5" rx="1.5" fill="${g.color}"/>
            <path d="M10 18 L9 27 Q9 28.5 10.5 28.5 L15.5 28.5 Q17 28.5 17 27 L16 18 Z" fill="${g.color}" opacity="0.75"/>
            <path d="M10 18 Q13.5 22.5 16 18" stroke="${g.color}" stroke-width="1" fill="none" opacity="0.55"/>
            <rect x="15" y="6.5" width="5" height="3" rx="1" fill="${g.color}" opacity="0.45"/>
            <rect x="0" y="12" width="5" height="5" rx="1.5" fill="${g.color}" opacity="0.5"/>
          </svg>
        </div>
        <div class="gun-name-label">${g.name}</div>`;
      grid.appendChild(slot);
    });
  })();

  function toggleInject() {
    injectActive = !injectActive;
    const box = document.getElementById('injectBox');

    if (injectActive) {
      box.classList.add('active');
      startInjectProcess();
    } else {
      box.classList.remove('active');
      stopInjectProcess();
    }
  }

  function startInjectProcess() {
    /* Reset all guns */
    GUNS.forEach((_, i) => {
      const slot = document.getElementById('gunSlot' + i);
      if (slot) slot.classList.remove('loaded');
    });
    document.getElementById('injectSuccess').classList.remove('visible');
    const spinLabel = document.getElementById('injectSpinLabel');
    const spinSvg   = document.getElementById('injectSpinSvg');
    spinLabel.textContent = 'Đang khởi tạo inject…';
    spinLabel.classList.remove('done');
    spinSvg.classList.remove('paused');

    /* Interval between gun appearances: 20s / (7 guns + lead time) */
    const interval = 2500; /* ~2.5s per gun = 17.5s total + 2.5s for success = 20s */

    GUNS.forEach((gun, i) => {
      const t = setTimeout(() => {
        if (!injectActive) return;
        const slot = document.getElementById('gunSlot' + i);
        if (slot) slot.classList.add('loaded');
        spinLabel.textContent = `Injecting: ${gun.name} ✓`;
      }, interval * (i + 1));
      injectTimers.push(t);
    });

    /* Final success at 20s */
    const done = setTimeout(() => {
      if (!injectActive) return;
      spinLabel.textContent = 'Inject hoàn tất!';
      spinLabel.classList.add('done');
      spinSvg.classList.add('paused');
      document.getElementById('injectSuccess').classList.add('visible');
    }, interval * GUNS.length + 2500);
    injectTimers.push(done);
  }

  function stopInjectProcess() {
    injectTimers.forEach(clearTimeout);
    injectTimers.length = 0;
    GUNS.forEach((_, i) => {
      const slot = document.getElementById('gunSlot' + i);
      if (slot) slot.classList.remove('loaded');
    });
    document.getElementById('injectSuccess').classList.remove('visible');
    const spinLabel = document.getElementById('injectSpinLabel');
    spinLabel.textContent = 'Đang khởi tạo inject…';
    spinLabel.classList.remove('done');
    document.getElementById('injectSpinSvg').classList.remove('paused');
  }

  // ── Free Key Link ──
  (function() {
    var freeKeyRef = _db.ref('settings/freeKeyLink');
    freeKeyRef.on('value', function(snap) {
      var link = snap.val() || '';
      var input = document.getElementById('freeKeyLinkInput');
      if (input) {
        input.value = link;
        input.placeholder = link ? '' : 'Chưa có link';
      }
    });
  })();

  function copyFreeKeyLink() {
    var input = document.getElementById('freeKeyLinkInput');
    var btn = document.getElementById('freeKeyCopyBtn');
    if (!input || !input.value) return;
    navigator.clipboard.writeText(input.value).then(function() {
      btn.classList.add('copied');
      var icon = document.getElementById('freeKeyCopyIcon');
      if (icon) {
        icon.innerHTML = '<polyline points="20 6 9 17 4 12" stroke="#00e6b4" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
        icon.setAttribute('viewBox', '0 0 24 24');
        setTimeout(function() {
          icon.innerHTML = '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>';
          btn.classList.remove('copied');
        }, 2000);
      }
    }).catch(function() {
      input.select();
      document.execCommand('copy');
    });
  }

// ==========================================
// LOGOUT FUNCTION
// ==========================================
function logoutApp() {
  // Clear stored key
  localStorage.removeItem('_pl_saved_key');
  
  // Reset UI
  document.getElementById('keyInput').value = '';
  document.getElementById('keyInput').classList.remove('valid');
  keyValidated = false;
  
  // Update status UI
  document.getElementById('keyBtnText').textContent = 'Kích Hoạt & Đăng Nhập';
  setStatus('idle', 'fa-solid fa-key', 'Chưa nhập key', 'Vui lòng lấy key và dán vào ô bên trên để tiếp tục.');
  
  // Hide logout button, show spacer
  document.getElementById('headerLogout').style.display = 'none';
  document.getElementById('headerSpacer').style.display = 'block';
  
  // Go back to login tab
  showTab('login');
}


// ==========================================
// UNLOCK VIP SECTION FUNCTION
// ==========================================
window.unlockVipSection = function() {
  const val = document.getElementById('vipSectionKey').value.trim();
  const msg = document.getElementById('vipSectionMsg');
  
  if (!val) {
    msg.style.display = 'block';
    msg.textContent = 'Vui lòng nhập Key VIP!';
    return;
  }
  
  // Validate
  let isValidVip = false;
  if (val.toLowerCase() === 'sonvip') {
    isValidVip = true;
  } else {
    if (typeof validateVipKey === 'function') {
       const res = validateVipKey(val);
       if (res === true) isValidVip = true;
    }
  }
  
  if (isValidVip) {
    // Success
    window.isVipUser = true;
    const overlay = document.querySelector('.vip-overlay');
    if (overlay) overlay.remove();
    
    // Enable inputs
    const redBox = document.querySelector('.func-red-box');
    if (redBox) {
      const inputs = redBox.querySelectorAll('input, button, .func-radio-row');
      inputs.forEach(el => el.style.pointerEvents = 'auto');
    }
  } else {
    // Fail
    msg.style.display = 'block';
    msg.textContent = 'Key không hợp lệ hoặc không phải VIP!';
  }
};
