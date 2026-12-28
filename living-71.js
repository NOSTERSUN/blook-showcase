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

  // Avoid covering selectors with the fixed share/contact buttons on small screens.
  // Move them over the photo if it is visible. Otherwise tuck them away just while
  // they overlap the controls. The contact panel stays put when the user opens it.
  function clearControls() {
    const fab=q('#contact-fab'), header=q('header');
    if (!fab || !header) return;
    const controls=[...document.querySelectorAll('#scents .finder,.bk71-copy,.car-options,.car-enquire')];
    const pics=[...document.querySelectorAll('#scents .film-frame,.bk71-visual,.car-gallery')];
    let scheduled=false;
    function sync() {
      scheduled=false;
      const width=document.documentElement.clientWidth;
      const ht=window.innerHeight;
      const collision=width<1250 && controls.some(el=>{
        const b=el.getBoundingClientRect();
        return b.right>width-95 && b.bottom>ht-149 && b.top<ht-8;
      });
      let dock=0;
      if(collision) {
        const head=header.getBoundingClientRect().bottom;
        for(const pic of pics) {
          const b=pic.getBoundingClientRect();
          const y=Math.max(head,b.top)+10;
          if(b.left<4 && y<ht-164 && b.bottom>y+120){dock=y;break}
        }
      }
      if(dock) fab.style.setProperty('--bk71-dock', Math.round(dock)+'px');
      fab.classList.toggle('bk71-dock',!!dock);
      fab.classList.toggle('bk71-tuck',collision && !dock);
    }
    function queue() {
      if (!scheduled) {scheduled=true;requestAnimationFrame(sync);}
    }
    addEventListener('scroll',queue,{passive:true});
    addEventListener('resize',queue);
    if ('ResizeObserver' in window) {
      const ro=new ResizeObserver(queue);
      controls.forEach(el=>ro.observe(el));
    }
    sync();
  }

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
  let colour = 0, room = 3, scene = false;
  const comfortView = pillows.length - 1, packView = 3;
  const pillowTabs = [comfortView, 0, packView];
  let pillowShot = comfortView, expandedP = -1, expandedS = -1;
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
      else img.animate([{opacity:0},{opacity:1}],{duration:680,easing:'ease-in-out'}).finished.then(finish,finish);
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
  const fold=(key,idx,heading,body,active)=> {
    const id='bk71-'+key+idx;
    return `<div class="bk71-row">
      <button type="button" data-bk="fold" data-n="${idx}" aria-expanded="${active}" aria-controls="${id}">
        <span>${heading}</span>${icon('plus')}
      </button>
      <div class="bk71-fact" id="${id}" ${active?'':'hidden'}>${body}</div></div>`;
  };
  const opt=(key,n,on,label)=>button(`data-bk="${key}" data-n="${n}" aria-pressed="${on}"`,label);
  const choose=(key,labels,on)=>'<div class="bk71-options">'+labels.map((l,n)=>opt(key,n,n===on,l)).join('')+'</div>';
  function content(el,html) {
    const box=q('.bk71-copy',el);
    const prev=box.contains(document.activeElement)?document.activeElement.dataset:null;
    box.innerHTML=html;
    if (prev?.bk) q('[data-bk="'+prev.bk+'"]'+(prev.n!==undefined?'[data-n="'+prev.n+'"]':''),box)?.focus({preventScroll:true});
  }
  function renderPillow() {
    const resting = pillowShot === comfortView;
    const activeTab = resting ? 0 : pillowShot === packView ? 2 : 1;
    const comfortText = t('เอนศีรษะลงบนหมอนนุ่ม ให้ส่วนโค้งของ Argo โอบรับต้นคออย่างพอดี','Settle into the soft curve of Argo and let it cradle your head and neck.');
    const rows=[
      [t('ส่วนโค้งรับต้นคอ','Contoured profile'),t('ดูแนวโค้งด้านข้างและพื้นที่รองรับศีรษะกับต้นคอ','See the curve that cradles the head and neck.')],
      [t('วัสดุภายใน','Inner construction'),t('ชั้นใยช่วยกระจายน้ำหนัก แกนพ็อกเก็ตสปริงรองรับแยกอิสระและคืนรูปเร็ว','Comfort fiber spreads weight over independent pocket springs that rebound quickly.')],
      [t('ปลอกหมอน','Pillow cover'),pillow.feats[0][2+langIndex()]],
      [t('กล่องของขวัญ','Gift box'),t('กล่อง Argo สีขาวลายทอง พร้อมมอบเป็นของขวัญ','The white and gold Argo presentation box.')]
    ];
    content(bed,`<div class="micro">BLOOK · SLEEP COLLECTION</div>
      <h2 id="pillow-heading">Discover your <em>comfort</em></h2>
      <p>${resting ? comfortText : t('สำรวจโครงสร้าง 5 ชั้นของ Argo จากปลอกหมอนถอดซักได้ถึงแกนพ็อกเก็ตสปริง','Explore five layers, from the washable cover to the pocket spring core.')}</p>
      <div class="bk71-rows">${rows.map(([h,b],n)=>n===1?'':fold('p',n,h,b,expandedP===n)).join('')}</div>
      ${choose('pview',[t('ขณะนอน','At rest'),t('ตัวหมอน','Pillow'),t('บรรจุภัณฑ์','Packaging')],activeTab)}
      ${cta(t('ดูสินค้า','View')+' · Argo Pillow')}`);
    q('.bk71-overlay',bed).textContent=frameLabel(pillows[pillowShot]);
    bed.classList.toggle('bk-argo-rest',resting);
    show(bed,pillows[pillowShot]);
  }

  const roomForColour=colours.map(f=>({Brown:3,Orange:1,White:0,Yellow:2}[f.en]??0));
  function renderSofa() {
    const sw=colours[colour], shade=frameLabel(sw);
    seat.classList.toggle("in-room",scene);
    const shot=scene ? rooms[room] : sw;
    const facts=[
      [t('รายละเอียดสินค้า','Product details'),sofa.body[langIndex()]+
        `<div class="tg19-notes">
          <button type="button" aria-haspopup="dialog" data-film="${sw.en.toLowerCase()}"><span>${t('ชมคลิปสี','Watch in ')+shade}</span>${icon('arrow')}</button>
          <button type="button" aria-haspopup="dialog" data-film="unbox"><span>${t('จากกล่องสู่โซฟา','From box to sofa')}</span>${icon('arrow')}</button>
        </div>`],
      [t('วัสดุและโครงสร้าง','Materials & structure'),sofa.feats[0][2+langIndex()]],
      [t('การรับประกันโครงสร้าง','Structure warranty'),sofa.feats[1][2+langIndex()]]
    ];
    content(seat,`<div class="micro">BLOOK · LIVING COLLECTION</div>
      <h2 id="sofa-heading">Find your <em>colour</em></h2>
      <p>${t('ลองวาง TOGO สีที่ชอบในมุมโปรดของคุณ','Picture your favourite shade of TOGO in your space.')}</p>
      <div class="bk71-chips" role="group" aria-label="${t('เลือกสี','Choose colour')}">
        ${colours.map((f,n)=>opt('chip',n,n===colour,'<i style="--chip:'+f.swatch+'"></i>'+frameLabel(f))).join('')}
      </div>
      ${choose('mode',[t('ตัวสินค้า','Product'),t('บรรยากาศห้อง','In a room')],Number(scene))}
      <div class="bk71-rows">${facts.map(([h,b],n)=>n===1?'':fold('s',n,h,b,n===expandedS)).join('')}</div>
      ${cta(t('ดูสินค้า','View')+' · TOGO Sofa · '+shade)}
      <small>${t('ภาพสินค้าและภาพห้องเป็นภาพประกอบ กรุณายืนยันสีผ้ากับร้านก่อนสั่งซื้อ','Product and room images are illustrative. Confirm the fabric shade with the store.')}</small>`);
    q('.bk71-overlay',seat).innerHTML=scene ?
      '<div class="bk71-rooms">'+button('data-bk="prev" aria-label="'+t('ห้องก่อนหน้า','Previous room')+'"',icon('arrow'))+
      '<span>'+frameLabel(shot)+'</span>'+button('data-bk="next" aria-label="'+t('ห้องถัดไป','Next room')+'"',icon('arrow'))+'</div>'
      : frameLabel(sw);
    show(seat,shot,!scene);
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
    el.addEventListener('click',ev=>{
      const b=ev.target.closest('button');
      if (!b) return;
      if (b.matches('.bk71-zoom')) {
        if (!st.shown || st.frame!==st.shown) return render();
        const photos=isBed?pillows:scene?rooms:colours;
        const n=isBed?pillowShot:scene?room:colour;
        if(window.bkZoom) window.bkZoom(photos,n,isBed?'Argo Pillow':'TOGO Sofa');
        else detail(isBed);
        return;
      }
      const action=b.dataset.bk,n=Number(b.dataset.n);
      switch(action) {
        case 'detail': return detail(isBed);
        case 'pview':
          pillowShot=pillowTabs[n];
          expandedP=pillowShot===comfortView ? -1 : pillowShot;
          break;
        case 'fold':
          if (isBed) {pillowShot=n;expandedP=expandedP===n?-1:n;}
          else expandedS=expandedS===n?-1:n;
          break;
        case 'chip': colour=n;room=roomForColour[n];break;
        case 'mode': scene=!!n;break;
        case 'prev': case 'next':
          room=(room+(action==='next'?1:-1)+rooms.length)%rooms.length;
          render();
          q('[data-bk="'+action+'"]',el)?.focus({preventScroll:true});
          return;
        default:return;
      }
      render();
    });
    render();
    watch(el,()=>{ st.visible=true; render(); });
    document.addEventListener('blook:lang',render);
  }
  clearControls();
})();
