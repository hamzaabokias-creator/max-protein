(async function () {
  var BZ = window.BZ, esc = BZ.esc, I = BZ.icon, v = BZ.view;
  var GEN = { men: 'رجالي', women: 'نسائي', unisex: 'للجنسين', kids: 'أطفال' };
  v.innerHTML = BZ.skeletons(8);
  var prods, cats, brands;
  try {
    var r = await Promise.all([BZ.products.list('active=eq.true'), BZ.get('categories?select=*&active=eq.true&order=sort.asc'), BZ.get('brands?select=*&active=eq.true&order=sort.asc')]);
    prods = r[0]; cats = r[1]; brands = r[2].filter(function (b) { return !b.category_id; });
  } catch (e) { v.innerHTML = '<div class="empty"><h3>تعذّر تحميل المنتجات</h3></div>'; return; }

  var S = { q: BZ.qs('q') || '', cat: BZ.qs('cat') || '', brand: BZ.qs('brand') || '', gender: '', size: '', min: '', max: '', sale: BZ.qs('sale') === '1', fresh: BZ.qs('new') === '1', stock: false, sort: 'default' };
  var sizeSet = {}; prods.forEach(function (p) { p.variants.forEach(function (x) { sizeSet[x.label] = x.size_ml || 0; }); });
  var sizes = Object.keys(sizeSet).sort(function (a, b) { return sizeSet[a] - sizeSet[b]; });
  var genders = Object.keys(GEN).filter(function (g) { return prods.some(function (p) { return p.gender === g; }); });

  function chips(key, items) {
    return '<div class="chips">' + items.map(function (i) { return '<button class="chip' + (S[key] === i[0] ? ' on' : '') + '" data-k="' + key + '" data-v="' + esc(i[0]) + '">' + esc(i[1]) + '</button>'; }).join('') + '</div>';
  }
  v.innerHTML = '<div class="page-head"><div class="crumbs">الرئيسية / المتجر</div><h1 id="ttl">منتجاتنا</h1></div>' +
    '<div class="shop"><aside class="filters" id="filters">' +
      '<div style="display:flex;justify-content:space-between;align-items:center"><h3>تصفية النتائج</h3><button class="icon-btn filters__close" id="fclose" aria-label="إغلاق">' + I('close') + '</button></div>' +
      '<div class="fgroup"><h4>القسم</h4>' + chips('cat', [['', 'الكل']].concat(cats.map(function (c) { return [c.id, c.name_ar]; }))) + '</div>' +
      (brands.length ? '<div class="fgroup"><h4>الماركة</h4>' + chips('brand', [['', 'الكل']].concat(brands.map(function (b) { return [b.id, b.name]; }))) + '</div>' : '') +
      (genders.length ? '<div class="fgroup"><h4>الفئة</h4>' + chips('gender', [['', 'الكل']].concat(genders.map(function (g) { return [g, GEN[g]]; }))) + '</div>' : '') +
      (sizes.length ? '<div class="fgroup"><h4>الحجم</h4>' + chips('size', [['', 'الكل']].concat(sizes.map(function (s) { return [s, s]; }))) + '</div>' : '') +
      '<div class="fgroup"><h4>السعر ($)</h4><div class="range"><input class="input num" id="pmin" type="number" min="0" placeholder="من"><span>—</span><input class="input num" id="pmax" type="number" min="0" placeholder="إلى"></div></div>' +
      '<div class="fgroup"><label class="check"><input type="checkbox" id="fsale"> عروض وتخفيضات فقط</label><label class="check"><input type="checkbox" id="fnew"> وصل حديثاً</label><label class="check"><input type="checkbox" id="fstock"> المتوفر فقط</label></div>' +
      '<button class="btn btn-ghost btn-block" id="freset">مسح التصفية</button><button class="btn btn-primary btn-block filters__apply" id="fapply" style="margin-top:10px">عرض النتائج</button>' +
    '</aside><section><div class="toolbar"><div class="field"><input id="fq" type="search" placeholder="ابحث بالاسم أو الماركة…"></div>' +
      '<div class="field" style="flex:0 1 190px"><select id="fsort"><option value="default">الترتيب الافتراضي</option><option value="asc">السعر: الأقل أولاً</option><option value="desc">السعر: الأعلى أولاً</option><option value="new">الأحدث</option><option value="sale">الأعلى خصماً</option></select></div>' +
      '<button class="btn btn-soft btn-filter" id="fopen">' + I('filter') + 'تصفية</button></div>' +
      '<div class="count-line" id="cnt"></div><div id="list"></div></section></div>';

  var $ = BZ.$;
  $('#fq').value = S.q; $('#fsale').checked = S.sale; $('#fnew').checked = S.fresh;

  function filtered() {
    var q = S.q.trim().toLowerCase(), mn = parseFloat(S.min), mx = parseFloat(S.max);
    var r = prods.filter(function (p) {
      if (q && (p.name_ar + ' ' + p.name + ' ' + (p.brand ? p.brand.name : '') + ' ' + (p.family || '')).toLowerCase().indexOf(q) < 0) return false;
      if (S.cat && p.category_id !== S.cat) return false;
      if (S.brand && p.brand_id !== S.brand) return false;
      if (S.gender && p.gender !== S.gender) return false;
      if (S.size && p.sizes.indexOf(S.size) < 0) return false;
      if (S.sale && !p.onSale) return false;
      if (S.fresh && !p.is_new) return false;
      if (S.stock && !p.inStock) return false;
      if (!isNaN(mn) && p.minPrice < mn) return false;
      if (!isNaN(mx) && p.minPrice > mx) return false;
      return true;
    });
    var s = S.sort;
    if (s === 'asc') r.sort(function (a, b) { return a.minPrice - b.minPrice; });
    else if (s === 'desc') r.sort(function (a, b) { return b.minPrice - a.minPrice; });
    else if (s === 'new') r.sort(function (a, b) { return b.id - a.id; });
    else if (s === 'sale') r.sort(function (a, b) { return b.salePct - a.salePct; });
    return r;
  }
  function render() {
    var r = filtered();
    $('#cnt').textContent = r.length + ' منتج';
    $('#list').innerHTML = r.length ? '<div class="grid">' + r.map(BZ.card).join('') + '</div>' : '<div class="empty">' + I('search') + '<h3>ما في نتائج مطابقة</h3><p>جرّب تغيير التصفية أو البحث.</p></div>';
    BZ.bindCards($('#list'));
    BZ.$$('.chip').forEach(function (c) { c.classList.toggle('on', S[c.dataset.k] === c.dataset.v); });
    var cat = cats.find(function (c) { return c.id === S.cat; });
    $('#ttl').textContent = S.sale ? 'العروض' : cat ? cat.name_ar : 'منتجاتنا';
  }
  BZ.$$('.chip').forEach(function (c) { c.onclick = function () { S[c.dataset.k] = c.dataset.v; render(); }; });
  $('#fq').oninput = BZ.debounce(function () { S.q = this.value; render(); }, 200);
  $('#fsort').onchange = function () { S.sort = this.value; render(); };
  $('#pmin').oninput = BZ.debounce(function () { S.min = this.value; render(); }, 250);
  $('#pmax').oninput = BZ.debounce(function () { S.max = this.value; render(); }, 250);
  $('#fsale').onchange = function () { S.sale = this.checked; render(); };
  $('#fnew').onchange = function () { S.fresh = this.checked; render(); };
  $('#fstock').onchange = function () { S.stock = this.checked; render(); };
  $('#freset').onclick = function () { location.href = 'shop.html'; };
  $('#fopen').onclick = function () { $('#filters').classList.add('open'); };
  $('#fclose').onclick = $('#fapply').onclick = function () { $('#filters').classList.remove('open'); window.scrollTo(0, 0); };
  render();
})();
