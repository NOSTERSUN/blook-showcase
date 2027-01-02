/* BLOOK Living | load as a classic script after studio.js and blook-ui.js.
   Reuses the public storefront's product sheet, language event and photo viewer. */
(() => {
  'use strict';
  const q = (s, el = document) => el.querySelector(s);
  const hero = q('#togo .landscape');
  const scent = q('#scents');
  if (!hero || !scent || q('#pillow-experience') || q('#sofa-experience')) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const network = navigator.connection;
  const save = () => reduced.matches || network?.saveData || /^(slow-2g|2g|3g)$/.test(network?.effectiveType || '');
  const langIndex = () => document.documentElement.lang.startsWith('en') ? 1 : 0;
  const t = (th,en) => langIndex() ? en : th;
  const photo = (src,th,en,focus='50% 50%') => ({src,th,en,focus,zoom:1,swatch:''});
  const rooms = [
    photo('media/lounge.webp','โซฟาคู่ริมสวนกลางบ้าน','Courtyard lounge','50% 67%'),
    photo('assets/gallery/sofa-02.jpg','โซฟาสามสีในห้องไม้ริมสวน','Garden room','50% 68%'),
    photo('assets/gallery/sofa-03.jpg','มุมอ่านหนังสือในห้องสมุด','Private library','52% 62%'),
    photo('media/sofa.webp','มุมพักผ่อนริมหน้าต่างวิวเมือง','City residence','49% 62%')
  ];
  const preload = async (f) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = f.src;
    if (img.decode) await img.decode();
    else if (!img.complete) await new Promise((ok, fail) => { img.onload = ok; img.onerror = fail; });
    if (!img.naturalWidth) throw new Error('Image unavailable: '+f.src);
    return img;
  };
  // Never fade out the original until all four frames can be painted.
  const primary = q('img',hero);
  let prepared = false, near = false;
  async function prepareMotion() {
    hero.classList.toggle('bk71-static',save());
    if (!near || prepared || save() || document.hidden) return;
    prepared = true;
    try {
      if (primary.decode) await primary.decode();
      const rest = await Promise.all(rooms.slice(1).map(preload));
      rest.forEach(img => { img.alt=''; img.setAttribute('aria-hidden','true'); hero.append(img); });
      primary.alt = 'TOGO Sofa';
      primary.dataset.th = primary.dataset.en = 'TOGO Sofa';
      hero.classList.add('bk71-reel');
    } catch {
      hero.classList.add('bk71-still');
    }
  }
  const watch = (el,fn) => {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); fn(); }
    },{rootMargin:'180px 0px'});
    io.observe(el);
  };
  watch(hero,()=>{ near = true; prepareMotion(); });
  reduced.addEventListener?.('change',prepareMotion);
  network?.addEventListener?.('change',prepareMotion);
  document.addEventListener('visibilitychange',prepareMotion);
  prepareMotion();

  const byKey = k => items.find(x => x.k===k);
  const sofa = byKey('sofa'), pillow = byKey('pillow');
  if (!sofa || !pillow || !colours.length) return;
  const pillows = [
    photo('media/life-16.webp','ส่วนโค้งรับต้นคอ','Contoured profile','50% 71%'),
    photo('media/life-26.webp','ขอบหมอนและผิวสัมผัสด้านข้าง','Material detail','52% 42%'),
    photo('media/life-14.webp','ผิวผ้าของปลอกหมอน','Cover texture','50% 56%'),
    photo('media/life-12.webp','กล่องของขวัญ Argo','Argo gift box','50% 52%'),
    photo('assets/Pillow/argo-comfort-717.webp','เอนศีรษะบนหมอน Argo','Resting on the Argo Pillow','50% 60%')
  ];
  // The existing template labels 4.jpg as filling but the image is a box.
  // Use the verified lifestyle views, leaving every original photo available.
  const pillowIndex = pillows.map(f => {
    const match = views.pillow.findIndex(v => v.src===f.src);
    if (match >= 0) return match+1;
    views.pillow.push(f);
    return views.pillow.length; // product() prepends one cover frame
  });
  let colour = 0;
  const comfortView = pillows.length - 1;
  const pillowTabs = [comfortView, 0, 1, 2, 3];
  let pillowShot = comfortView;
  const state = new WeakMap();
  const button = (attr,caption) => '<button type="button" '+attr+'>'+caption+'</button>';
  function section(name) {
    const el = document.createElement('section');
    el.id = name+'-experience';
    el.className = 'bk71 '+(name==='pillow'?'bk71-bed':'bk71-seat');
    el.setAttribute('aria-labelledby',name+'-heading');
    el.innerHTML = `
      <div class="bk71-visual">
        <button type="button" class="bk71-zoom">
          <span class="bk71-lens"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.9"/><path d="m16 16 5 5M7 10.5h7m-3.5-3.5v7"/></svg></span>
        </button>
        <div class="bk71-overlay"></div>
      </div>
      <div class="finder bk71-copy"></div>`;
    return el;
  }
  const bed=section('pillow'), seat=section('sofa');
  (q('#car-experience') || scent).after(bed,seat);

  // Hold the previous image underneath the next one while it decodes.
  function show(el,f,contain=false) {
    const st=state.get(el), zoom=q('.bk71-zoom',el);
    st.frame=f;
    zoom.setAttribute('aria-label',t('ขยายภาพ ','Enlarge ')+frameLabel(f));
    if (!st.visible) return;
    const key=f.src+'|'+contain;
    if (st.key===key) return;
    st.key=key;
    const ticket=++st.ticket;
    preload(f).then(img => {
      if (ticket!==st.ticket) return;
      img.alt='';
      img.style.objectPosition=f.focus;
      if (contain) img.className='bk71-contain';
      const old=q('img:last-of-type',zoom);
      zoom.append(img);
      const finish=()=>{ if (old) old.remove(); };
      if (!old || reduced.matches || !img.animate) finish();
      else {
        const offset=el===bed ? (st.direction||1)*6 : 0;
        const frames=offset ? [{opacity:0,transform:'translateX('+offset+'%)'},{opacity:1,transform:'translateX(0)'}] : [{opacity:0},{opacity:1}];
        img.animate(frames,{duration:680,easing:'cubic-bezier(.22,.61,.36,1)'}).finished.then(finish,finish);
      }
      st.shown=f;
    }).catch(()=>{
      if(ticket!==st.ticket) return;
      st.key='';
      zoom.querySelectorAll('img').forEach(img=>img.remove());
      st.shown=null;
      const label=t('โหลดรูปไม่สำเร็จ แตะเพื่อลองอีกครั้ง','Image unavailable. Tap to retry.');
      zoom.setAttribute('aria-label',label);
      q('.bk71-overlay',el).textContent=label;
    });
  }
  const cta=(label)=>button('class="solid bk71-buy" data-bk="detail"','<span>'+label+'</span>'+icon('arrow'));
  // Product details stay open. The photograph and buying context can change independently.
  const marks={
    rest:'M4 19c8-8 16-2 23-3s9-8 16-5c-3 6 4 11-1 17-9-2-13 2-21 2s-12-5-18-3z M4 23c8-2 11 5 20 4s11-4 18-3 M13 16c2-5 8-7 11-5',
    fabric:'M4 24c7 0 8-14 17-14 8 0 12 9 22 8-6 5-10 15-17 15-6 0-10-10-22-9z M5 28c12-1 16 14 25 9 5-3 8-10 13-13 M17 16l2-2m3 0 2 1m3 1 2 1m3 1 2 1',
    gift:'M7 18h34v7H7zM10 25v14h28V25M21 18v21m6 0V18M24 18c-1-14-15-13-12-6 1 3 7 6 12 6Zm0 0c1-14 15-13 12-6-1 3-7 6-12 6Z',
    chair:'M10 21v-6q0-8 8-8h12q8 0 8 8v6 M15 26h18c0-9 11-9 10-1l-2 10H7L5 25c-1-8 10-8 10 1zm-4 9v4m26-4v4 M16 20c5-1 11-1 16 0M16 14c5-1 11-1 16 0',
    box:'M5 15 24 6l19 9v18L24 42 5 33zM5 15l19 9 19-9M24 24v18M14 11l19 9v7',
    shield:'M24 5c6 4 11 6 16 6v10c0 10-7 17-16 22C15 38 8 31 8 21V11c5 0 10-2 16-6z M16 24l5 5 11-11',
    next:'M18 10l14 14-14 14'
  };
  const symbol = key => '<svg aria-hidden="true" class="rv-symbol" viewBox="0 0 48 48"><path d="'+marks[key]+'"/></svg>';
  function info(key,heading,copy){
    return '<div class="rv-item"><dt>'+symbol(key)+heading+'</dt><dd>'+copy+'</dd></div>';
  }
  const warranty=(key,period)=>'<div class="rv-warranty" id="bk71-'+key+'2">'+symbol('shield')+'<span>'+period+'</span></div>';
  function content(el,html){
    const box=q('.bk71-copy',el);
    const active=box.contains(document.activeElement)?document.activeElement.dataset:null;
    box.innerHTML=html;
    if(active?.bk)q('[data-bk="'+active.bk+'"]'+(active.n!==undefined?'[data-n="'+active.n+'"]':''),box)?.focus({preventScroll:true});
  }
  function autoPillow(visual,cycle){
    const delay=4000;
    let visible=false,holding=false,timer;
    const eligible=()=>visible && !holding && !document.hidden && !save() &&
      !document.querySelector('dialog[open]') && !visual.querySelector(':focus-visible');
    function restart(){
      clearTimeout(timer);
      if(!eligible())return;
      timer=setTimeout(()=>{
        if(eligible())cycle(1,true);
      },delay);
    }
    // Time is counted only while the gallery can actually be seen.
    if('IntersectionObserver' in window){
      new IntersectionObserver(([entry])=>{
        visible=entry.isIntersecting && entry.intersectionRatio>=.25;
        restart();
      },{threshold:[0,.25]}).observe(visual);
    }else{
      const measure=()=>{
        const r=visual.getBoundingClientRect();
        const near=Math.min(innerHeight,r.bottom)-Math.max(0,r.top)>=r.height/4;
        if(near!==visible){visible=near;restart()}
      };
      for(const event of ['scroll','resize','load'])window.addEventListener(event,measure,{passive:true});
      measure();
    }
    visual.addEventListener('pointerdown',()=>{holding=true;restart()},{passive:true});
    const release=()=>{if(holding){holding=false;restart()}};
    for(const event of ['pointerup','pointercancel','blur'])window.addEventListener(event,release,{passive:true});
    visual.addEventListener('focusin',restart);
    visual.addEventListener('focusout',()=>queueMicrotask(restart));
    for(const event of ['visibilitychange','blook:lang'])document.addEventListener(event,restart);
    window.addEventListener('pageshow',restart);
    window.addEventListener('pagehide',()=>clearTimeout(timer));
    reduced.addEventListener?.('change',restart);
    network?.addEventListener?.('change',restart);
    new MutationObserver(changes=>{
      if(changes.some(change=>change.target.matches('dialog')))restart();
    }).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
    return restart;
  }
  function pager(el,curr,total,label){
    const bar=q('.bk71-overlay',el);
    const num=n=>String(n).padStart(2,'0');
    if(!bar.firstElementChild){
      bar.innerHTML='<div class="rv-pages bk71-options">'+button('data-bk="prev"',symbol('next'))+
        '<div aria-atomic="true"><span></span><small></small></div>'+
        button('data-bk="next"',symbol('next'))+'</div>';
    }
    q('[data-bk="prev"]',bar).setAttribute('aria-label',t('ภาพก่อนหน้า','Previous photo'));
    q('[data-bk="next"]',bar).setAttribute('aria-label',t('ภาพถัดไป','Next photo'));
    const caption=q('.rv-pages>div',bar);
    caption.setAttribute('aria-live',state.get(el).automatic?'off':'polite');
    q('span',caption).textContent=label;
    q('small',caption).textContent=num(curr+1)+' / '+num(total);
  }
  function renderPillow(){
    const resting=pillowShot===comfortView;
    const page=pillowTabs.indexOf(pillowShot);
    const frame=pillows[pillowShot];
    const base=langIndex();
    const intro=t('เอนศีรษะลงบนหมอนนุ่ม ให้ส่วนโค้งของ Argo โอบรับต้นคออย่างพอดี','Settle into the soft curve of Argo and let it cradle your head and neck.');
    // Browsing the images does not replace the description or its warranty link.
    if(bed.dataset.rvLang!==String(base)){
      content(bed,'<div class="micro">BLOOK · SLEEP COLLECTION</div>'+
        '<h2 id="pillow-heading">Discover your <em>comfort</em></h2><p>'+intro+'</p>'+
        '<dl class="rv-list">'+
        info('rest',pillow.sub[base],t('ชั้นใยช่วยกระจายน้ำหนัก สปริงแต่ละตัวรองรับแยกกันและคืนรูปเร็วเมื่อเปลี่ยนท่านอน','Comfort fibre distributes weight. Each spring responds independently as you turn.'))+
        info('fabric',t('ปลอกหมอน','Pillow cover'),pillow.feats[0][2+base])+
        info('gift',t('กล่องของขวัญ','Gift box'),t('กล่อง Argo สีขาวลายทอง พร้อมมอบเป็นของขวัญ','The white and gold Argo presentation box is ready to give.'))+
        '</dl>'+warranty('p',t('รับประกันโครงสร้าง 1 ปี','1-year structural warranty'))+
        cta(t('ดูสินค้า','View')+' · Argo Pillow'));
      bed.dataset.rvLang=String(base);
    }
    pager(bed,page,pillowTabs.length,frameLabel(frame));
    bed.classList.toggle('bk-argo-rest',resting);
    show(bed,frame);
  }
  // The room photographs belong to the lifestyle gallery. They never cover a chosen colour.
  function prepareRooms(){
    const pane=q('#togo-at-home .tg20-window');
    if(!pane || pane.childElementCount!==1) return;
    const photos=rooms.map((f,i)=>{
      const img=i?new Image():pane.firstElementChild;
      img.alt='';
      img.style.objectPosition=f.focus;
      if(i){
        img.loading='lazy';
        img.decoding='async';
        img.src=f.src;
        pane.append(img);
      }
      return img;
    });
    let near=false;
    const update=()=>{
      const canPlay=near && !save() && !document.hidden && photos.every(img=>img.naturalWidth>0);
      pane.classList.toggle('rv-running',canPlay);
    };
    for(const img of photos)img.addEventListener('load',update);
    document.addEventListener('visibilitychange',update);
    reduced.addEventListener?.('change',update);
    network?.addEventListener?.('change',update);
    if('IntersectionObserver' in window){
      new IntersectionObserver(([entry])=>{near=entry.isIntersecting;update()}).observe(pane);
    } else {near=true;update()}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',prepareRooms,{once:true});
  else prepareRooms();
  function renderSofa(){
    const sw=colours[colour], shade=frameLabel(sw);
    const preview=colours.map((f,n)=>button('data-bk="chip" data-n="'+n+'" aria-pressed="'+(n===colour)+'"',
      '<img alt="" loading="lazy" decoding="async" width="116" height="80" src="'+f.src+'"><span>'+frameLabel(f)+'</span>')).join('');
    content(seat,'<div class="micro">BLOOK · LIVING COLLECTION</div>'+
      '<h2 id="sofa-heading">Find your <em>colour</em></h2><p>'+t('ลองวาง TOGO สีที่ชอบในมุมโปรดของคุณ','Picture your favourite shade of TOGO in your space.')+'</p>'+
      '<div class="bk71-chips" role="group" aria-label="'+t('เลือกสี','Choose colour')+'">'+preview+'</div>'+
      '<dl class="rv-list">'+
      info('chair',t('ผ้าพรีเมียมและพ็อกเก็ตสปริง','Premium fabric & pocket springs'),t('ออกแบบตามหลักสรีระสำหรับมุมพักผ่อนของคุณ','Ergonomic support for your favourite corner.'))+
      info('box',t('อัดม้วนในกล่องเดียว','Delivered in one box'),t('ย้ายเข้าห้องได้สะดวก เพียงเปิดกล่อง คลี่โซฟา แล้วปล่อยให้เบาะคืนรูป','Easy to move into the room. Unbox, unroll and let the seat regain its shape.'))+
      '</dl>'+warranty('s',t('รับประกันโครงสร้าง '+sofa.feats[1][2],'3-year structural warranty'))+
      cta(t('ดูสินค้า','View')+' · TOGO Sofa · '+shade)+
      '<small>'+t('ภาพสินค้าและภาพห้องเป็นภาพประกอบ กรุณายืนยันสีผ้ากับร้านก่อนสั่งซื้อ','Product and room images are illustrative. Confirm the fabric shade with the store.')+'</small>');
    q('.bk71-overlay',seat).textContent=shade;
    show(seat,sw,true);
    seat.dispatchEvent(new CustomEvent('blook:sofa-colour',{detail:{shade:sw.en.toLowerCase(),label:shade}}));
  }


  function detail(isBed) {
    product(isBed?'pillow':'sofa');
    const idx=isBed?pillowIndex[pillowShot]:colour;
    const option=q('#sheet .views [data-frame="'+idx+'"]');
    if (option) switchFrame(option);
  }
  for (const el of [bed,seat]) {
    const isBed=el===bed;
    const render=isBed?renderPillow:renderSofa;
    const st={visible:false,ticket:0};
    state.set(el,st);
    const visual = q('.bk71-visual',el);
    let start;
    const cycle = (step,automatic=false) => {
      st.direction=step;
      st.automatic=automatic;
      if(isBed) pillowShot=pillowTabs[(pillowTabs.indexOf(pillowShot)+step+pillowTabs.length)%pillowTabs.length];
      else colour=(colour+step+colours.length)%colours.length;
      render();
      if(isBed) restart();
    };
    const restart=isBed ? autoPillow(visual,cycle) : null;
    visual.addEventListener('touchstart',event=>{
      start=event.touches.length===1 ? event.touches[0] : null;
    },{passive:true});
    visual.addEventListener('touchcancel',()=>{start=null},{passive:true});
    visual.addEventListener('touchend',event=>{
      if(!start || event.touches.length) return;
      const dx=event.changedTouches[0].clientX-start.clientX,dy=event.changedTouches[0].clientY-start.clientY;
      start=null;
      if(Math.abs(dx)>48 && Math.abs(dx)>1.7*Math.abs(dy))cycle(dx<0?1:-1);
    },{passive:true});
    visual.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
      event.preventDefault();
      cycle(event.key==='ArrowRight'?1:-1);
    });
    el.addEventListener('click',ev=>{
      const b=ev.target.closest('button');
      if (!b) return;
      if (b.matches('.bk71-zoom')) {
        if (!st.shown || st.frame!==st.shown) return render();
        const photos=isBed?pillows:colours;
        const n=isBed?pillowShot:colour;
        if(window.bkZoom) window.bkZoom(photos,n,isBed?'Argo Pillow':'TOGO Sofa');
        else detail(isBed);
        return;
      }
      const action=b.dataset.bk,n=Number(b.dataset.n);
      switch(action) {
        case 'detail': return detail(isBed);
        case 'chip': colour=n;break;
        case 'prev': case 'next':return cycle(action==='next'?1:-1);
        default:return;
      }
      render();
    });
    render();
    watch(el,()=>{ st.visible=true; render(); });
    document.addEventListener('blook:lang',render);
  }
})();
