(async function(){
var BZ=window.BZ,esc=BZ.esc,I=BZ.icon,v=BZ.view,cats=[],prods=[],bans=[];
try{var r=await Promise.all([BZ.get('categories'),BZ.products.list(),BZ.get('banners')]);cats=r[0];prods=r[1];bans=r[2];}catch(e){v.innerHTML='<div class="empty"><h3>تعذّر تحميل البيانات</h3></div>';return;}
var b=bans[0]||{},img=BZ.safeUrl(b.image);
var hero='<section class="mx-hero">'+(img?'<img class="mx-bg" src="'+esc(BZ.opt(img,1600))+'" alt="">':'<img class="mx-fig" src="images/figure.png" alt="">')+
'<div class="mx-txt"><h1 dir="ltr">TRAIN HARDER<br>LIVE STRONGER</h1><p>'+esc(b.subtitle||'مكملات وفيتامينات لكمال الأجسام')+'</p><a class="btn btn-primary" href="shop.html">'+I('cart')+'تسوّق الآن</a></div>'+
'<nav class="mx-cats" aria-label="الأقسام">'+cats.map(function(c){return '<a href="shop.html?cat='+encodeURIComponent(c.id)+'">'+I(BZ.catIcon(c.id))+'<b>'+esc(c.name_ar)+'</b></a>';}).join('')+'</nav></section>';
function sec(t,l,h){return l.length?'<section class="section"><div class="section__head"><h2 class="section__title">'+t+'</h2><a class="link-more" href="'+h+'">عرض الكل '+I('arrow')+'</a></div><div class="grid">'+l.slice(0,4).map(BZ.card).join('')+'</div></section>':'';}
var feat='<section class="section"><div class="section__head"><h2 class="section__title">أقسام مميزة</h2></div><div class="mx-tiles">'+cats.map(function(c){
var p=prods.find(function(x){return x.category_id===c.id&&BZ.img(x);});
return '<a href="shop.html?cat='+encodeURIComponent(c.id)+'">'+(p?BZ.thumb(p):I(BZ.catIcon(c.id)))+'<b>'+esc(c.name_ar)+'</b></a>';}).join('')+'</div></section>';
v.innerHTML=hero+sec('العروض',prods.filter(function(p){return p.onSale;}),'offers.html')+feat+sec('الأكثر رواجاً',prods.filter(function(p){return p.featured;}),'best.html');
BZ.bindCards(v);})();
