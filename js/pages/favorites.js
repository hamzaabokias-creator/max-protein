(async function () {
  var BZ = window.BZ, I = BZ.icon, v = BZ.view;
  v.innerHTML = '<div class="page-head"><h1>المفضلة</h1></div><div id="fl">' + BZ.skeletons(4) + '</div>';
  var ids = BZ.favs.all();
  if (!ids.length) { BZ.$('#fl').innerHTML = '<div class="empty">' + I('heart') + '<h3>ما أضفت شي للمفضلة بعد</h3><a class="btn btn-primary" href="shop.html" style="margin-top:14px">تصفّح المتجر</a></div>'; return; }
  var list = [];
  try { list = await BZ.products.list('id=in.(' + ids.join(',') + ')&active=eq.true'); } catch (e) {}
  list.sort(function (a, b) { return ids.indexOf(a.id) - ids.indexOf(b.id); });
  BZ.$('#fl').innerHTML = list.length ? '<div class="grid">' + list.map(BZ.card).join('') + '</div>' : '<div class="empty"><h3>المنتجات المحفوظة غير متاحة حالياً</h3></div>';
  BZ.bindCards(v);
})();
