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

// No active preview lives in storage. Only hand it to the next document in
// this tab while leaving, so even a tab opened with an opener starts on auto.
const pendingKey='bl:preview-handoff:v2';
const themes=['auto','newyear','cny','valentine','songkran','halloween','loykrathong','christmas','normal'];
// Small line drawings share the stroke weight of the rest of the navigation.
const symbols={
 auto:'M4.5 5.5h15a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1Zm3-3v5m9-5v5m-13 2.8h17m-12.4 5 2.5 2.4 5-5.1',
 newyear:'M12 4v4m0 8v4M4 12h4m8 0h4M6.2 6.3 9 9m6 6 2.8 2.7M6.2 17.7 9 15m6-6 2.8-2.7M12 10l.65 1.3L14 12l-1.35.7L12 14l-.65-1.3L10 12l1.35-.7ZM3 3v3m-1.5-1.5h3m16 13v4m-2-2h4',
 cny:'M8.5 4.5v-2h7v2m-7 11.9v1.9h7v-1.9M12 4.1c-12.1 0-12.1 12.6 0 12.6s12.1-12.6 0-12.6Zm0 0c-5.7 0-5.7 12.6 0 12.6s5.7-12.6 0-12.6ZM12 18.5V22m-2-2v1m4-1v1',
 valentine:'M12 20.5C10.3 19 2.2 13.9 2.2 8.5 2.2 3 8.8 1.8 12 6.8 15.2 1.8 21.8 3 21.8 8.5 21.8 13.9 13.7 19 12 20.5Z',
 songkran:'M12 2C9 6.6 5 10.3 5 14.4a7 7 0 0 0 14 0C19 10.3 15 6.6 12 2ZM8.3 14.4Q8.5 17.3 11 18m8-15v4m-2-2h4',
 halloween:'M12 6.5c-.5-2 1-3.8 3-4.5M12 6.5C.5 2-1.2 20.8 8.8 20.1q3.2 1.6 6.4 0C25.2 20.8 23.5 2 12 6.5ZM12 6.5c-2.2 0-3.7.8-4.3 2.4m8.6 0C15.7 7.3 14.2 6.5 12 6.5M6.3 12.7l3.1-.5-2.1-1.6Zm11.4 0-3.1-.5 2.1-1.6ZM8.6 15.6l2 1.6 1.4-1.1 1.4 1.1 2-1.6',
 loykrathong:'M12 2q-4.5 5 0 5.7Q16.5 7 12 2Zm0 6v3m0-.5Q7 14 12 18q5-4 0-7.5ZM9.5 13 4 10.5q.7 6.3 8 7.5 7.3-1.2 8-7.5L14.5 13M1.5 15.5q3.5 3.7 10.5 3.7t10.5-3.7M5 21.7q2.4-.9 4.7-.1t4.6 0 4.7.1',
 christmas:'M12 2 6.6 9h3l-5.4 5.5h3.6L3 19.6h18l-4.8-5.1h3.6L14.4 9h3ZM12 20v2',
 normal:'M2.7 10.7 12 3l9.3 7.7M5.3 9.2v11.3h4.4v-7h4.6v7h4.4V9.2'
};
const labels=()=>({
 auto:tr('ตามปฏิทิน','Automatic'),
 christmas:tr('คริสต์มาส','Christmas'),
 newyear:tr('ปีใหม่','New Year'),
 cny:tr('ตรุษจีน','Chinese New Year'),
 valentine:tr('วาเลนไทน์','Valentine’s Day'),
 halloween:tr('ฮาโลวีน','Halloween'),
 loykrathong:tr('ลอยกระทง','Loy Krathong'),
 songkran:tr('สงกรานต์','Songkran'),
 normal:tr('หน้าปกติ','Standard page')
});
const starDiamond='<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M2 11 7 5h9m6 3 2 3-11 13L2 11h22M9 11l4 13 4-13-4-6z"/><path class="bs-spark" d="M22 .6c.55 3.3 1.16 4 4.7 4.6-3.54.6-4.15 1.3-4.7 4.6-.57-3.3-1.16-4-4.7-4.6C20.84 4.6 21.43 3.9 22 .6Z"/></svg>';
function seasonButton(){
 return '<button id="bl-festival" type="button" aria-label="'+tr('เทศกาล','Festivals')+'" aria-expanded="false" aria-controls="bl-seasons">'+starDiamond+'</button>';
}
function seasonOptions(){
 const names=labels(), active=html.dataset.previewSeason||'auto';
 const ordered=[['auto'],...window.BlookCalendar.menu(new Date(),en),['normal']];
 return ordered.map(([key,date])=>
  '<button type="button" data-season-choice="'+key+'" aria-pressed="'+(active===key)+'">'+
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+symbols[key]+'"/></svg>'+
  '<span class="bs-name">'+names[key]+'</span>'+
  (date?'<small class="bs-date">'+date+'</small>':'')+'</button>').join('');
}
function showSeasons(open){
 const panel=one('#bl-seasons',drawer);
 const btn=one('#bl-festival',drawer);
 if(open)panel.innerHTML=seasonOptions();
 panel.hidden=!open;
 one('#bl-main',drawer).hidden=open;
 one('#bl-list',drawer).hidden=true;
 one('#bl-up',drawer).hidden=!open;
 one('#bl-title',drawer).textContent=open?tr('เทศกาล','Festivals'):tr('เมนู','Menu');
 btn.setAttribute('aria-expanded',String(open));
 drawer.scrollTop=0;
 if(open)one('#bl-up',drawer).focus({preventScroll:true});
 else btn.focus();
}
function applyPreview(key){
 document.dispatchEvent(new CustomEvent('blook:preview-welcome',{detail:key}));
}
function chooseSeason(key){
 if(!themes.includes(key))return;
 dismiss();
 applyPreview(key);
 if(home&&key!=='auto'){
  // Remove only a stale section fragment when travelling to the first welcome.
  if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);
  window.scrollTo({top:0,behavior:'instant'});
 }
}
function leavePreview(){
 const key=html.dataset.previewSeason;
 try{
  if(key&&key!=='auto'&&themes.includes(key)){
   sessionStorage.setItem(pendingKey,JSON.stringify({key,expires:Date.now()+60000}));
  }else sessionStorage.removeItem(pendingKey);
 }catch{/* With storage disabled, preview still works on the current page. */}
}
function restorePreview(cached){
 // A restored document's original navigation entry can itself be a reload.
 // Apply the current tab's choice without scrolling or removing deep links.
 let next='auto';
 try{
  const saved=sessionStorage.getItem(pendingKey);
  if(saved){
   sessionStorage.removeItem(pendingKey);
   const {key,expires}=JSON.parse(saved);
   const now=Date.now(), type=performance.getEntriesByType('navigation')[0]?.type;
   if((cached||type!=='reload')&&expires>now&&expires<=now+60000&&themes.includes(key))next=key;
  }
 }catch{/* Invalid or inaccessible handoff data always falls back to auto. */}
 if(next!==(html.dataset.previewSeason||'auto'))applyPreview(next);
}

