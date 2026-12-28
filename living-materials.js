/* V7.11 on blookliving.com: displayed images point at .webp.
   The supplied .png originals stay at the same names in media/inside/,
   assets/Sofa/structure/ and assets/Pillow/structure/, untouched.
   Reason: the PNGs total 37 MB, so opening Inside TOGO once pulled about 8 MB.
   WebP keeps the same pixel size, so zoom is unchanged, at 3.4 MB for the whole set.
   If an image is replaced, update the .png AND regenerate its .webp. */
/* BLOOK Living | Explore the construction in the product selector or product sheet */
(() => {
 'use strict';
 if(document.documentElement.dataset.blMaterials) return;
 document.documentElement.dataset.blMaterials='1';
 const data={"argo": {"title": {"th": "โครงสร้างหมอน 5 ชั้น", "en": "Inside the five-layer Argo Pillow"}, "summary": {"th": "โครงสร้าง 5 ชั้นมีใยรองรับที่ช่วยกระจายน้ำหนักและลดแรงกดทับ พ็อกเก็ตสปริงแต่ละตัวทำงานแยกกันและคืนรูปเร็วเมื่อเปลี่ยนท่านอน", "en": "Five layers support your head and neck. Comfort fiber spreads weight to ease pressure, while each pocket spring responds independently and rebounds quickly as you turn."}, "layers": [{"th": "ปลอกหมอน", "en": "Fabric cover", "detail": {"th": "ผ้านุ่ม ระบายอากาศดี ถอดออกมาซักได้", "en": "Soft and breathable. Remove the cover for washing."}}, {"th": "ผ้าหุ้มชั้นใน", "en": "Inner fabric layer", "detail": {"th": "ผ้าบางหุ้มวัสดุด้านในให้เรียบร้อยและช่วยให้หมอนคงรูป", "en": "A thin fabric lining keeps the filling in place and helps the pillow hold its shape."}}, {"th": "ชั้นใยรองรับ", "en": "Comfort fiber", "detail": {"th": "เส้นใยช่วยรองรับและกระจายน้ำหนัก เพื่อลดแรงกดทับ", "en": "Soft fibers distribute weight to ease pressure."}}, {"th": "ผ้าประคองชุดสปริง", "en": "Spring encasing fabric", "detail": {"th": "ผ้าหุ้มชุดสปริงให้มั่นคง ช่วยเพิ่มความแข็งแรงและความทนทาน", "en": "The fabric holds the spring unit securely in place for stability and durability."}}, {"th": "แกนพ็อกเก็ตสปริง", "en": "Pocket spring core", "detail": {"th": "สปริงแต่ละตัวอยู่ในถุงแยก ยุบตัวตามแรงกดอย่างอิสระและคืนรูปเร็ว ช่วยรองรับศีรษะและต้นคอ", "en": "Each spring compresses independently and rebounds quickly to support your head and neck."}}], "alt": {"th": "ภาพแยกชั้นหมอน Argo แสดงปลอกหมอน ผ้าหุ้มชั้นใน ชั้นใย ผ้าประคองชุดสปริง และแกนพ็อกเก็ตสปริง", "en": "Exploded view of the Argo Pillow showing the cover, inner wrap, fibre layer, spring encasing fabric and pocket spring core."}}, "togo": {"title": {"th": "โครงสร้างโซฟา 3 ชั้น", "en": "Inside the three-layer TOGO Sofa"}, "summary": {"th": "ผ้ากำมะหยี่ให้สัมผัสนุ่มเมื่อเอนตัวลงนั่ง ใต้ผ้าหุ้มเป็นโฟมความหนาแน่นสูงที่ทำงานร่วมกับพ็อกเก็ตสปริงเพื่อรองรับและกระจายน้ำหนัก", "en": "The velvet upholstery feels soft to the touch. Beneath it, high-density foam and pocket springs work together to support and distribute your weight."}, "layers": [{"th": "ผ้ากำมะหยี่", "en": "Velvet upholstery", "detail": {"th": "ผ้าหุ้มโพลีเอสเตอร์ 100% ให้สัมผัสนุ่มและดูแลทำความสะอาดง่าย", "en": "Soft, easy-care velvet made from 100% polyester."}}, {"th": "โฟมความหนาแน่นสูง", "en": "High-density foam", "detail": {"th": "เมื่อเอนตัวลง โฟมจะยุบตามแรงกดและค่อย ๆ คืนรูปเมื่อลุกขึ้น", "en": "The foam gives under your weight and returns to shape as you get up."}}, {"th": "พ็อกเก็ตสปริง", "en": "Pocket springs", "detail": {"th": "ถุงผ้าหุ้มสปริงแยกทีละตัว เมื่อคุณขยับ เบาะจึงยุบรับน้ำหนักตามจุดที่นั่ง", "en": "Beneath the foam, individually wrapped springs respond to pressure in different parts of the seat."}}], "base": {"th": "ฐานยึดเกาะ", "en": "Base grip", "detail": {"th": "ส่วนฐานมีแถบตีนตุ๊กแกช่วยยึดเกาะกับพื้น", "en": "Hook-and-loop strips at the base help the sofa grip the surface beneath it."}}, "alt": {"th": "แผนภาพโซฟา TOGO แสดงผ้ากำมะหยี่ โฟมความหนาแน่นสูง พ็อกเก็ตสปริง และแถบยึดเกาะที่ฐาน", "en": "TOGO Sofa diagram showing velvet upholstery, high-density foam, pocket springs and the grip strips at the base."}}};
 const $=(s,el=document)=>el.querySelector(s);
 const all=(s,el=document)=>[...el.querySelectorAll(s)];
 const catalog=!!document.body.matches('[data-page="catalog"]');
 const language=()=>catalog ? ($('#lang-toggle')?.textContent.trim()==='TH'?'en':'th') : document.documentElement.lang.startsWith('en')?'en':'th';
 const t=(a,b)=>language()==='th'?a:b;
 const text=o=>o[language()];
 const two=n=>String(n).padStart(2,'0');
 const keys={argo:'pillow-experience',togo:'sofa-experience'};
 const selectedKey=()=>Object.keys(keys).find(k=>location.hash.split('/')[0]==='#'+k+'-materials');
 const targets={argo:document.getElementById(keys.argo),togo:document.getElementById(keys.togo)};
 const svg=(shapes)=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+shapes+'</svg>';
 const icon={
   stack:svg('<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>'),
   arrow:svg('<path d="M3 12h17m-7-7 7 7-7 7"/>'),
   next:svg('<path d="m9 5 7 7-7 7"/>'),
   back:svg('<path d="M21 12H4m7-7-7 7 7 7"/>'),
   zoom:svg('<circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6m-3-3v6"/>'),
   close:svg('<path d="M5 5l14 14M5 19 19 5"/>'),
   more:svg('<path d="M5 12h14M12 5v14"/>')
 };
 const model=k=>k==='argo'?'Argo Pillow':'TOGO Sofa';
 function shade(el){
   const active=$('[data-bk="chip"][aria-pressed="true"]',el);
   return active?.textContent.trim()||'';
 }
 const palette={
   brown:{th:'น้ำตาล',en:'Brown',hero:'togo.webp',fabric:null},
   white:{th:'ขาว',en:'White',hero:'togo-snow.webp',fabric:'velvet-snow.webp'},
   yellow:{th:'เหลือง',en:'Yellow',hero:'togo-yellow.webp',fabric:'velvet-yellow.webp'},
   orange:{th:'ส้ม',en:'Orange',hero:'togo-orange.webp',fabric:'velvet-orange.webp'}
 };
 const shadeKeys=Object.keys(palette);
 function colourFor(name){
   const raw=String(name||'').toLowerCase();
   return shadeKeys.find(k=>raw.includes(k)||raw.includes(palette[k].th))||'brown';

 }
 function cover(k,shadeName){
   const name=colourFor(shadeName);
   return k==='argo'?'assets/Pillow/structure/argo-layers.webp':'assets/Sofa/structure/togo-'+name+'.webp';
 }
 function art(k,name){
   return '<img class="tg-source" alt="'+text(data[k].alt)+'" decoding="async" src="'+cover(k,name)+'">';
 }
 function label(k){
   return icon.stack+'<span>'+t('วัสดุและโครงสร้าง','Materials &amp; construction')+'</span><span class="blm-count">'+data[k].layers.length+t(' ชั้น',' layers')+'</span>'+icon.arrow;
 }
// V7.5. The six navigation symbols are UI controls. Only the supplied PNG is used as Argo imagery.
 function argoNav(n){
  const paths=[
    '<path d="M4 14 32 3l28 11-28 11Z" fill="#e2f3ff"/><path d="m4 21 28 11 28-11M4 28l28 11 28-11M4 35l28 11 28-11"/>',
    '<path fill="#eaf6ff" d="M6 9Q12 5 18 8C26 9 36 9 46 8Q52 6 58 9C55 18 55 31 58 39Q53 42 46 40C36 39 26 39 18 40Q11 42 6 39Q11 24 6 9Z"/><path d="M12 13q21 2 40 0M13 35q17-2 38 0" stroke-dasharray="2 3"/><path d="M53 10q-4 12 0 28M55 27v-5"/>',
    '<path fill="#ecf7ff" d="M4 23C16 22 18 7 32 7c15 0 16 16 28 16L44 38C30 38 26 23 17 23L4 26Z"/><path d="M4 26c9-1 14-5 19-10 6-6 12-9 18-6M13 31c8-4 12-10 21 1 6 7 11 9 19 8M49 22l4 3" />',
    '<path fill="#e9f6ff" d="M14 36C3 35 2 22 11 19c-1-7 7-11 13-8 4-9 19-8 21 2 8-2 13 4 11 10 8 7-2 16-9 13-3 6-13 7-17 1-5 6-13 5-16-1Z"/><path d="M12 19q5 0 7 5m5-13q-2 5 2 8m19-6q0 6-6 7m8 16q2-6-4-8m-24 5q0-4 6-4m4-3q4-4 8 1"/>',
    '<rect x="6" y="9" width="52" height="31" rx="5" fill="#e6f5ff"/><path d="M10 14h44M10 35h44" stroke-dasharray="2 3"/><path d="M18 9v31M32 9v31M46 9v31"/><path d="M7 21q5 6 10 0m2 0q6 6 12 0m2 0q6 6 12 0m2 0q5 6 10 0"/>',
    '<path fill="#eaf7ff" d="M6 12C6 7 23 7 23 12v25C23 42 6 42 6 37Zm35 0C41 7 58 7 58 12v25C58 42 41 42 41 37Z"/><path d="M6 12c0 5 17 5 17 0m18 0c0 5 17 5 17 0M32 5c-14 1-12 7 0 10s12-6 0-3c-11 2-10 7 0 10s11-6 0-3c-11 2-10 8 0 11s11-6 0-3c-11 2-10 7 0 10s12-6 0-3c-9 2-10 7 1 9"/>'
  ];
  return '<svg viewBox="0 0 64 48" aria-hidden="true" class="blm-symbol">'+paths[n]+'</svg>';
 }
 // Pin centres, elbows and endpoints use the full 1920 × 1080 artboard.
 // 04 points to the edge of the pocket fabric, 05 to the core inside it.
 const argoPins=[
   [1740,185,1540,1325,304],
   [180,325,348,542,422],
   [1740,515,1590,1420,553],
   [180,767,348,465,685],
   [1740,808,1480,1230,765]
 ];
 function argoSource(n,linked=false){
   const lines=argoPins.map(([x,y,bend,toX,toY],i)=>
     '<g data-point="'+(i+1)+'"><path d="M'+x+' '+y+'H'+bend+'L'+toX+' '+toY+'"/><circle cx="'+toX+'" cy="'+toY+'" r="15"/></g>').join('');
   const pins=argoPins.map(([x,y],i)=>{
     const style='class="argo-pin" data-point="'+(i+1)+'" style="left:'+x/19.2+'%;top:'+y/10.8+'%"';
     const number='<b>'+two(i+1)+'</b>';
     return linked?'<button type="button" '+style+' data-layer="'+(i+1)+'" aria-label="'+two(i+1)+' · '+text(data.argo.layers[i])+'">'+number+'</button>':
       '<span '+style+' aria-hidden="true">'+number+'</span>';
   }).join('');
   return '<div class="argo-original"><img src="'+cover('argo','')+'" width="1920" height="1080" alt="'+text(data.argo.alt)+'" draggable="false">'+
     '<svg aria-hidden="true" class="argo-lines" viewBox="0 0 1920 1080">'+lines+'</svg>'+pins+'</div>';
 }
 function argoSelect(scene,n){
   const holder=$('.argo-original',scene);
   if(!holder)return;
   holder.classList.toggle('with-marker',!!n);
   all('[data-point]',holder).forEach(point=>{
     const active=+point.dataset.point===n;
     point.classList.toggle('is-layer',active);
     if(point.matches('button'))point.setAttribute('aria-pressed',String(active));
   });
 }
 const argoTours=new WeakMap();
 function argoTour(container,next){
   const motion=matchMedia('(prefers-reduced-motion: reduce)');
   const controller=new AbortController(),signal=controller.signal;
   const duration=4000;
   let visible=false,timer;
   function schedule(){
     clearTimeout(timer);
     if(signal.aborted||!container.isConnected)return;
     // Hold the selection during keyboard navigation; resume on leaving the layer controls.
     const manual=motion.matches||!!container.querySelector('[data-layer]:focus-visible');
     $('.blm-narrative',container).setAttribute('aria-live',manual?'polite':'off');
     if(manual||!visible||document.hidden)return;
     timer=setTimeout(()=>{
       if(!container.isConnected){dispose();return;}
       const owner=container.closest('dialog');
       const blocked=owner!==(all('dialog[open]').at(-1)||null) || (!owner && $('#contact-fab.open,#sub:not([hidden])'));
       if(!blocked&&!document.hidden&&!motion.matches&&!container.querySelector('[data-layer]:focus-visible'))next();
       schedule();
     },duration);
   }
   const observer=new IntersectionObserver(([entry])=>{
     visible=entry.isIntersecting && entry.intersectionRatio>=.40;
     schedule();
   },{threshold:[0,.40]});
   observer.observe($('.argo-original',container));
   document.addEventListener('visibilitychange',schedule,{signal});
   motion.addEventListener('change',schedule,{signal});
   container.addEventListener('focusin',schedule,{signal});
   container.addEventListener('focusout',()=>queueMicrotask(schedule),{signal});
   function dispose(){
     clearTimeout(timer);observer.disconnect();controller.abort();argoTours.delete(container);
   }
   argoTours.set(container,{schedule,dispose});
   schedule();
 }

// V7.6 | Originals are rendered at their native aspect ratio. Only conceptual lines move.
 const sofaStates=['','velvet','foam','springs'];
 const sofaHash=()=>sofaStates.indexOf(location.hash.split('/')[1]);
 // V7.11. Keep the store's swatches and order actions as the source of truth.
 const colourName=c=>t('สี'+palette[c].th,palette[c].en);
 function chooseFinish(c,modal){
   const pick=modal?all('#sheet .views.swatches [data-frame]').find(b=>$('i',b)&&colourFor(b.getAttribute('aria-label'))===c)
                  :targets.togo&&all('[data-bk="chip"]',targets.togo).find(b=>colourFor(b.textContent)===c);
   if(!pick || pick.disabled)return '';
   if(pick.getAttribute('aria-pressed')!=='true')pick.click();
   return modal?pick.getAttribute('aria-label'):shade(targets.togo);
 }
 function finishBar(){
   return '<div class="tg-finishes" role="group" aria-label="'+t('เลือกสีโซฟา','Sofa colour')+'">'+
     shadeKeys.map(c=>'<button type="button" data-finish="'+c+'" aria-label="'+colourName(c)+'"><i aria-hidden="true"></i>'+text(palette[c])+'</button>').join('')+'</div>';
 }
 const supplied='media/inside/';
 const materialLabels=[
  null,
  null,
  ['ภาพประกอบโฟมสีขาวและรูพรุนที่มุมเบาะ','White foam texture illustration'],
  ['ภาพประกอบถุงผ้าสีขาวหุ้มสปริงแยกทีละตัว','Illustration of individually wrapped springs in clean white fabric pockets']
 ];
 function sofaImage(n,thumb=false,finish='brown'){
    const variant=palette[finish], colour=colourName(finish);
    const label=!n?t('ภาพประกอบโซฟา TOGO '+colour+' เปิดมุมเบาะให้เห็นโฟมและพ็อกเก็ตสปริง',colour+' TOGO cutaway illustration showing foam and pocket springs'):
       n===1?t('ภาพประกอบพื้นผิวผ้ากำมะหยี่'+colour,colour+' velvet folds'):t(...materialLabels[n]);
    const bits=thumb?'aria-hidden="true"':'role="img" aria-label="'+label+'"';
    if(!n)return '<span class="tg-print tg-sofa" '+bits+'><img width="1774" height="887" src="'+supplied+variant.hero+'" alt="" decoding="async" draggable="false"></span>';
    if(n===1&&variant.fabric)return '<span class="tg-print tg-swatch tg-cell-1 tg-single" '+bits+'><img width="1536" height="1024" src="'+supplied+variant.fabric+'" alt="" decoding="async" draggable="false"></span>';
    const file=n===1?'lounge.webp':'lounge-white.webp';
    return '<span class="tg-print tg-swatch tg-cell-'+n+'" '+bits+'><img width="1536" height="1024" src="'+supplied+file+'" alt="" decoding="async" draggable="false"></span>';
 }
 const showPressure=n=>n===2?t('ลองกดโฟม','Press the foam'):t('ลองกดสปริง','Press the pockets');
 const pressGlyph=svg('<path d="M2 12q4 0 6 2t4 2 4-2 6-2M2 17q4 0 6 2t4 2 4-2 6-2M12 2v9m-3-3 3 3 3-3"/>');
 function action(n){
   return '<button class="tg-press-link" type="button" data-press>'+pressGlyph+showPressure(n)+'</button>';
 }
 function pressure(n){
   const box=dialog(showPressure(n));
   box.classList.add('blm-togo','tg-playroom');
   box.innerHTML='<button type="button" class="blm-dismiss" data-return aria-label="'+t('ปิดภาพสาธิต','Close illustration')+'">'+icon.close+'</button>'+
      '<div class="tg-playarea">'+pressureDiagram(n)+'</div><p class="tg-hint">'+t('กดค้างแล้วลากเพื่อย้ายจุดรับน้ำหนัก','Press and drag to move the point of contact')+'</p>';
   box.showModal();
   illustrate(box,n);
 }
 function fullReference(finish){
   const title=t('ภาพวัสดุทั้ง 4 ช่อง','All four material illustrations');
   const box=dialog(title);
   box.classList.add('tg-fullview','tg-fullsheet');
   box.innerHTML='<button type="button" class="blm-dismiss" data-return aria-label="'+t('ปิดภาพวัสดุ','Close material sheet')+'">'+icon.close+'</button>'+
    '<div class="tg-sheet-grid" role="img" aria-label="'+title+' · '+colourName(finish)+'">'+
    '<img src="'+supplied+'lounge-white.webp" width="1536" height="1024" alt="">'+
    (palette[finish].fabric?'<img class="tg-panel-velvet" src="'+supplied+palette[finish].fabric+'" alt="">':'')+'</div>';
   box.showModal();
 }
 function pressureDiagram(n){
   const isFoam=n===2;
   const title=isFoam?t('การคืนตัวของโฟม','Foam recovery'):t('การรองรับแยกจุด','Individual support');
   const action=isFoam?t('ลองกดโฟม','Press the foam'):t('ลองกดสปริง','Press the pockets');
   return '<div class="tg-demo"><p class="tg-diagram-note">'+t('ภาพสาธิต','Illustration')+' &nbsp;·&nbsp; '+title+'</p>'+
     '<button type="button" class="tg-play" aria-label="'+action+'"><canvas width="1280" height="620" aria-hidden="true"></canvas><span class="tg-tap">'+svg('<path d="M12 13V5a2 2 0 0 1 4 0v7-2q.8-2 3 0v1q3-.5 3 2.5V17q0 5-6 5h-2q-3 0-5-3l-4-5q-.5-2 2-2l5 4M7 7a7 7 0 0 1 14 0"/>')+'<span>'+action+'</span></span></button></div>';
 }
 // The moving lines illustrate pressure only. No measurements, material photos or numeric stiffness claims.
 function illustrate(stage,n){
   const button=$('.tg-play',stage);
   if(!button)return;
   const canvas=$('canvas',button),ctx=canvas.getContext('2d');
   if(!ctx){button.hidden=true;return;}
   const foam=n===2, light=matchMedia('(prefers-reduced-motion: reduce)');
   const exp=Math.exp,cos=Math.cos,sin=Math.sin,pi=Math.PI;
   const rest=foam ? .36 : .41;
   let pressure=.84, target=.84, velocity=0, focus=.51, aim=focus;
   let clock=0,frame=0,release=0,pointer=null;
   const grad=(x,y,x1,y1,stops)=>{
       const g=ctx.createLinearGradient(x,y,x1,y1);stops.forEach(([p,c])=>g.addColorStop(p,c));return g;
   };
   function wash(x,y,rx,ry,rgb,strength){
     ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);
     const g=ctx.createRadialGradient(0,0,0,0,0,1);
     g.addColorStop(0,'rgba('+rgb+','+strength+')');g.addColorStop(1,'rgba('+rgb+',0)');
     ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
   }
   function draw(){
     ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,640,310);
     const x=65+510*focus;
     wash(322,174,305,156,'194,100,43',.20);
     wash(x,140,148,140,'253,171,88',.14);
     ctx.lineCap='round';
     const amp=foam?71:76;
     const bell=(u,spread)=>exp(-Math.pow((u-focus)/spread,2));
     let surface=87;
     if(foam){
       const level=(u,v)=>84+125*v+6*(cos(u*2*pi+.15)-1)+amp*pressure*bell(u,.19)*(1-.92*v)+sin(u*6+v*6)*4;
       surface=level(focus,0);
       const gold=grad(26,0,614,0,[[0,'#d9985700'],[.115,'#d79860'],[.32,'#f1c28d'],[.5,'#fff0cd'],[.72,'#eebb83'],[.89,'#b9733f'],[1,'#97523000']]);
       const fill=grad(0,95,0,215,[[0,'#d38b4a49'],[.6,'#c1783b16'],[1,'#69321515']]);
       function wave(v){
          for(let j=-9;j<=109;j++){
            const u=j/100,px=65+510*u,py=level(u,v);
            if(j===-9)ctx.moveTo(px,py);else ctx.lineTo(px,py);
          }
       }
       ctx.beginPath();wave(0);ctx.lineTo(621,211);ctx.lineTo(19,211);ctx.closePath();ctx.fillStyle=fill;ctx.fill();
       const steps=innerWidth<800?19:31;
       for(let r=0;r<=steps;r++){
         const v=r/steps;
         ctx.beginPath();wave(v);ctx.globalAlpha=r===0?.98:.62-.49*v;
         ctx.lineWidth=r===0?2.1:.9;ctx.strokeStyle=gold;ctx.stroke();
       }
       ctx.globalAlpha=.1;
       for(let c=0;c<51;c++){
         const u=c/50;ctx.beginPath();
         for(let v=0;v<=20;v++){
           const bend=pressure*bell(u,.21)*(u-focus)*48*Math.sin(v/20*pi);
           ctx.lineTo(65+510*u+bend,level(u,v/20));
         }
         ctx.strokeStyle='#ecc095';ctx.lineWidth=.72;ctx.stroke();
       }
       ctx.globalAlpha=1;
     }else{
       const pockets=13;
       const level=(u)=>85+3.5*cos(2*pi*u)+amp*pressure*bell(u,.166);
       surface=level(focus)-4;
       for(let c=0;c<pockets;c++){
         const u=c/(pockets-1),cx=65+510*u,top=level(u),bottom=215;
         const glow=bell(u,.18)*pressure;
         const w=18.5+glow*1.1,r=16;
         ctx.beginPath();ctx.moveTo(cx-w,top+r);
         ctx.bezierCurveTo(cx-w,top-5,cx+w,top-5,cx+w,top+r);
         ctx.bezierCurveTo(cx+w+1,top+31,cx+w-2,bottom-33,cx+w,bottom-r);
         ctx.bezierCurveTo(cx+w,bottom+3,cx-w,bottom+3,cx-w,bottom-r);
         ctx.bezierCurveTo(cx-w+2,bottom-33,cx-w-1,top+31,cx-w,top+r);
         ctx.closePath();
         ctx.fillStyle=grad(cx-w,0,cx+w,0,[[0,'#572f1b77'],[.28,'#da975962'],[.5,'#eec48d4f'],[1,'#924a2336']]);
         ctx.fill();ctx.lineWidth=.85;ctx.strokeStyle='#edbc906e';ctx.stroke();
         ctx.save();ctx.clip();
         wash(cx,top+4,23,50,'255,208,134',.45+.4*glow);
         for(let j=0;j<9;j++){
            const h=top+11+(bottom-top-21)*j/8;
            ctx.beginPath();ctx.moveTo(cx-w,h+3);
            ctx.bezierCurveTo(cx-w*.52,h-4,cx+w*.52,h-4,cx+w,h+3);
            ctx.lineWidth=.8;ctx.strokeStyle='rgba(253,217,171,'+(.26+glow*.38)+')';ctx.stroke();
         }
         ctx.restore();
       }
       ctx.beginPath();
       for(let i=-10;i<=110;i++){
         const u=i/100;
         ctx.lineTo(65+510*u,level(u)-7);
       }
       ctx.strokeStyle=grad(12,0,628,0,[[0,'#eeb37d00'],[.2,'#f2bf84'],[.5,'#ffe8be'],[.8,'#f2bf84'],[1,'#eeb37d00']]);
       ctx.lineWidth=1.9;ctx.stroke();
     }
     wash(x,surface-2,72,14,'255,196,118',.46);
     const y=surface-35;
     wash(x,y,61,65,'255,198,126',.18);
     ctx.beginPath();ctx.arc(x,y,29,0,2*pi);
     const g=ctx.createRadialGradient(x-10,y-16,1,x+5,y-5,37);
     g.addColorStop(0,'#fff8e5');g.addColorStop(.31,'#ffda9d');g.addColorStop(.82,'#bb7639');g.addColorStop(1,'#874625');
     ctx.fillStyle=g;ctx.fill();
     ctx.strokeStyle='#ffeece';ctx.lineWidth=1;ctx.stroke();
     ctx.beginPath();ctx.moveTo(x-6,y);ctx.lineTo(x,y+6);ctx.lineTo(x+6,y);
     ctx.strokeStyle='#593417';ctx.lineWidth=1.7;ctx.stroke();
     ctx.globalAlpha=1;
   }
   function run(now){
     frame=0;if(!button.isConnected)return;
     const step=Math.min(.029,Math.max(.006,(now-clock)/1000));clock=now;
     velocity+=((target-pressure)*(foam?104:151)-velocity*(foam?20:17))*step;
     pressure+=velocity*step;focus+=(aim-focus)*Math.min(1,step*15);
     draw();
     if(Math.abs(pressure-target)+Math.abs(velocity)+Math.abs(aim-focus)>.003)frame=requestAnimationFrame(run);
     else {pressure=target;velocity=0;focus=aim;draw();}
   }
   function set(value){
     target=value;
     if(light.matches){pressure=target;focus=aim;velocity=0;draw();return;}
     if(!frame){clock=performance.now();frame=requestAnimationFrame(run);}
   }
   function lift(){
     clearTimeout(release);pointer=null;
     release=setTimeout(()=>{if(button.isConnected)set(rest);},light.matches?600:350);
   }
   function press(){clearTimeout(release);set(1);}
   function beside(ev){
      const rect=canvas.getBoundingClientRect();
      if(ev.clientY>rect.top+rect.height*.76)return;
      aim=Math.max(.14,Math.min(.86,((ev.clientX-rect.left)/Math.max(1,rect.width)*640-65)/510));
   }
   button.addEventListener('pointerdown',e=>{
      if(e.button!==0)return;
      pointer=e.pointerId;button.setPointerCapture(pointer);beside(e);press();
   });
   button.addEventListener('pointermove',e=>{if(e.pointerId===pointer){beside(e);set(1);}});
   for(const event of ['pointerup','lostpointercapture','pointercancel'])button.addEventListener(event,e=>{if(e.pointerId===pointer)lift();});
   button.addEventListener('click',e=>{if(e.detail===0){press();lift();}});
   draw();
   if(!light.matches)release=setTimeout(()=>{if(button.isConnected)set(rest);},1500);
 }

 const stories={
   argo:{

     names:['Fabric cover','Inner fabric layer','Comfort fiber','Spring encasing fabric','Pocket spring core'],
     short:['ปลอกหมอน','ผ้าหุ้มชั้นใน','ชั้นใยรองรับ','ผ้าหุ้มสปริง','พ็อกเก็ตสปริง'],
     en:['Cover','Inner lining','Fiber','Spring wrap','Pocket springs'],
     th:'ปลอกผ้านุ่มถอดซักได้ ชั้นใยช่วยกระจายน้ำหนัก ส่วนพ็อกเก็ตสปริงรองรับแยกอิสระและคืนรูปเร็ว',
     intro:'A soft cover next to your skin, airy layers beneath and individual pocket springs that respond as you turn.',
     alt:['ภาพจำลองชั้นวัสดุหมอน Argo แยกจากปลอกผ้าลงมาถึงแกนสปริง','Illustration of the five Argo layers, from cover to pocket spring core']
   },
   togo:{
     names:['Soft velvet','Support foam','Pocket springs'],
     short:['ผ้ากำมะหยี่','โฟมความหนาแน่นสูง','พ็อกเก็ตสปริง'],
     en:['Velvet','High-density foam','Pocket springs'],
     th:'ใต้ผ้ากำมะหยี่เนื้อนุ่ม โฟมและพ็อกเก็ตสปริงช่วยกันรองรับน้ำหนักเมื่อคุณเอนตัวลงนั่ง',
     intro:'Beneath the folds of velvet, a layer of dense foam and individual pocket springs share your weight as you settle in.',
   }
 };

 const full74=svg('<path d="M4 10V4h6M14 4h6v6M20 14v6h-6M4 14v6h6"/>');
 function viewer(k,name,modal,previous){
   const d=data[k], isA=k==='argo',story=stories[k],count=d.layers.length;
   const container=document.createElement('div');
   if(!modal)container.style.setProperty('--cap',Math.ceil(($('header')?.getBoundingClientRect().height||0)+2)+'px');
   container.className='blm-view blm-'+k;
   container.style.setProperty('--chapters',count+1);
   const caption=modal?t('ปิด','Close'):(isA?t('กลับไปดูหมอน','Back to pillow'):t('กลับไปเลือกสี','Back to colours'));
   const purchase=modal?t('กลับไปดูสินค้า','Back to details'):t('ดูสินค้า','View product');
   const overview=t('ภาพรวม','Overview');
   const swatches=[overview,...(language()==='th'?story.short:story.en)];
   const titleFor=(n)=>n?text(d.layers[n-1]):overview;
   let finish=colourFor(name);
   const photo=(n,thumb=false)=>isA?(thumb?argoNav(n):argoSource(n)):sofaImage(n,thumb,finish);
   const shortTOGO=language()==='th'?['ภาพรวม','กำมะหยี่','โฟม','สปริง']:['Overview','Velvet','Foam','Springs'];
   const chapters=swatches.map((s,n)=>
     '<button type="button" class="blm-row" data-layer="'+n+'" aria-pressed="false" aria-label="'+(n?two(n)+' · ':'')+titleFor(n)+'"><span class="blm-tile">'+photo(n,true)+'</span><span class="blm-choice">'+(n?'<b>'+two(n)+'</b>':isA?'':'<b>TOGO</b>')+'<span>'+s+'</span>'+(isA?'':'<span class="tg-brief">'+shortTOGO[n]+'</span>')+'</span></button>'
   ).join('');
   const info=t('ดูรายละเอียดทั้ง 5 ชั้น','All five layers');
   container.innerHTML='<div class="blm-scene">'+
    '<div class="blm-visual"><div class="blm-photographs"></div></div>'+
    '<button type="button" class="blm-back" data-return>'+(modal?icon.close:icon.back)+caption+'</button>'+
    '<button type="button" class="blm-zoomphoto" data-zoom aria-label="'+t('ขยายภาพ','Enlarge image')+'">'+full74+'</button>'+
    '<div class="blm-story"><div class="blm-narrative" aria-live="polite" aria-atomic="true"></div>'+
      (isA?'':finishBar())+
      '<div class="blm-commands"><button type="button" class="blm-cta" '+(modal?'data-return':'data-material-buy')+'>'+purchase+icon.arrow+'</button>'+
      (isA?'<button type="button" class="blm-ref" data-diagram>'+icon.stack+info+'</button>':'')+'</div>'+
    '</div><span class="blm-credit"></span>'+
    '</div><div class="blm-dock"><div class="blm-strip" role="group" aria-label="'+t('เลือกชั้นวัสดุ','Select a material')+'">'+chapters+'</div></div>';
   const stage=$('.blm-photographs',container);
   const nav=all('.blm-row',container);
   const narrative=$('.blm-narrative',container);
   if(isA){
     // Overlay text in one grid cell so neither the purchase buttons nor
     // the rest of the page move as different-length descriptions appear.
     const captions=swatches.map((_,i)=>{
       const layer=d.layers[i-1];
       const lead=i?text(layer):t('โครงสร้างหมอน 5 ชั้น','Five layers of support');
       const desc=i?text(layer.detail):t(story.th,story.intro);
       return '<div class="argo-caption"><p class="blm-lead">'+lead+'</p><p class="blm-description">'+desc+'</p></div>';
     });
     narrative.innerHTML='<div class="blm-kicker"><i></i>Argo Pillow <span class="argo-index"></span></div>'+
       '<h2>Inside <em>Argo</em></h2><div class="argo-captions">'+captions.join('')+'</div>';
   }
   let active=-1;
   const note=n=>isA?t('ภาพโครงสร้างต้นฉบับ','Original construction diagram'):n>1?t('ภาพประกอบวัสดุ','Material illustration'):t('ภาพประกอบ · ','Illustration · ')+colourName(finish);
   const finishes=all('[data-finish]',container);
   function syncBar(){
      finishes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.finish===finish)));
      container.dataset.finish=finish;
   }
   function changeFinish(c){
      const selected=chooseFinish(c,modal);
      if(!shadeKeys.includes(c)||(!catalog&&!selected))return;
      if(c===finish)return;
      if(selected)name=selected;
      finish=c;
      syncBar();
      for(let j=0;j<2;j++)$('.blm-tile',nav[j]).innerHTML=photo(j,true);
      assign(active,true);
   }
   if(!isA)syncBar();
   function assign(id,repaint=false){
     const n=(id+count+1)%(count+1);
     if(active===n&&!repaint)return;
     const layer=d.layers[n-1];
     if(isA){
       $('.argo-index',narrative).textContent=n?two(n)+' / '+two(count):overview;
       all('.argo-caption',narrative).forEach((caption,i)=>caption.setAttribute('aria-hidden',String(i!==n)));
       const guide=container.closest('#argo-materials');
       if(guide)all('.build-body li',guide).forEach((li,i)=>li.classList.toggle('is-layer',i+1===n));
     }else if(!repaint){
       const h=n?story.names[n-1]:'Inside TOGO';
       const words=h.split(' ');
       const heading=words.slice(0,-1).join(' ')+' <em>'+words.at(-1)+'</em>';
       const desc=n?text(layer.detail):t(story.th,story.intro);
       const lead=n?t(text(layer),['100% polyester upholstery','High-density cushioning','Weight distribution'][n-1]):t('โครงสร้างโซฟา 3 ชั้น','Three layers of support');
       const top=n?(model(k)+' &nbsp; / &nbsp; '+two(n)+' &nbsp;—&nbsp; '+two(count)):'TOGO Sofa';
       narrative.innerHTML='<div class="blm-kicker"><i></i>'+top+'</div><h2>'+heading+'</h2><p class="blm-lead">'+lead+'</p><p class="blm-description">'+desc+'</p>';
     }
     $('.blm-credit',container).textContent=note(n);
     if(!modal&&!isA){
        const c=$('.blm-cta',container);
        c.innerHTML=purchase+' · '+colourName(finish)+icon.arrow;
     }
     if(isA){
       if(!stage.firstElementChild){
           stage.innerHTML=argoSource(n,true);
          $('img',stage).addEventListener('error',()=>{
              stage.innerHTML='<p class="argo-unavailable">'+t('โหลดภาพไม่ได้ กดดูรายละเอียดทั้ง 5 ชั้นเพื่ออ่านข้อมูล','Image unavailable. Open All five layers to read the details.')+'</p>';
              $('[data-zoom]',container).hidden=true;
               argoTours.get(container)?.dispose();
          },{once:true});
       }
       argoSelect(stage,n);
     }else{
        const frame=document.createElement('div');
        frame.className='tg-frame'+(n?' tg-fabric':' tg-chair');
        frame.innerHTML=photo(n);
        const image=$('img',frame);
        const ready=()=>{
          if(frame!==stage.lastElementChild)return;
          frame.classList.add('tg-ready');
          all('.tg-frame',stage).forEach(old=>{
            if(old===frame)return;
            old.setAttribute('aria-hidden','true');
            setTimeout(()=>old.remove(),470);
          });
        };
        image.addEventListener('error',()=>{
          if(frame!==stage.lastElementChild)return;
          frame.textContent=t('ไม่สามารถแสดงภาพโครงสร้างได้','Construction image unavailable');
          ready();
        },{once:true});
        stage.appendChild(frame);
        if(image.complete&&image.naturalWidth)ready();
        else image.addEventListener('load',ready,{once:true});
        const prevButton=$('.tg-press-link',container);
        if(prevButton)prevButton.remove();
        if(n>=2) $('.blm-scene',container).insertAdjacentHTML('beforeend',action(n));
        if(!modal&&container.isConnected&&selectedKey()==='togo') history.replaceState(history.state,'','#togo-materials'+(n?'/'+sofaStates[n]:'')+'/'+finish);
     }
     active=n;
     container.dataset.current=n;
     nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
   }
   function align(){
      if(!container.isConnected)return;
      const frame=container.closest('dialog');
      const space=frame?frame.clientHeight:window.innerHeight;
      const edge=frame?frame.getBoundingClientRect().top:($('header')?.getBoundingClientRect().bottom||0);
      const bounds=container.getBoundingClientRect();
      const needed=frame?bounds.height:bounds.height+edge;
      const dy=bounds.top-edge+Math.min(Math.max(0,needed-space+1),Math.max(0,$('.blm-story',container).getBoundingClientRect().top-bounds.top-30));
      if(Math.abs(dy)>5)(frame||window).scrollBy({top:dy,behavior:'instant'});
   }
   function showDiagram(){
      const box=dialog(model(k)+' · '+text(d.title));
      box.classList.add('blm-diagram');if(isA)box.classList.add('blm-argo-guide');else box.classList.add('tg-guide');
      const list=d.layers.map((l,i)=>'<li><strong>'+text(l)+'</strong><p>'+text(l.detail)+'</p></li>').join('');
      box.innerHTML='<div class="blm-diagram-art">'+(isA?argoSource(0):art(k,finish))+'</div><div class="blm-spec"><p class="blm-kicker">'+model(k)+'</p><h3>'+text(d.title)+'</h3><ol>'+list+'</ol>'+
       (d.base?'<p class="blm-foundation"><b>'+text(d.base)+'</b> '+text(d.base.detail)+'</p>':'')+'</div>'+
       '<button class="blm-dismiss" type="button" data-return aria-label="'+t('ปิดแผนภาพ','Close diagram')+'">'+icon.close+'</button>';
      if(isA){
         const controls=document.createElement('div');
         controls.className='argo-guide-tools';
         controls.append($('.blm-dismiss',box));
         box.prepend(controls);
      }
      if(!isA&&box.classList.contains('tg-guide')){
         const choices=document.createElement('div');
         choices.className='tg-options';
         choices.setAttribute('role','group');
         choices.setAttribute('aria-label',t('ภาพต้นฉบับ','Original diagram'));
         const label=t('ขยายต้นฉบับ','Enlarge original');
         choices.innerHTML=shadeKeys.map(c=>'<button type="button" data-shade="'+c+'">'+text(palette[c])+'</button>').join('')+
           '<button class="tg-full" type="button">'+full74+label+'</button>';
         $('.blm-spec h3',box).after(choices);
         const img=$('.tg-source',box);
         const select=c=>{
           img.src=cover(k,c);
           img.alt=text(d.alt)+' · '+colourName(c);
           all('[data-shade]',choices).forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.shade===c)));
         };
         select(finish);
         choices.addEventListener('click',ev=>{
           const btn=ev.target.closest('button');
           if(!btn)return;
           if(btn.dataset.shade){select(btn.dataset.shade);return;}
           const big=dialog(label);
           big.classList.add('tg-fullview');
           big.innerHTML='<button class="blm-dismiss" type="button" data-return aria-label="'+t('ปิดภาพขยาย','Close enlarged image')+'">'+icon.close+'</button>';
           big.append(img.cloneNode());
           big.showModal();
         });
      }
      box.addEventListener('close',()=>requestAnimationFrame(align),{once:true});box.showModal();
   }
   function enlarge(){
     const box=dialog(model(k)+' · '+titleFor(active));
     box.classList.add('blm-folio','blm-'+k);
     box.innerHTML='<button type="button" class="blm-dismiss" data-return aria-label="'+t('ปิดภาพขยาย','Close enlarged image')+'">'+icon.close+'</button><div class="blm-folio-photo"></div><div class="blm-folio-tools"><button type="button" data-move="-1" aria-label="'+t('ภาพก่อนหน้า','Previous image')+'">'+icon.back+'</button><p aria-live="polite"></p><button type="button" data-move="1" aria-label="'+t('ภาพถัดไป','Next image')+'">'+icon.arrow+'</button></div>';
     function draw(diff){
       assign(active+diff);
       box.setAttribute('aria-label',model(k)+' · '+titleFor(active));
       const scene=$('.blm-folio-photo',box);
       scene.classList.toggle('is-overview',!active);
       if(isA){
         if(!scene.firstElementChild)scene.innerHTML=argoSource(active,true);
         argoSelect(scene,active);
       }else{
         scene.classList.remove('tg-inspect');
         scene.innerHTML=photo(active);
         if(!active){
           const detail=document.createElement('button');
           detail.className='tg-refsheet tg-detail-toggle';detail.type='button';
           const cutaway=$('.tg-sofa',scene);
           const fullLabel=cutaway.getAttribute('aria-label');
           const focused=colourName(finish)+' · '+t('ชั้นโฟม พ็อกเก็ตสปริง และฐานที่มุมเบาะ TOGO','TOGO seat corner showing foam, pocket springs and base');
           const scaleSeat=()=>{
              const on=scene.classList.contains('tg-inspect');
              detail.innerHTML=on?full74+t('ดูโซฟาเต็มตัว','Full sofa'):icon.zoom+t('ขยายชั้นเบาะ','Seat detail');
              cutaway.setAttribute('aria-label',on?focused:fullLabel);
              box.setAttribute('aria-label',model(k)+' · '+(on?focused:overview));
           };
           detail.addEventListener('click',()=>{scene.classList.toggle('tg-inspect');scaleSeat();});
           scaleSeat();
           scene.append(detail);
         }else{
           const ref=document.createElement('button');
           ref.className='tg-refsheet';ref.type='button';
           ref.innerHTML=svg('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18M3 12h18"/>')+t('ดูภาพครบ 4 ช่อง','All four panels');
           ref.addEventListener('click',()=>fullReference(finish));
           scene.append(ref);
         }
       }
       $('.blm-folio-tools p',box).textContent=active?two(active)+' / '+two(count)+'  ·  '+titleFor(active):model(k)+'  ·  '+note(0);
     }
     box.addEventListener('click',e=>{
       const b=e.target.closest('[data-move]');
       if(b)draw(+b.dataset.move);
       const pin=e.target.closest('.argo-pin[data-layer]');
       if(pin)draw(+pin.dataset.layer-active);
     });
     box.addEventListener('keydown',ev=>{if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.preventDefault();draw(ev.key==='ArrowRight'?1:-1);}});
     drag(box.querySelector('.blm-folio-photo'),draw);
     box.addEventListener('close',()=>{argoTours.get(container)?.schedule();requestAnimationFrame(align);},{once:true});draw(0);box.showModal();
   }
   function drag(node,fn){
     let start=null;
     node.addEventListener('touchstart',e=>{if(e.target.closest('.tg-play,.tg-refsheet')){start=null;return;}start=e.touches.length===1?e.touches[0]:null;},{passive:true});
     node.addEventListener('touchend',e=>{
       if(!start||!e.changedTouches.length)return;
       const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
       start=null;
       if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.5)fn(dx<0?1:-1);
     },{passive:true});
     node.addEventListener('touchcancel',()=>{start=null;},{passive:true});
   }
   function select(id){
     assign(id);
     argoTours.get(container)?.schedule();
   }
   drag($('.blm-visual',container),dx=>select(active+dx));
   container.addEventListener('click',ev=>{
     const b=ev.target.closest('button');
     if(!b)return;
     if(!isA&&b.hasAttribute('data-finish'))changeFinish(b.dataset.finish);
     if(b.hasAttribute('data-layer')){
       select(+b.dataset.layer);
       if(ev.isTrusted&&!isA){align();requestAnimationFrame(align);}
       if(isA&&ev.isTrusted&&stage.getBoundingClientRect().bottom<innerHeight*.22)
         container.scrollIntoView({behavior:'instant',block:'start'});
     }
     if(isA&&b.hasAttribute('data-diagram'))showDiagram();
     if(b.hasAttribute('data-zoom'))enlarge();
     if(b.hasAttribute('data-press'))pressure(active);
   });
   container.addEventListener('keydown',ev=>{
     if(!ev.target.closest('[data-layer]'))return;
     if(!['ArrowLeft','ArrowRight','Home','End'].includes(ev.key))return;
     ev.preventDefault();
     select(ev.key==='Home'?0:ev.key==='End'?count:active+(ev.key==='ArrowLeft'?-1:1));
     nav[active].focus({preventScroll:true});align();
   });
   assign(previous?.index||0);
   if(isA)argoTour(container,()=>assign(active+1));
   return container;
 }
 function dialog(name){
   const box=document.createElement('dialog');
   box.className='blm-dialog';
   box.setAttribute('aria-label',name);
   document.body.append(box);
   box.addEventListener('click',ev=>{
     if(ev.target===box || ev.target.closest('[data-return]')?.closest('dialog')===box) box.close();
   });
   box.addEventListener('close',()=>box.remove(),{once:true});
   return box;
 }
 function detailDialog(k,name){
   const box=dialog(model(k)+' · '+text(data[k].title));
    const content=viewer(k,name,true);
    box.append(content);
    if(k==='argo')box.addEventListener('close',()=>argoTours.get(content)?.dispose(),{once:true});
   box.showModal();
 }

