/* BLOOK LIVING — V4 • Four welcome greetings and independent product labels.
   Set celebrate to false to bring the standard hero back. */
(()=>{
  'use strict';
  if(document.querySelector('[data-ny27-mounted]')) return;
  const stage=document.querySelector('#stage'), lineup=document.querySelector('#lineup'), inside=document.querySelector('#sheet #inside');
  if(!stage || !lineup) return;
  stage.dataset.ny27Mounted='';
  const celebrate=true;
  const labels=new Map([
    ['50',{th:'สินค้าขายดี No.1',en:'No.1 Bestseller'}],
    ['pillow',{th:'รับประกัน 1 ปี',en:'1-year warranty'}],
    ['sofa',{th:'รับประกัน 3 ปี',en:'3-year warranty'}]
  ]);
  const english=()=>document.documentElement.lang.toLowerCase().startsWith('en');
  function label(target,key,detail=false){
    let tag=target.querySelector('.ny-warranty');
    const badge=labels.get(key);
    if(!badge){
      if(tag){tag.remove();if(detail)target.removeAttribute('aria-describedby');}
      return;
    }
    if(!tag){
      tag=document.createElement('span');
      tag.className='ny-warranty';
      if(detail){
        tag.id='ny27-term';
        target.setAttribute('aria-describedby',tag.id);
      }
      target.append(tag);
    }
    const text=english()?badge.en:badge.th;
    if(tag.textContent!==text){
      if(key==='50'){
        const rank=document.createElement('span'),name=document.createElement('span');
        rank.className='ny-rank';name.className='ny-best';
        rank.textContent='No.1';name.textContent=text.replace('No.1','').trim();
        if(english())tag.replaceChildren(rank,' ',name);
        else tag.replaceChildren(name,' ',rank);
      }else tag.textContent=text;
    }
    tag.lang=english()?'en':'th';
    tag.dataset.item=key;
  }
  function cards(){
    for(const key of labels.keys()){
      const el=lineup.querySelector('[data-product="'+key+'"] .card-pic');
      if(el)label(el,key);
    }
  }
  let observed=null;
  function fit(){
    const img=observed;
    if(!img||!img.naturalWidth||!img.clientWidth||!img.clientHeight)return;
    const tag=img.parentElement.querySelector('.ny-warranty');
    if(!tag)return;
    const scale=Math.min(img.clientWidth/img.naturalWidth,img.clientHeight/img.naturalHeight);
    const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
    tag.style.setProperty('--ny-pad-x',Math.max(0,(img.clientWidth-w)/2)+'px');
    tag.style.setProperty('--ny-pad-y',Math.max(0,(img.clientHeight-h)/2)+'px');
    tag.style.setProperty('--ny-size',Math.min(20,Math.max(12,w*.049))+'px');
    tag.dataset.placed='yes';
  }
  const resizer='ResizeObserver' in window?new ResizeObserver(fit):null;
  function gallery(){
    const img=inside.querySelector('.photo #detailShot');
    if(img!==observed){
      if(observed){observed.removeEventListener('load',fit);resizer?.unobserve(observed);}
      observed=img;
      if(img){img.addEventListener('load',fit);resizer?.observe(img);}
    }
    if(!img)return;
    const key=inside.querySelector('.detail [data-configure]')?.dataset.configure;
    label(img.parentElement,img.dataset.index==='0'?key:null,true);
    fit();
  }
  if(inside){
    new MutationObserver(gallery).observe(inside,{childList:true,subtree:true,attributes:true,attributeFilter:['data-index','data-configure']});
    window.addEventListener('resize',fit,{passive:true});
    gallery();
  }
  new MutationObserver(cards).observe(lineup,{childList:true});
  cards();
  const headline=stage.querySelector('.headline');
  const wishes=[];
  const localized=()=>{
    cards();if(inside)gallery();
    const greeting=headline?.querySelector('.ny-hello');
    if(!greeting)return;
    greeting.textContent=english()?'Happy New Year':'สวัสดีปีใหม่';
    const strap=headline.querySelector('.ny-kicker');
    strap.textContent=english()?'BLOOK LIVING':'Happy New Year';
    greeting.parentElement.setAttribute('aria-label',greeting.textContent+' 2027');
    for(const wish of wishes){
      wish.lang=english()?'en':'th';
      wish.setAttribute('aria-label',greeting.textContent+' 2027');
      wish.querySelector('.ny-wish-text').textContent=greeting.textContent;
    }
  };
  document.addEventListener('blook:lang',localized);
  if(!celebrate||!headline)return;
  const art=document.createElement('div');
  art.className='ny-greeting';
  art.setAttribute('role','img');
  art.innerHTML=`<span class="ny-kicker" aria-hidden="true"></span>
  <span class="ny-date" aria-hidden="true">
   <svg class="ny-type" viewBox="0 0 544 202" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false">
    <defs>
     <linearGradient id="ny-foil" x1=".18" y1="0" x2=".32" y2="1">
      <stop stop-color="#ba8047"/><stop offset=".13" stop-color="#ffebc1"/><stop offset=".28" stop-color="#fffcdf"/><stop offset=".56" stop-color="#fdd895"/><stop offset=".80" stop-color="#c58748"/><stop offset="1" stop-color="#fff0c3"/>
     </linearGradient>
     <path id="ny-two" d="M13 53C18 31 40 20 64 20C90 20 111 34 111 57C111 85 84 105 57 126L22 155C44 145 62 148 80 152C102 157 114 156 120 137L123 138L114 169C113 176 99 179 82 175C54 168 32 163 9 178L6 173C26 149 47 134 65 113C79 97 88 80 88 58C88 37 76 25 59 25C37 25 24 37 23 46C38 45 42 66 27 69C17 71 10 64 13 53Z"/>
    </defs>
    <g fill="url(#ny-foil)" stroke="#fff5cb" stroke-width=".65">
     <use href="#ny-two" x="6"/>
     <path fill-rule="evenodd" d="M206 19C247 19 273 55 273 99S247 179 206 179S140 145 140 99S166 19 206 19ZM205 23C176 23 164 54 164 98S177 175 208 175C236 175 249 143 249 100S237 23 205 23Z"/>
     <use href="#ny-two" x="280"/>
     <path d="M427 20C455 28 502 26 532 20L534 24C501 72 475 122 470 169Q470 178 458 179Q445 179 447 165C454 129 489 80 517 43C493 47 450 41 437 44C425 46 420 55 416 65L412 64Z"/>
    </g>
   </svg>
   <span class="ny-glint g1"></span><span class="ny-glint g2"></span><span class="ny-glint g3"></span>
  </span>
  <span class="ny-hello" aria-hidden="true"></span>`;
  headline.prepend(art);
  stage.classList.add('ny-active');
  const scenes=['stage','car-fragrance','argo','togo']
    .map(id=>document.getElementById(id)).filter(Boolean);
  const copy=scenes.map(el=>el.querySelector('.ny-greeting,.journey-copy,.feature-copy'));
  // Secondary greetings share the seasonal switch, language and copy protection.
  for(const block of copy.slice(1)){
    if(!block)continue;
    const wish=document.createElement('div');
    wish.className='ny-wish';
    wish.setAttribute('role','img');
    wish.innerHTML=`<svg class="ny-emblem" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.2">
        <path d="M24 2v11m0 22v11M2 24h11m22 0h11M9 9l7 7m16 16 7 7M9 39l7-7m16-16 7-7"/>
        <path d="M17 7l4 10m6 14 4 10M7 31l10-4m14-6 10-4M7 17l10 4m14 6 10 4M17 41l4-10m6-14 4-10" stroke-width=".95"/>
      </g>
      <path fill="currentColor" d="M24 15Q25 23 33 24Q25 25 24 33Q23 25 15 24Q23 23 24 15M37 0Q37.5 4.5 42 5Q37.5 5.5 37 10Q36.5 5.5 32 5Q36.5 4.5 37 0M5 33Q5.5 36.5 9 37Q5.5 37.5 5 41Q4.5 37.5 1 37Q4.5 36.5 5 33"/>
    </svg><span class="ny-wish-text"></span> <span class="ny-wish-year">2027</span>`;
    block.prepend(wish);
    wishes.push(wish);
  }
  localized();
  const last=scenes[scenes.length-1],collection=document.getElementById('collection');
  const head=document.getElementById('bl-bar')||document.querySelector('header');
  const sky=document.createElement('canvas');
  sky.className='ny-sky';sky.hidden=true;sky.setAttribute('aria-hidden','true');document.body.append(sky);
  const ctx=sky.getContext('2d');
  if(!ctx)return;
  // All kinematics use elapsed seconds. No intervals run behind another page or dialog.
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const TAU=Math.PI*2;
  const random=(l,h)=>l+Math.random()*(h-l);
  const fade=v=>Math.max(0,Math.min(v,1));
  // Coloured shells, with a smaller, delayed crown of warm stars inside.
  const rose=['#ff3873','#fb1260','#ff79ac','#ff3869'];
  const lagoon=['#0ae5ff','#2084ff','#62fcfa','#27c3ff'];
  const violet=['#b168ff','#9850ff','#ffc1ff','#e076ff'];
  const honey=['#ffe19b','#f7a33f','#fff9ba','#ffc461'];
  const jade=['#22ecac','#00caad','#8bfff1','#39f9d1'];
  const ember=['#ff5735','#fe3764','#ffce70','#ff8466'];
  const motes=[],groups=[];
  let w=0,h=0,portrait=false,elapsed=0,frame=0,prev=0,slot=0,next=0,inView=false,scene='stage';
  const atlas=new Map();
  function point(x,y,r,tint,a){
    if(a<=0||r<=0)return;
    let sprite=atlas.get(tint);
    if(!sprite){
      sprite=document.createElement('canvas');sprite.width=sprite.height=44;
      const pen=sprite.getContext('2d'),fill=pen.createRadialGradient(22,22,0,22,22,22);
      fill.addColorStop(0,'#fffef4');fill.addColorStop(.075,tint);fill.addColorStop(.21,tint+'c9');fill.addColorStop(.48,tint+'3c');fill.addColorStop(1,tint+'00');
      pen.fillStyle=fill;pen.fillRect(0,0,44,44);atlas.set(tint,sprite);
    }
    ctx.globalAlpha=fade(a);ctx.drawImage(sprite,x-r,y-r,r*2,r*2);
  }
  function stroke(x,y,u,v,width,color,a){
    if(a<.015)return;
    ctx.lineWidth=width;ctx.strokeStyle=color;ctx.globalAlpha=fade(a);
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke();
  }
  function burst(x,y,r,t0,palette,style=0){
    const strands=[],n=style===1?72:portrait?112:144;
    for(let i=0;i<n;i++){
      const phase=TAU*((i+random(-.4,.4))/n);
      const crown=i%5===0;
      const depth=crown?random(.39,.56):i%3===0?random(.6,.85):random(.87,1.05);
      const ray=r*depth;
      strands.push({vx:ray*Math.cos(phase),vy:ray*Math.sin(phase),age:crown?random(.96,1.53):random(1.45,2.28)+.23*depth,
        tone:crown?honey[i%4]:palette[i%4],s:random(.58,1),wiggle:random(-1.1,1.1),phase:random(0,TAU),
        lag:crown?random(.15,.23):random(0,.08),glitter:!crown&&i%3===1});
    }
    groups.push({x,y,r,t0,strands,drift:random(-.032,.036),bend:random(-.5,.5),palette});
  }
  // Keep the bottle, hero copy and controls clear. Each shell owns a colour family.
  const positions=[
    [.851,.313,.81],[.544,.366,1.04],[.115,.258,.72],[.899,.502,.84],
    [.424,.21,.58],[.561,.42,.87],[.126,.285,.73],[.846,.332,.91],
    [.53,.365,1.07],[.095,.55,.68],[.905,.412,.86],[.388,.21,.61]
  ];
  const mobile=[
    [.736,.255,.81],[.255,.289,1],[.84,.414,.58],[.7,.301,.83],
    [.142,.379,.57],[.277,.241,.83],[.823,.391,.64],[.703,.27,.83],
    [.212,.297,.94],[.835,.406,.55],[.719,.273,.87],[.233,.216,.64]
  ];
  const show=[lagoon,rose,honey,violet,lagoon,ember,jade,honey,violet,rose,lagoon,honey];
  function schedule(now){
    const i=slot%show.length,[a,b,k]=(portrait?mobile:positions)[i];
    // Mirror new launches for Argo's right-aligned text. Keep existing trails in place.
    const launchX=(!portrait&&scene==='argo')?1-a:a;
    const r=(portrait?Math.min(w*.49,h*.278):Math.min(w*.216,h*.363))*k;
    burst(w*launchX,h*b,r,now,show[i],k<.7?1:0);
    slot++;
  }
  function drawGroup(g,now){
    const {x,y,r,palette}=g,t=now-g.t0;
    if(t<0){
      if(t<-.79)return;
      const a=-t/.79,dx=r*g.bend,dy=Math.min(h-y,r*2.7);
      const px=q=>x+dx*q,py=q=>y+dy*(.32*q+.68*q*q);
      for(let i=0;i<20;i++){
        const q=a+i*.011;
        stroke(px(q),py(q),px(q+.011),py(q+.011),1.2-i*.04,palette[2],(1-i/20)*.68);
        point(px(q)+Math.sin(i*23+now*18)*i*.18,py(q),2.3,palette[0],.77-i*.04);
      }
      point(px(a),py(a),7,palette[0],.94);
      return;
    }
    point(x,y,r*(.4+.66*t),palette[1],fade(1-t*1.45)*.43);
    point(x,y,15,palette[3],fade(1-t*3.1));
    const scale=portrait?.95:1.16;
    for(const s of g.strands){
      const a=t-s.lag;
      if(a<=0||a>=s.age)continue;
      const f=a/s.age,bright=fade((1-f)*2.35);
      const travel=u=>1-Math.exp(-2.4*u);
      const xx=u=>x+s.vx*travel(u)+r*(g.drift*u*u+.009*s.wiggle*Math.sin(5*u));
      const yy=u=>y+s.vy*travel(u)+r*.137*u*u;
      let x0=xx(a),y0=yy(a);
      const twinkle=.79+.21*Math.sin(22*a+s.phase);
      point(x0,y0,scale*(3.1+s.s*4.8),s.tone,bright*twinkle);
      if(s.glitter&&a>.45){
        const star=bright*Math.pow(Math.max(0,Math.sin(12*a+s.phase)),6);
        if(star>.23)point(x0,y0,scale*3.4,'#fff7d8',star);
      }
      const tail=Math.min(a,.33+.51*f);
      for(let j=1;j<=8;j++){
        const u=a-tail*j/8,m=xx(u),n=yy(u),q=1-j/9;
        const flash=.58+.42*Math.sin(13*u+j*2+s.phase);
        const opacity=bright*s.s*q;
        stroke(x0,y0,m,n,scale*(.36+1.1*q),s.tone,opacity*(1.1-.61*f));
        if((j%2)===0)point(m,n,scale*(1.8+2.35*q),s.tone,opacity*flash*1.9);
        x0=m;y0=n;
      }
    }
  }
  function paint(){
    ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
    for(const m of motes){
      const t=elapsed*m.speed;
      const x=m.x+7*Math.sin(t+m.phase),y=(m.y+h-13*t%h)%h;
      const a=.37+.30*Math.sin(3*t+m.phase);
      point(x,y,m.r,'#ffce82',a);
      if(m.r>4.9){
        stroke(x-3,y,x+3,y,.62,'#ffdc9d',a*.9);stroke(x,y-5,x,y+5,.72,'#fff1b4',a);
      }
    }
    for(const g of groups)drawGroup(g,elapsed);
    ctx.globalAlpha=1;
  }
  function resize(){
    const width=stage.clientWidth,height=stage.clientHeight;
    if(!width||!height||w===width&&h===height)return;
    // The mobile address bar changes dvh while scrolling. Don't replay the opening pair.
    const keep=w===width&&portrait===(width/height<=1.125),oldHeight=h;
    w=width;h=height;portrait=w/h<=1.125;
    const dpr=Math.min(devicePixelRatio||1,1.7,Math.sqrt(2600000/(w*h)));
    sky.width=Math.round(w*dpr);sky.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    if(keep){
      for(const g of groups)g.y*=h/oldHeight;
      for(const m of motes)m.y*=h/oldHeight;
      paint();
      return;
    }
    motes.length=groups.length=0;slot=0;elapsed=0;
    for(let i=0;i<(portrait?74:151);i++){
      const x=random(0,w),y=random(h*.1,h);
      if(portrait?Math.abs(x/w-.49)<.26&&y>h*.22:x>w*.64&&x<w*.85&&y>h*.31)continue;
      motes.push({x,y,phase:random(0,TAU),r:random(.9,5.5),speed:random(.18,.82)});
    }
    schedule(-.42);schedule(reduced.matches?-.63:.43);next=.67;
    paint();
  }
  function tick(time){
    if(time-prev>=31){
      elapsed+=Math.min((time-prev)/1000,.075);
      prev=time;
      if(elapsed>=next){schedule(elapsed+.78);next+=slot%3===0?1.25:random(.85,1.09);}
      while(groups.length&&elapsed-groups[0].t0>3.05)groups.shift();
      paint();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    const visible=inView&&!document.hidden&&!document.querySelector('dialog[open],#sub:not([hidden]),#contact-fab.open');
    sky.hidden=!visible;
    const playing=visible&&!reduced.matches;
    if(!playing&&frame){cancelAnimationFrame(frame);frame=0;}
    if(playing&&!frame){prev=performance.now();frame=requestAnimationFrame(tick);}
  }
  // One viewport-sized canvas, clipped at both ends of the welcome area, even
  // when only a sliver of the last photograph is on screen. Never intercept input.
  function layout(){
    const top=Math.ceil(Math.max(0,head?.getBoundingClientRect().bottom||0,stage.getBoundingClientRect().top));
    const bottom=Math.floor(Math.min(h,last.getBoundingClientRect().bottom,collection?.getBoundingClientRect().top??h));
    inView=bottom>top+1;
    if(!inView){if(!sky.hidden)sync();return}
    const masks=[];
    let best=0;
    for(let i=0;i<scenes.length;i++){
      const panel=scenes[i].getBoundingClientRect();
      const seen=Math.min(bottom,panel.bottom)-Math.max(top,panel.top);
      if(seen<=0)continue;
      if(seen>best){best=seen;scene=scenes[i].id}
      if(!copy[i])continue;
      const box=copy[i].getBoundingClientRect();
      const stacked=i===0?portrait:w<=h;
      // Let bursts expand around the names on the car packs and the Argo wordmark.
      if(scenes[i].id==='car-fragrance'){
        const y=panel.top+(stacked?(box.top-panel.top)*.52:h*.574);
        masks.push(`radial-gradient(ellipse ${stacked?'75% 20%':'42% 31%'} at ${stacked?50:67}% ${Math.round(y)}px,#0004 45%,#000 100%)`);
      }
      if(scenes[i].id==='argo'&&stacked){
        const y=Math.round((panel.top+box.top)/2);
        masks.push(`radial-gradient(ellipse 28% 18% at 50% ${y}px,#0002 35%,#000 100%)`);
      }
      if(stacked){
        const start=Math.round(box.top),end=Math.round(panel.bottom);
        masks.push(`linear-gradient(#000 ${start-70}px,transparent ${start}px ${end}px,#000 ${end+32}px)`);
        if(i===0)masks.push(`radial-gradient(ellipse 29% 24% at 46% ${Math.round(panel.top+h*.48)}px,transparent 15%,#000 94%)`);
      }else{
        const cx=Math.round(box.left+box.width/2),cy=Math.round(box.top+box.height/2);
        const rx=Math.round(box.width*.72),ry=Math.round(box.height*.84);
        masks.push(`radial-gradient(ellipse ${rx}px ${ry}px at ${cx}px ${cy}px,transparent 65%,#000 100%)`);
      }
    }
    sky.style.clipPath=`inset(${top}px 0 ${Math.max(0,h-bottom)}px 0)`;
    sky.style.maskImage=masks.join(',')||'none';
    if(sky.hidden)sync();
  }
  function measure(){resize();layout()}
  window.addEventListener('scroll',layout,{passive:true});
  window.addEventListener('pageshow',measure);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',()=>{w=0;measure();sync();});
  const watcher=new MutationObserver(sync);
  document.querySelectorAll('dialog,#sub,#contact-fab').forEach(el=>watcher.observe(el,{attributes:true,attributeFilter:['open','hidden','class']}));
  if('ResizeObserver' in window){
    const observer=new ResizeObserver(measure);
    for(const el of [...scenes,...copy,head])if(el)observer.observe(el);
  }else window.addEventListener('resize',measure,{passive:true});
  measure();
})();
