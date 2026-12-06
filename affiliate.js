/* عرض صور وأسعار أمازون الحقيقية على البطاقات عبر دالة Cloudflare (انظر worker7/README-worker.txt).
   لا يعمل شيء هنا حتى تضع رابط الدالة في images.js: window.SHAMSA_API='...' */
(function(){
var API=(window.SHAMSA_API||'').replace(/\/$/,'');
if(!API)return;
var cache={},queue=[],busy=false;
try{cache=JSON.parse(sessionStorage.getItem('sa5')||'{}')}catch(e){}
function save(){try{sessionStorage.setItem('sa5',JSON.stringify(cache))}catch(e){}}
var st=document.createElement('style');
st.textContent='.pc .am{display:block;margin-top:4px;font-size:.72rem;color:#0e8f9a;font-weight:600}.pc .at{display:block;font-size:.62rem;color:#888;line-height:1.3;max-height:2.6em;overflow:hidden}';
document.head.appendChild(st);
var n=document.createElement('p');n.className='note';
n.textContent='الصور والأسعار المعروضة من أمازون مصر عبر واجهتها الرسمية وقد تتغير. As an Amazon Associate I earn from qualifying purchases.';
var m=document.getElementById('products');if(m)m.appendChild(n);

function apply(c,d){
 if(!d||!d.found||!d.image)return;
 var pe=c.querySelector('.pe');
 if(pe){
  var img=new Image();img.className='ph';img.alt=d.title||'';
  img.onload=function(){
   Array.prototype.slice.call(pe.childNodes).forEach(function(x){if(!(x.classList&&x.classList.contains('bl')))pe.removeChild(x)});
   pe.classList.add('ph');pe.insertBefore(img,pe.firstChild)};
  img.src=d.image}
 var pr=c.querySelector('.pr.no');
 if(pr&&d.price){pr.className='pr';pr.textContent=d.price;
  var s=document.createElement('span');s.className='src';s.textContent='أمازون مصر';pr.parentNode.insertBefore(s,pr.nextSibling)}
 if(d.title){var t=document.createElement('span');t.className='at';t.textContent=d.title;var b=c.querySelector('b');b.parentNode.insertBefore(t,b.nextSibling)}
 if(d.url){var a=document.createElement('a');a.className='am';a.href=d.url;a.target='_blank';a.rel='sponsored nofollow noopener';a.textContent='عرض على أمازون';
  a.onclick=function(e){e.stopPropagation()};c.appendChild(a)}
}
function next(){
 if(busy||!queue.length)return;
 busy=true;
 var it=queue.shift(),q=it.q;
 if(cache[q]){apply(it.c,cache[q]);busy=false;return next()}
 fetch(API+'/product?q='+encodeURIComponent(q)).then(function(r){var hit=r.headers.get('X-Cache')==='HIT';return r.json().then(function(d){return [d,hit]})})
  .then(function(x){if(x[0]&&x[0].found){cache[q]=x[0];save()}apply(it.c,x[0]);setTimeout(function(){busy=false;next()},x[1]?0:1100)})
  .catch(function(){setTimeout(function(){busy=false;next()},1100)});
}
function scan(){
 document.querySelectorAll('#grid .pc[data-q]:not([data-am])').forEach(function(c){
  c.setAttribute('data-am','1');queue.push({c:c,q:c.getAttribute('data-q')})});
 next();
}
if(typeof window.show==='function'){var _s=window.show;window.show=function(){queue=[];busy=false;var r=_s.apply(this,arguments);setTimeout(scan,50);return r}}
setTimeout(scan,300);
})();
