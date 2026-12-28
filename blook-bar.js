/* BLOOK 7.15. Shared navigation, enhanced after the native page has registered its actions. */
(()=>{
'use strict';
const one=(q,root=document)=>root.querySelector(q);
const html=document.documentElement, body=document.body;
const page=location.pathname.split('/').pop()||'index.html', article=/\/articles\//.test(location.pathname);
const root=article?'../':'', home=page==='index.html', catalog=page==='catalog.html', car=page==='car-fragrance.html';
const legacy=['landing.html','3d.html'].includes(page);
const original=one(catalog?'.cat-bar':home||car?'body>header':'body>nav');
if(!original||one('#bl-bar'))return;
const previousLanguage=one(home||car?'#language':'#lang-toggle');
const read=()=>{try{return localStorage.getItem('blook-lang')||'th'}catch{return html.lang||'th'}};
let en=read()==='en', last, fromMenu=false, restoring=false;
const tr=(th,eng)=>en?eng:th;
const paths={
 menu:'M2 5h20M2 12h20M2 19h20',close:'M5 5l14 14M19 5L5 19',
 back:'M10 4l-8 8 8 8M2 12h20', next:'M9 5l7 7-7 7',
 external:'M5 19L19 5M5 5h14v14',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-5.5 5-5.5 15 0 20 5.5-5 5.5-15 0-20Z',
 download:'M12 2v13m-6-6 6 6 6-6M3 15v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-5',
 bag:'M4 7h16l1 14H3L4 7Zm4 2V6a4 4 0 0 1 8 0v3',
 search:'M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM15.5 15.5l6 6',
 gem:'M2 9l5-6h10l5 6-10 12ZM2 9h20M8 9l4 12 4-12-4-6Z',
 share:'M12 15V2m-5 5 5-5 5 5M7 10H4v11h16V10h-3',
 chat:'M5 18a9.6 9.6 0 1 1 4 2.5L3 22ZM8 12h.3m3.5 0h.3m3.5 0h.3',
 book:'M12 6v15c-2-2-6-3-10-2V4c4-1 8 0 10 2 2-2 6-3 10-2v15c-4-1-8 0-10 2',
 grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z'
};
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>';
const brand='<span>BLOOK</span><small>THE CLASS OF CALM</small>';
const url=target=>root+target;
const here=hash=>(home?'':url('index.html'))+hash;
const box=document.createElement('div'), drawer=document.createElement('dialog');
box.id='bl-bar';box.setAttribute('role','banner');
drawer.id='bl-drawer';drawer.setAttribute('aria-labelledby','bl-title');
const products=[
 ['50','Pocket Hotel','pack50.webp','ก้านหอม · 50 มล.','Reed diffuser · 50 ml'],
 ['gift','The Gift Set','giftbox.webp','ชุดของขวัญ · 2 × 50 มล.','Gift set · 2 × 50 ml'],
 ['250','Luxury Hotel','lavender.webp','ก้านหอม · 250 มล.','Reed diffuser · 250 ml'],
 ['car','Car Fragrance','car-cover.jpg','น้ำหอมแขวนรถ · 8 มล.','Car fragrance · 8 ml'],
 ['pillow','Argo Pillow','bed.webp','หมอนรองรับศีรษะและคอ','Contoured pillow'],
 ['sofa','TOGO Sofa','lounge.webp','โซฟา · 4 สี','Lounge seating · 4 colours']
];
const pages=[
 ['gallery.html','ชมแกลเลอรี','Gallery'],['journal.html','บทความ','Journal'],['reviews.html','รีวิวจากลูกค้า','Reviews'],
 ['about.html','เกี่ยวกับเรา','About us'],['index.html#contact','ติดต่อเรา','Contact us']
];
function navLink([href,th,eng],decor=''){
 const active=href===page||article&&href==='journal.html';
 return '<a href="'+(home?href.replace('index.html#','#'):url(href))+'"'+(active?' aria-current="page"':'')+'>'+decor+tr(th,eng)+'</a>';
}
const action=(id,name,title,text='')=>'<button type="button" id="bl-'+id+'" aria-label="'+title+'" title="'+title+'">'+icon(name)+text+'</button>';
function paint(){
 const all=tr('สินค้าทั้งหมด','All products'), book=tr('แคตตาล็อก','Catalog');
 const pdf=tr('ดาวน์โหลด PDF','Download PDF');
 const target=en?'TH':'EN';
 const links=pages.map(p=>navLink(p)).join('');
 box.innerHTML=
  '<button type="button" id="bl-menu" aria-haspopup="dialog" aria-controls="bl-drawer" aria-expanded="false" aria-label="'+tr('เปิดเมนู','Open menu')+'">'+icon('menu')+'</button>'+
  (home?'':action('back','back',tr('ย้อนกลับ','Back')))+
  '<div id="bl-links"><button type="button" id="bl-direct" aria-haspopup="dialog">'+all+icon('next')+'</button>'+navLink(['catalog.html',book,book])+links+'</div>'+
  '<div id="bl-tools">'+action('lang','globe',en?'เปลี่ยนเป็นภาษาไทย':'Switch to English',target)+
  (catalog?action('download','download',pdf,'<span>'+tr('ดาวน์โหลด','Download')+'</span>PDF'):'')+
  (home?action('search','search',tr('ค้นหาสินค้า','Search products'))+action('bag','bag',tr('สั่งซื้อ','Where to buy')):'')+
  (car?'<a id="bl-ask" href="#scents" aria-label="'+tr('สอบถามสินค้า','Enquire')+'">'+icon('bag')+'</a>':'')+
  '</div><a id="bl-brand" href="'+here('#top')+'" aria-label="BLOOK Living · '+tr('หน้าแรก','Home')+'">'+brand+'</a>';
 drawer.innerHTML='<div class="bn-shell"><div class="bn-head"><button id="bl-up" type="button" hidden>'+icon('back')+tr('กลับ','Back')+'</button><span id="bl-title">'+tr('เมนู','Menu')+'</span>'+action('close','close',tr('ปิดเมนู','Close menu'))+'</div>'+
  '<div id="bl-main"><div class="bn-feature"><button type="button" id="bl-products" aria-controls="bl-list" aria-expanded="false">'+icon('grid')+all+icon('next')+'</button>'+
  navLink(['catalog.html',book,book],icon('book'))+'</div>'+
  '<div class="bn-pages">'+(legacy?'<a href="'+url('landing.html#products')+'">Landing · '+tr('สินค้า','Products')+'</a><a href="'+url('landing.html#contact')+'">Landing · '+tr('ติดต่อ','Contact')+'</a><a href="'+url('3d.html')+'">3D Experience</a>':'')+links+'</div>'+
  (catalog?'<div class="bn-extra">'+action('share','share',tr('แชร์แคตตาล็อก','Share catalog'),tr('แชร์','Share'))+action('chat','chat',tr('แชตและสั่งซื้อ','Chat & shop'),tr('แชตและสั่งซื้อ','Chat & shop'))+'</div>':'')+
  '<div class="bn-tail"><a href="'+here('#top')+'">BLOOK LIVING</a><a id="bl-staff" href="https://packingrec.netlify.app/" target="_blank" rel="noopener noreferrer" aria-label="BLOOK Admin" title="BLOOK Admin">'+icon('gem')+'</a></div></div>'+
  '<div id="bl-list" hidden>'+products.map(([key,name,image,th,eng])=>
   '<a data-bl-product="'+key+'" href="'+url('index.html?product='+key+'#collection')+'"><img alt="" width="56" height="56" loading="lazy" src="'+url('media/'+image)+'"><span>'+name+'<small>'+tr(th,eng)+'</small></span>'+icon('next')+'</a>').join('')+
  '<a class="bn-all" href="'+here('#collection')+'">'+tr('ดูคอลเลกชันทั้งหมด','View full collection')+icon('external')+'</a></div></div>';
 updateDownload();
}
function updateDownload(){
 if(!catalog)return;
 const button=one('#bl-download',box),active=one('#dl-btn').disabled;
 button.disabled=active;button.setAttribute('aria-busy',String(active));
 one('#bl-lang',box).disabled=active;
 if(active)button.setAttribute('aria-label',tr('กำลังสร้าง PDF','Creating PDF'));
 else button.setAttribute('aria-label',button.title);
}
function showList(open,focus=true){
 one('#bl-list').hidden=!open;one('#bl-main').hidden=open;one('#bl-up').hidden=!open;
 one('#bl-title').textContent=open?tr('สินค้าทั้งหมด','All products'):tr('เมนู','Menu');
 one('#bl-products').setAttribute('aria-expanded',String(open));
 drawer.scrollTop=0;
 if(focus)one(open?'#bl-up':'#bl-products').focus({preventScroll:true});
}
function openNav(list=false){
 if(drawer.open)return;
 last=document.activeElement;
 showList(list,false);
 one('#bl-menu').setAttribute('aria-expanded','true');
 drawer.showModal();
 drawer.scrollTop=0;
 one(list?'#bl-up':'#bl-close').focus({preventScroll:true});
}
function dismiss(){
 if(!drawer.open)return;
 drawer.close();
 one('#bl-menu').setAttribute('aria-expanded','false');
 if(last&&last.isConnected)last.focus({preventScroll:true});
}
drawer.addEventListener('cancel',e=>{e.preventDefault();if(!one('#bl-list').hidden)showList(false);else dismiss()});
drawer.addEventListener('click',e=>{
 if(e.target===drawer&&e.clientX>=drawer.getBoundingClientRect().right){dismiss();return}
 const el=e.target.closest('button,a');if(!el)return;
 if(el.id==='bl-products'){showList(true);return}
 if(el.id==='bl-up'){showList(false);return}
 if(el.id==='bl-close'){dismiss();return}
 if(el.id==='bl-share'||el.id==='bl-chat'){
  e.stopPropagation();dismiss();
  one(el.id==='bl-share'?'#bk-fab .fab-share':'#bk-fab .fab-toggle')?.click();
  if(el.id==='bl-chat')one('#bk-fab .fab-toggle')?.focus({preventScroll:true});
  return;
 }
 if(el.tagName==='A'){
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  dismiss();
  if(home&&el.dataset.blProduct&&typeof product==='function'){
   e.preventDefault();fromMenu=el.dataset.blProduct;product(fromMenu);
  }
 }
});
function back(){
 // An in-page hash is not a parent page. Skip local anchors on return.
 const fallback=article?'journal.html':car?'index.html#collection':page==='3d.html'?'landing.html':'index.html';
 const ref=document.referrer?new URL(document.referrer):null;
 if(ref&&ref.origin===location.origin&&ref.pathname!==location.pathname&&history.length>1){
  if(window.navigation?.entries){
   const entries=navigation.entries();
   const i=navigation.currentEntry.index;
   for(let j=i-1;j>=0;j--){
    if(!entries[j].url)break;
    const prev=new URL(entries[j].url);
    if(prev.origin!==location.origin)break;
    if(prev.pathname===location.pathname)continue;
    if(prev.pathname===ref.pathname){history.go(j-i);return}
    break;
   }
  }
  if(!location.hash){history.back();return}
  location.assign(ref.href);return;
 }
 location.assign(url(fallback));
}
function applyLang(next){
 if(previousLanguage)previousLanguage.click();
 else try{localStorage.setItem('blook-lang',next?'en':'th')}catch{}
 en=next;
 if(!legacy||one('#bl-static'))html.lang=en?'en':'th';
 paint();
 window.dispatchEvent(new CustomEvent('blook:lang',{detail:{lang:en?'en':'th'}}));
}
box.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el)return;
 switch(el.id){
  case 'bl-menu':openNav();break;
  case 'bl-direct':openNav(true);break;
  case 'bl-back':back();break;
  case 'bl-lang':applyLang(!en);one('#bl-lang').focus({preventScroll:true});break;
  case 'bl-download':one('#dl-btn').click();updateDownload();break;
  case 'bl-search':one('#searchOpen').click();break;
  case 'bl-bag':one('header .shop').click();break;
 }
});
function sheets(){
 const sheet=one('#sheet');if(!sheet)return;
 const backButton=document.createElement('button');
 backButton.type='button';backButton.id='bl-sheet-back';backButton.innerHTML=icon('back');
 sheet.prepend(backButton);
 const stack=[];
 let started=!!new URL(location.href).searchParams.get('product');
 function update(){backButton.setAttribute('aria-label',tr('ย้อนกลับ','Back'))}
 update();
 new MutationObserver(update).observe(sheet,{attributes:true,attributeFilter:['class','open']});
 // Retain the selected variant, frame and search term when moving one step back.
 sheet.addEventListener('click',e=>{
  if(restoring||!e.target.closest('[data-order],[data-product],[data-car-result]'))return;
  if(sheet.classList.contains('search'))stack.push({query:one('#query')?.value||''});
  else if(sheet.classList.contains('details')&&e.target.closest('[data-order]')){
   stack.push({key:currentProduct,frame:one('#detailShot')?.dataset.index||'0',variant:one('#sheet .detail')?.dataset.picked==='yes'});
  }
 },true);
 backButton.onclick=()=>{
  if(stack.length){
   const prev=stack.pop();restoring=true;
   try{
    if('query' in prev){
     one('#searchOpen').click();const input=one('#query');input.value=prev.query;
     input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();
    }else{
     product(prev.key,prev.variant);
     one('#sheet [data-frame="'+prev.frame+'"]')?.click();
    }
   }finally{restoring=false}
   return;
  }
  const target=fromMenu;
  sheet.close();
  if(target){openNav(true);one('[data-bl-product="'+target+'"]')?.focus()}
  else if(started&&!homeRef())back();
 };
 function homeRef(){return !document.referrer||new URL(document.referrer).origin!==location.origin||new URL(document.referrer).pathname===location.pathname}
 sheet.addEventListener('close',()=>{
  if(sheet.open)return;
  stack.length=0;fromMenu=false;
  if(started){
   const url=new URL(location.href);url.searchParams.delete('product');
   history.replaceState(history.state,'',url);started=false;
  }
 });
}
function mount(){
 en=read()==='en';
 if(!legacy||one('#bl-static'))html.lang=en?'en':'th';
 paint();
 body.prepend(box);body.append(drawer);
 original.classList.add('bl-native');original.inert=true;original.setAttribute('aria-hidden','true');
 html.classList.add('bl-ready');body.dataset.blPage=home?'home':car?'car':catalog?'catalog':page==='3d.html'?'scene':'inside';
 if(catalog)new MutationObserver(updateDownload).observe(one('#dl-btn'),{attributes:true,attributeFilter:['disabled']});
 if(home)sheets();
 window.addEventListener('pageshow',e=>{
  if(e.persisted&&read()!==(en?'en':'th'))applyLang(!en);
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
