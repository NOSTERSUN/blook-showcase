/* BLOOK Living | shared artwork and half-density seasonal layer. */
(()=>{
 'use strict';
 const base=new URL('media/festivals/',document.currentScript.src);
 const illustrations=new Map(), readyCallbacks=new Set();
 const TAU=2*Math.PI, fade=v=>Math.max(0,Math.min(1,v));
 const {min,max,sin,cos}=Math;
     function bat(c,x,y,r,a,phase){
      c.save();c.translate(x,y);c.rotate(a);c.scale(r,r*(.74+.34*Math.cos(phase)));
      c.beginPath();c.moveTo(-1,-.29);
      c.quadraticCurveTo(-.57,-.52,-.16,-.05);
      c.lineTo(-.09,-.28);c.lineTo(-.025,-.16);c.lineTo(.04,-.16);c.lineTo(.12,-.31);c.lineTo(.16,-.04);
      c.quadraticCurveTo(.56,-.52,1,-.29);
      c.quadraticCurveTo(.73,-.25,.63,.11);c.quadraticCurveTo(.29,-.05,.27,.27);
      c.quadraticCurveTo(.06,.17,0,.51);c.quadraticCurveTo(-.09,.17,-.27,.28);
      c.quadraticCurveTo(-.32,-.05,-.62,.11);c.quadraticCurveTo(-.74,-.25,-1,-.29);
      c.fillStyle='#231425';c.fill();c.lineWidth=.027;c.strokeStyle='#ed91488f';c.stroke();c.restore();
    }
  // One canvas, one clock. Decode just the current holiday's artwork once.
  function create(ctx,ready){
  function skyStamp(key){
    if(illustrations.has(key))return illustrations.get(key);
    illustrations.set(key,null);
    const photo=new Image();
    photo.onload=()=>{
      const tile=document.createElement('canvas');
      tile.width=key==='sleigh'?900:120;
      tile.height=Math.round(tile.width*photo.naturalHeight/photo.naturalWidth);
      tile.getContext('2d').drawImage(photo,0,0,tile.width,tile.height);
      illustrations.set(key,tile);
      for(const wake of readyCallbacks)wake();
    };
    photo.src=new URL(key+'.svg?v=55',base).href;
    return null;
  }
  // Soft heart glass, pink folded petal and teardrop sprites prepared once, not per frame.
  function glassStamp(name){
    if(illustrations.has(name))return illustrations.get(name);
    const tile=document.createElement('canvas');
    tile.width=100;tile.height=name==='drop'?142:100;
    const c=tile.getContext('2d');
    c.translate(50,tile.height/2);
    const tone=c.createLinearGradient(-32,-48,28,39);
    c.lineWidth=2.2;
    if(name==='drop'){
      tone.addColorStop(0,'#e1ffffe8');tone.addColorStop(.4,'#40ecff46');
      tone.addColorStop(.72,'#0a93b9b8');tone.addColorStop(.94,'#aaf7ffeb');
      c.strokeStyle='#d0ffff';c.fillStyle=tone;
      c.beginPath();c.moveTo(0,-65);c.bezierCurveTo(5,-40,39,-1,39,24);
      c.bezierCurveTo(39,78,-39,78,-39,24);c.bezierCurveTo(-39,-1,-5,-40,0,-65);c.closePath();c.fill();c.stroke();
      c.fillStyle='#fff';c.beginPath();c.ellipse(-17,6,6,16,.43,0,TAU);c.fill();
      c.beginPath();c.arc(-23,25,4.5,0,TAU);c.fill();
      c.strokeStyle='#fffbd8';c.lineWidth=5;c.beginPath();c.arc(0,22,30,.19,1.49);c.stroke();
    }else if(name==='rose'){
      tone.addColorStop(0,'#ffdae2');tone.addColorStop(.31,'#ff8498');
      tone.addColorStop(.65,'#e22254');tone.addColorStop(1,'#801431');
      c.fillStyle=tone;c.beginPath();c.moveTo(22,40);
      c.bezierCurveTo(-1,34,-47,5,-42,-24);c.bezierCurveTo(-39,-38,-19,-42,-7,-37);
      c.bezierCurveTo(16,-51,43,-39,41,-18);c.quadraticCurveTo(38,13,22,40);c.fill();
      c.beginPath();c.moveTo(-41,-27);c.bezierCurveTo(-12,-21,17,4,22,40);
      c.quadraticCurveTo(-7,-9,-41,-27);c.fillStyle='#ffb8bdad';c.fill();
      c.beginPath();c.moveTo(-41,-27);c.bezierCurveTo(-3,-23,18,-14,39,-27);
      c.quadraticCurveTo(15,-6,-41,-27);c.fillStyle='#ffecddd6';c.fill();
    }else if(name==='petal'){
      tone.addColorStop(0,'#da3b63');tone.addColorStop(.32,'#ff98a5');
      tone.addColorStop(.58,'#ffe7dc');tone.addColorStop(.89,'#ffe7a8');tone.addColorStop(1,'#ed922d');
      c.fillStyle=tone;c.beginPath();c.moveTo(23,42);c.bezierCurveTo(6,20,-46,13,-34,-21);
      c.bezierCurveTo(-21,-53,7,-37,14,-43);c.bezierCurveTo(48,-29,28,20,23,42);c.fill();
      c.beginPath();c.moveTo(23,42);c.bezierCurveTo(1,20,16,-26,-24,-30);
      c.quadraticCurveTo(20,-19,23,42);c.fillStyle='#fff6eeae';c.fill();
    }else{
      tone.addColorStop(0,'#ffdbd7');tone.addColorStop(.37,'#ff7f9e');
      tone.addColorStop(.76,'#d63d6c');tone.addColorStop(1,'#ff9c92');
      c.fillStyle=tone;c.strokeStyle='#ffddd9';
      c.beginPath();c.moveTo(0,42);c.bezierCurveTo(-7,34,-46,9,-46,-15);
      c.bezierCurveTo(-46,-46,-13,-48,0,-24);c.bezierCurveTo(14,-48,46,-46,46,-15);
      c.bezierCurveTo(46,9,7,34,0,42);c.fill();c.stroke();
      c.lineCap='round';c.lineWidth=4.2;c.strokeStyle='#fff4ef';
      c.beginPath();c.moveTo(-36,-13);c.quadraticCurveTo(-36,-31,-20,-31);c.stroke();
    }
    illustrations.set(name,tile);
    return tile;
  }
  function stamp(tile,x,y,width,angle,depth,opacity){
    if(!tile||opacity<.015)return;
    const height=width*tile.height/tile.width;
    ctx.save();ctx.globalAlpha=Math.min(1,opacity);ctx.translate(x,y);ctx.rotate(angle);ctx.scale(depth,1);
    ctx.drawImage(tile,-width/2,-height/2,width,height);ctx.restore();
  }
  // Several depths keep a steady fall. The product and type masks are shared with the rest of the sky.
  const envelopeLanes=[.64,.15,.245,.1,.43,.865,.885,.78,.165,.60,.795,.126,.76,.247,.683,.143];
  function cascade(key,t,w,h,portrait,manual,songkranSprites,light=false){
    const rain=key==='songkran',hearts=key==='valentine';
    const tile=rain?glassStamp('drop'):hearts?glassStamp('heart'):skyStamp(key==='cny'?'envelope':key==='christmas'?'present':'pumpkin');
    const {sin,cos}=Math;
    const size=Math.min(portrait?w*.087:w*.037,h*.056,56);
    const count=portrait?(rain?48:hearts?26:8):(rain?90:hearts?50:15);
    const total=light?Math.round(count*.5):count;
    const offset=hearts?.51:key==='cny'?.28:key==='halloween'?.74:.13;
    for(let i=0;i<total;i++){
      const depth=(.217+i*.75487766)%1, phase=TAU*((i*.368031+.15)%1);
      const rose=hearts&&i%2===1,petal=rain&&i%3===1, drop=rain&&!petal;
      const rate=drop?.124+.134*depth:petal?.068+.057*depth:hearts?.05+.051*depth:.061+.057*depth;
      const f=(offset+i*.618034+t*rate)%1;
      const y=(h+size*2)*f-size;
      let lane=(.064+i*.41421356)%1;
      if(!drop&&i%4!==3)lane=lane<.5?.033+lane*.50:.967-(1-lane)*.50;
      if(key==='cny'&&portrait)lane=light?[.12,.83,.21,.89][i]:envelopeLanes[i];
      const sway=drop?.18:petal?1.12:.64;
      const x=w*lane+size*sway*(sin(t*.79+phase)+.29*cos(t*1.67+1.46*i));
      const angle=drop?.11*sin(t+phase):petal?phase+t*1.61:.36*cos(t*.91+phase)+.21*sin(phase+t*.42);
      const flatten=drop||hearts?1:petal?.42+.58*Math.abs(cos(t*1.37+phase)):.86+.14*sin(t*1.26+phase);
      const bright=hearts?.19+.30*depth:rain?.51+.43*depth:.60+.39*depth;
      const scale=drop?.18+.28*depth:petal?.52+.4*depth:hearts?.42+.82*depth:.57+.46*depth;
      const central=Math.abs(x/w-(portrait?.50:.71));
      const clear=(y/h>.24)?(.32+.68*fade((central-(portrait?.14:.05))/.12)):1;
      const label=manual?fade(Math.max((Math.abs(x-w*.5)-54)/45,(y-100)/32)):1;
      const opacity=bright*clear*label*Math.min(1,8*f,6*(1-f));
      const sprite=rose?glassStamp('rose'):petal?(i%2||light?glassStamp('petal'):songkranSprites[1]):tile;
      stamp(sprite,x,y,size*(rose?.70+.56*depth:scale)*(light?.85:1),rose?phase+t*1.44:angle,
        rose?.65+.35*Math.abs(cos(t*1.52+phase)):flatten,opacity*(rose?1.82:1)*(light?.78:1));
    }
  }
  readyCallbacks.add(ready);
  return {cascade,skyStamp,stamp};
  }
  window.BlookWeather=Object.freeze({create,bat});

 const root=document.documentElement;
 const collection=document.querySelector('#collection');
 const home=!!document.querySelector('#stage') && !!document.querySelector('#lineup');
 const calendar=window.BlookCalendar;
 if(!calendar)return;
 // The welcome controller already handles the clock and reset button on the landing page.
 if(!home){
   const titles={normal:['หน้าปกติ','Standard'],newyear:['ปีใหม่','New Year'],cny:['ตรุษจีน','Chinese New Year'],
      valentine:['วาเลนไทน์','Valentine’s Day'],songkran:['สงกรานต์','Songkran'],halloween:['ฮาโลวีน','Halloween'],
      loykrathong:['ลอยกระทง','Loy Krathong'],christmas:['คริสต์มาส','Christmas']};
   const note=document.createElement('div');note.id='bl-season-note';note.hidden=true;
   note.innerHTML='<span role="status" aria-live="polite"></span><button type="button"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M3 9a7 7 0 1 1 2 6M3 4v5h5"/></svg></button>';
   document.body.append(note);
   const button=note.querySelector('button');
   let timer;
   function update(){
     const choice=root.dataset.previewSeason, en=/^en/i.test(root.lang);
     const {theme,delay}=calendar.seasonAt(new Date());
     clearTimeout(timer);
     if(!document.hidden)timer=setTimeout(update,delay+25);
     const active=choice||theme;
     if(root.dataset.blSeason!==active)root.dataset.blSeason=active;
     note.hidden=!choice;
     if(!choice)return;
     note.firstElementChild.textContent=titles[choice][+en];
     button.title=en?'Back to auto':'กลับตามปฏิทิน';
     button.setAttribute('aria-label',button.title);
   }
   function choose(key){
     if(key==='auto')delete root.dataset.previewSeason;
     else if(Object.prototype.hasOwnProperty.call(titles,key))root.dataset.previewSeason=key;
     else return;
     update();
   }
   document.addEventListener('blook:preview-welcome',e=>choose(e.detail));
   button.addEventListener('click',()=>{choose('auto');document.getElementById('bl-menu')?.focus({preventScroll:true});});
   window.addEventListener('blook:lang',update);
   window.addEventListener('pageshow',update);
   document.addEventListener('visibilitychange',update);
   update();
 }
 const sky=document.createElement('canvas');
 sky.className='bl-ambient';sky.hidden=true;sky.setAttribute('aria-hidden','true');
 sky.setAttribute('data-html2canvas-ignore','true');
 document.body.append(sky);
 const c=sky.getContext('2d');if(!c)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let w=0,h=0,portrait=false,theme='',t=0,prev=0,frame=0,printing=false;
 const {cascade}=create(c,()=>{if(!sky.hidden&&reduced.matches)paint()});
 function dot(x,y,r,tint,a){
   c.globalAlpha=a;c.fillStyle=tint;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
 }
 function drift(n,palette,rising=false){
   for(let i=0;i<n;i++){
     const f=(.14+.6217*i+t*(.027+.012*(i%3)))%1;
     const x=w*((i*.2918+.025)%1)+sin(i*4.62+t*.81)*12;
     const y=h*(rising?1-f:f);
     const r=1.1+1.45*sin(i*2.4)**2;
     dot(x,y,r,palette[i%palette.length],(.45+.24*cos(t+i))*min(1,f*9,8*(1-f)));
   }
 }
 function fireworks(){
   drift(portrait?32:62,['#c28327','#f5c483','#fff0be'],true);
   const colors=['#da496c','#1699aa','#d5972f','#7284d7','#ac5389','#ed7564'];
   // One small edge burst about every two seconds. The welcome has paired, full-width bursts.
   const n=Math.floor((t+.68)/2.08),f=((t+.68)%2.08)/2.08;
   const x=w*(n%2?.83:.17),y=h*(.25+.42*((n*.618034+.39)%1));
   const rr=min(w*.22,h*.175,172),reach=rr*(1-(1-f)**3);
   c.lineCap='round';
   for(let i=0;i<54;i++){
     const a=TAU*i/54+n*.22,scale=.63+.37*sin(i*4.6)**2, dx=cos(a)*scale,dy=sin(a)*scale;
     const bottom=rr*.48*f*f,trail=rr*(.06+.32*(1-f))*min(1,4*f);
     const tint=i%4===0?'#d99d38':colors[n%colors.length];
     const alpha=.8*fade(5*f)*fade(1.55*(1-f))*(.77+.23*sin(18*f+i));
     c.globalAlpha=alpha;c.strokeStyle=tint;c.lineWidth=i%3?1.35:2;
     c.beginPath();c.moveTo(x+dx*(reach-trail),y+dy*(reach-trail)+bottom*.74);
     c.lineTo(x+dx*reach,y+dy*reach+bottom);c.stroke();
     dot(x+dx*reach,y+dy*reach+bottom,1.6,'#ffe3a6',alpha);
   }
 }
 function river(){
   drift(portrait?27:48,['#a66a26','#ffb64e','#efb056'],true);
   for(let i=0;i<(portrait?3:5);i++){
     const f=(i*.38+.27+t*.038)%1;
     const x=w*(i%2?.91:.1)+18*sin(t*.6+4*i),y=h*(1-f);
     c.save();c.globalAlpha=.68*min(1,f*7,(1-f)*8);c.translate(x,y);
     const r=min(w*.036,17)*(1+.23*cos(i*1.56));c.scale(r,r);c.rotate(sin(i*1.76+t*.74)*.15);
     const g=c.createLinearGradient(0,-1,0,1);g.addColorStop(0,'#b9561c');g.addColorStop(.65,'#ffb94b');g.addColorStop(1,'#ffefa1');
     c.fillStyle=g;c.beginPath();c.moveTo(-.66,-.81);c.quadraticCurveTo(0,-1.1,.66,-.81);c.lineTo(.49,.76);
     c.quadraticCurveTo(0,.97,-.49,.76);c.closePath();c.fill();
     c.fillStyle='#ac4b17';c.beginPath();c.ellipse(0,.77,.49,.15,0,0,TAU);c.fill();
     c.fillStyle='#fff1a9';c.beginPath();c.ellipse(0,.6,.13,.32,.15*sin(4*t),0,TAU);c.fill();c.restore();
   }
   for(let i=0;i<2;i++){
     const x=w*(i?.875:.125)+12*sin(t*.4+i),y=h*(i?.72:.87)+4*cos(t+i);
     c.save();c.translate(x,y);const r=min(29,w*.056);c.scale(r,r);c.globalAlpha=.73;
     c.strokeStyle='#ca904d';c.lineWidth=.045;c.beginPath();c.ellipse(0,.33,1.34,.15,0,0,TAU);c.stroke();
     c.fillStyle='#508064';c.beginPath();c.ellipse(0,.09,1,.19,0,0,TAU);c.fill();
     c.fillStyle='#e89326';c.fillRect(-.055,-.76,.11,.66);
     c.fillStyle='#ffbb35';c.beginPath();c.ellipse(0,-.92,.092,.22,.14*sin(4*t),0,TAU);c.fill();
     for(let j=-2;j<=2;j++){
       c.fillStyle=j%2?'#d33368':'#f38092';c.beginPath();c.ellipse(j*.27,-.18,.16,.38,.54*j,0,TAU);c.fill();
     }
     c.restore();
   }
 }
 function paint(){
   c.clearRect(0,0,w,h);c.save();
   if(theme==='newyear')fireworks();
   else if(theme==='loykrathong')river();
   else if(theme!=='normal'){
     if(theme==='christmas')drift(portrait?24:44,['#fffdfb','#deb168','#fff8ec']);
     else if(theme==='halloween'){
       for(let i=0;i<(portrait?3:4);i++){
         const progress=(i*.254+.061+t*(.059+.007*i))%1;
         c.globalAlpha=.68*min(1,progress*10,(1-progress)*10);
         bat(c,w*(i%2?1-progress:progress),h*(.21+.22*i+.06*sin(i*4+t*1.6)),min(23,w*.042)*(1+.21*sin(i*4)),.3*sin(i+t*2),t*7.4+3*i);
       }
     }else if(theme==='cny')drift(portrait?20:36,['#de9938','#ffbd59']);
     cascade(theme,t,w,h,portrait,!!root.dataset.previewSeason,null,true);
   }
   c.restore();
 }
 function tick(now){
   if(now-prev>=39){
     t+=min(.085,(now-prev)/1000);prev=now;paint();
   }
   frame=requestAnimationFrame(tick);
 }
 function suspend(){
   if(frame)cancelAnimationFrame(frame);
   frame=0;sky.hidden=true;
 }
 const sheet=document.querySelector('#sheet');
 function refresh(){
   const key=root.dataset.blSeason||'normal';
   const product=sheet?.matches('[open].details');
   if(document.hidden||printing||key==='normal'||document.body.classList.contains('exporting')||
       document.querySelector('dialog[open]:not(#sheet.details),#sub:not([hidden]),#contact-fab.open')||
       document.querySelector('#sheet[open]:not(.details)'))return suspend();
   const host=product?sheet:document.body;
   if(sky.parentNode!==host)host.append(sky);
   const top=product?0:Math.ceil(max(0,document.querySelector('#bl-bar')?.getBoundingClientRect().bottom||0,
     home&&collection?collection.getBoundingClientRect().top:0));
   const width=product?sheet.clientWidth:root.clientWidth;
   const height=product?sheet.clientHeight:window.innerHeight;
   if(top>=height-1||!width||!height)return suspend();
   const dirty=sky.hidden||theme!==key||w!==width||h!==height;
   if(theme!==key)t=0;
   theme=key;
   sky.style.clipPath='inset('+top+'px 0 0)';
   sky.hidden=false;
   if(w!==width||h!==height){
     w=width;h=height;portrait=w/h<=1.125;
     const scale=min(devicePixelRatio||1,1.25,Math.sqrt(1310720/(w*h)));
     sky.width=Math.round(w*scale);sky.height=Math.round(h*scale);
     c.setTransform(scale,0,0,scale,0,0);
   }
   if(dirty)paint();
   if(reduced.matches){if(frame)cancelAnimationFrame(frame);frame=0;}
   else if(!frame){prev=performance.now();frame=requestAnimationFrame(tick);}
 }
 const obs=new MutationObserver(refresh);
 obs.observe(root,{attributes:true,attributeFilter:['data-bl-season','data-preview-season']});
 obs.observe(document.body,{attributes:true,attributeFilter:['class']});
 function observe(){
   document.querySelectorAll('dialog,#sub,#contact-fab').forEach(el=>obs.observe(el,{attributes:true,attributeFilter:['open','class','hidden']}));
   if('ResizeObserver' in window){
     const ro=new ResizeObserver(refresh);
     for(const el of [document.body,collection,sheet,document.querySelector('#bl-bar')])if(el)ro.observe(el);
   }
   refresh();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observe,{once:true});
 else observe();
 window.addEventListener('pageshow',refresh);
 window.addEventListener('pagehide',suspend);
 window.addEventListener('resize',refresh,{passive:true});
 if(home)window.addEventListener('scroll',refresh,{passive:true});
 window.addEventListener('beforeprint',()=>{printing=true;suspend();});
 window.addEventListener('afterprint',()=>{printing=false;refresh()});
 document.addEventListener('visibilitychange',refresh);
 reduced.addEventListener('change',refresh);
 // Cover dynamically mounted modal dialogs too.
 document.addEventListener('toggle',refresh,true);
 document.addEventListener('close',refresh,true);
})();
