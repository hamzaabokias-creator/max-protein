/* Max Protein — ui.js : الهيكل المشترك (هيدر، فوتر، بحث، تبويب سفلي) + كرت المنتج */
(function () {
  'use strict';
  var BZ = window.BZ, esc = BZ.esc, C = window.CFG || {};

  /* ---------- أيقونات SVG ---------- */
  var P = {
    jar: '<path d="M7 3h10v4H7zM5 9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM5 12h14M5 17h14"/>',
    bell: '<path d="M7 6v12M4 8v8M17 6v12M20 8v8M7 12h10"/>',
    shirt: '<path d="M8 3L3 7l2 4 2-1v11h10V10l2 1 2-4-5-4a4 4 0 0 1-8 0z"/>',
    glove: '<path d="M7 21v-5l-3-5 2-1 2 3V4h2v7V3h2v8V4h2v7V6h2v10l-2 5z"/>',
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    shop: '<path d="M4 7h16l-1.5 12.5a1 1 0 0 1-1 .9H6.5a1 1 0 0 1-1-.9L4 7z"/><path d="M8 7V6a4 4 0 0 1 8 0v1"/>',
    tag: '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.3"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 19V5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    heart: '<path d="M12 20s-7.5-4.6-9.3-9.2C1.4 7.3 3.6 4 7 4c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.400 0 5.600 3.300 4.300 6.800C19.500 15.400 12 20 12 20z"/>',
    bag: '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/>',
    cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 11.500a1 1 0 0 0 1 .8h8.600a1 1 0 0 0 1-.8L20 7H6"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    more: '<circle cx="5" cy="12" r="1.400"/><circle cx="12" cy="12" r="1.400"/><circle cx="19" cy="12" r="1.400"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/>',
    moon: '<path d="M21 13.500A9 9 0 1 1 10.500 3a7 7 0 0 0 10.500 10.500z"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
    star: '<path d="M12 3l2.800 5.800 6.200.9-4.500 4.400 1.100 6.200L12 17.300 6.400 20.300l1.100-6.200L3 9.700l6.200-.9L12 3z"/>',
    truck: '<path d="M2 6h11v10H2zM13 10h4l3 3v3h-7z"/><circle cx="6.500" cy="17.500" r="1.800"/><circle cx="16.500" cy="17.500" r="1.800"/>',
    shield: '<path d="M12 3l8 3v6c0 4.500-3.400 8-8 9-4.600-1-8-4.500-8-9V6l8-3z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v8h14v-8M12 8s-1-4-4-4a2 2 0 0 0 0 4h4zm0 0s1-4 4-4a2 2 0 0 1 0 4h-4z"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4v5h5M4 13a8 8 0 0 0 14.500 3.500L20 15M20 20v-5h-5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    pin: '<path d="M12 21s7-6.200 7-12a7 7 0 0 0-14 0c0 5.800 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    share: '<circle cx="6" cy="12" r="2.500"/><circle cx="18" cy="6" r="2.500"/><circle cx="18" cy="18" r="2.500"/><path d="M8.300 10.800l7.400-3.600M8.300 13.200l7.400 3.600"/>',
    drop: '<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"/>',
    sparkle: '<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800L12 3zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8L19 16z"/>',
    lotion: '<rect x="8" y="9" width="8" height="12" rx="2"/><path d="M10 9V6h4v3M9 4h5"/>',
    skin: '<path d="M12 3c3 3 6 5.500 6 10a6 6 0 0 1-12 0c0-4.500 3-7 6-10z"/><path d="M9.500 14a2.500 2.500 0 0 0 2.500 2.500"/>',
    perfume: '<rect x="6" y="10" width="12" height="11" rx="3"/><path d="M10 10V7h4v3M9 4h6v3H9zM12 13.500l.8 1.700 1.700.8-1.700.8-.8 1.700-.8-1.700-1.700-.8 1.700-.8.8-1.700z"/>',
    splash: '<path d="M9 21h6V11H9zM10 11V8h4v3M8 8h8V5H8z"/><path d="M18 7l2-1M18 10l3 0M18 4l2-2"/>',
    wa: '<path d="M20 12a8 8 0 0 1-11.800 7L4 20l1.100-4A8 8 0 1 1 20 12z"/><path d="M9 9c0 3 3 6 6 6l1-1.500-2-1-1 .8c-1-.5-2-1.500-2.500-2.500l.8-1-1-2L9 9z"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r=".8"/>',
    fb: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
    tt: '<path d="M14 3v11.500a3.500 3.500 0 1 1-3.500-3.500M14 3c.3 2.500 2 4 4.500 4.200"/>',
    filter: '<path d="M4 5h16l-6 7v6l-4 2v-8L4 5z"/>',
    arrow: '<path d="M19 12H5M11 6l-6 6 6 6"/>'
  };
  BZ.icon = function (n, cls) {
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || P.sparkle) + '</svg>';
  };
  var I = BZ.icon;
  BZ.catIcon = function (id) { return { supplements: 'jar', gear: 'bell', clothing: 'shirt', accessories: 'glove' }[id] || 'bell'; };
  BZ.stars = function (avg, n) {
    var h = '<span class="stars" title="' + esc(avg) + '">';
    for (var i = 1; i <= 5; i++) h += '<svg class="ic" viewBox="0 0 24 24" style="fill:' + (i <= Math.round(avg) ? 'currentColor' : 'none') + '">' + P.star + '</svg>';
    return h + (n != null ? ' <span class="num" style="color:var(--muted)">(' + n + ')</span>' : '') + '</span>';
  };

  /* قنينة افتراضية لما ما يكون في صورة */
  var tints = ['#c9a7e6', '#9fc7ea', '#f0b5c9', '#e8c8a8'];
  BZ.bottle = function () { return '<svg viewBox="0 0 120 160" aria-hidden="true"><rect x="30" y="12" width="60" height="22" rx="5" fill="#d0101c"/><rect x="18" y="32" width="84" height="118" rx="16" fill="#151517"/><rect x="18" y="66" width="84" height="50" fill="#d0101c"/><text x="60" y="88" text-anchor="middle" font-size="17" font-weight="900" fill="#fff">MAX</text><text x="60" y="106" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">PROTEIN</text></svg>'; };
  BZ.thumb = function (p, w) {
    var u = BZ.opt(BZ.img(p), w || 600);
    return u ? '<img src="' + esc(u) + '" alt="' + esc(p.name_ar) + '" loading="lazy">' : BZ.bottle(p.id);
  };

  /* ---------- إشعار ---------- */
  var tt;
  BZ.toast = function (msg) {
    var t = BZ.$('#toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show'); clearTimeout(tt);
    tt = setTimeout(function () { t.classList.remove('show'); }, 2200);
  };

  /* ---------- كرت المنتج ---------- */
  BZ.card = function (p) {
    var fav = BZ.favs.has(p.id);
    var tags = '';
    if (!p.inStock) tags += '<span class="tag out">نفدت الكمية</span>';
    else if (p.onSale) tags += '<span class="tag sale">خصم ' + p.salePct + '%</span>';
    if (p.is_new) tags += '<span class="tag">جديد</span>';
    var multi = p.variants.length > 1;
    return '<article class="pcard">' +
      '<button class="pcard__fav' + (fav ? ' on' : '') + '" data-fav="' + p.id + '" aria-label="المفضلة">' + I('heart') + '</button>' +
      '<div class="tags">' + tags + '</div>' +
      '<a href="product.html?id=' + p.id + '" class="pcard__img tint-' + (p.id % 4) + '">' + BZ.thumb(p) + '</a>' +
      '<div class="pcard__body">' +
        (p.brand ? '<div class="pcard__brand">' + esc(p.brand.name) + '</div>' : '') +
        '<a href="product.html?id=' + p.id + '" class="pcard__name">' + esc(p.name_ar) + '</a>' +
        '<div class="pcard__meta">' + esc(p.category ? p.category.name_ar : '') + (p.variants.length ? ' · ' + p.variants.map(function (v) { return esc(v.label); }).join(' / ') : '') + '</div>' +
        (p.rating ? '<div>' + BZ.stars(p.rating.avg, p.rating.n) + '</div>' : '') +
        '<div class="pcard__price">' + (multi ? '<small class="num" style="color:var(--muted);font-size:12px">من</small>' : '') + BZ.usd(p.minPrice) + (p.minOld ? '<span class="price old num">$' + BZ.num(p.minOld) + '</span>' : '') + '</div>' +
      '</div>' +
      (p.inStock ? '<a class="btn btn-primary btn-sm pcard__add" href="product.html?id=' + p.id + '">' + (multi ? 'اختر الحجم' : 'أضف للسلة') + '</a>' : '<span class="btn btn-ghost btn-sm pcard__add" aria-disabled="true">غير متوفر</span>') +
    '</article>';
  };
  BZ.bindCards = function (root) {
    BZ.$$('[data-fav]', root || document).forEach(function (b) {
      b.onclick = function (e) {
        e.preventDefault();
        var on = BZ.favs.toggle(Number(b.dataset.fav));
        BZ.$$('[data-fav="' + b.dataset.fav + '"]').forEach(function (x) { x.classList.toggle('on', on); });
        BZ.toast(on ? 'أُضيف للمفضلة' : 'أُزيل من المفضلة');
      };
    });
  };
  BZ.skeletons = function (n) { var h = ''; for (var i = 0; i < n; i++) h += '<div class="skeleton"></div>'; return '<div class="grid">' + h + '</div>'; };

  /* ---------- الهيكل ---------- */
  var cur = document.body.getAttribute('data-page');
  var NAV = [['index','index.html','الرئيسية','home'],['shop','shop.html','منتجاتنا','shop'],['best','best.html','الأكثر طلباً','star'],['offers','offers.html','العروض','tag'],['contact','contact.html','تواصل معنا','phone']];
  function isCur(n) { return cur === n[0]; }
  function logo(h) {
    return '<a href="index.html" class="header__logo" aria-label="' + esc(C.brand || 'Max Protein') + '"><img class="logo-light" src="' + esc(BZ.safeUrl(C.logoLight) || 'images/logo-light.png') + '" alt="' + esc(C.brand || 'Max Protein') + '" style="height:' + h + 'px"><img class="logo-dark" src="' + esc(BZ.safeUrl(C.logoDark) || 'images/logo-dark.png') + '" alt="" style="height:' + h + 'px"></a>';
  }
  function badge(id) { return '<span class="dot-badge num" id="' + id + '" hidden></span>'; }

  function shell() {
    var app = BZ.$('#app');
    var pre = '';
    if (C.announcementOn && C.announcement) pre += '<div class="announce">' + esc(C.announcement) + '</div>';
    pre += '<header class="header"><div class="container header__row">' +
      '<button class="icon-btn header__menu" id="open-menu" aria-label="القائمة">' + I('menu') + '</button>' +
      logo(54) +
      '<nav class="nav" aria-label="القائمة الرئيسية">' + NAV.map(function (n) { return '<a href="' + n[1] + '"' + (isCur(n) ? ' class="is-current"' : '') + '>' + n[2] + '</a>'; }).join('') + '</nav>' +
      '<div class="header__tools">' +
        '<button class="icon-btn" id="open-search" aria-label="بحث">' + I('search') + '</button>' +
        '<button class="icon-btn" id="theme-btn" aria-label="تبديل الوضع"></button>' +
        '<a class="icon-btn" href="favorites.html" aria-label="المفضلة">' + I('heart') + badge('b-fav') + '</a>' +
        '<a class="icon-btn" href="cart.html" aria-label="السلة">' + I('cart') + badge('b-cart') + '</a>' +
      '</div></div></header>';
    var main = '<div id="view"></div>';
    var f = C.features, wa = BZ.digits(C.whatsappNumber);
    var foot = '<footer class="footer"><div class="container"><div class="footer__grid">' +
      '<div>' + '<img class="logo-light" src="' + esc(BZ.safeUrl(C.logoLight) || 'images/logo-light.png') + '" alt="" style="height:70px"><img class="logo-dark" src="' + esc(BZ.safeUrl(C.logoDark) || 'images/logo-dark.png') + '" alt="" style="height:70px">' +
        '<p class="about">' + esc(C.tagline || '') + '</p>' +
        '<div class="social">' +
          (C.instagramUrl ? '<a href="' + esc(BZ.safeUrl(C.instagramUrl)) + '" target="_blank" rel="noopener" aria-label="انستغرام">' + I('ig') + '</a>' : '') +
          (C.facebookUrl ? '<a href="' + esc(BZ.safeUrl(C.facebookUrl)) + '" target="_blank" rel="noopener" aria-label="فيسبوك">' + I('fb') + '</a>' : '') +
          (C.tiktokUrl ? '<a href="' + esc(BZ.safeUrl(C.tiktokUrl)) + '" target="_blank" rel="noopener" aria-label="تيك توك">' + I('tt') + '</a>' : '') +
          (wa ? '<a href="https://wa.me/' + wa + '" target="_blank" rel="noopener" aria-label="واتساب">' + I('wa') + '</a>' : '') +
        '</div></div>' +
      '<div><h4>تسوّق</h4><a class="fl" href="shop.html">كل المنتجات</a><a class="fl" href="offers.html">العروض</a><a class="fl" href="favorites.html">المفضلة</a></div>' +
      '<div><h4>تواصل معنا</h4>' +
        (C.phone ? '<a class="fl num" href="tel:' + esc(BZ.digits(C.phone)) + '" style="direction:ltr;text-align:start">' + esc(C.phone) + '</a>' : '') +
        (C.email ? '<a class="fl" href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a>' : '') +
        (C.address ? '<span class="fl">' + esc(C.address) + '</span>' : '') +
        (C.hours ? '<span class="fl">' + esc(C.hours) + '</span>' : '') +
      '</div></div>' +
      '<div class="copy">© ' + new Date().getFullYear() + ' ' + esc(C.brand || 'Max Protein') + ' — جميع الحقوق محفوظة</div></div></footer>';
    var tab = '<nav class="tabbar" aria-label="التنقل">' +
      tabLink('index.html', 'home', 'الرئيسية', cur === 'index') +
      tabLink('shop.html', 'shop', 'منتجاتنا', cur === 'shop') +
      tabLink('cart.html', 'cart', 'السلة', cur === 'cart', 'bt-cart') +
      tabLink('favorites.html', 'heart', 'المفضلة', cur === 'favorites', 'bt-fav') +
      '<a href="#" id="tab-more">' + I('more') + '<span>المزيد</span></a></nav>';
    var overlays = '<div class="overlay" id="ov"></div>' +
      '<aside class="drawer" id="drawer" aria-label="القائمة">' +
        '<div style="display:flex;justify-content:space-between;align-items:center">' + logo(48) + '<button class="icon-btn" id="close-menu" aria-label="إغلاق">' + I('close') + '</button></div>' +
        NAV.map(function (n) { return '<a class="dl' + (isCur(n) ? ' is-current' : '') + '" href="' + n[1] + '">' + I(n[3]) + n[2] + '</a>'; }).join('') +
        '<h4>المظهر</h4><button class="dl btn-ghost" id="theme-btn2" style="border:none;background:none;width:100%;text-align:start"></button>' +
      '</aside>' +
      '<div class="search-panel" id="sp"><div class="container">' +
        '<div class="search-box">' + I('search') + '<input id="q" type="search" placeholder="ابحث عن منتج…" autocomplete="off"><button class="icon-btn" id="close-search" aria-label="إغلاق">' + I('close') + '</button></div>' +
        '<div class="search-results" id="sres"></div></div></div>' +
      (wa ? '<a class="wa-float" href="https://wa.me/' + wa + '" target="_blank" rel="noopener" aria-label="واتساب">' + I('wa') + '</a>' : '');
    app.innerHTML = pre + '<main class="container" id="main" style="min-height:60vh">' + main + '</main>' + foot + tab + overlays;
    BZ.view = BZ.$('#view');
    wire();
  }
  function tabLink(href, ic, label, on, bid) {
    return '<a href="' + href + '"' + (on ? ' class="is-current"' : '') + '>' + I(ic) + '<span>' + label + '</span>' + (bid ? badge(bid) : '') + '</a>';
  }
  function themeBtns() {
    var dark = BZ.theme.get() === 'dark';
    var a = BZ.$('#theme-btn'), b = BZ.$('#theme-btn2');
    if (a) { a.innerHTML = I(dark ? 'sun' : 'moon'); a.setAttribute('aria-label', dark ? 'الوضع النهاري' : 'الوضع الليلي'); }
    if (b) b.innerHTML = I(dark ? 'sun' : 'moon') + (dark ? 'الوضع النهاري' : 'الوضع الليلي');
  }
  function badges() {
    var c = BZ.cart.count(), f = BZ.favs.all().length;
    [['b-cart', c], ['bt-cart', c], ['b-fav', f], ['bt-fav', f]].forEach(function (x) {
      var e = BZ.$('#' + x[0]); if (!e) return; e.hidden = !x[1]; e.textContent = x[1];
    });
  }
  function wire() {
    themeBtns(); badges(); BZ.onChange(badges);
    function tog() { BZ.theme.toggle(); themeBtns(); }
    BZ.$('#theme-btn').onclick = tog; BZ.$('#theme-btn2').onclick = tog;
    var dr = BZ.$('#drawer'), ov = BZ.$('#ov'), sp = BZ.$('#sp');
    function closeAll() { dr.classList.remove('open'); sp.classList.remove('open'); ov.classList.remove('open'); }
    function openMenu(e) { if (e) e.preventDefault(); dr.classList.add('open'); ov.classList.add('open'); }
    BZ.$('#open-menu').onclick = openMenu; BZ.$('#tab-more').onclick = openMenu;
    BZ.$('#close-menu').onclick = closeAll; ov.onclick = closeAll; BZ.$('#close-search').onclick = closeAll;
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });
    BZ.$('#open-search').onclick = function () { sp.classList.add('open'); ov.classList.add('open'); setTimeout(function () { BZ.$('#q').focus(); }, 250); };
    var all = null;
    BZ.$('#q').oninput = BZ.debounce(async function () {
      var q = this.value.trim().toLowerCase(), box = BZ.$('#sres');
      if (q.length < 2) { box.innerHTML = ''; return; }
      if (!all) { try { all = await BZ.products.list('active=eq.true'); } catch (e) { all = []; } }
      var r = all.filter(function (p) { return (p.name_ar + ' ' + p.name + ' ' + (p.brand ? p.brand.name : '')).toLowerCase().indexOf(q) > -1; }).slice(0, 8);
      box.innerHTML = r.length ? r.map(function (p) {
        return '<a class="sr-item" href="product.html?id=' + p.id + '"><span class="thumb tint-' + (p.id % 4) + '">' + BZ.thumb(p, 160) + '</span><span><b>' + esc(p.name_ar) + '</b><br><small style="color:var(--muted)">' + esc(p.brand ? p.brand.name : '') + ' · من ' + BZ.usdText(p.minPrice) + '</small></span></a>';
      }).join('') : '<p class="empty" style="padding:20px">ما لقينا نتائج</p>';
    }, 250);
  }

  if (/^#[0-9a-f]{6}$/i.test(C.color || '')) {
    var st = document.createElement('style');
    st.textContent = ':root,:root[data-theme="dark"]{--primary:' + C.color + ';--primary-strong:' + C.color + '}';
    document.head.appendChild(st);
  }
  shell();
  document.title = (document.title && document.title.indexOf('—') > -1 ? document.title : (C.brand || 'Max Protein')) ;
})();
