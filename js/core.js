/* Max Protein — core.js
   المكان الوحيد لبيانات الاتصال بـ Supabase. بعدها بيحمّل الإعدادات ثم ui.js ثم صفحة الـ data-page */
(function () {
  'use strict';
  var BZ = (window.BZ = {});

  /* ---------- أدوات عامة ---------- */
  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  BZ.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); };
  BZ.num = function (n) { n = Number(n) || 0; return (Math.round(n * 100) / 100).toString(); };
  BZ.usd = function (n) { return '<span class="price num">$' + BZ.num(n) + '</span>'; };
  BZ.usdText = function (n) { return '$' + BZ.num(n); };
  BZ.safeUrl = function (u) { u = String(u || ''); return /^(https?:\/\/|\/|[a-z0-9_\-./]+$)/i.test(u) ? u : ''; };
  BZ.qs = function (k) { return new URLSearchParams(location.search).get(k); };
  BZ.$ = function (s, r) { return (r || document).querySelector(s); };
  BZ.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  BZ.debounce = function (fn, ms) { var t; return function () { var a = arguments, c = this; clearTimeout(t); t = setTimeout(function () { fn.apply(c, a); }, ms); }; };
  BZ.digits = function (s) { return String(s || '').replace(/\D/g, ''); };

  /* ---------- البيانات من ملف data.json ---------- */
  var DB;
  BZ.get = async function (path) {
    DB = DB || fetch('data.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('data'); return r.json(); });
    var d = await DB, p = path.split('?'), q = new URLSearchParams(p[1]);
    var rows = JSON.parse(JSON.stringify(d[p[0]] || [])).filter(function (x) { return x.active !== false; });
    ['id', 'slug'].forEach(function (k) {
      var f = q.get(k); if (!f) return;
      var list = f.replace(/^(eq\.|in\.\()|\)$/g, '').split(',');
      rows = rows.filter(function (x) { return list.indexOf(String(x[k])) > -1; });
    });
    rows.sort(function (a, b) { return (a.sort || 0) - (b.sort || 0); });
    if (p[0] === 'products') rows.forEach(function (x) {
      x.brand = (d.brands || []).find(function (b) { return b.id === x.brand_id; }) || null;
      x.category = (d.categories || []).find(function (c) { return c.id === x.category_id; }) || null;
    });
    return rows;
  };

  /* ---------- التخزين المحلي ---------- */
  function jget(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function jset(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  BZ.store = { get: jget, set: jset };

  var listeners = [];
  BZ.onChange = function (fn) { listeners.push(fn); };
  function fire() { listeners.forEach(function (f) { try { f(); } catch (e) {} }); }

  BZ.cart = {
    all: function () { return jget('bz_cart', []); },
    save: function (c) { jset('bz_cart', c); fire(); },
    add: function (vid, pid, qty, note) {
      var c = this.all(), f = c.find(function (i) { return i.vid === vid; });
      if (f) f.qty = Math.min(50, f.qty + qty); else c.push({ vid: vid, pid: pid, qty: qty });
      if (note) c.find(function (i) { return i.vid === vid; }).note = note;
      this.save(c);
    },
    setQty: function (vid, q) {
      var c = this.all();
      c = c.map(function (i) { if (i.vid === vid) i.qty = Math.max(1, Math.min(50, q)); return i; });
      this.save(c);
    },
    remove: function (vid) { this.save(this.all().filter(function (i) { return i.vid !== vid; })); },
    clear: function () { this.save([]); },
    count: function () { return this.all().reduce(function (a, i) { return a + i.qty; }, 0); }
  };
  BZ.favs = {
    all: function () { return jget('bz_favs', []); },
    has: function (id) { return this.all().indexOf(id) > -1; },
    toggle: function (id) {
      var a = this.all(), i = a.indexOf(id);
      if (i > -1) a.splice(i, 1); else a.unshift(id);
      jset('bz_favs', a); fire(); return i === -1;
    }
  };
  BZ.recent = {
    all: function () { return jget('bz_recent', []); },
    add: function (id) { var a = this.all().filter(function (x) { return x !== id; }); a.unshift(id); jset('bz_recent', a.slice(0, 12)); }
  };

  /* ---------- الوضع الليلي/النهاري ---------- */
  BZ.theme = {
    get: function () { var t = null; try { t = localStorage.getItem('bz_theme'); } catch (e) {} return t || 'light'; },
    apply: function (t) { document.documentElement.setAttribute('data-theme', t); var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t === 'dark' ? '#0c0c0d' : '#ffffff'; },
    toggle: function () { var t = this.get() === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('bz_theme', t); } catch (e) {} this.apply(t); return t; }
  };
  BZ.theme.apply(BZ.theme.get());

  /* ---------- تحميل المنتجات ---------- */
  var PSEL = 'products?select=*,variants(*),brand:brands(id,name,logo),category:categories(id,name_ar)&order=sort.asc,id.desc';
  // ترتيب الأحجام بينحسب لحاله من اسم الحجم (بيقبل الأرقام العربية، و«لتر» = 1000 مل)
  BZ.ml = function (label) {
    var s = String(label || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/[٫,]/g, '.');
    var n = parseFloat((s.match(/\d+(\.\d+)?/) || [0])[0]);
    return /لتر|\d\s*l\b/i.test(s) && !/مل|ملي|ml/i.test(s) ? n * 1000 : n;
  };
  BZ.products = {
    list: async function (extra) {
      var rows = await BZ.get(PSEL + (extra ? '&' + extra : ''));
      var ratings = [];
      try { ratings = await BZ.get('product_ratings?select=*'); } catch (e) {}
      var map = {}; ratings.forEach(function (r) { map[r.product_id] = r; });
      return rows.map(function (p) {
        p.variants = (p.variants || []).map(function (v) { v.size_ml = BZ.ml(v.label); return v; }).sort(function (a, b) { return (a.sort - b.sort) || (a.size_ml - b.size_ml); });
        p.rating = map[p.id] || null;
        return BZ.products.derive(p);
      });
    },
    derive: function (p) {
      var vs = p.variants, prices = vs.map(function (v) { return Number(v.price); });
      p.minPrice = prices.length ? Math.min.apply(null, prices) : 0;
      var cheapest = vs.slice().sort(function (a, b) { return a.price - b.price; })[0];
      p.minOld = cheapest && cheapest.old_price && Number(cheapest.old_price) > Number(cheapest.price) ? Number(cheapest.old_price) : null;
      p.onSale = vs.some(function (v) { return v.old_price && Number(v.old_price) > Number(v.price); });
      p.salePct = Math.max.apply(null, [0].concat(vs.map(function (v) { return v.old_price && Number(v.old_price) > Number(v.price) ? Math.round((1 - v.price / v.old_price) * 100) : 0; })));
      p.inStock = vs.some(function (v) { return v.stock == null || v.stock > 0; });
      p.sizes = vs.map(function (v) { return v.label; });
      return p;
    }
  };

  // صور Cloudinary: نطلب حجم مناسب بصيغة أخف (WebP/AVIF) لتوفير الباندويث. روابط غير Cloudinary بتضل متل ما هي
  BZ.opt = function (u, w) {
    u = String(u || '');
    return u.replace(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(v\d+\/)/, '$1f_auto,q_auto,c_limit,w_' + (w || 800) + '/$2');
  };
  BZ.img = function (p) { var a = p && p.images; return a && a.length ? BZ.safeUrl(a[0]) : ''; };

  /* ---------- تشغيل ---------- */
  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = src; s.onload = res; s.onerror = function () { rej(new Error('load ' + src)); };
      document.body.appendChild(s);
    });
  }
  async function boot() {
    var page = document.body.getAttribute('data-page') || 'index';
    try {
      var rows = await BZ.get('config?select=*&order=id.asc&limit=1');
      window.CFG = (rows && rows[0] && rows[0].data) || {};
    } catch (e) { window.CFG = {}; window.CFG_ERROR = true; }
    var base = BZ.base;
    await loadScript(base + 'ui.js');
    try { await loadScript(base + 'pages/' + page + '.js'); }
    catch (e) { BZ.$('#app').innerHTML = '<div class="empty"><h3>تعذّر تحميل الصفحة</h3></div>'; }
  }
  var _src = document.currentScript && document.currentScript.src;
  BZ.base = _src ? _src.replace(/core\.js.*$/, '') : 'js/';
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
