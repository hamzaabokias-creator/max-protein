(async function () {
  var BZ = window.BZ, esc = BZ.esc, I = BZ.icon, C = window.CFG || {}, v = BZ.view;
  var D = C.delivery || {}, cities = D.cities || [], pays = C.payments || [], G = C.gift || {};
  var ERR = { invalid_name: 'الرجاء إدخال اسم صحيح', invalid_phone: 'رقم الهاتف غير صحيح', invalid_city: 'اختر المدينة', invalid_address: 'اكتب عنوان التوصيل بالتفصيل', empty_cart: 'السلة فارغة', item_unavailable: 'أحد المنتجات لم يعد متاحاً، حدّث السلة', invalid_coupon: 'الكوبون غير صالح أو لا ينطبق على طلبك' };
  var state = { coupon: null, code: '', rows: [] };

  async function load() {
    var cart = BZ.cart.all();
    if (!cart.length) { state.rows = []; return; }
    var ids = Array.from(new Set(cart.map(function (i) { return i.pid; }))).join(',');
    var prods = await BZ.products.list('id=in.(' + ids + ')&active=eq.true');
    var rows = [], drop = [];
    cart.forEach(function (i) {
      var p = prods.find(function (x) { return x.id === i.pid; });
      var vr = p && p.variants.find(function (x) { return x.id === i.vid; });
      if (!vr) { drop.push(i.vid); return; }
      var max = vr.stock == null ? 50 : vr.stock;
      rows.push({ note: i.note || '', p: p, v: vr, qty: Math.min(i.qty, Math.max(max, 0)) || 0, max: max, wanted: i.qty });
    });
    drop.forEach(function (x) { BZ.cart.remove(x); });
    state.rows = rows;
  }
  function subtotal() { return state.rows.reduce(function (a, r) { return a + r.v.price * r.qty; }, 0); }
  function feeFor(city, sub) {
    if (D.freeOver > 0 && sub >= D.freeOver) return 0;
    var c = cities.find(function (x) { return x.name === city; });
    return c ? Number(c.fee) : Number(D.defaultFee || 0);
  }

  function lines() {
    return state.rows.map(function (r) {
      return '<div class="line"><a class="thumb tint-' + (r.p.id % 4) + '" href="product.html?id=' + r.p.id + '">' + BZ.thumb(r.p, 240) + '</a>' +
        '<div><a class="line__name" href="product.html?id=' + r.p.id + '">' + esc(r.p.name_ar) + '</a>' + (r.note ? '<small>ملاحظة: ' + esc(r.note) + '</small>' : '') + '<div class="line__size">' + (r.p.brand ? esc(r.p.brand.name) + ' · ' : '') + '<span class="num">' + esc(r.v.label) + '</span></div>' + BZ.usd(r.v.price) +
        (r.max <= 0 ? '<div class="notice err">نفدت الكمية</div>' : r.wanted > r.max ? '<div class="notice info">الكمية المتاحة ' + r.max + ' فقط</div>' : '') + '</div>' +
        '<div class="line__end"><button class="icon-btn" data-rm="' + r.v.id + '" aria-label="حذف">' + I('trash') + '</button><div class="qty"><button data-q="' + r.v.id + '" data-d="-1" aria-label="إنقاص">−</button><span class="num">' + r.qty + '</span><button data-q="' + r.v.id + '" data-d="1" aria-label="زيادة">+</button></div></div></div>';
    }).join('');
  }

  function totals() {
    var sub = subtotal(), city = BZ.$('#city') ? BZ.$('#city').value : '', disc = state.coupon && state.coupon.valid ? Number(state.coupon.discount) : 0;
    var ship = city ? feeFor(city, sub) : null, gift = BZ.$('#gift') && BZ.$('#gift').checked ? Number(G.fee || 0) : 0;
    var total = Math.max(0, sub - disc) + (ship || 0) + gift;
    BZ.$('#sum').innerHTML = '<div class="sum__row"><span>المجموع</span>' + BZ.usd(sub) + '</div>' +
      (disc ? '<div class="sum__row"><span>خصم الكوبون</span><span class="disc num">-$' + BZ.num(disc) + '</span></div>' : '') +
      '<div class="sum__row"><span>التوصيل</span><span>' + (ship == null ? 'يُحدَّد باختيار المدينة' : ship === 0 ? '<b style="color:var(--ok)">مجاني</b>' : BZ.usd(ship)) + '</span></div>' +
      (gift ? '<div class="sum__row"><span>تغليف هدية</span>' + BZ.usd(gift) + '</div>' : '') +
      '<div class="sum__row total"><span>الإجمالي</span>' + BZ.usd(total) + '</div>' +
      (D.freeOver > 0 && sub < D.freeOver ? '<div class="notice info">أضف <b class="num">$' + BZ.num(D.freeOver - sub) + '</b> للحصول على توصيل مجاني</div>' : '');
  }

  function render() {
    if (!state.rows.length) {
      v.innerHTML = '<div class="empty">' + I('cart') + '<h3>سلتك فاضية</h3><p>اكتشف عطورنا وأضف ما يعجبك.</p><a class="btn btn-primary" href="shop.html" style="margin-top:14px">تسوّق الآن</a></div>';
      return;
    }
    v.innerHTML = '<div class="page-head"><h1>سلة المشتريات</h1></div><div class="cart"><div id="lines">' + lines() + '</div>' +
      '<form class="box sum" id="co" style="margin:0" novalidate><h3>إتمام الطلب</h3>' +
      '<div class="form-grid" style="margin-top:12px"><div class="field"><label for="name">الاسم الكامل</label><input id="name" required maxlength="80" autocomplete="name"></div>' +
      '<div class="field"><label for="phone">رقم الهاتف / واتساب</label><input id="phone" type="tel" inputmode="tel" required maxlength="25" autocomplete="tel" style="direction:ltr;text-align:start" placeholder="+963…"></div>' +
      '<div class="field"><label for="city">المدينة</label><select id="city" required><option value="">اختر المدينة</option>' + cities.map(function (c) { return '<option value="' + esc(c.name) + '">' + esc(c.name) + ' — $' + BZ.num(c.fee) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="addr">العنوان بالتفصيل</label><textarea id="addr" required maxlength="300"></textarea></div>' +
      '<div class="field"><label for="notes">ملاحظات (اختياري)</label><input id="notes" maxlength="500"></div></div>' +
      (G.enabled ? '<label class="check" style="margin-top:10px"><input type="checkbox" id="gift"> ' + I('gift') + ' تغليف كهدية (+<span class="num">$' + BZ.num(G.fee || 0) + '</span>)</label><div class="field" id="gmw" hidden><textarea id="gmsg" maxlength="300" placeholder="اكتب رسالة الهدية…" style="min-height:70px"></textarea></div>' : '') +
      (pays.length ? '<h4 style="margin:14px 0 8px">طريقة الدفع</h4>' + pays.map(function (m, i) { return '<label class="radio-card"><input type="radio" name="pay" value="' + esc(m.label) + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + esc(m.label) + '</b><small>' + esc(m.note || '') + '</small></span></label>'; }).join('') : '') +
      '<div id="sum" style="margin-top:12px"></div><div id="co-m"></div>' +
      '<button class="btn btn-primary btn-block" id="go" type="submit" style="margin-top:12px">تأكيد الطلب</button></form></div>';
    wire(); totals();
  }

  function wire() {
    BZ.$$('[data-rm]').forEach(function (b) { b.onclick = function () { BZ.cart.remove(+b.dataset.rm); refresh(); }; });
    BZ.$$('[data-q]').forEach(function (b) { b.onclick = function () {
      var id = +b.dataset.q, r = state.rows.find(function (x) { return x.v.id === id; });
      var n = r.qty + +b.dataset.d; if (n > r.max) { BZ.toast('الكمية المتاحة ' + r.max + ' فقط'); return; } if (n < 1) return;
      BZ.cart.setQty(id, n); state.coupon = null; refresh();
    }; });
    var ci = BZ.$('#city'); if (ci) ci.onchange = totals;
    var g = BZ.$('#gift'); if (g) g.onchange = function () { BZ.$('#gmw').hidden = !g.checked; totals(); };
    BZ.$('#co').onsubmit = submit;
  }

  async function refresh() {
    var keep = BZ.$$('#co input, #co textarea, #co select').map(function (e) { return [e.id || e.name + ':' + e.value, e.type, e.value, e.checked]; });
    await load(); state.coupon = null; render();
    if (!state.rows.length) return;
    BZ.$$('#co input, #co textarea, #co select').forEach(function (e) {
      var k = keep.find(function (x) { return x[0] === (e.id || e.name + ':' + e.value); });
      if (!k) return;
      if (k[1] === 'checkbox' || k[1] === 'radio') e.checked = k[3]; else e.value = k[2];
    });
    var g = BZ.$('#gift'); if (g) BZ.$('#gmw').hidden = !g.checked;
    totals();
  }

  function submit(e) {
    e.preventDefault();
    var m = BZ.$('#co-m'), val = function (id) { return BZ.$('#' + id) ? BZ.$('#' + id).value.trim() : ''; };
    function fail(t) { m.className = 'notice err'; m.textContent = t; }
    if (state.rows.some(function (r) { return r.qty < 1; })) return fail('احذف المنتجات غير المتوفرة أولاً');
    var pl = { name: val('name'), phone: val('phone'), city: val('city'), address: val('addr') };
    if (!pl.name || !pl.phone || !pl.city || !pl.address) return fail('عبّي الاسم والهاتف والمدينة والعنوان');
    var pay = BZ.$('input[name=pay]:checked'), gift = !!(BZ.$('#gift') && BZ.$('#gift').checked), sub = subtotal();
    var o = { items: state.rows.map(function (r) { return { note: r.note, name: r.p.name_ar, label: r.v.label, price: r.v.price, qty: r.qty }; }), subtotal: sub, shipping: feeFor(pl.city, sub), gift_fee: gift ? Number(G.fee || 0) : 0 };
    o.total = sub + o.shipping + o.gift_fee;
    pl.payment = pay ? pay.value : '';
    var text = waText(o, pl) + (val('notes') ? '\nملاحظات: ' + val('notes') : '') + (gift && val('gmsg') ? '\nرسالة الهدية: ' + val('gmsg') : '');
    var wa = BZ.digits(C.whatsappNumber);
    if (!wa) return fail('رقم الواتساب غير مضبوط');
    v.innerHTML = '<div class="success box"><h2>خطوة أخيرة</h2><p>اضغط الزر وأرسل الرسالة بالواتساب لتأكيد طلبك.</p><a class="btn btn-wa" id="send" href="https://wa.me/' + wa + '?text=' + encodeURIComponent(text) + '">' + I('wa') + 'أرسل الطلب</a> <a class="btn btn-ghost" href="cart.html">رجوع للسلة</a></div>';
    BZ.$('#send').onclick = function () { BZ.cart.clear(); };
    window.scrollTo(0, 0);
  }

  function waText(o, pl) {
    var t = 'طلب جديد من ' + (C.brand || 'Max Protein') + '\n';
    (o.items || []).forEach(function (i) { t += '• ' + i.name + ' (' + i.label + ') × ' + i.qty + ' = $' + BZ.num(i.price * i.qty) + '\n' + (i.note ? '   ملاحظة: ' + i.note + '\n' : ''); });
    t += '\nالمجموع: $' + BZ.num(o.subtotal);
    if (o.discount > 0) t += '\nالخصم: -$' + BZ.num(o.discount);
    t += '\nالتوصيل: ' + (o.shipping > 0 ? '$' + BZ.num(o.shipping) : 'مجاني');
    if (o.gift_fee > 0) t += '\nتغليف هدية: $' + BZ.num(o.gift_fee);
    t += '\nالإجمالي: $' + BZ.num(o.total) + '\n\nالاسم: ' + pl.name + '\nالهاتف: ' + pl.phone + '\nالمدينة: ' + pl.city + '\nالعنوان: ' + pl.address;
    if (pl.payment) t += '\nالدفع: ' + pl.payment;
    return t;
  }
  v.innerHTML = BZ.skeletons(2);
  try { await load(); } catch (e) { v.innerHTML = '<div class="empty"><h3>تعذّر تحميل السلة</h3></div>'; return; }
  render();
})();
