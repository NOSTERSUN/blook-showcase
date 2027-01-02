/* Inside TOGO · R10. Enhance the homepage only. The product sheet, Argo,
   catalogue and R7 colour, purchase, zoom and pressure handlers stay intact. */
(()=>{
 'use strict';
 const block=document.querySelector('main #togo-materials')||document.getElementById('togo-materials');
 const picker=document.getElementById('sofa-experience');
 const moment=document.getElementById('togo-moment');
 if(!block||!picker||!block.querySelector('.blm-view.blm-togo')||document.getElementById('inside-togo'))return;
 const root=document.createElement('div');
 root.id='inside-togo';
 const css=document.createElement('style');
 css.textContent=`#togo-materials[data-ti="combined"]{
  --ti-edge:clamp(26px,5.5vw,112px);
  --ti-bronze:#89582c;--ti-title:Cormorant,Georgia,serif;
  display:block;position:relative;isolation:isolate;width:100%;padding:0;margin:0;
  scroll-margin-top:8px;background:
    radial-gradient(ellipse 64% 59% at 99% 5%,#b88f693f,transparent 88%),
    radial-gradient(ellipse 74% 52% at 0 12%,#fffdf9de,transparent 87%),
    linear-gradient(162deg,#fcf5e9,#efe1d0 44%,#fbf6ee 79%,#fffaf4);
}
#togo-materials[data-ti="combined"]>:is(.blm-view,.build-body){display:none}
#inside-togo{width:100%;color:#35271e;font:400 16px/1.6 Plex,sans-serif;text-align:left;isolation:isolate;overflow:hidden;scroll-margin-top:8px}
#inside-togo *{box-sizing:border-box}
#inside-togo :is(button,a){font:inherit;color:inherit;display:block;text-align:left;margin:0;padding:0;background:none;border:none;border-radius:0;box-shadow:none;cursor:pointer;text-decoration:none;-webkit-tap-highlight-color:transparent}
#inside-togo :is(button,a):focus-visible{outline:2px solid #925318;outline-offset:3px}
#inside-togo :is(h2,h3,ol,li,p,figure){padding:0;margin:0;list-style:none}
#inside-togo .ti-shell{width:100%;max-width:1780px;margin:0 auto;padding:0 var(--ti-edge) clamp(36px,4.25vw,75px)}
#inside-togo .ti-cut{display:grid;grid-template-columns:40% 60%;align-items:center}
#inside-togo .ti-lead{z-index:1;padding-block:clamp(40px,4.2vw,76px);position:relative}
#inside-togo .ti-kicker{display:flex;align-items:center;gap:15px;font:500 clamp(10px,.87vw,15px)/1.55 Plex,sans-serif;letter-spacing:.235em;text-transform:uppercase;color:var(--ti-bronze)}
#inside-togo .ti-kicker:before{content:"";flex:0 0 clamp(28px,3vw,54px);height:1px;background:currentColor}
#inside-togo h2{font:500 clamp(54px,6.5vw,114px)/1.03 var(--ti-title);color:inherit;letter-spacing:-.05em;margin:.22em 0 .2em}
#inside-togo h2 em{color:var(--ti-bronze);font-weight:500}
#inside-togo .ti-lead p{font:400 clamp(16px,1.43vw,24px)/1.66 Plex,sans-serif;color:#624b3a;max-width:23em;text-wrap:pretty}
#inside-togo .ti-tools{margin-top:clamp(17px,1.9vw,36px);display:flex;align-items:center;gap:clamp(15px,2.5vw,44px)}
#inside-togo .ti-tones{display:flex;align-items:center;margin-left:-8px}
#inside-togo .ti-tones button{display:grid;width:clamp(39px,3.8vw,53px);height:46px;place-items:center;border-radius:50%}
#inside-togo .ti-tones button:before{content:"";display:block;width:clamp(19px,1.9vw,29px);aspect-ratio:1;background:var(--tone);border-radius:50%;border:1px solid #482b1825;box-shadow:inset 1px 1px 2px #ffffff22}
#inside-togo .ti-tones button[aria-pressed=true]:before{outline:1px solid #825832;outline-offset:4px}
#inside-togo .ti-tools a{display:flex;align-items:center;gap:9px;font-size:clamp(14px,1.13vw,19px);white-space:nowrap;color:#604027;border-bottom:1px solid #81583577;padding-bottom:2px}
#inside-togo .ti-tools a svg{height:17px;width:17px;fill:none;stroke:currentColor;stroke-width:1.55}
#inside-togo figure{width:100%;position:relative;isolation:isolate}
#inside-togo [data-ti-zoom]{display:block;width:113%;margin:-6% 0 -6% -9.5%;cursor:zoom-in}
#inside-togo figcaption{position:absolute;right:0;bottom:5%;color:#705e50;font:400 clamp(11px,.95vw,15px)/1.5 Plex,sans-serif;letter-spacing:.01em;pointer-events:none}
:is(#inside-togo,.ti-lightbox) .ti-art{position:relative;display:block;width:100%;aspect-ratio:4/3;user-select:none}
:is(#inside-togo,.ti-lightbox) .ti-art:before{position:absolute;content:"";inset:69% 9% 10% 13%;background:radial-gradient(ellipse,#41210973 0%,#45250b36 34%,transparent 70%);transform:rotate(1deg)}
:is(#inside-togo,.ti-lightbox) .ti-art :is(img,svg){position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:contain;pointer-events:none}
.ti-art .ti-line path{fill:none;stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round;stroke:#fcf3df;filter:drop-shadow(0px 1px 2px #5a331aae)}
.ti-art .ti-line circle{fill:#965b24;stroke:#fff9e9;stroke-width:5}
.ti-art .ti-line circle.ti-index{fill:#fffcf4;stroke:#9c6f40;stroke-width:1.6}
.ti-art .ti-line text{text-anchor:middle;fill:#613816;font:500 34px Plex,sans-serif}
dialog.ti-lightbox{width:min(98vw,126svh);padding:0;border:0;background:linear-gradient(127deg,#fffbf0,#dfcab6);margin:auto;overflow:hidden;max-width:none;max-height:98svh}
dialog.ti-lightbox::backdrop{background:#261707ad}
dialog.ti-lightbox .ti-pan{overflow:auto;overscroll-behavior:contain;max-height:96svh}
@media(max-width:760px) and (orientation:portrait){
 :is(#inside-togo,.ti-lightbox) .ti-pan .ti-art{width:min(180%,122svh);max-width:none}
}
dialog.ti-lightbox button{display:grid;place-items:center;position:absolute;right:12px;top:12px;border:1px solid #86553238;background:#fffcf4ce;color:#44270f;width:44px;height:44px;font:26px/1 sans-serif;border-radius:50%;z-index:1;cursor:pointer}
#inside-togo .ti-trio{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(18px,2.15vw,37px);position:relative}
#inside-togo .ti-trio li{min-width:0}
#inside-togo .ti-pic{width:100%;position:relative;overflow:hidden;aspect-ratio:2.18;cursor:zoom-in;background:#ddc9b2}
#inside-togo .ti-pic svg{position:absolute;bottom:11px;left:12px;width:21px;height:21px;fill:none;stroke:white;stroke-width:1.55;filter:drop-shadow(0 1px 2px #2c160e99)}
#inside-togo .ti-material{display:block;position:absolute;inset:0;background-image:url(media/inside/lounge-white.webp);background-size:210% auto;background-position:0 11%;background-repeat:no-repeat}
#inside-togo .ti-foam{background-position:100% 20%}
#inside-togo .ti-springs{background-position:0 99%}
#inside-togo .ti-velvet{background-image:var(--ti-cloth)}
#inside-togo.ti-single .ti-velvet{background-size:cover;background-position:50% 50%}
#inside-togo .ti-info{padding-top:clamp(14px,1.4vw,24px)}
#inside-togo .ti-info h3{display:flex;align-items:baseline;gap:.4em;font:500 clamp(30px,3.02vw,54px)/1.05 var(--ti-title);letter-spacing:-.036em;color:#332419}
#inside-togo .ti-info i{color:var(--ti-bronze);font:italic 500 .62em/1 var(--ti-title);letter-spacing:0}
#inside-togo .ti-info p{margin-top:9px;color:#604d3e;font:400 clamp(15px,1.18vw,20px)/1.64 Plex,sans-serif;text-wrap:pretty}
#inside-togo .ti-info p strong{font-weight:500;color:#342317}
#inside-togo .ti-trio li:last-child .ti-info{padding-right:max(0px,80px - var(--ti-edge))}
dialog.ti-inspect .ti-close{display:grid;place-items:center;position:absolute;left:12px;top:12px;color:#44270f;background:#fffcf4ec;width:42px;height:42px;border:1px solid #86553238;font:25px/1 sans-serif;border-radius:50%;z-index:6;cursor:pointer}
#togo-materials dialog.ti-inspect .blm-view.blm-togo .blm-zoomphoto{top:12px;left:auto;right:12px}
dialog.ti-inspect .build-body{padding:0 5vw 16px;max-width:100%;background:#291b11}
dialog.ti-inspect .build-body ol{display:none}
dialog.ti-inspect .build-body .base-note{color:#f4e4d4;border-color:#dbb38659}
@media(min-width:761px) and (max-width:1000px){
 #togo-materials[data-ti="combined"]{--ti-edge:4.3vw}
 #inside-togo .ti-cut{grid-template-columns:42% 58%}
 #inside-togo .ti-tools{gap:12px}
 #inside-togo .ti-tones button{width:34px}
 #inside-togo .ti-tools a{gap:6px;font-size:13px}
 #inside-togo .ti-info h3{font-size:clamp(27px,3.35vw,34px)}
 #inside-togo .ti-trio{gap:16px}
 #inside-togo .ti-pic{aspect-ratio:1.79}
 #inside-togo figcaption{bottom:2%}
}
@media(max-width:760px){
 #togo-materials[data-ti="combined"]{--ti-edge:5.6vw}
 #inside-togo .ti-shell{padding-bottom:22px;max-width:590px}
 #inside-togo .ti-cut{display:block}
 #inside-togo .ti-lead{padding:30px 0 0}
 #inside-togo h2{font-size:clamp(45px,12vw,68px);margin:.2em 0 .15em}
 #inside-togo .ti-lead p{font-size:clamp(15px,3.96vw,17px);max-width:32em}
 #inside-togo .ti-tools{margin-top:10px;justify-content:space-between;gap:10px}
 #inside-togo .ti-tones button{width:clamp(36px,10vw,46px);height:41px}
 #inside-togo .ti-tones button:before{width:19px}
 #inside-togo .ti-tools a{font-size:13px;gap:5px}
 #inside-togo [data-ti-zoom]{width:118%;margin:-11% 0 -11% -13%}
 #inside-togo figcaption{position:relative;right:max(0px,65px - var(--ti-edge));text-align:right;bottom:auto;font-size:10px;padding-bottom:15px}
 .ti-art .ti-line text{font-size:42px}
 .ti-art .ti-line path{stroke-width:3.2}
 .ti-art .ti-line circle.ti-index{r:43px}
 #inside-togo .ti-trio{display:block}
 #inside-togo .ti-trio li{display:grid;grid-template-columns:31% 1fr;align-items:center;gap:4vw;padding-block:17px;border-top:1px solid #8e633a46}
 #inside-togo .ti-pic{aspect-ratio:1.03}
 #inside-togo .ti-material{background-size:306% auto;background-position:12% .5%}
 #inside-togo .ti-foam{background-position:91% 0}
 #inside-togo .ti-springs{background-position:22% 99%}
 #inside-togo .ti-pic svg{width:16px;height:16px;left:7px;bottom:7px}
 #inside-togo .ti-trio li .ti-info{padding:0 max(0px,60px - var(--ti-edge)) 0 0}
 #inside-togo .ti-info h3{font-size:clamp(23px,6.6vw,35px);gap:.32em}
 #inside-togo .ti-info p{margin-top:6px;font-size:clamp(14px,3.72vw,16px);line-height:1.56}
}
@media(max-width:360px){
 #inside-togo .ti-trio li{gap:10px;grid-template-columns:27% 1fr}
 #inside-togo .ti-info h3{font-size:22px}
}
@media(prefers-reduced-motion:no-preference){
 #inside-togo:not(.ti-show) :is(.ti-window,.ti-line){visibility:hidden}
 #inside-togo.ti-show .ti-window{animation:tiReveal 1.05s cubic-bezier(.25,.65,.31,1) .25s both}
 #inside-togo.ti-show .ti-line{animation:tiTrace .65s ease-out var(--wait) both}
 @keyframes tiReveal{from{clip-path:circle(0% at 54% 69%)}to{clip-path:circle(20% at 54% 69%)}}
 @keyframes tiTrace{from{opacity:0}to{opacity:1}}
 #inside-togo .ti-material{transition:transform 1.4s ease}
 #inside-togo button:hover .ti-material{transform:scale(1.045)}
}
#inside-togo .ti-former{position:absolute;inset:0;background:center/contain no-repeat;pointer-events:none}
#inside-togo.ti-settled :is(.ti-window,.ti-line){animation:none}
`;
 document.head.append(css);
 const palette={
   brown:['น้ำตาล','Brown','#693e26',''],
   orange:['ส้ม','Orange','#b85021','velvet-orange.webp'],
   white:['ขาว','White','#fffdfa','velvet-snow.webp'],
   yellow:['เหลือง','Yellow','#dcae47','velvet-yellow.webp']
 };
 const layers=[
   ['velvet','Velvet','ผ้ากำมะหยี่','ทอจากเส้นใยโพลีเอสเตอร์ 100% ให้สัมผัสนุ่มและดูแลทำความสะอาดง่าย','Soft to the touch, the velvet is woven from 100% polyester for easy care.'],
   ['foam','Foam','โฟมความหนาแน่นสูง','ยุบรับน้ำหนักเมื่อเอนตัวลงนั่ง แล้วค่อย ๆ คืนรูปเมื่อลุกขึ้น','High-density foam cushions your weight as you sit and slowly regains its shape when you stand.'],
   ['springs','Pocket Spring','พ็อกเก็ตสปริง','แต่ละตัวอยู่ในถุงผ้าแยกกัน จึงยุบรับน้ำหนักได้อิสระ เมื่อแรงกดลดลง สปริงจะคืนตัว ช่วยพยุงให้เบาะคงรูป','Each fabric pocket lets its spring compress independently under your weight. The springs rebound as you rise, helping the seat hold its shape.']
 ];
 const en=()=>document.documentElement.lang.startsWith('en');
 const t=(th,eng)=>en()?eng:th;
 const colour=()=>Object.hasOwn(palette,block.dataset.colour)?block.dataset.colour:'brown';
 const viewer=()=>block.querySelector('.blm-view.blm-togo');
 const media='media/inside/';
 const paper='M656 823L656 713Q658 660 718 649L846 635Q925 628 925 687L925 793Q925 839 884 844L711 868Q656 877 656 823Z';
 // Reuse only the upholstery opening, not the study's brown exterior.
 const aperture='M673 823V713Q674 670 722 663L846 650Q909 644 909 693V799Q909 826 880 829L710 854Q673 859 673 823Z';
 const leader=[
   ['M1020 447L1192 350H1278',1020,447,350],
   ['M855 688L1178 614H1278',855,688,614],
   ['M850 781L1160 869H1278',850,781,869]
 ];
 const indicator=(p,i)=>`<g class="ti-line" style="--wait:${.95+.28*i}s"><path d="${p[0]}"/><circle cx="${p[1]}" cy="${p[2]}" r="10"/>
    <circle class="ti-index" cx="1316" cy="${p[3]}" r="38"/><text x="1316" y="${p[3]+11}">0${i+1}</text></g>`;
 function diagram(c,zoom=false){
   const id=zoom?'ti-full-window':'ti-seat-window';
   const label=t('ภาพประกอบโซฟา TOGO สี'+palette[c][0]+' เปิดมุมเบาะให้เห็นโฟมและพ็อกเก็ตสปริง',palette[c][1]+' TOGO cutaway illustrating the foam and pocket springs');
   const edge=c==='brown'?paper:aperture;
   return `<span class="ti-art" role="img" aria-label="${label}">
     <img src="media/sofa-718/real-togo-r5-${c}.webp" loading="${zoom?'eager':'lazy'}" decoding="async" width="1448" height="1086" alt="" draggable="false">
     <svg viewBox="0 0 1448 1086" aria-hidden="true" focusable="false">
       <defs><clipPath id="${id}"><path d="${edge}"/></clipPath></defs>
       <g class="ti-window">
         ${c==='brown'?'':'<path d="'+edge+'" stroke="rgba(59,34,18,.23)" stroke-width="11" fill="none"/>'}
         <image width="1448" height="1086" href="${media}togo-study-brown.webp" clip-path="url(#${id})"/>
       </g>
       ${leader.map(indicator).join('')}
     </svg>
   </span>`;
 }
 function parts(){
   return layers.map(([id,name,thai,description,english],i)=>`<li id="ti-${id}">
     <button type="button" class="ti-pic" data-ti-layer="${i+1}" aria-haspopup="dialog" aria-label="${t('ขยายภาพ'+thai,'View '+name)}">
       <span aria-hidden="true" class="ti-material ti-${id}"></span>
       <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4h5v5M9 20H4v-5M20 4l-6 6M4 20l6-6"/></svg>
     </button>
     <div class="ti-info">
       <h3><i>0${i+1}</i> ${name}</h3>
       <p>${en()?english:'<strong>'+thai+'</strong> '+description}</p>
     </div>
   </li>`).join('');
 }
 function zoomPhoto(){
   if(!window.HTMLDialogElement)return;
   const modal=document.createElement('dialog');
   modal.className='ti-lightbox';
   modal.setAttribute('aria-label','Inside TOGO');
   modal.innerHTML=`<button type="button" aria-label="${t('ปิด','Close')}" autofocus>×</button><div class="ti-pan">${diagram(colour(),true)}</div>`;
   modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('button'))modal.close()});
   modal.addEventListener('close',()=>modal.remove(),{once:true});
   document.body.append(modal);
   modal.showModal();
   const pan=modal.querySelector('.ti-pan');
   pan.scrollLeft=.92*(pan.scrollWidth-pan.clientWidth);
 }
 let language=null,finish=null,ready=false;
 const start=()=>{root.classList.add('ti-show');ready=true};
 const observer=window.IntersectionObserver&&new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){start();observer.disconnect()}
 },{threshold:.06});
 function render(){
   const previous=finish;
   const c=finish=colour(),selected=palette[c];
   if(ready && previous)root.classList.add('ti-settled');
   language=en();
   root.style.setProperty('--ti-cloth','url("'+media+(selected[3]||'lounge-white.webp')+'")');
   root.classList.toggle('ti-single',!!selected[3]);
   root.innerHTML=`<div class="ti-shell">
     <div class="ti-cut">
       <div class="ti-lead">
         <div class="ti-kicker">BLOOK · Living Collection</div>
         <h2>Inside <em>TOGO</em></h2>
         <p>${t('ใต้ผ้ากำมะหยี่ โฟมกับ <strong>Pocket Spring</strong> ช่วยกันกระจายน้ำหนักตอนนั่ง และช่วยให้เบาะคืนทรงเมื่อลุกขึ้น','Beneath the velvet, foam and the <strong>Pocket Spring</strong> system spread your weight as you sit and help the cushion regain its shape when you stand.')}</p>
         <div class="ti-tools">
           <div class="ti-tones" role="group" aria-label="${t('เลือกสีโซฟา','Sofa colour')}">
             ${Object.entries(palette).map(([k,a])=>`<button type="button" style="--tone:${a[2]}" data-ti-tone="${k}" aria-label="${t(a[0],a[1])}" aria-pressed="${k===c}"></button>`).join('')}
           </div>
           <a href="#sofa-experience">${t('ดูสีโซฟา','View sofa colours')} <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg></a>
         </div>
       </div>
       <figure><button type="button" data-ti-zoom aria-haspopup="dialog" aria-label="${t('ขยายภาพโครงสร้าง','Enlarge seat cutaway')} · ${t(selected[0],selected[1])}">${diagram(c)}</button>
        <figcaption>${t('ภาพประกอบโครงสร้างเบาะ','Illustration of the seat construction')}</figcaption>
       </figure>
     </div>
     <ol class="ti-trio" aria-label="${t('วัสดุทั้ง 3 ชั้น','Three materials')}">${parts()}</ol>
   </div>`;
   if(ready&&previous&&previous!==c&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     const photo=root.querySelector('.ti-art img');
     const rect=photo.getBoundingClientRect();
     if(rect.bottom>0&&rect.top<innerHeight&&photo.animate){
       const veil=document.createElement('span');
       veil.className='ti-former';
       veil.style.backgroundImage='url("media/sofa-718/real-togo-r5-'+previous+'.webp")';
       photo.after(veil);
       const fade=()=>{
         const a=veil.animate([{opacity:1},{opacity:0}],{duration:680,easing:'cubic-bezier(.22,.61,.36,1)'});
         a.finished.then(()=>veil.remove(),()=>veil.remove());
       };
       if(photo.complete)fade();
       else{
         photo.addEventListener('load',fade,{once:true});
         photo.addEventListener('error',()=>veil.remove(),{once:true});
       }
     }
   }
   if(ready||!observer||matchMedia('(prefers-reduced-motion: reduce)').matches)start();
 }
 // Keep the live R7 controls in their own optional dialog. Neither the
 // cutaway nor any material description depends on opening it.
 const extra=document.createElement('dialog');
 extra.className='blm-dialog ti-inspect';
 extra.setAttribute('aria-label','Inside TOGO');
 const close=document.createElement('button');
 close.type='button';close.className='ti-close';close.textContent='×';close.autofocus=true;
 extra.append(close);
 extra.addEventListener('click',e=>{
   if(e.target===extra||e.target===close||e.target.closest('[data-material-buy]'))extra.close();
 },true);
 const sectionHash=()=>['#togo-materials','#inside-togo'].includes(location.hash.split('/')[0]);
 function syncLink(){
   if(sectionHash())history.replaceState(history.state,'','#togo-materials'+(colour()==='brown'?'':'/'+colour()));
 }
 extra.addEventListener('close',()=>{if(!extra.open)syncLink()});
 function refresh(){
   const live=viewer();
   if(!live)return;
   if(root.parentNode!==block)block.prepend(root);
   if(finish!==colour()||language!==en())render();
   close.setAttribute('aria-label',t('ปิด','Close'));
   if(!extra.contains(live)){
     // R7 rebuilds the viewer when the swatch or language changes.
     const reopen=extra.open;
     const previous=+(extra.querySelector('.blm-view')?.dataset.current||0);
     if(reopen)extra.close();
     extra.replaceChildren(close,live);
     const base=block.querySelector(':scope > .build-body');
     if(base)extra.append(base);
     block.append(extra);
     if(reopen)detail(previous);
   }
   block.dataset.ti='combined';
 }
 function detail(n){
   const live=viewer();
   if(!live)return;
   if(!extra.open)extra.showModal();
   live.querySelector('[data-layer="'+n+'"]')?.click();
   extra.scrollTop=0;
 }
 const choose=shade=>{
   if(!Object.hasOwn(palette,shade)||colour()===shade)return;
   if(picker.querySelector('[data-bk="chip"][aria-pressed="true"]')?.dataset.n===String(Object.keys(palette).indexOf(shade)))return;
   viewer()?.querySelector('[data-finish="'+shade+'"]')?.click();
 };
 root.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.dataset.tiTone){
     const shade=b.dataset.tiTone;
     choose(shade);
     requestAnimationFrame(()=>{
       syncLink();
       root.querySelector('[data-ti-tone="'+shade+'"]')?.focus({preventScroll:true});
     });
   }else if(b.dataset.tiLayer)detail(+b.dataset.tiLayer);
   else if(b.hasAttribute('data-ti-zoom'))zoomPhoto();
 });
 function follow(){
   if(!sectionHash())return;
   const [,part,shade]=location.hash.split('/');
   if(extra.open)extra.close();
   choose(shade||part);
   const item=layers.find(row=>row[0]===part);
   requestAnimationFrame(()=>{
     // Old texture links now arrive at the same complete overview.
     const target=item?root.querySelector('#ti-'+item[0]):block;
     target.scrollIntoView({behavior:'instant',block:item?'center':'start'});
   });
 }
 if(moment)moment.after(block);
 refresh();
 if(!ready)observer?.observe(root);
 new MutationObserver(refresh).observe(block,{childList:true});
 document.addEventListener('blook:lang',refresh);
 window.addEventListener('hashchange',follow);
 follow();
})();