function paint(){
 const all=tr('สินค้าทั้งหมด','All products'), book=tr('แคตตาล็อก','Catalog');
 const pdf=tr('ดาวน์โหลด PDF','Download PDF');
 const locale='<button type="button" id="bl-lang" aria-label="'+tr('เปลี่ยนเป็นภาษาอังกฤษ','Switch to Thai')+'">'+
   '<span class="'+(en?'lang-on':'')+'">EN</span> / <span class="'+(en?'':'lang-on')+'">TH</span></button>';
 const links=pages.map(p=>navLink(p)).join('');
 box.innerHTML=
  '<button type="button" id="bl-menu" aria-haspopup="dialog" aria-controls="bl-drawer" aria-expanded="false" aria-label="'+tr('เปิดเมนู','Open menu')+'">'+icon('menu')+'</button>'+
  (home?'':action('back','back',tr('ย้อนกลับ','Back')))+
  '<div id="bl-links"><button type="button" id="bl-direct" aria-haspopup="dialog">'+all+icon('next')+'</button>'+navLink(['catalog.html',book,book])+links+'</div>'+
  '<div id="bl-tools">'+locale+
  (catalog?action('download','download',pdf,'<span>'+tr('ดาวน์โหลด','Download')+'</span>PDF'):'')+
  (home?action('search','search',tr('ค้นหาสินค้า','Search products'))+action('bag','bag',tr('สั่งซื้อ','Where to buy')):'')+
  (car?'<a id="bl-ask" href="#scents" aria-label="'+tr('สอบถามสินค้า','Enquire')+'">'+icon('bag')+'</a>':'')+
  '</div><a id="bl-brand" href="'+here('#top')+'" aria-label="BLOOK Living · '+tr('หน้าแรก','Home')+'">'+brand+'</a>';
 drawer.innerHTML='<div class="bn-shell"><div class="bn-head"><button id="bl-up" type="button" hidden>'+icon('back')+tr('กลับ','Back')+'</button><span id="bl-title">'+tr('เมนู','Menu')+'</span>'+action('close','close',tr('ปิดเมนู','Close menu'))+'</div>'+
  '<div id="bl-main"><div class="bn-feature"><button type="button" id="bl-products" aria-controls="bl-list" aria-expanded="false">'+icon('grid')+all+icon('next')+'</button>'+
  navLink(['catalog.html',book,book],icon('book'))+'</div>'+
  '<div class="bn-pages">'+(legacy?'<a href="'+url('landing.html#products')+'">Landing · '+tr('สินค้า','Products')+'</a><a href="'+url('landing.html#contact')+'">Landing · '+tr('ติดต่อ','Contact')+'</a><a href="'+url('3d.html')+'">3D Experience</a>':'')+links+'</div>'+
  (catalog?'<div class="bn-extra">'+action('share','share',tr('แชร์แคตตาล็อก','Share catalog'),tr('แชร์','Share'))+action('chat','chat',tr('แชตและสั่งซื้อ','Chat & shop'),tr('แชตและสั่งซื้อ','Chat & shop'))+'</div>':'')+
  '<div class="bn-tail"><a href="'+here('#top')+'">BLOOK LIVING</a>'+seasonButton()+'<a id="bl-staff" href="https://packingrec.netlify.app/" target="_blank" rel="noopener noreferrer" aria-label="BLOOK Admin">'+icon('gem')+'</a></div></div>'+
  '<div id="bl-seasons" hidden></div><div id="bl-list" hidden>'+products.map(([key,name,image,th,eng])=>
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
 one('#bl-seasons',drawer).hidden=true;
 one('#bl-festival',drawer).setAttribute('aria-expanded','false');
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
drawer.addEventListener('cancel',e=>{e.preventDefault();if(!one('#bl-seasons',drawer).hidden)showSeasons(false);else if(!one('#bl-list').hidden)showList(false);else dismiss()});
drawer.addEventListener('click',e=>{
 if(e.target===drawer&&e.clientX>=drawer.getBoundingClientRect().right){dismiss();return}
 const el=e.target.closest('button,a');if(!el)return;
 if(el.id==='bl-festival'){showSeasons(true);return}
 if(el.id==='bl-up'&&!one('#bl-seasons',drawer).hidden){showSeasons(false);return}
 if(el.dataset.seasonChoice){chooseSeason(el.dataset.seasonChoice);return}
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
 // Chromium can restore a cached page before the departing page's pagehide.
 // Hand off on history traversal first, and never write it a second time.
 let traversing=false;
 window.navigation?.addEventListener('navigate',e=>{
  traversing=e.navigationType==='traverse'&&!e.destination.sameDocument;
  if(!traversing)return;
  leavePreview();
  e.signal.addEventListener('abort',()=>{
   if(!traversing)return;
   traversing=false;
   try{sessionStorage.removeItem(pendingKey)}catch{}
  },{once:true});
 });
 window.addEventListener('pagehide',()=>{
  if(!traversing)leavePreview();
  traversing=false;
 });
 restorePreview(false);
 if(home){
  sheets();
  if(location.hash==='#festival-picker'){
   history.replaceState(history.state,'',location.pathname+location.search);
   openNav();showSeasons(true);
  }
 }
 window.addEventListener('pageshow',e=>{
  if(!e.persisted)return;
  if(read()!==(en?'en':'th'))applyLang(!en);
  restorePreview(true);
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
