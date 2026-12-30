(async function(){
var BZ=window.BZ,esc=BZ.esc,I=BZ.icon,C=window.CFG||{},v=BZ.view,p;
try{p=(await BZ.products.list('id=eq.'+parseInt(BZ.qs('id'),10)))[0];}catch(e){}
if(!p||!p.variants.length){v.innerHTML='<div class="empty"><h3>المنتج غير متاح</h3><a class="btn btn-primary" href="shop.html">تصفّح منتجاتنا</a></div>';return;}
document.title=p.name_ar+' — Max Protein';
function ok(x){return x.stock==null||x.stock>0;}
var sel=p.variants.find(ok)||p.variants[0],qty=1,imgs=(p.images||[]).map(BZ.safeUrl).filter(Boolean),$=BZ.$;
v.innerHTML='<div class="pdp" style="margin-top:20px"><div><div class="gallery__main" id="gm">'+BZ.thumb(p,1000)+'</div><div class="gallery__thumbs">'+(imgs.length>1?imgs.map(function(u){return '<button data-u="'+esc(u)+'"><img src="'+esc(BZ.opt(u,160))+'" alt=""></button>';}).join(''):'')+'</div></div>'+
'<div class="pinfo"><h1>'+esc(p.name_ar)+'</h1><div class="pprice" id="pr"></div><p class="prose">'+esc(p.description||'')+'</p><h4>اختر الحجم</h4><div class="sizes" id="sz"></div>'+
'<div class="field"><label for="nt">ملاحظات (النكهة، اللون...)</label><textarea id="nt" maxlength="300"></textarea></div>'+
'<div class="buy"><div class="qty"><button id="qm" aria-label="إنقاص">−</button><span class="num" id="qv"></span><button id="qp" aria-label="زيادة">+</button></div><button class="btn btn-primary" id="add" style="flex:1">'+I('cart')+'أضف للسلة</button><button class="icon-btn" id="fav" aria-label="المفضلة">'+I('heart')+'</button></div>'+
'<button class="btn btn-wa btn-block" id="wa" style="margin-top:10px">'+I('wa')+'اطلب عالواتساب</button></div></div>';
function paint(){
$('#pr').innerHTML=BZ.usd(sel.price)+(Number(sel.old_price)>Number(sel.price)?' <span class="price old num">$'+BZ.num(sel.old_price)+'</span>':'');
$('#sz').innerHTML=p.variants.map(function(x){return '<button class="size'+(x===sel?' on':'')+'" data-v="'+x.id+'"'+(ok(x)?'':' disabled')+'><span>'+esc(x.label)+'</span><small class="num">$'+BZ.num(x.price)+'</small></button>';}).join('');
BZ.$$('#sz button').forEach(function(b){b.onclick=function(){sel=p.variants.find(function(x){return x.id===+b.dataset.v;});qty=1;paint();};});
qty=Math.min(qty,sel.stock||50);$('#qv').textContent=qty;$('#add').disabled=$('#wa').disabled=!ok(sel);
$('#fav').classList.toggle('on',BZ.favs.has(p.id));}
BZ.$$('[data-u]').forEach(function(b){b.onclick=function(){$('#gm img').src=BZ.opt(b.dataset.u,1000);};});
$('#qm').onclick=function(){qty=Math.max(1,qty-1);paint();};$('#qp').onclick=function(){qty++;paint();};
$('#add').onclick=function(){BZ.cart.add(sel.id,p.id,qty,$('#nt').value.trim());BZ.toast('أُضيف للسلة');};
$('#fav').onclick=function(){BZ.favs.toggle(p.id);paint();};
$('#wa').onclick=function(){var n=$('#nt').value.trim();window.open('https://wa.me/'+BZ.digits(C.whatsappNumber)+'?text='+encodeURIComponent('مرحبا، بدي اطلب:\n'+p.name_ar+' ('+sel.label+') × '+qty+' = $'+BZ.num(sel.price*qty)+(n?'\nملاحظات: '+n:'')),'_blank','noopener');};
paint();})();
