(() => {
 const one=s=>document.querySelector(s);
 const all=s=>Array.from(document.querySelectorAll(s));
 const root=document.documentElement;
 const scents=[
  ['Four Seasons','#f4ecdf','#694426'],
  ['Marriott','#f4e7e4','#702533'],
  ['Shangri-La','#eaecdf','#414927'],
  ['Sheraton','#e6ebef','#1c324c']
 ].map(([name,shade,accent])=>{
   const {mood,thai,notes}=BLOOK_SCENTS[name];
   return [name,shade,accent,...mood,thai,notes];
 });
 const variants=all('.variants button'), views=all('.view-switch button'), zoom=one('#zoom');
 const localText=all('[data-en]').map(el=>[el,el.textContent,el.dataset.en]);
 let en=false, current=0, packed=false;
 try{en=localStorage.getItem('blook-lang')==='en'}catch{}
 const t=(th,eng)=>en?eng:th;
 const attr=(selector,value)=>one(selector).setAttribute('aria-label',value);
 function update(animated=false){
  const [name,shade,accent,th,english,notesTH,notesEN]=scents[current];
  const number='0'+(current+1);
  root.style.setProperty('--shade',shade);root.style.setProperty('--accent',accent);
  root.style.setProperty('--pos',(current%2*100)+'% '+(current>1?100:0)+'%');
  views.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(packed))));
  variants.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));
  all('.scene').forEach(el=>{el.className='scene '+(packed?'pack':'bottle')});
  const label=name+' · '+(packed?t('บรรจุภัณฑ์','Packaging'):t('ขวดแก้วลายเส้นสีขาวนูน','Glass bottle with raised white artwork'));
  attr('#portrait',t('ขยายภาพ ','Enlarge ')+label);attr('#zoom .scene',label);
  one('#count').textContent=number+' / 04';one('#name').textContent=name;
  one('#blurb').textContent=t(th,english);
  const dl=one('#notes');dl.replaceChildren();
  t(notesTH,notesEN).forEach((v,i)=>{
   const dt=document.createElement('dt'),dd=document.createElement('dd');
   dt.textContent=['Top','Middle','Base'][i];dd.textContent=v;dl.append(dt,dd);
  });
  const link=one('#contact'),id='BLOOK Car Fragrance '+number+' '+name+' 8 ml';
  link.querySelector('span').textContent=t('สอบถาม '+name+' ทาง LINE','Ask about '+name+' on LINE');
  link.href='https://line.me/R/oaMessage/%40blookliving/?'+encodeURIComponent(t('สนใจ '+id+' ขอทราบราคาและช่องทางสั่งซื้อ','Hello, could you share the price and availability of '+id+'?'));
  if(animated&&!matchMedia('(prefers-reduced-motion: reduce)').matches)one('#portrait .scene').animate([{opacity:.4},{opacity:1}],{duration:360,easing:'ease-out'});
 }
 function language(){
  root.lang=en?'en':'th';
  localText.forEach(([el,a,b])=>el.textContent=t(a,b));
  attr('#language',t('Switch to English','เปลี่ยนเป็นภาษาไทย'));
  attr('.inquire',t('เลือกกลิ่นเพื่อสอบถามราคา','Choose a scent to enquire'));
  attr('#zoom',t('ภาพสินค้า','Product photograph'));attr('#zoom button',t('ปิด','Close'));
  attr('.macro',t('ขวด Four Seasons และสติกเกอร์พื้นใสเส้นขาวนูน','Four Seasons bottle with a clear label and raised white ink'));
  attr('.drive',t('น้ำหอมแขวนรถในแสงยามเย็นหน้าโรงแรม','Car fragrance in the evening light outside a hotel'));
  update();
 }
 one('#language').onclick=()=>{en=!en;try{localStorage.setItem('blook-lang',en?'en':'th')}catch{}language()};
 variants.forEach((btn,i)=>btn.onclick=()=>{current=i;update(true)});
 views.forEach((btn,i)=>btn.onclick=()=>{packed=!!i;update(true)});
 one('#portrait').onclick=()=>zoom.showModal();
 zoom.onclick=()=>zoom.close();
 language();
})();
