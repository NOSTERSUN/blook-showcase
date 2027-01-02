/* BLOOK · TOGO. The storefront swatch is the single source of truth.
   Four at-home loops and the separate unboxing play when visible. */
(() => {
  'use strict';
  const seat = document.querySelector('#sofa-experience');
  if (!seat || !seat.querySelector('.bk71-visual') || document.getElementById('togo-at-home')) return;
  const t = (th,en) => document.documentElement.lang.startsWith('en') ? en : th;
  const root = 'media/sofa-718/';
  const films = {
    brown:['น้ำตาล','Brown',5.23,'อ่านหนังสือริมหน้าต่าง','Reading beside the window'],
    orange:['ส้ม','Orange',8.10,'จิบเครื่องดื่มริมหน้าต่าง','A drink by the window'],
    white:['ขาว','White',6.17,'เอนหลังเล่นมือถือ','Leaning back with a phone'],
    yellow:['เหลือง','Yellow',8.17,'นั่งไขว่ห้างอ่านแท็บเล็ต','Catching up on a tablet'],
    unbox:['แกะกล่อง','Unboxing',15,'','']
  };
  const label=key=> t(films[key][0],films[key][1]);
  const keys = Object.keys(films).slice(0,4);
// The four separate films run on their original clocks. Only swatches change the product.
  const gallery=document.createElement('section');
  gallery.id='togo-at-home';
  gallery.setAttribute('aria-labelledby','tg20-title');
  gallery.innerHTML=`
    <div class="tg20-intro">
      <div class="tg20-word">
        <div class="tg20-kicker">TOGO Sofa <i></i> At Home</div>
        <h2 id="tg20-title">Slow <em>Afternoons</em></h2>
        <p></p>
      </div>
      <div class="tg20-window"><img loading="lazy" decoding="async" src="media/lounge.webp" alt=""></div>
    </div>
    <div class="tg20-grid">${keys.map(key=>`
      <figure class="tg20-shot">
        <video muted playsinline loop preload="none" disablepictureinpicture data-shade="${key}"></video>
        <figcaption>${films[key][1]}</figcaption>
      </figure>`).join('')}
    </div>`;

  const packing=document.createElement('section');
  packing.id='togo-unbox';
  packing.setAttribute('aria-labelledby','tg20-pack');
  packing.innerHTML=`
    <div class="tg20-essay">
      <div class="tg20-kicker">TOGO Sofa <i></i> Unboxing</div>
      <h2 id="tg20-pack">Compress <br><em>Delivery</em></h2>
      <p class="tg20-sub"></p>
      <p class="tg20-body"></p>
    </div>
    <figure class="tg20-open"><video muted playsinline loop preload="none" disablepictureinpicture data-shade="unbox"></video></figure>`;
  seat.after(gallery);
  (document.getElementById('togo-materials')||gallery).after(packing);

  const zones=[gallery.querySelector('.tg20-grid'),packing.querySelector('.tg20-open')].map(node=>({
    node,clips:[...node.querySelectorAll('video')],active:false
  }));
  function captions(){
    gallery.querySelector('p').textContent=t('สี่สี สี่มุมโปรด สำหรับบ่ายที่ไม่ต้องรีบไปไหน','Four colours, four ways to spend an unhurried afternoon.');
    for(const v of zones[0].clips){
      const k=v.dataset.shade;
      v.setAttribute('aria-label',t(films[k][3]+' บน TOGO สี'+label(k),films[k][4]+' on TOGO in '+label(k)));
    }
    packing.querySelector('.tg20-sub').innerHTML='<strong>Compress Sofa</strong> '+t('โซฟาทั้งตัวในกล่องเดียว','One sofa, one box');
    packing.querySelector('.tg20-body').textContent=t(
      'เราอัดม้วน TOGO ให้กะทัดรัด จึงใช้พื้นที่ขนส่งน้อยลงและขนผ่านประตูหรือทางเดินแคบได้ง่ายขึ้น พอถึงมุมโปรด เพียงเปิดกล่อง คลี่โซฟา แล้วปล่อยให้เบาะคืนรูป',
      'We compress and roll TOGO so it takes up less room in transit and fits more easily through doors and narrow hallways. Choose your spot, open the box, unroll the sofa and let it regain its shape.');
    zones[1].clips[0].setAttribute('aria-label',t('ย้ายกล่อง TOGO เปิดกล่อง คลี่โซฟา และลองนั่ง','Moving, unboxing, unrolling and sitting on TOGO'));
  }
  captions();
  document.addEventListener('blook:lang',captions);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const pending=new WeakSet(), blocked=new WeakSet(), restarted=new WeakSet();
  let leftPage=false,scheduled=false;
  function runClip(v,zone){
    if(!v.paused||pending.has(v)||blocked.has(v))return;
    v.defaultMuted=v.muted=true;
    v.playsInline=v.loop=true;
    v.autoplay=true;
    if(!v.hasAttribute('src'))v.src=root+v.dataset.shade+'.mp4';
    pending.add(v);
    v.play().catch(e=>{
      if(e.name!=='AbortError')blocked.add(v);
    }).finally(()=>{
      pending.delete(v);
      if(!zone.active)v.pause();
      else if(v.paused&&!blocked.has(v)&&!restarted.has(v)){restarted.add(v);queueFrame()}
    });
  }
  function driveGallery(){
    const awake=!leftPage&&!document.hidden&&!reduced.matches&&!navigator.connection?.saveData&&!document.querySelector('dialog[open]');
    const top=document.querySelector('header')?.offsetHeight||0;
    for(const zone of zones){
      const r=zone.node.getBoundingClientRect();
      const near=r.height>0 && r.top<innerHeight+350 && r.bottom>-350;
      const active=!!(awake && near && r.top<innerHeight && r.bottom>top);
      zone.active=active;
      for(const v of zone.clips){
        if(near&&!v.hasAttribute('poster'))v.poster=root+v.dataset.shade+'.webp';
        if(active)runClip(v,zone);
        else{
          restarted.delete(v);
          if(v.autoplay)v.autoplay=false;
          if(!v.paused)v.pause();
        }
      }
    }
  }
  function queueFrame(){
    if(scheduled)return;
    scheduled=true;
    requestAnimationFrame(()=>{scheduled=false;driveGallery()});
  }
  const sizes=window.ResizeObserver&&new ResizeObserver(queueFrame);
  const seen=window.IntersectionObserver&&new IntersectionObserver(queueFrame,{rootMargin:'350px 0px'});
  for(const zone of zones){
    sizes?.observe(zone.node);
    seen?.observe(zone.node);
    for(const v of zone.clips){
      v.addEventListener('playing',()=>{restarted.delete(v);if(!zone.active)v.pause()});
      v.addEventListener('error',()=>blocked.add(v));
    }
  }
  function retry(){
    for(const zone of zones)for(const v of zone.clips)if(!v.error)blocked.delete(v);
    driveGallery();
  }
  window.addEventListener('pointerdown',retry,{passive:true});
  window.addEventListener('pageshow',()=>{leftPage=false;retry()});
  window.addEventListener('pagehide',()=>{leftPage=true;driveGallery()});
  for(const name of ['load','resize','scroll','hashchange'])window.addEventListener(name,queueFrame,{passive:true});
  document.addEventListener('visibilitychange',driveGallery);
  reduced.addEventListener?.('change',driveGallery);
  navigator.connection?.addEventListener?.('change',driveGallery);
  new MutationObserver(driveGallery).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
  queueFrame();
})();
