/*
  "Pasang di Layar Utama" guide for pc/ and lpb/ (owner, 2026-12-11). Opened with ?pasang=1 (the link in the WhatsApp
  message / QR card), outside the Home Screen app. The page has already set its address back to the plain pc/ or lpb/,
  so the icon saved from here opens Input PC / LPB itself, never this guide again.
   - Android, Chrome: the "Pasang" button when Chrome offers it (beforeinstallprompt), else the menu steps.
   - Android, inside WhatsApp / Instagram / another app: one tap opens this link in Chrome (intent:).
   - iPhone, Safari: the Share steps. Any other iPhone browser: one tap opens it in Safari (x-safari-https://, iOS 17+).
   - Computer: says to open the link on the phone.
  window.gmsPasang({ name: 'Input PC', link: <the address the page was opened with>, open: <function that starts the app> })
*/
(function () {
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; show('android-install'); });
  window.addEventListener('appinstalled', function () { show('done'); });

  var ua = navigator.userAgent;
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = /Android/.test(ua);
  var iosOther = ios && (/CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|DuckDuckGo|YaBrowser|GSA\/|FBAN|FBAV|Instagram|Line\/|MicroMessenger|Twitter|WhatsApp/.test(ua) || !/Safari\//.test(ua));
  var androidApp = android && (/; wv\)|FBAN|FBAV|Instagram|Line\/|WhatsApp|MicroMessenger|Twitter/.test(ua));

  var root, opts;
  function el(id) { return root.querySelector('[data-p="' + id + '"]'); }
  function show(id) {
    if (!root) return;
    if (id === 'android-install') { el('android-install').hidden = false; return; }
    if (id === 'done') { el('steps').hidden = true; el('done').hidden = false; }
  }

  window.gmsPasang = function (o) {
    opts = o;
    var name = o.name, link = o.link;
    var safari = 'x-safari-' + link;
    var chrome = 'intent://' + link.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(link) + ';end';
    var css = '' +
      '.gp{position:fixed;inset:0;overflow:auto;background:radial-gradient(520px 300px at 90% -6%,rgba(90,150,240,.42),transparent 62%),linear-gradient(165deg,#00408C 0%,#0A2552 100%);' +
      'font-family:Montserrat,"Segoe UI",Helvetica,Arial,sans-serif;color:#1d2433;padding:28px 18px;box-sizing:border-box;z-index:5}' +
      '.gp *{box-sizing:border-box}.gp-in{max-width:420px;margin:0 auto}' +
      '.gp-top{display:flex;align-items:center;gap:12px;color:#fff;margin-bottom:22px}.gp-top img{width:52px;height:52px;border-radius:14px}' +
      '.gp-top b{display:block;font-size:18px}.gp-top span{display:block;font-size:13px;opacity:.8;margin-top:2px}' +
      '.gp-card{background:#fff;border-radius:24px;padding:22px}.gp h1{font-size:21px;line-height:1.25;margin:0 0 6px;color:#00408C}' +
      '.gp p{font-size:15px;line-height:1.5;margin:8px 0;color:#454c5a}.gp ol{padding-left:22px;margin:12px 0 4px;font-size:15px;line-height:1.55;color:#2a3140}' +
      '.gp li{margin:8px 0}.gp li img{vertical-align:-3px}.gp-card b{color:#1d2433}' +
      '.gp-btn{display:block;width:100%;margin-top:14px;border:0;border-radius:999px;padding:14px 18px;font:inherit;font-weight:700;font-size:16px;' +
      'background:#00408C;color:#fff;text-align:center;text-decoration:none;cursor:pointer;min-height:48px}' +
      '.gp-btn.light{background:#fff;color:#00408C;border:1.5px solid #00408C}' +
      '.gp-btn:focus-visible{outline:3px solid #7fb0ff;outline-offset:2px}' +
      '.gp-note{background:#F3F6FA;border-radius:14px;padding:12px 14px;font-size:14px;margin-top:14px;color:#383838;line-height:1.5}' +
      '.gp-skip{display:block;text-align:center;color:#fff;margin-top:18px;font-size:15px;font-weight:600;background:none;border:0;width:100%;padding:12px;cursor:pointer;font-family:inherit}' +
      '.gp [hidden]{display:none!important}';
    var share = '<img src="../share-ios.png" width="18" height="18" alt="(kotak dengan panah ke atas)">';
    var body;
    if (ios && iosOther) {
      body = '<h1>Buka di Safari dulu</h1><p>Di iPhone, ikon <b>' + name + '</b> hanya bisa ditambahkan ke Layar Utama lewat <b>Safari</b>.</p>' +
        '<a class="gp-btn" href="' + safari + '">Buka di Safari</a>' +
        '<p class="gp-note">Tombol tidak bekerja? Salin link ini dan tempel di Safari:<br><b>' + link + '</b></p>';
    } else if (ios) {
      body = '<h1>Tambahkan ' + name + ' ke Layar Utama</h1><p>Tiga langkah, sekali saja:</p><ol>' +
        '<li>Ketuk tombol <b>Bagikan</b> ' + share + ' di Safari (di iOS terbaru: ketuk <b>⋯</b> dulu, lalu <b>Bagikan</b>).</li>' +
        '<li>Gulir ke bawah, pilih <b>Tambahkan ke Layar Utama</b>.</li>' +
        '<li>Ketuk <b>Tambah</b>. Ikon <b>' + name + '</b> muncul di Layar Utama.</li></ol>' +
        '<p class="gp-note">Buka <b>' + name + '</b> dari ikon itu, lalu masuk dengan username &amp; PIN dashboard.</p>';
    } else if (androidApp) {
      body = '<h1>Buka di Chrome dulu</h1><p>Halaman ini terbuka di dalam aplikasi lain. Ikon <b>' + name + '</b> bisa dipasang dari <b>Chrome</b>.</p>' +
        '<a class="gp-btn" href="' + chrome + '">Buka di Chrome</a>' +
        '<p class="gp-note">Atau ketuk <b>⋮</b> di pojok kanan atas, lalu <b>Buka di Chrome</b>.</p>';
    } else if (android) {
      body = '<h1>Pasang ' + name + ' di Layar Utama</h1>' +
        '<div data-p="android-install" hidden><p>Satu ketukan:</p><button type="button" class="gp-btn" data-p="install">Pasang ' + name + '</button>' +
        '<p style="margin-top:16px">Atau dengan menu Chrome:</p></div>' +
        '<ol><li>Ketuk <b>⋮</b> di pojok kanan atas Chrome.</li>' +
        '<li>Pilih <b>Tambahkan ke layar utama</b> (atau <b>Instal aplikasi</b>).</li>' +
        '<li>Ketuk <b>Instal</b> atau <b>Tambahkan</b>. Ikon <b>' + name + '</b> muncul di layar utama.</li></ol>' +
        '<p class="gp-note">Buka <b>' + name + '</b> dari ikon itu, lalu masuk dengan username &amp; PIN dashboard.</p>';
    } else {
      body = '<h1>Buka link ini di HP</h1><p>Ikon <b>' + name + '</b> dipasang di Layar Utama HP (Android atau iPhone). Kirim link ini ke HP Anda, lalu buka di sana:</p>' +
        '<p class="gp-note"><b>' + link + '</b></p>';
    }
    var box = document.createElement('div');
    box.className = 'gp';
    box.innerHTML = '<style>' + css + '</style><div class="gp-in">' +
      '<div class="gp-top"><img src="../icon-192.png" alt=""><div><b>' + name + '</b><span>GMS Jatim 1 Dashboard</span></div></div>' +
      '<div class="gp-card"><div data-p="steps">' + body + '</div>' +
      '<div data-p="done" hidden><h1>' + name + ' sudah terpasang</h1><p>Buka <b>' + name + '</b> dari ikon di layar utama, lalu masuk dengan username &amp; PIN dashboard.</p></div></div>' +
      '<button type="button" class="gp-skip" data-p="skip">Lewati, buka ' + name + ' sekarang</button></div>';
    document.body.appendChild(box);
    root = box;
    if (deferred) show('android-install');
    var inst = el('install');
    if (inst) inst.onclick = function () {
      if (!deferred) return;
      deferred.prompt();
      deferred.userChoice.then(function (c) { if (c && c.outcome === 'accepted') show('done'); deferred = null; el('android-install').hidden = true; });
    };
    el('skip').onclick = function () { box.remove(); root = null; opts.open(); };
  };
})();
