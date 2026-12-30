(async function(){
var BZ=window.BZ,v=BZ.view,l=[];
try{l=(await BZ.products.list()).filter(function(p){return p.featured;});}catch(e){}
v.innerHTML='<div class="page-head"><h1>الأكثر طلباً</h1></div>'+(l.length?'<div class="grid">'+l.map(BZ.card).join('')+'</div>':'<div class="empty"><h3>ما في منتجات هون حالياً</h3><a class="btn btn-primary" href="shop.html">تصفّح منتجاتنا</a></div>');
BZ.bindCards(v);})();
