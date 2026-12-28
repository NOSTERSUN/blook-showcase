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
  const steps=[
    [0,'ลากกล่อง','Move'],
    [2.2,'เปิดกล่อง','Unbox'],
    [5.5,'คลี่โซฟา','Unroll'],
    [11.1,'ลองนั่ง','Sit back']
  ];
  const icon = (d,solid=false) => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${d}" ${solid?'fill="currentColor" stroke="none"':''}/></svg>`;
  const play=icon('M7 4.5Q7 3 8.4 3.9L20 11.25Q21.1 12 20 12.75L8.4 20.1Q7 21 7 19.5Z',true);
  const pause=icon('M6 4H10V20H6ZM14 4H18V20H14Z',true);
  const expand=icon('M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15');
  const close=icon('M5 5L19 19M19 5L5 19');
  const time = n => '0:'+String(Math.floor(n||0)).padStart(2,'0');
  const label=key=> t(films[key][0],films[key][1]);
  const heading=key=>key==='unbox'?t('จากกล่องสู่โซฟา','From box to sofa'):t('ลองนั่ง · สี','See it in ')+label(key);
  const keys = Object.keys(films).slice(0,4);
  const chips=()=>Array.from(seat.querySelectorAll('[data-bk="chip"]'));
  const current=()=>keys.find(k=>films[k].slice(0,2).includes(chips().find(b=>b.getAttribute('aria-pressed')==='true')?.textContent.trim()))||'brown';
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
      <h2 id="tg20-pack">From box<br> to <em>sofa</em></h2>
      <p class="tg20-sub"></p>
      <p class="tg20-body"></p>
      <p class="tg20-note"></p>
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
    packing.querySelector('.tg20-sub').textContent=t('โซฟาทั้งตัว ในกล่องเดียว','A full-sized seat in a single box');
    packing.querySelector('.tg20-body').textContent=t(
      'เราแพ็ก TOGO แบบอัดม้วน เพื่อประหยัดพื้นที่ขนส่งและช่วยให้ย้ายผ่านประตูได้ง่ายขึ้น เมื่อถึงมุมที่ชอบ แค่เปิดกล่อง คลี่โซฟา แล้วรอให้เบาะคืนรูป',
      'We compress and roll TOGO to take up less space in transit and make it easier to move through doorways and narrow halls. Find your favourite spot, open the box, unroll the sofa and give it time to regain its shape.');
    packing.querySelector('.tg20-note').textContent=t('ภาพเร่งเวลา · เบาะใช้เวลาคืนรูปนานกว่าที่เห็น','Time-lapse · The sofa takes longer to recover than shown.');
    zones[1].clips[0].setAttribute('aria-label',t('ย้ายกล่อง TOGO เปิดกล่อง คลี่โซฟา และลองนั่ง','Moving, unboxing, unrolling and sitting on TOGO'));
  }
  captions();
  document.addEventListener('blook:lang',captions);
  const tools=document.getElementById('contact-fab');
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
      if(zone===zones[0]&&tools){
        const overlap=innerWidth<=569 && r.top<innerHeight-14 && r.bottom>innerHeight-121;
        tools.classList.toggle('tg20-clear',overlap);
      }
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

  // One reusable native dialog. Keep the complete 9:16 frame visible on small screens.
  const d=document.createElement('dialog');
  d.id='tg18-player';
  d.setAttribute('aria-labelledby','tg18-name');
  d.innerHTML=`<div class="tg18-screen">
      <video muted playsinline preload="none" disablepictureinpicture></video>
      <button type="button" class="tg18-centre" data-action="toggle">${play}</button>
      <p class="tg18-error" role="status" hidden></p>
      <div class="tg18-playbar">
       <button type="button" data-action="toggle">${play}</button>
       <input type="range" min="0" step="0.05" value="0">
       <span class="tg18-clock"></span>
       <button type="button" data-action="expand">${expand}</button>
      </div>
    </div>
    <div class="tg18-edit">
      <div class="tg18-line"><span>TOGO &nbsp; / &nbsp; BLOOK LIVING</span>
      <button type="button" data-action="close">${close}</button></div>
      <div class="tg18-text"><h2 id="tg18-name"></h2><p></p></div>
      <div class="tg18-choices"></div>
      <button type="button" data-action="other"></button>
    </div>`;
  document.body.append(d);
  const find=selector=>d.querySelector(selector);
  const video=find('video'), clock=find('.tg18-clock'), range=find('input'), choices=find('.tg18-choices');
  const err=find('.tg18-error'), expandBtn=find('[data-action="expand"]');
  const screen=find('.tg18-screen');
  const other=find('[data-action="other"]');
  let film, opener, lastBeat=-1;
  const duration=()=> Number.isFinite(video.duration) && video.duration>0 ? video.duration : films[film][2];
  function mark(){
    if(!d.open)return;
    const value=video.currentTime||0;
    range.max=duration();
    range.value=value;
    range.style.setProperty('--progress', Math.min(100,100*value/duration())+'%');
    clock.textContent=time(value)+' / '+time(duration());
    range.setAttribute('aria-valuetext',clock.textContent);
    if(film!=='unbox')return;
    const beat=steps.filter(s=>value+.02>=s[0]).length-1;
    if(lastBeat===beat)return;
    lastBeat=beat;
    choices.querySelectorAll('[data-start]').forEach((b,i)=>b.setAttribute('aria-current',i===beat?'step':'false'));
  }
  function paint(){
    const paused=video.paused;
    d.classList.toggle('stopped',paused);
    d.querySelectorAll('[data-action="toggle"]').forEach(b=>{
      b.setAttribute('aria-label',paused?t('เล่นวิดีโอ','Play video'):t('พักวิดีโอ','Pause video'));
      b.innerHTML=paused?play:pause;
    });
  }
  function resume(){
    if (video.error) {err.hidden=true;video.load()}
    if(video.ended) video.currentTime=0;
    video.play().catch(()=>{if(d.open)paint()});
  }
  function toggle(){ if(video.paused)resume();else video.pause() }
  function render(){
    const unbox=film==='unbox';
    const description=unbox
      ?t('TOGO อัดม้วนใส่กล่องเดียว ขนย้ายสะดวก ชมขั้นตอนแบบเร่งภาพใน 15 วินาที','TOGO arrives compressed in one box for easy transport. Watch the 15-second time-lapse.')
      :t(films[film][3],films[film][4]);
    find('#tg18-name').textContent=heading(film);
    find('.tg18-text p').textContent=description;
    find('[data-action="close"]').setAttribute('aria-label',t('ปิดวิดีโอ','Close video'));
    expandBtn.setAttribute('aria-label',t('เต็มจอ','Full screen'));
    expandBtn.hidden=!(screen.requestFullscreen && document.fullscreenEnabled || video.webkitEnterFullscreen);
    range.setAttribute('aria-label',t('เลื่อนวิดีโอ','Seek video'));
    video.setAttribute('aria-label',heading(film)+' · '+description);
    choices.classList.toggle('chapters',unbox);
    choices.setAttribute('role','group');
    choices.setAttribute('aria-label',unbox?t('เลือกช่วงในคลิป','Jump to chapter'):t('เลือกสีโซฟา','Select colour'));
    choices.innerHTML=unbox ? steps.map(([n,th,en],i)=>`<button type="button" data-start="${n}"><small>0${i+1}</small>${t(th,en)}</button>`).join('') :
      keys.map(k=>`<button type="button" data-seat="${k}" aria-pressed="${film===k}"><img alt="" src="${root+k}.webp"><span>${label(k)}</span></button>`).join('');
    const second=unbox?current():'unbox';
    other.innerHTML=play+'<span>'+(unbox?heading(second):t('แกะกล่อง TOGO','Unbox TOGO'))+'</span><small>'+time(films[second][2])+'</small>';
    paint();lastBeat=-1;mark();
  }
  function select(key){
    if(!films[key])return;
    film=key;
    err.hidden=true;
    video.pause();
    video.muted=true;
    video.poster=root+key+'.webp';
    video.src=root+key+'.mp4';
    video.loop=key!=='unbox' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    video.load();
    render();resume();
  }
  function launch(key,trigger){
    opener=trigger;
    d.showModal();
    select(key);
    find('[data-action="close"]').focus({preventScroll:true});
  }
  for(const host of [seat])host.addEventListener('click',e=>{
    const b=e.target.closest('button[data-film]');
    if(b && host.contains(b) && films[b.dataset.film])launch(b.dataset.film,b);
  });
  video.addEventListener('click',toggle);
  for (const event of ['loadedmetadata','timeupdate','seeked','durationchange'])video.addEventListener(event,mark);
  for (const event of ['pause','play','ended'])video.addEventListener(event,paint);
  video.addEventListener('error',()=>{
    if(!d.open || !video.hasAttribute('src'))return;
    err.hidden=false;
    err.textContent=t('โหลดคลิปไม่ได้ กดเล่นเพื่อลองอีกครั้ง','Could not load video. Press play to retry.');
    paint();
  });
  range.addEventListener('input',()=>{video.currentTime=Number(range.value);mark()});
  d.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(e.target===d || b?.dataset.action==='close')return d.close();
    if(!b)return;
    if(b.hasAttribute('data-seat')){
      const k=b.dataset.seat;
      if(k!==current())chips().find(el=>el.textContent.trim()===label(k))?.click();
      select(k);
      find('[data-seat="'+k+'"]')?.focus({preventScroll:true});
    }else if(b.hasAttribute('data-start')){
      video.currentTime=Number(b.dataset.start);mark();resume();
    }else if(b.dataset.action==='toggle')toggle();
    else if(b.dataset.action==='other')select(film==='unbox'?current():'unbox');
    else if(b.dataset.action==='expand'){
      if(document.fullscreenElement)document.exitFullscreen();
      else if(screen.requestFullscreen && document.fullscreenEnabled)screen.requestFullscreen().catch(()=>video.webkitEnterFullscreen?.());
      else video.webkitEnterFullscreen?.();
    }
  });
  d.addEventListener('close',()=>{
    // A new film may have opened before the previous close event arrived.
    if(d.open)return;
    video.pause();video.removeAttribute('src');video.removeAttribute('poster');video.load();
    const back=opener?.isConnected?opener:seat.querySelector(opener?.dataset.film==='unbox'?'[data-film="unbox"]':'[data-film]:not([data-film="unbox"])');
    back?.focus({preventScroll:true});driveGallery();
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&d.open)video.pause()});
  document.addEventListener('blook:lang',()=>{if(d.open)render()});
})();
