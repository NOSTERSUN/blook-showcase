/* BLOOK Living — Gallery & application artwork. Load after the V7 page scripts. */
(() => {
  'use strict';
  const base = new URL('assets/icons/brands/', document.currentScript.src);
  const en = () => document.documentElement.lang === 'en';
  const pick = (th,eng) => en() ? eng : th;
  const art = [
    {name:'Home Fragrance', th:'ก้านหอม', room:'มุมโปรดในบ้าน', english:'A favourite corner', focus:'57% 78%',
      files:[
        ['media/life-06.webp','ก้านหอมบนโต๊ะข้างโซฟา','Diffuser on the side table'],
        ['media/life-07.webp','ขวดก้านหอมบนผ้าซาติน','Pocket Hotel on satin'],
        ['media/life-03.webp','ขวดก้านหอมในแสงยามเย็น','A diffuser in the evening light'],
        ['assets/gallery/living-pocket-04-knit.webp','ก้านหอม Pocket Hotel','Pocket Hotel diffuser']
      ]},
    {name:'Argo Pillow', th:'หมอน', room:'ห้องนอน', english:'The bedroom', focus:'50% 67%',
      files:[
        ['media/life-16.webp','หมอนข้างหน้าต่าง','Pillow beside the window'],
        ['media/life-17.webp','หมอนกับโคมไฟหัวเตียง','Pillow and bedside lamp'],
        ['media/life-14.webp','หมอนบนผ้าปูเตียงสีขาว','Argo on white linen'],
        ['media/life-26.webp','รายละเอียดชั้นหมอน','Layers of the Argo pillow']
      ]},
    {name:'TOGO Sofa', th:'โซฟา', room:'ห้องนั่งเล่น', english:'The living room', focus:'50% 67%',
      files:[
        ['media/sofa.webp','โซฟาริมหน้าต่างในห้องนั่งเล่น','A living room with a city view'],
        ['media/lounge.webp','โซฟาคู่ในลานต้นไม้','A pair of sofas in the courtyard'],
        ['assets/gallery/sofa-02.jpg','มุมพักผ่อนในสวน','A garden retreat'],
        ['assets/gallery/sofa-03.jpg','มุมอ่านหนังสือ','A reading nook']
      ]}
  ];
  function gallery() {
    const section=document.querySelector('main section#gallery.living');
    if (!section || !document.querySelector('#lightbox') || typeof window.bkZoom!=='function') return;
    const link=section.querySelector('a[href*="gallery.html"]');
    if (!link) return;
    section.classList.replace('living','bk72-gallery');
    section.setAttribute('aria-labelledby','bk72-heading');
    section.innerHTML='<div class="bk72-intro"><span class="micro">AT HOME WITH BLOOK</span><h2 id="bk72-heading">The art of <em>living</em></h2></div><div class="bk72-images"></div>';
    link.innerHTML='<span></span><svg aria-hidden="true"><use href="#out"/></svg>';
    section.append(link);
    // Only settle a direct link, never pull a visitor back after a gesture or Back.
    if(location.hash==='#gallery' && performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){
      const stop=new AbortController();
      const abort=()=>stop.abort();
      for(const event of ['wheel','touchstart','pointerdown','keydown','hashchange','pagehide'])
        window.addEventListener(event,abort,{once:true,passive:true,signal:stop.signal});
      const settle=()=>Promise.resolve(document.fonts?.ready).then(()=>requestAnimationFrame(()=>{
        if(!stop.signal.aborted && location.hash==='#gallery')
          section.scrollIntoView({block:'start',behavior:'instant'});
        abort();
      }));
      if(document.readyState==='complete') settle();
      else window.addEventListener('load',settle,{once:true,signal:stop.signal});
    }
    const tiles=art.map(group=>{
      const shots=group.files.map(([src,th,en])=>({src,th,en}));
      const tile=document.createElement('button');
      tile.type='button';
      tile.className='bk72-album';
      tile.setAttribute('aria-haspopup','dialog');
      tile.innerHTML='<span class="bk72-photo"><img loading="lazy" decoding="async" alt=""><span class="bk72-count" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m4 18 5-5 3 3 4-5 5 6"/></svg> '+shots.length+'</span></span><span class="bk72-caption"><span class="bk72-room"></span><span class="bk72-product"></span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h16m-8-8 8 8-8 8"/></svg></span>';
      const img=tile.querySelector('img');
      img.src=shots[0].src;
      img.style.objectPosition=group.focus;
      tile.querySelector('.bk72-product').textContent=group.name;
      tile.onclick=()=>window.bkZoom(shots,0,group.name);
      section.querySelector('.bk72-images').append(tile);
      return ()=>{
        img.alt=pick(shots[0].th,shots[0].en);
        tile.querySelector('.bk72-room').textContent=pick(group.th+' · '+group.room,group.english);
        tile.setAttribute('aria-label',pick('ชมภาพ'+group.th+' '+group.name+' ทั้ง '+shots.length+' ภาพ','View '+group.name+' gallery, '+shots.length+' photos'));
      };
    });
    function translate(){
      link.firstElementChild.textContent=pick('ชมแกลเลอรีทั้งหมด','View full gallery');
      tiles.forEach(update=>update());
    }
    translate();
    document.addEventListener('blook:lang',translate);
  }
  const domains={'tiktok.com':'tiktok','shopee.co.th':'shopee','lazada.co.th':'lazada','thaimart.com':'thaimart','etsy.com':'etsy','line.me':'line','lin.ee':'line','m.me':'messenger','messenger.com':'messenger','instagram.com':'instagram','facebook.com':'facebook','lemon8-app.com':'lemon8','wa.me':'whatsapp'};
  const labels={tiktok:'TikTok',shopee:'Shopee',lazada:'Lazada',thaimart:'Thaimart',etsy:'Etsy',line:'LINE',messenger:'Messenger',facebook:'Facebook',instagram:'Instagram',lemon8:'Lemon8',whatsapp:'WhatsApp'};
  function key(a){
    if (a.protocol==='tel:') return 'phone';
    const d=Object.keys(domains).find(d=>a.hostname===d || a.hostname.endsWith('.'+d));
    return domains[d];
  }
  function logo(k) {
    if(k==='phone'){
      const span=document.createElement('span');
      span.className='bk72-phone';
      span.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h3l1.8 4.8-2.1 2.1a16 16 0 0 0 6.4 6.4l2.1-2.1L21 16v3a2 2 0 0 1-2.2 2C10 20.2 3.8 14 3 5.2A2 2 0 0 1 5 3Z"/></svg>';
      return span;
    }
    const img=new Image(38,38);
    img.alt='';
    img.className='bk72-logo';
    img.onerror=()=>{img.hidden=true;};
    img.src=new URL(k+'.jpg',base).href;
    return img;
  }
  // Social profiles are distinct from a share action and from the shop links.
  const socialProfiles=[
    ['Instagram','https://www.instagram.com/blook.living?igsh=ZTF6eTQ2OWIweGNm'],
    ['TikTok','https://www.tiktok.com/@blookliving'],
    ['Lemon8','https://www.lemon8-app.com/@blookliving?language=th&region=th'],
    ['Facebook.Blook Living','https://www.facebook.com/profile.php?id=61578744795967'],
    ['Facebook · Pillow','https://www.facebook.com/profile.php?id=61587451205315']
  ];
  function addSocial(actions){
    if(actions.querySelector('.bk-social'))return;
    const row=document.createElement('div');
    row.className='fab-row bk-social';
    row.setAttribute('role','group');
    row.setAttribute('aria-label','Social');
    const heading=document.createElement('span');
    heading.className='fab-row-label';
    heading.textContent='Social';
    row.append(heading);
    for(const [name,url] of socialProfiles){
      const a=document.createElement('a');
      a.className='fab-mini';
      a.dataset.profile=name;
      a.href=url;
      a.target='_blank';
      a.rel='noopener noreferrer';
      row.append(a);
    }
    actions.append(row);
  }
  function mini(a){
    const k=key(a);
    if(!k || a.dataset.bk72) return;
    a.dataset.bk72=k;
    const label=document.createElement('span');
    label.className='bk72-label';
    a.replaceChildren(logo(k),label);
    function translate(){
      label.textContent=a.dataset.profile||(k==='phone'?pick('โทร','Call'):labels[k]);
      if(a.dataset.profile==='Facebook.Blook Living'){
        label.replaceChildren('Facebook.',document.createElement('wbr'),'Blook Living');
      }
      if(a.dataset.profile==='Facebook · Pillow'){
        label.replaceChildren('Facebook ·',document.createElement('br'),' Pillow');
      }
      a.title=a.dataset.profile||(k==='tiktok'?'TikTok Shop':label.textContent);
      a.setAttribute('aria-label',a.title);
    }
    translate();
    if(k==='phone') document.addEventListener('blook:lang',translate);
  }
  function brandLink(a) {
    const k=key(a);
    if(!labels[k] || a.querySelector('.bk72-logo')) return;
    if(a.matches('.where')) a.querySelector(':scope > svg:first-child:not(.link-arrow)')?.remove();
    a.prepend(logo(k));
  }
  function share(btn){
    const spot=btn.querySelector('.ss-ic,.ic');
    if(!spot||spot.querySelector('.bk72-logo')) return;
    const name=btn.dataset.k || btn.getAttribute('onclick')?.match(/shareVia\(['"](\w+)/)?.[1];
    const k=btn.matches('a')?key(btn):{line:'line',fb:'facebook',ig:'instagram',igstory:'instagram',tt:'tiktok',wa:'whatsapp',ms:'messenger'}[name];
    if(!k) return;
    spot.classList.add('bk72-share');
    spot.replaceChildren(logo(k));
  }
  // Some interior V7 pages predate the Thaimart entry in the homepage list.
  function ensureShop(host){
    if(!host || host.querySelector('a[href*="thaimart.com"]')) return;
    const etsy=host.querySelector('a[href*="etsy.com"]');
    if(!etsy) return;
    const item=document.createElement('a');
    item.href='https://app.thaimart.com/s/blook-living-1eAZ2Y';
    item.rel='noopener noreferrer';
    item.target='_blank';
    item.className=etsy.className;
    if(etsy.classList.contains('it')) item.innerHTML='<span class="ic"></span>Thaimart';
    etsy.before(item);
  }
  function watch(node,handler){
    if(!node) return;
    const render=()=>handler(node);
    render();
    new MutationObserver(render).observe(node,{childList:true});
  }
  function setupFab(fab) {
    if(fab.dataset.bk72) return;
    const actions=fab.querySelector('.fab-actions'), toggle=fab.querySelector('.fab-toggle');
    if(!actions||!toggle) return;
    fab.dataset.bk72='true';
    actions.id ||= fab.id+'-actions';
    toggle.setAttribute('aria-controls',actions.id);
    const openIcon=toggle.querySelector('.fab-open-ic');
    if(openIcon) openIcon.innerHTML='<path d="M4 17.5A9 9 0 0 1 3 12C3 7 6.8 3.5 12 3.5s9 3.5 9 8.5-3.8 8.5-9 8.5a10 10 0 0 1-4.4-1L3 21Z"/><path d="M8 12h.22M12 12h.22M16 12h.22" stroke-width="2.4"/>';
    const close=toggle.querySelector('.fab-close-ic');
    if(close) close.innerHTML='<path d="M6 6l12 12M6 18 18 6"/>';
    const send=fab.querySelector('.fab-share svg');
    if(send) send.innerHTML='<path d="M12 15V3M7.5 7.5 12 3l4.5 4.5M7 10H5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2"/>';
    ensureShop(actions.querySelector('#bk-order-mini'));
    addSocial(actions);
    actions.querySelectorAll('a.fab-mini').forEach(mini);
    watch(actions.querySelector('#bk-order-mini,#fab-order-mini'),n=>n.querySelectorAll('a').forEach(mini));
    const headings=actions.querySelectorAll('.fab-row:not(.bk-social) .fab-row-label');
    function sync(){
      const on=fab.classList.contains('open');
      actions.inert=!on;
      if(!on)actions.scrollTop=0;
      if(headings[0])headings[0].textContent=pick('สั่งซื้อ','Order');
      if(headings[1])headings[1].textContent=pick('ติดต่อ','Contact');
      const phone=actions.querySelector('[data-bk72="phone"]');
      if(phone){
        phone.title=pick('โทร','Call');
        phone.setAttribute('aria-label',phone.title);
        phone.querySelector('.bk72-label').textContent=phone.title;
      }
      toggle.setAttribute('aria-expanded',String(on));
      toggle.title=on?pick('ปิดเมนู','Close menu'):pick('สั่งซื้อ ติดต่อ และ Social','Order, contact & social');
      toggle.setAttribute('aria-label',toggle.title);
    }
    sync();
    new MutationObserver(sync).observe(fab,{attributes:true,attributeFilter:['class']});
    new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    document.addEventListener('blook:lang',sync);
    toggle.addEventListener('click',e=>{
      if(e.detail===0 && fab.classList.contains('open')) requestAnimationFrame(()=>actions.querySelector('a')?.focus({preventScroll:true}));
    });
    fab.addEventListener('keydown',e=>{
      if(e.key==='Escape'){fab.classList.remove('open');toggle.focus({preventScroll:true});}
    });
  }
  function init(){
    gallery();
    document.querySelectorAll('.contact-fab').forEach(setupFab);
    document.querySelectorAll('#buy .where,footer nav a[href^="https:"]').forEach(brandLink);
    watch(document.querySelector('#inside'),n=>n.querySelectorAll('.channel a[href^="https:"]').forEach(brandLink));
    document.querySelectorAll('#share-grid,#bk-share-grid').forEach(n=>watch(n,el=>{ensureShop(el);el.querySelectorAll('button,a.it').forEach(share);}));
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