// The complete layer list stays in the reading flow. The existing viewer is optional.
 const panels=new Map();
 function renderLayers(block,k,colour='brown'){
   const isA=k==='argo', d=data[k], key=colourFor(colour);
    const old=isA&&$('.blm-view.blm-argo',block);
    const previous=old?{index:+old.dataset.current}:null;
    if(old)argoTours.get(old)?.dispose();
   const image=isA?cover(k):supplied+palette[key].hero;
   const description=isA?text(d.alt):colourName(key)+' · '+t('ภาพตัดมุมโซฟาแสดงชั้นโฟมและพ็อกเก็ตสปริง','Seat cutaway showing foam and pocket springs');
   const list=d.layers.map((layer,n)=>'<li><span>'+two(n+1)+'</span><div><strong>'+text(layer)+'</strong><p>'+text(layer.detail)+'</p></div></li>').join('');
   block.className='build-guide build-'+k;
   block.dataset.colour=key;
   block.setAttribute('aria-label',text(d.title));
   const title=isA?'Inside <em>Argo</em>':'Inside <em>TOGO</em>';
   const figure='<img src="'+image+'" alt="'+description+'" loading="'+(catalog?'eager':'lazy')+'" decoding="async">';
   const still=catalog?'<div class="build-photo">'+figure+'</div>':'<button class="build-photo" type="button" aria-label="'+t('ขยายภาพและดูวัสดุ','Inspect materials')+' · '+model(k)+'">'+figure+'<span>'+icon.zoom+'</span></button>';
   block.innerHTML=still+'<div class="build-body"><div class="build-label">'+t(isA?'โครงสร้างหมอน 5 ชั้น':'โครงสร้างโซฟา 3 ชั้น',isA?'Five pillow layers':'Three sofa layers')+'</div><h3>'+title+'</h3><ol>'+list+'</ol>'+
    (d.base?'<p class="base-note"><b>'+text(d.base)+'</b> · '+text(d.base.detail)+'</p>':'')+'</div>';
   if(!catalog){
     // หน้าแรก: แสดงส่วนวัสดุเต็มคาไว้ในหน้าเลย ไม่ต้องรอให้กด
     // renderLayers เขียน block.innerHTML ใหม่ทุกครั้งที่เปลี่ยนภาษาหรือสี
     // ตัวนี้จึงถูกสร้างใหม่ตามไปด้วย ไม่ซ้อนทับกัน
     // ในหน้าต่างสินค้า ยังเป็นภาพกดเปิดเหมือนเดิม เพื่อไม่ให้แผงนั้นยาวเกิน
     if(block.closest('#sheet')){
       $('.build-photo',block).onclick=()=>detailDialog(k,key);
     } else {
       // R09 เติมชื่อสีลงบนปุ่มสั่งซื้อเองแล้ว และข้ามให้อัตโนมัติเมื่อเป็นหมอน
       // จึงส่งคีย์สีตรง ๆ ไม่ต้องแปลงเป็นชื่อไทยก่อนเหมือนเดิม
       const live=viewer(k,key,false,previous);
       const back=live.querySelector('.blm-back');
       if(back)back.style.display='none';
       const buy=live.querySelector('[data-material-buy]');
       if(buy)buy.onclick=()=>$('.bk71-buy',targets[k])?.click();
       $('.build-photo',block).replaceWith(live);
       // ส่วนวัสดุมีชื่อเรื่องและหัวข้ออยู่แล้ว จึงตัดหัวซ้ำในรายการสรุปทิ้ง
       // เก็บรายชื่อชั้นทั้งหมดไว้ครบ เพราะอ่านได้โดยไม่ต้องกด และ AI เก็บข้อมูลได้
       const body=$('.build-body',block);
       if(body){ $('.build-label',body)?.remove(); $('h3',body)?.remove(); }
        if(body&&previous?.index)all('li',body)[previous.index-1]?.classList.add('is-layer');
     }
   }
 }
 for(const [k,zone] of Object.entries(targets)){
   if(!zone)continue;
   const block=document.createElement('section');
   block.id=k+'-materials';zone.after(block);panels.set(k,block);
   renderLayers(block,k,shade(zone));
   if(k==='togo')new MutationObserver(()=>{
     const c=colourFor(shade(zone));
     if(block.dataset.colour!==c)renderLayers(block,k,c);
   }).observe($('.bk71-copy',zone),{childList:true});
 }
 document.addEventListener('blook:lang',()=>{
   for(const [k,block] of panels)renderLayers(block,k,shade(targets[k]));
 });
  // Only tuck the closed controls when they would cover the diagram or dock.
  const argoSection=panels.get('argo'), contact=$('#contact-fab');
  if(argoSection&&contact){
    let queued=false;
    function checkContact(){
      queued=false;
      const bounds=$('.blm-view',argoSection)?.getBoundingClientRect();
      contact.classList.toggle('blm-clear',!!bounds&&bounds.right>innerWidth-80&&
        bounds.bottom>innerHeight-145&&bounds.top<innerHeight-10);
    }
    function queueContact(){
      if(!queued){queued=true;requestAnimationFrame(checkContact);}
    }
    window.addEventListener('scroll',queueContact,{passive:true});
    window.addEventListener('resize',queueContact);
    if('ResizeObserver' in window)new ResizeObserver(queueContact).observe(argoSection);
    queueContact();
  }
 const inside=$('#inside');
 if(inside){
   function syncSheet(){
     const detail=$('.detail',inside);
     if(!detail)return;
     const name=$('#sheetTitle',detail)?.textContent||'';
     const k=/argo/i.test(name)?'argo':/togo/i.test(name)?'togo':null;
     if(!k)return;
     const c=colourFor($('#colourLabel',detail)?.textContent||'');
     let guide=$('.build-guide',detail);
     if(!guide){guide=document.createElement('section');detail.append(guide)}
     if(guide.dataset.colour!==c)renderLayers(guide,k,c);
   }
   new MutationObserver(syncSheet).observe(inside,{childList:true,subtree:true});
   syncSheet();
 }
 if(catalog){
   function refreshCatalog(){
     all('[data-construction]').forEach(block=>renderLayers(block,block.dataset.construction));
   }
   refreshCatalog();
   new MutationObserver(refreshCatalog).observe($('#lang-toggle'),{childList:true,subtree:true,characterData:true});
 }
 function followMaterialLink(){
   const k=selectedKey(), block=panels.get(k);
   if(!block)return;
   const finish=location.hash.split('/').at(-1);
   if(k==='togo'&&shadeKeys.includes(finish))chooseFinish(finish,false);
   requestAnimationFrame(()=>block.scrollIntoView({block:'start',behavior:'instant'}));
 }
 window.addEventListener('hashchange',followMaterialLink);
 followMaterialLink();
})();
