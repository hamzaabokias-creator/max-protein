(function () {
  var BZ = window.BZ, esc = BZ.esc, I = BZ.icon, C = window.CFG || {}, v = BZ.view, wa = BZ.digits(C.whatsappNumber);
  function card(ic, t, val, href) { return val ? '<' + (href ? 'a href="' + esc(href) + '"' : 'div') + ' class="info-card">' + I(ic) + '<div><small>' + t + '</small><b class="' + (ic === 'phone' ? 'num' : '') + '">' + esc(val) + '</b></div></' + (href ? 'a' : 'div') + '>' : ''; }
  var m = C.map || {};
  var mapSrc = m.lat && m.lng ? 'https://maps.google.com/maps?q=' + encodeURIComponent(m.lat + ',' + m.lng) + '&z=15&output=embed' : '';
  v.innerHTML = '<div class="page-head"><h1>اتصل بنا</h1><p style="color:var(--muted)">يسعدنا نسمع منك ونساعدك تختار المكمّل المناسب.</p></div><div class="contact"><div>' +
    card('phone', 'الهاتف', C.phone, C.phone ? 'tel:' + BZ.digits(C.phone) : '') + (wa ? '<a class="info-card" href="https://wa.me/' + wa + '" target="_blank" rel="noopener">' + I('wa') + '<div><small>واتساب</small><b>راسلنا مباشرة</b></div></a>' : '') +
    card('mail', 'البريد', C.email, C.email ? 'mailto:' + C.email : '') + card('pin', 'العنوان', C.address, BZ.safeUrl(m.url)) + card('clock', 'ساعات العمل', C.hours) +
    (mapSrc ? '<iframe class="map" loading="lazy" title="الخريطة" src="' + esc(mapSrc) + '"></iframe>' : '') + '</div>' +
    '<form class="box" id="cf" style="margin:0"><h3>أرسل رسالة</h3><div class="form-grid"><div class="field"><label>الاسم</label><input name="name" required minlength="2" maxlength="80"></div><div class="field"><label>الهاتف (اختياري)</label><input name="phone" type="tel" maxlength="30" style="direction:ltr;text-align:start"></div><div class="field"><label>رسالتك</label><textarea name="message" required minlength="2" maxlength="2000"></textarea></div><button class="btn btn-primary" type="submit">إرسال</button><div id="cm"></div></div></form></div>';
  BZ.$('#cf').onsubmit = async function (e) {
    e.preventDefault(); var f = this, n = BZ.$('#cm');
    if (wa) location.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent(f.name.value.trim() + '\n' + f.message.value.trim());
    else { n.className = 'notice err'; n.textContent = 'رقم الواتساب غير مضبوط'; }
  };
})();
