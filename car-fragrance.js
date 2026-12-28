(() => {
 const copy=Array.from(document.querySelectorAll('#car-fragrance [data-car-en],#car-experience [data-car-en]'),el=>[el,el.textContent]);
 function sync(){for(const [el,th] of copy)el.textContent=document.documentElement.lang==='en'?el.dataset.carEn:th}
 document.addEventListener('blook:lang',sync);sync();
})();

(() => {
 'use strict';
 const box=document.getElementById('car-experience');
 if(!box)return;
 const q=selector=>box.querySelector(selector);
 const params=new URLSearchParams(location.search);
 let n=carIndex(params.get('car')),packed=params.get('view')!=='bottle';
 const swatches=q('.car-swatches'),zoom=q('#car-zoom');
 const english=()=>document.documentElement.lang==='en';
 const t=(th,en)=>english()?en:th;
 const images=Array.from(box.querySelectorAll('.car-picture'));
 const views=Array.from(box.querySelectorAll('[data-car-view]'));
 const choices=BLOOK_CAR.map((entry,i)=>{
   const button=document.createElement('button');
   button.type='button';
   button.dataset.carChoice=String(i+1).padStart(2,'0');
   button.style.setProperty('--swatch',entry.swatch);
   const dot=document.createElement('i');
   dot.setAttribute('aria-hidden','true');
   button.append(dot,entry.name);
   swatches.append(button);
   button.onclick=()=>{n=i;render(true)};
   return button;
 });
 const selection=()=>carSelection(n,packed,english());
 const buy=()=>{
   const choice=selection();
   order(choice.id,choice);
 };
 function render(animate=false){
   const {name,shade,accent}=BLOOK_CAR[n];
   const {mood,notes,thai}=BLOOK_SCENTS[name];
   const choice=selection();
   const shot=packed?t('บรรจุภัณฑ์','Packaging'):t('ขวดน้ำหอม','Bottle');
   box.style.setProperty('--car-tint',shade);
   box.style.setProperty('--car-ink',accent);
   box.style.setProperty('--car-x',(n%2)*100+'%');
   box.style.setProperty('--car-y',n>1?'100%':'0%');
   box.dataset.view=packed?'pack':'bottle';
   images.forEach(img=>img.setAttribute('aria-label',name+' · '+shot));
   q('.car-still').setAttribute('aria-label',t('ขยายภาพ ','Enlarge ')+name+' · '+shot);
   zoom.setAttribute('aria-label',name+' · '+shot);
   q('.car-close').setAttribute('aria-label',t('ปิด','Close'));
   q('.car-views').setAttribute('aria-label',t('ภาพสินค้า','Product views'));
   swatches.setAttribute('aria-label',t('เลือกกลิ่นน้ำหอมรถ','Choose a car scent'));
   choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
   views.forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.carView==='pack')===packed)));
   q('.car-id').textContent=choice.code;
   q('.car-name').textContent=name;
   q('.car-mood').textContent=mood[Number(english())];
   const dl=q('dl');
   dl.replaceChildren();
   t(thai,notes).forEach((value,i)=>{
     const dt=document.createElement('dt'),dd=document.createElement('dd');
     dt.textContent=t(['กลิ่นแรก','กลิ่นกลาง','กลิ่นฐาน'],['Top','Middle','Base'])[i];
     dd.textContent=value;
     dl.append(dt,dd);
   });
   q('.car-enquire span').textContent=t('เลือกช่องทางสั่งซื้อ','Where to buy')+' · '+name;
   q('.car-more').href='car-fragrance.html?'+choice.query+'#scents';
   if(animate){
     if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
       images[0].animate?.([{opacity:.45},{opacity:1}],{duration:340,easing:'ease-out'});
     }
     if(location.hash==='#car-experience'&&location.protocol!=='file:'){
       const url=new URL(location.href);
       for(const [k,v] of new URLSearchParams(choice.query))url.searchParams.set(k,v);
       history.replaceState(history.state,'',url);
     }
   }
 }
 views.forEach(button=>button.onclick=()=>{packed=button.dataset.carView==='pack';render(true)});
 q('.car-still').onclick=()=>zoom.showModal();
 zoom.onclick=e=>{if(e.target===zoom||e.target.closest('.car-close'))zoom.close()};
 q('.car-enquire').onclick=buy;
 document.addEventListener('blook:lang',()=>render());
 window.addEventListener('popstate',()=>{
   if(location.hash!=='#car-experience')return;
   const p=new URLSearchParams(location.search);
   n=carIndex(p.get('car'));packed=p.get('view')!=='bottle';render();
 });
 render();
 // Arrivals from the dedicated collection see their exact choice and the
 // same store links. Remove the one-shot flag before opening the dialog.
 if(params.get('buy')==='car'&&location.hash==='#car-experience'){
   const url=new URL(location.href);
   url.searchParams.delete('buy');
   if(location.protocol!=='file:')history.replaceState(history.state,'',url);
   box.scrollIntoView({block:'start',behavior:'instant'});
   q('.car-enquire').focus({preventScroll:true});
   buy();
 }
})();
