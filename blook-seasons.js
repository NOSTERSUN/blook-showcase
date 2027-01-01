/* BLOOK Living | Automatic seasonal welcome, Asia/Bangkok. */
(()=>{
  'use strict';
  if(document.querySelector('[data-ny27-mounted]')) return;
  const stage=document.querySelector('#stage'), lineup=document.querySelector('#lineup'), inside=document.querySelector('#sheet #inside');
  if(!stage || !lineup) return;
  stage.dataset.ny27Mounted='';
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
      const rank=document.createElement('span'),name=document.createElement('span');
      rank.className='ny-rank';name.className='ny-best';
      const part=key==='50'?'No.1':english()?text.split(' ')[0]:text.slice(text.indexOf(' ')+1);
      rank.textContent=part;name.textContent=text.replace(part,'').trim();
      if(english())tag.replaceChildren(rank,' ',name);
      else tag.replaceChildren(name,' ',rank);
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
  function newYearArt(en,year){
    const numerals=year===2027?
      `<svg class="ny-type" viewBox="0 0 544 202" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false">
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
     </svg>` :
      `<svg class="ny-type" viewBox="0 0 544 202" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false">
      <defs>
       <linearGradient id="ny-foil" x1=".18" y1="0" x2=".32" y2="1">
        <stop stop-color="#ba8047"/><stop offset=".13" stop-color="#ffebc1"/><stop offset=".28" stop-color="#fffcdf"/><stop offset=".56" stop-color="#fdd895"/><stop offset=".80" stop-color="#c58748"/><stop offset="1" stop-color="#fff0c3"/>
       </linearGradient>
      </defs>
      <text x="272" y="163" text-anchor="middle" textLength="513" lengthAdjust="spacingAndGlyphs" fill="url(#ny-foil)" stroke="#fff5cb" stroke-width=".65" style="font:500 224px Cormorant,Georgia,serif;font-variant-numeric:lining-nums">${year}</text>
     </svg>`;
    return {hero:`<span class="ny-kicker" aria-hidden="true">${en?"BLOOK LIVING":"Happy New Year"}</span>
    <span class="ny-date" aria-hidden="true">
     ${numerals}
     <span class="ny-glint g1"></span><span class="ny-glint g2"></span><span class="ny-glint g3"></span>
    </span>
    <span class="ny-hello" aria-hidden="true">${en?"Happy New Year":"สวัสดีปีใหม่"}</span>`,wish:`<svg class="ny-emblem" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.2">
          <path d="M24 2v11m0 22v11M2 24h11m22 0h11M9 9l7 7m16 16 7 7M9 39l7-7m16-16 7-7"/>
          <path d="M17 7l4 10m6 14 4 10M7 31l10-4m14-6 10-4M7 17l10 4m14 6 10 4M17 41l4-10m6-14 4-10" stroke-width=".95"/>
        </g>
        <path fill="currentColor" d="M24 15Q25 23 33 24Q25 25 24 33Q23 25 15 24Q23 23 24 15M37 0Q37.5 4.5 42 5Q37.5 5.5 37 10Q36.5 5.5 32 5Q36.5 4.5 37 0M5 33Q5.5 36.5 9 37Q5.5 37.5 5 41Q4.5 37.5 1 37Q4.5 36.5 5 33"/>
      </svg><span class="ny-wish-text">${en?"Happy New Year":"สวัสดีปีใหม่"}</span> <span class="ny-wish-year">${year}</span>`};
  }

  const {seasonAt}=window.BlookCalendar;

  function christmasArt(en){
    const sprig=`<svg class="xm-sprig" aria-hidden="true" focusable="false" viewBox="0 0 110 55">
      <g fill="currentColor">
        <path d="M90 31Q57 39 4 18Q48 34 89 29ZM41 29Q25 15 13 15Q24 22 41 29M54 32Q40 15 25 10Q33 20 54 32M66 32Q48 11 38 7Q48 22 66 32M74 31Q62 11 51 5Q55 18 74 31M79 28Q76 12 65 4Q67 17 79 28"/>
        <path d="M34 28Q22 25 9 29Q18 31 34 28M46 31Q28 29 15 36Q30 37 46 31M58 32Q43 31 27 43Q44 40 58 32M69 32Q54 33 42 49Q59 41 69 32M81 32Q67 31 55 52Q70 45 81 32M85 33Q75 38 72 52Q80 46 85 33"/>
        <path d="M89 17Q92 8 103 6Q102 15 89 17M97 24Q102 17 109 19Q106 26 97 24"/>
      </g>
      <g fill="#b41129" stroke="#f4bd70" stroke-width=".9">
        <circle cx="86" cy="23" r="6.4"/><circle cx="97" cy="31" r="6.4"/><circle cx="85" cy="36" r="6.4"/>
      </g>
      <g fill="#ffe5bc"><circle cx="84" cy="21" r="1.8"/><circle cx="95" cy="29" r="1.8"/><circle cx="83" cy="34" r="1.8"/></g>
    </svg>`;
    const thai='สุขสันต์วันคริสต์มาส';
    return {
      hero:`<span class="xm-merry" lang="en">${sprig}Merry${sprig}</span>
        <span class="xm-word" lang="en">Christmas</span>${en?'':'<span class="xm-th" lang="th">'+thai+'</span>'}`,
      wish:sprig+'<span class="ny-wish-text">'+(en?'Merry Christmas':thai)+'</span>'
    };
  }

  // Fixed initial positions keep the still frame and animated snowfall consistent.
  function paintChristmas(ctx,w,h,t,scene){
    const portrait=w/h<=1.125,light=scene==='argo';
    const unit=portrait?Math.min(w*.105,h*.055,64):Math.min(w*.041,h*.065,84);
    const circle=Math.PI*2;
    function disk(x,y,r,fill){
      ctx.fillStyle=fill;
      ctx.beginPath();ctx.arc(x,y,r,0,circle);ctx.fill();
    }
    function glint(x,y,r){
      const halo=ctx.createRadialGradient(x,y,0,x,y,r*1.85);
      halo.addColorStop(0,'#fff8d7');halo.addColorStop(.18,'#ffe6a6a0');halo.addColorStop(1,'#ffb55700');
      disk(x,y,r*1.85,halo);
      ctx.beginPath();
      ctx.moveTo(x,y-r);
      ctx.quadraticCurveTo(x+r*.04,y-r*.05,x+.72*r,y);
      ctx.quadraticCurveTo(x+r*.04,y+r*.05,x,y+r);
      ctx.quadraticCurveTo(x-r*.04,y+r*.05,x-.72*r,y);
      ctx.quadraticCurveTo(x-r*.04,y-r*.05,x,y-r);
      ctx.fillStyle='#fff8da';ctx.fill();
    }
    function pendant(x,y,r,phase,ruby){
      const swing=.031*Math.sin(t*1.22+phase);
      ctx.save();
      ctx.translate(x,0);ctx.rotate(swing);
      ctx.strokeStyle=light?'#aa762e':'#ffd791cc';
      ctx.lineWidth=Math.max(.8,r*.022);
      ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,y-r*1.31);ctx.stroke();
      ctx.translate(0,y);ctx.scale(r,r);
      ctx.beginPath();ctx.arc(0,-1.23,.09,0,circle);ctx.strokeStyle='#f9d998';ctx.lineWidth=.036;ctx.stroke();
      const gold=ctx.createLinearGradient(-.18,0,.18,0);
      gold.addColorStop(0,'#a46a31');gold.addColorStop(.3,'#fff3ba');gold.addColorStop(.67,'#d69951');gold.addColorStop(1,'#ffd785');
      ctx.fillStyle=gold;ctx.fillRect(-.18,-1.17,.36,.24);
      const glass=ctx.createRadialGradient(-.36,-.52,.02,-.18,-.21,1.28);
      const colors=ruby?['#ffab86','#d42633','#850e22','#360410','#b72437']:['#fffbe8','#fed78d','#bd7a36','#75411d','#ffe1a1'];
      [0,.32,.67,.85,1].forEach((p,i)=>glass.addColorStop(p,colors[i]));
      disk(0,0,1,glass);
      ctx.strokeStyle='#ffdd9b';ctx.lineWidth=.015;ctx.stroke();
      ctx.save();
      ctx.clip();
      ctx.strokeStyle=ruby?'#ffdf97c9':'#fff5d1a6';
      ctx.lineWidth=.018;
      // Gilded ribbons and a six-pointed snowflake follow the surface of the glass.
      for(const side of [-1,1]){
        for(const gap of [0,.09]){
          ctx.beginPath();
          ctx.moveTo(-1.2,side*(.03+gap));ctx.quadraticCurveTo(0,side*(1.16+gap),1.2,side*(.03+gap));ctx.stroke();
        }
      }
      ctx.rotate(.1+2*swing);
      ctx.strokeStyle='#fff0be';ctx.lineWidth=.026;
      ctx.beginPath();
      for(let n=0;n<6;n++){
        ctx.moveTo(0,0);ctx.lineTo(0,-.44);
        ctx.moveTo(-.11,-.34);ctx.lineTo(0,-.23);ctx.lineTo(.11,-.34);
        ctx.rotate(circle/6);
      }
      ctx.stroke();
      for(let n=0;n<12;n++){
        disk(0,-.8,.018,'#ffe4a1');ctx.rotate(circle/12);
      }
      ctx.restore();
      glint(-.46+2*swing,-.55,.29+.09*Math.sin(t*1.5+phase));
      ctx.restore();
    }
    ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
    const base=Math.max(portrait?78:92,h*.105);
    pendant(w*(portrait?.12:.061),base+unit*2.6,unit*.81,1,true);
    pendant(w*(portrait?.86:.939),base+unit*1.94,unit*.65,4,false);
    if(!portrait){
      pendant(w*.128,base+unit*1.04,unit*.44,3,false);
      pendant(w*.975,base+unit*3.63,unit*.39,5,true);
    }
    const count=Math.min(235,Math.round(60+w*h/6900));
    const scale=Math.max(.8,Math.min(1.32,unit/45));
    for(let i=1;i<=count;i++){
      const depth=(i*.75487767)%1;
      const x=((i*.61803399)%1)*(w+36)-18+Math.sin(.48*t+i*2.18)*17;
      const y=(((i*.41421356)%1)*(h+36)+t*(10+depth*29))%(h+36)-18;
      const twinkle=.5+.5*Math.sin(t*(1+depth)+i*1.38);
      ctx.globalAlpha=.28+.5*twinkle+.19*depth;
      if(i%9===0){
        glint(x,y,(3+twinkle*6)*scale);
      }else{
        const r=(.57+depth*depth*1.35)*scale;
        if(depth>.74){
          disk(x,y,r*2.6,'#fff3cc1a');disk(x,y,r*1.58,'#fff2de38');
        }
        disk(x,y,r,i%4===0?'#ffcf7d':'#fffdf8');
      }
    }
    ctx.globalAlpha=1;
  }


  function songkranArt(en){
    const lotus=`<svg class="sk-lotus" viewBox="0 0 96 70" fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">
        <path d="M48 1C46 14 33 20 33 32Q33 44 48 51Q63 44 63 32C63 20 50 14 48 1Z"/>
        <path d="M44 54Q22 53 22 32Q22 23 18 18L29 25M52 54Q74 53 74 32Q74 23 78 18L67 25"/>
        <path d="M20 40Q14 36 2 37C14 42 15 61 45 57M76 40Q82 36 94 37C82 42 81 61 51 57"/>
      </g>
      <path fill="var(--sk-water)" d="M48 16C46 23 38 27 38 34Q38 41 48 46Q58 41 58 34C58 27 50 23 48 16Z"/>
      <path stroke="#fff" stroke-width="2" stroke-linecap="round" d="M42 34Q42 31 45 28"/>
      <path fill="currentColor" d="M48 54Q50 60 56 61Q50 62 48 69Q46 62 40 61Q46 60 48 54M39 62Q27 64 18 60Q28 66 39 62M57 62Q69 64 78 60Q68 66 57 62M27 31Q31 46 38 49Q27 45 27 31M69 31Q65 46 58 49Q69 45 69 31"/>
      <g fill="var(--sk-water)"><circle cx="31" cy="15" r="2.1"/><circle cx="65" cy="15" r="2.1"/></g>
    </svg>`;
    const branch=`<svg class="sk-branch" viewBox="0 0 100 18" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M0 9L68 8Q79 7 85 0Q81 10 63 10ZM59 12Q77 14 84 9Q78 18 59 12M86 9Q91 7 93 3Q95 7 100 9Q95 11 93 15Q91 11 86 9"/>
    </svg>`;
    const thai='สุขสันต์วันสงกรานต์';
    return {
      hero:'<span class="sk-happy" lang="en">'+branch+'Happy'+branch+'</span> <span class="sk-name" lang="en">Songkran</span>'+
        (en?'':'<span class="sk-thai" lang="th">'+branch+thai+branch+'</span>'),
      wish:lotus+'<span class="ny-wish-text">'+(en?'Happy Songkran':thai)+'</span>'
    };
  }

  // Paint once at high resolution. Each flower has five curled blades with a warm throat.
  function songkranSprite(kind){
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=kind==='flower'?216:96;
    const p=canvas.getContext('2d'),k=canvas.width/100;
    p.scale(k,k);p.translate(50,50);
    if(kind==='dew'){
      const glass=p.createRadialGradient(-6,-10,2,0,0,40);
      ['#7be6ec35','#17afc177','#0d758ea8','#9ff9ffce','#f5ffff'].forEach((c,i)=>glass.addColorStop([0,.52,.77,.93,1][i],c));
      p.fillStyle=glass;p.beginPath();p.arc(0,0,40,0,Math.PI*2);p.fill();
      p.fillStyle='#fffff7';p.beginPath();p.ellipse(-16,-22,14,6,-.52,0,Math.PI*2);p.fill();
      p.fillStyle='#befffd';p.beginPath();p.ellipse(10,26,18,6,-.38,0,Math.PI*2);p.fill();
      return canvas;
    }
    if(kind==='petal'){p.translate(-7,43);p.scale(1.65,1.85)}
    const silk=p.createRadialGradient(1,-3,1,3,-8,41);
    ['#ec861b','#ffce41','#fff4b6','#fffdf2','#ffeddb'].forEach((c,i)=>silk.addColorStop([0,.21,.42,.78,1][i],c));
    const fold=p.createLinearGradient(-14,-9,12,-15);
    fold.addColorStop(0,'#94625780');fold.addColorStop(.29,'#b9876800');fold.addColorStop(.85,'#fffcf28c');fold.addColorStop(1,'#edd9ca20');
    for(let n=0;n<(kind==='flower'?5:1);n++){
      p.beginPath();p.moveTo(0,0);
      p.bezierCurveTo(-3,-10,-24,-20,-12,-37);
      p.bezierCurveTo(-6,-47,12,-50,20,-38);
      p.bezierCurveTo(29,-23,15,-7,0,0);
      p.fillStyle=silk;p.fill();p.fillStyle=fold;p.fill();
      p.beginPath();p.moveTo(0,0);p.bezierCurveTo(-1,-16,-11,-36,8,-45);
      p.bezierCurveTo(-15,-38,-4,-11,0,0);p.fillStyle='#fffef8aa';p.fill();
      p.rotate(2*Math.PI/5);
    }
    return canvas;
  }
  let songkranSprites;
  function paintSongkran(ctx,w,h,t,scene){
    if(!songkranSprites)songkranSprites=['flower','petal','dew'].map(songkranSprite);
    const [flower,petal,dew]=songkranSprites;
    const portrait=w/h<=1.125, light=scene==='argo', main=scene==='stage';
    const s=Math.min(w*(portrait?.44:.205),h*(portrait?.254:.34),460);
    const {sin,cos,PI}=Math,turn=2*PI;
    const wave=t*.8+(light?2:scene==='togo'?4:scene==='car-fragrance'?1:0);
    const rand=n=>((n*171.349+sin(n*73.74)*345.83)%1+1)%1;
    function place(pic,x,y,size,tilt,squash,alpha){
      ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.scale(1,squash);
      ctx.globalAlpha=alpha;ctx.drawImage(pic,-size/2,-size/2,size,size);ctx.restore();
    }
    ctx.globalCompositeOperation='source-over';
    for(let side=0;side<2;side++){
      // Reflect the two arcs, leaving a wide clear centre for the bottle.
      const high=side===Number(!light),u=wave+side*2.47;
      const base=portrait?(high?.355:.46):(high?.52:.74);
      ctx.save();ctx.translate(side?w:0,h*base);ctx.scale(side?-s:s,s);
      const lift=.053*sin(u),tip=.71+.055*cos(.68*u);
      const sheen=ctx.createLinearGradient(-.04,.16,tip,-.48);
      ['#20c2ce45','#7dfaf4a1','#0eadc563','#c6ffffb5','#4ee7efa1'].forEach((c,i)=>sheen.addColorStop(i/4,c));
      ctx.globalAlpha=main?.94:.74;
      ctx.beginPath();ctx.moveTo(-.15,.52);
      ctx.bezierCurveTo(.37,.52,.11,-.63+lift,tip,-.5+lift);
      ctx.bezierCurveTo(.51,-.5+lift,.37,-.35+lift,.32,-.1);
      ctx.bezierCurveTo(.26,.28,.47,.16,.51,.01+lift);
      ctx.bezierCurveTo(.53,.21,.35,.26,.27,.43);
      ctx.quadraticCurveTo(.08,.82,-.15,.79);
      ctx.fillStyle=sheen;ctx.fill();ctx.lineWidth=1.3/s;ctx.strokeStyle='#cafbfff0';ctx.stroke();
      ctx.lineCap='round';
      for(let j=0;j<11;j++){
        const q=j*.015,flutter=.035*sin(u+j*.6);
        ctx.beginPath();ctx.moveTo(-.04,.51+q);
        ctx.bezierCurveTo(.36+q,.28+q,.12+flutter,-.52+lift,tip-.18+q,-.5+lift+flutter);
        ctx.lineWidth=(j%4===0?1.55:.75)/s;
        ctx.strokeStyle=j===1||j===10?(light?'#95530e':'#ffdc93'):j%3?'#cffcff70':'#55effacc';
        ctx.stroke();
      }
      // Fine gold countercurve and a fan of beads following ballistic paths.
      ctx.strokeStyle=light?'#b97d34':'#ffe4a5';ctx.lineWidth=.92/s;
      ctx.beginPath();ctx.moveTo(-.1,.72);ctx.bezierCurveTo(.33,.49,.53,.09,.39,-.61+lift);ctx.stroke();
      for(let j=0;j<53;j++){
        const i=j+side*61+1;
        const a=(rand(i)+t*(.19+.21*rand(i+23)))%1;
        const x=.06+.16*rand(i+8)+a*(.34+.74*rand(i+7));
        const y=.39+.23*rand(i+44)-(1.1+.57*rand(i+102))*4*a*(1-a)+.14*a;
        const size=.009+.069*rand(i+51)**3;
        place(dew,x,y,size,.52-a,1+Math.abs(a-.5)*1.65,.94*sin(PI*a)**.42);
      }
      const bouquet=high?.18:.09;
      place(flower,.31+.034*sin(.61*u),-.39+lift,.275+bouquet*.34,u*.17,.91,.98);
      place(flower,.092+.02*cos(.81*u),-.30+lift,.17,-u*.2,.92,.9);
      ctx.restore();
    }
    // Slower airborne petals and fine gold reflections between the sprays.
    for(let i=1;i<=62;i++){
      const a=(rand(3*i)+t*(.033+.041*rand(i)))%1;
      const phase=turn*rand(7*i),right=i%2;
      const fraction=.02+.96*rand(i+90);
      const x=w*(right?1-fraction:fraction)+s*.124*sin(phase+t*.61);
      const y=h*(.07+a*.96);
      const delta=Math.abs(x/w-(portrait?.46:light?.28:.72));
      const clear=Math.max((delta-(portrait?.215:.11))*19,(.24-y/h)*11);
      const alpha=Math.min(1,6*a,6*(1-a),clear);
      if(alpha<=0)continue;
      if(i<=16){
        place(petal,x,y,s*(.045+.085*rand(i+3)),phase+t*.56,.7+.28*sin(phase+t*.92),.9*alpha);
      }else{
        const r=(.6+2.1*rand(i+8))*(.8+.2*cos(t*2+phase));
        ctx.globalAlpha=alpha*(.6+.34*sin(phase+2*t));
        ctx.fillStyle=light?'#996226':'#ffe4a1';ctx.beginPath();
        ctx.moveTo(x,y-r*2.3);ctx.quadraticCurveTo(x,y,x+r*1.6,y);
        ctx.quadraticCurveTo(x,y,x,y+r*2.3);ctx.quadraticCurveTo(x,y,x-r*1.6,y);
        ctx.quadraticCurveTo(x,y,x,y-r*2.3);ctx.fill();
      }
    }
  }


  // Additional illustrated greetings share the same four welcome scenes.
  const editions={
    cny:['ตรุษจีน','Chinese New Year','สุขสันต์วันตรุษจีน','Happy Chinese New Year','Chinese New <i>Year</i>'],
    valentine:['วาเลนไทน์','Valentine’s Day','สุขสันต์วันวาเลนไทน์','Happy Valentine’s Day','Valentine’s <i>Day</i>'],
    halloween:['ฮาโลวีน','Halloween','สุขสันต์วันฮาโลวีน','Happy Halloween','Halloween'],
    loykrathong:['ลอยกระทง','Loy Krathong','สุขสันต์วันลอยกระทง','Happy Loy Krathong','Loy <i>Krathong</i>']
  };
  function illustratedArt(key,en){
    const [,,th,greeting,title]=editions[key];
    const china=key==='cny';
    const wishCN=china?'<span lang="zh-Hans" class="fw-chinese">新年快乐</span>':'';
    const hero='<span class="fw-intro">'+(wishCN||'<span lang="en">Happy</span>')+'</span><span class="fw-title" lang="en">'+(china?'Happy ':'')+title+'</span>'+
      (en?'':'<span class="fw-thai" lang="th">'+th+'</span>');
    return {hero,wish:'<span class="ny-wish-text">'+wishCN+(en?greeting:th)+'</span>'};
  }

  // Load extra car close-ups on approach. The four videos in the
  // separate TOGO showcase keep their independent play/loop behaviour.
  const carTargets=document.querySelectorAll('#car-fragrance,#car-experience');
  if('IntersectionObserver' in window){
    const near=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){
        entry.target.dataset.loadScents='';
        near.unobserve(entry.target);
      }
    },{rootMargin:'0px 0px -1px 0px',threshold:0});
    carTargets.forEach(el=>near.observe(el));
  }else carTargets.forEach(el=>el.dataset.loadScents='');
  const headline=stage.querySelector('.headline');
  if(!headline)return;
  const scenes=['stage','car-fragrance','argo','togo'].map(id=>document.getElementById(id)).filter(Boolean);
  const art=document.createElement('div');
  art.className='ny-greeting';
  art.setAttribute('role','img');
  const copy=scenes.map((el,i)=>i===0?art:el.querySelector('.journey-copy,.feature-copy'));
  const wishes=copy.slice(1).filter(Boolean).map(block=>{
    const node=document.createElement('div');
    node.className='ny-wish';
    node.setAttribute('role','img');
    return {block,node};
  });
  let current='',displayYear=0,midnightTimer;
  function localized(){
    cards();
    if(inside)gallery();
    if(current==='normal'||!current)return;
    const en=english();
    const edition=editions[current];
    const greeting=edition?edition[en?3:2]:current==='christmas'?(en?'Merry Christmas':'สุขสันต์วันคริสต์มาส'):
      current==='songkran'?(en?'Happy Songkran':'สุขสันต์วันสงกรานต์'):
      (en?'Happy New Year ':'สวัสดีปีใหม่ ')+displayYear;
    const design=edition?illustratedArt(current,en):current==='christmas'?christmasArt(en):current==='songkran'?songkranArt(en):newYearArt(en,displayYear);
    function populate(node,html){
      node.lang=en?'en':'th';
      node.classList.toggle('fw-edition',!!edition);
      node.setAttribute('aria-label',greeting+(current==='cny'?' · 新年快乐':''));
      node.innerHTML=html;
    }
    if(edition||current==='christmas'||current==='songkran'){
      const file=edition?current:current==='christmas'?'santa-gifts':'thai-children';
      const img='<img class="bl-festival-art" fetchpriority="high" src="media/festivals/'+file+'.svg?v=55" alt="" aria-hidden="true" width="260" height="200" draggable="false">';
      design.hero=img+design.hero;
      design.wish=img+design.wish.slice(design.wish.indexOf('<span class="ny-wish-text"'));
    }
    populate(art,design.hero);
    if(!art.isConnected)headline.prepend(art);
    for(const {node,block} of wishes){
      populate(node,design.wish);
      if(!node.isConnected)block.prepend(node);
    }
  }
  function clockNow(){return new Date();}
  function updateSeason(){
    clearTimeout(midnightTimer);
    const {theme,year,delay}=welcomeAt(clockNow());
    midnightTimer=setTimeout(updateSeason,delay+25);
    if(current===theme && (current!=='newyear'||displayYear===year))return;
    current=theme;
    displayYear=year;
    document.documentElement.dataset.blSeason=current;
    const on=current!=='normal';
    stage.classList.toggle('ny-active',on);
    if(!on){
      art.remove();
      for(const {node} of wishes)node.remove();
    }else localized();
    w=0;
    if(ctx){measure();sync();}
  }

  const last=scenes[scenes.length-1],collection=document.getElementById('collection');
  let head=document.getElementById('bl-bar')||document.querySelector('header');
  const sky=document.createElement('canvas');
  sky.className='ny-sky';sky.hidden=true;sky.setAttribute('aria-hidden','true');document.body.append(sky);
  const ctx=sky.getContext('2d');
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
      const pen=sprite.getContext('2d',{willReadFrequently:true}),fill=pen.createRadialGradient(22,22,0,22,22,22);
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
    const strands=[],n=style===1?56:portrait?88:124;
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
      const steps=portrait?2:3;
      for(let j=1;j<=steps;j++){
        const u=a-tail*j/steps,m=xx(u),n=yy(u),q=1-j/(steps+1);
        const flash=.58+.42*Math.sin(13*u+j*2+s.phase);
        const opacity=bright*s.s*q;
        stroke(x0,y0,m,n,scale*(.36+1.1*q),s.tone,opacity*(1.1-.61*f));
        if(j===1 && s.glitter)point(m,n,scale*(1.8+2.35*q),s.tone,opacity*flash*1.9);
        x0=m;y0=n;
      }
    }
  }
  // One transparent canvas for the whole welcome. Keep moving accents near
  // the edges, with the original product footage and type visible in the middle.
  function paintEdition(c,width,height,t,scene,key){
    const {sin,cos,PI}=Math;
    const narrow=width/height<=1.125, day=scene==='argo', warm=key==='halloween';
    // Leave a band above the four car fragrance packs and the Argo wordmark.
    const inset=narrow?compactArt:0;
    const scale=Math.min(width*(narrow?.104:.048),height*.067,84)*(1-.41*inset);
    const top=Math.max(narrow?96:104,height*.132)*(1-.2*inset);
    const seed=i=>{const v=sin(i*72.62+3.4)*7232.23;return v-Math.floor(v)};
    const circle=(x,y,r,fill)=>{
      c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
    };
    const line=(x,y,x2,y2,color,lw)=>{
      c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=lw;c.stroke();
    };
    const halo=(x,y,r,col)=>{
      const light=c.createRadialGradient(x,y,0,x,y,r);
      light.addColorStop(0,col+'94');light.addColorStop(.38,col+'37');light.addColorStop(1,col+'00');
      circle(x,y,r,light);
    };
    const metal=(x,y,r,palette)=>{
      const paint=c.createLinearGradient(x-r,y-r,x+r,y+r);
      palette.forEach((v,i)=>paint.addColorStop(i/(palette.length-1),v));return paint;
    };
    const heart=(x,y,r,a,wire)=>{
      c.save();c.translate(x,y);c.rotate(a);c.scale(r,r);
      c.beginPath();c.moveTo(0,.91);
      c.bezierCurveTo(-.32,.55,-1.28,-.01,-.9,-.61);
      c.bezierCurveTo(-.67,-.99,-.17,-.85,0,-.48);
      c.bezierCurveTo(.17,-.85,.67,-.99,.9,-.61);
      c.bezierCurveTo(1.28,-.01,.32,.55,0,.91);
      if(!wire){
        const silk=c.createRadialGradient(-.4,-.44,.04,-.13,-.1,1.15);
        ['#ffe0ce','#ff8798','#d72a59','#7a0c39','#ff9d85'].forEach((v,i)=>silk.addColorStop([0,.19,.48,.79,1][i],v));
        c.fillStyle=silk;c.fill();
      }
      c.strokeStyle=metal(0,0,.8,['#f7bd72','#fff7d6','#eb9764','#fff0bb']);c.lineWidth=wire?.077:.026;c.stroke();
      if(!wire){
        c.beginPath();c.moveTo(-.76,-.34);c.quadraticCurveTo(-.66,-.78,-.31,-.6);
        c.strokeStyle='#fff3dfbd';c.lineWidth=.051;c.stroke();
      }
      c.restore();
    };
    function lantern(x,y,r,j){
      c.save();c.translate(x,0);c.rotate(.045*sin(t*.78+j));
      line(0,0,0,y-r,'#f2bf78',1);c.translate(0,y);c.scale(r,r);
      const foil=metal(0,0,.61,['#844319','#ffdb82','#ffa736','#fff1b3','#b57333']);
      halo(0,0,1.83,'#ff7821');
      c.save();c.translate(0,.75);c.rotate(.075*sin(t*1.22+j));
      line(0,0,0,.5,'#ffca60',.047);circle(0,.4,.085,foil);
      for(let i=-4;i<5;i++)line(i*.016,.52,i*.029+.03*sin(t+j),1.08+.05*cos(i),i%3?'#e1381a':'#ffaf50',.03);
      c.fillStyle=foil;c.fillRect(-.094,.52,.19,.083);c.restore();
      const red=c.createRadialGradient(-.21,-.04,.06,0,0,.99);
      ['#ffb84e','#ff6434','#d00c1c','#820221'].forEach((v,i)=>red.addColorStop(i/3,v));
      c.beginPath();c.ellipse(0,0,.98,.76,0,0,TAU);c.fillStyle=red;c.fill();
      c.strokeStyle='#ffcb6d';c.lineWidth=.021;c.stroke();
      c.beginPath();
      for(let i=-3;i<=3;i++){
        c.moveTo(.089*i,-.71);c.bezierCurveTo(.338*i,-.49,.338*i,.49,.089*i,.71);
      }
      c.lineWidth=.013;c.strokeStyle='#ffde8fbc';c.stroke();
      for(const a of [1,-1]){
        c.fillStyle=foil;c.fillRect(-.32,.756*a-.09,.64,.18);
        c.beginPath();c.moveTo(-.75,.49*a);c.quadraticCurveTo(0,.75*a,.75,.49*a);c.stroke();
      }
      c.restore();
    }
    function lunar(x,y,r){
      c.save();c.translate(x,y);c.scale(r,r);
      halo(0,0,2.16+.09*cos(.58*t),warm?'#ff7e21':'#ffe2a0');
      const glow=c.createRadialGradient(-.26,-.22,0,0,0,1.09);
      const tones=warm?['#ffefb3','#ffbd51','#f98126','#f9b837']:['#fffef7','#fff3ca','#f5cd85','#fff7d0'];
      tones.forEach((k,i)=>glow.addColorStop([0,.68,.9,1][i],k));
      circle(0,0,1,glow);c.clip();
      for(let i=0;i<44;i++){
        const dx=seed(i)*2-1,dy=seed(74+i)*2-1;
        circle(dx,dy,.02+.23*seed(94+i),i%2?'#b7683612':'#98725410');
      }
      c.restore();
    }
    const bat=(...args)=>window.BlookWeather.bat(c,...args);
    // Lotus rafts, ripples and paper lanterns follow the moonlight at the edges.
    function river(){
      const gold=day?'#825124':'#ffdf94';
      const cyan=day?'#197476':'#83e3e2';
      function floatLotus(x,y,r,phase){
        c.save();c.translate(x,y);c.scale(r,r);
        for(let j=0;j<3;j++){
          c.beginPath();c.ellipse(0,.12+j*.18,1.18+j*.28+.13*sin(t+phase+j),.13+j*.02,0,0,TAU);
          c.strokeStyle=j===1?cyan:gold;c.globalAlpha=.78-j*.19;c.lineWidth=.027;c.stroke();
        }
        c.globalAlpha=1;
        halo(0,-.97,1.16,'#ffb636');
        line(0,-.29,0,-.86,'#fff2b7',.093);
        c.beginPath();c.ellipse(0,-1.04,.076,.172+.03*sin(3*t+phase),.14*sin(2*t+phase),0,TAU);
        c.fillStyle='#fffde1';c.fill();
        for(let layer=0;layer<2;layer++){
          const fill=metal(0,-.26,.61,layer?['#64dcc5','#227f65','#034440']:['#fff2d6','#ff94af','#bf315b']);
          for(let j=-3;j<=3;j++){
            const k=j/3;
            c.save();c.translate(k*(layer?.55:.38),layer?.045:-.18);c.rotate(k*(layer?.96:.76));
            c.beginPath();c.moveTo(0,.035);c.quadraticCurveTo(-.31,-.21,0,layer?-.59:-.61);
            c.quadraticCurveTo(.31,-.21,0,.035);c.fillStyle=fill;c.fill();
            c.strokeStyle='#ffe19c';c.lineWidth=.028;c.stroke();c.restore();
          }
        }
        line(-.67,.057,.67,.057,'#ffcf84',.078);
        for(let j=0;j<6;j++){
          const xx=.11*sin(phase+t+j),v=.2+j*.12,d=(.31-.036*j)*(.86+.22*sin(t*1.4+phase+j));
          c.globalAlpha=.74-.11*j;line(xx-d,v,xx+d,v,gold,.05);
        }
        c.restore();
      }
      // A shallow curved stream on the left. Keep the packaging clear in compact scenes.
      const horizon=top+scale*2.6;
      const reach=Math.min(width*.39,scale*4.25);
      c.save();
      for(let j=0;j<19;j++){
        const x=reach*seed(35+j)+.21*scale*sin(t*.57+j);
        const y=horizon+scale*((.72+.85*seed(j+4))*(1-x/reach)+.1*sin(t*.62+j));
        const dx=scale*(.19+.44*seed(j+14));
        c.globalAlpha=.22+.24*seed(j+38);
        line(x-dx,y,x+dx,y,j%3?cyan:gold,.65+.55*seed(j));
      }
      c.globalAlpha=1;
      floatLotus(reach*.27+scale*.18*sin(t*.37),horizon+scale*(.92+.046*sin(t*1.02)),scale*.68,0);
      floatLotus(reach*.69+scale*.15*sin(t*.32+3),horizon+scale*(.28+.06*sin(t*.84+1)),scale*.45,1.7);
      for(let i=0;i<(narrow?4:7);i++){
        const f=(.17+i*.296+t*.041)%1;
        const x=(i%2?width*.965:width*.042)+scale*(i%2?-.44:.46)*(1+i%3)+scale*.18*sin(t*.62+i);
        const y=top+scale*(2.26-2.38*f);
        c.save();c.globalAlpha=Math.min(1,f*6,(1-f)*7);
        c.translate(x,y);c.rotate(.11*sin(t*.67+3*i));
        const r=scale*(.094+.064*seed(i+4));c.scale(r,r);
        halo(0,.9,3.9,'#ffbf61');
        c.beginPath();c.moveTo(-.88,-1.16);c.quadraticCurveTo(0,-1.48,.88,-1.16);
        c.lineTo(.68,1.12);c.lineTo(-.68,1.12);c.closePath();
        c.fillStyle=metal(0,0,1.05,['#d9652c','#ffae46','#fff9c3']);c.fill();
        c.beginPath();c.ellipse(0,1.09,.7,.2,0,0,TAU);c.fillStyle='#fffbd6';c.fill();
        c.restore();
      }
      c.restore();
    }
    c.globalCompositeOperation='source-over';c.lineCap='round';c.globalAlpha=1;
    if(key==='cny'){
      lantern(width*(narrow?.126:.064),top+scale*2.3,scale*.86,0);
      lantern(width*(narrow?.87:.915),top+scale*1.64,scale*.73,2);
      if(!narrow){
        lantern(width*.141,top+scale*.85,scale*.46,1.1);
        lantern(width*.969,top+scale*3.85,scale*.47,3.1);
      }
    }else if(key==='valentine'){
      for(const [side,dx,dy,r,a,gold] of [[0,.13,2.15,.71,-.26,0],[0,.203,2.7,.49,.25,1],[1,.124,1.68,.64,.19,1],[1,.17,1.43,.49,-.25,0]]){
        const x=width*(side?1-dx*(narrow?1:.57):dx*(narrow?1:.57))+5*sin(t*.53+side);
        const y=top+scale*dy+6*sin(t*.86+dx*8+side);
        halo(x,y,r*scale*1.85,'#f15e80');heart(x,y,r*scale,a+.08*sin(t*.76+side),gold);
      }
    }else{
      const x=width*(narrow?.818:.886),y=top+1.8*scale;
      lunar(x,y,scale*1.13);
      if(warm){
        // A small charcoal spirit drifts opposite the moon and blinks.
        c.save();
        c.translate(width*(narrow?.142:.102)+scale*.21*cos(t*.52),top+scale*(2.04+.28*sin(t*1.23)));
        c.scale(scale*.76,scale*.76);c.rotate(.11*sin(t*.82)-.16);
        halo(0,0,1.96,'#8841bb');
        const tail=sin(t*2.1)*.13;
        c.beginPath();c.moveTo(-.81,.06);
        c.bezierCurveTo(-.91,-1.47,.84,-1.35,.79,-.01);
        c.quadraticCurveTo(.8,.5,1.11,.83+tail);
        c.quadraticCurveTo(.73,1.1,.42,.61);
        c.quadraticCurveTo(.03,1.47+tail,-.36,.69);
        c.quadraticCurveTo(-.68,1.26,-1.15,.88-tail);
        c.quadraticCurveTo(-.85,.61,-.81,.06);
        c.fillStyle=metal(0,0,.86,['#71518d','#231437','#080712','#180c26','#59316c']);c.fill();
        c.strokeStyle='#f2c48e';c.lineWidth=.028;c.stroke();
        const blink=.05+.95*Math.min(1,Math.abs(sin(.9*t+1.9))*12);
        for(const side of [-1,1]){
          halo(side*.298,-.095,.38,'#fd6315');
          c.beginPath();c.ellipse(side*.298,-.095,.17,.102*blink,-side*.48,0,TAU);
          c.fillStyle='#ffefaa';c.fill();
        }
        c.beginPath();c.moveTo(-.21,.21);c.quadraticCurveTo(0,.47,.22,.18);
        c.strokeStyle='#ec9456';c.lineWidth=.04;c.stroke();c.restore();
        for(let i=0;i<(narrow?3:4);i++){
          const flight=(t*.038+i/(narrow?3:4))%1;
          const bx=width*(1.06-.49*flight)+scale*.18*cos(2*t+i);
          const by=y+scale*(.1+sin(i*4.82)*.96+.27*sin(t*1.63+i)-.5*flight);
          c.globalAlpha=Math.min(1,flight*9,(1-flight)*6);
          bat(bx,by,scale*(.24+.32*seed(i+33)),-.45+.46*sin(i+t),t*5.2+i);
        }
        // A second, lower flock banks in the opposite direction, away from the moon.
        for(let i=0;i<(narrow?3:4);i++){
          const u=(t*(.081+.02*seed(i+18))+i/(narrow?3:4)+.094)%1;
          const bx=width*(u*1.16-.08);
          const by=top+scale*(4.18+.74*cos(i*1.77)+.45*sin(t*1.68+3*i)-1.4*u);
          c.globalAlpha=fade(u*7)*fade((1-u)*8)*.94;
          bat(bx,by,scale*(.38+.33*seed(i+12)),.35*sin(i+t*2)-.15,t*8.4+3*i);
        }
        c.globalAlpha=1;
      }else{
        for(let i=0;i<17;i++){
          const yy=y+scale*(1.42+i*.105);
          const dx=scale*(.16+.75*seed(i*39))*(1-.025*i);
          const xx=x+.26*scale*sin(i*43+t);
          c.globalAlpha=(.71+.22*sin(i+t*1.65))*(1-i/18);
          line(xx-dx,yy,xx+dx,yy,day?'#a06233':'#ffda87',.74+1.55*seed(70+i));
        }
        c.globalAlpha=1;
        river();
      }
    }
    // Drifting gold dust, rose petals, blossom or embers. Seeded for still mode.
    const count=narrow?54:96;
    for(let i=0;i<count;i++){
      const f=(seed(i+7)+t*(.026+.038*seed(i+188)))%1;
      const x=width*seed(44+i)+scale*.32*sin(t*.69+i*9.6);
      const y=(warm||key==='loykrathong'?1-f:f)*height;
      if(narrow&&Math.abs(.5-x/width)<.21&&y>top+scale*1.2)continue;
      const alpha=Math.min(1,7*f,7*(1-f))*(.63+.32*cos(1.97*t+3.1*i));
      const r=scale*(.04+.095*seed(i+11));
      c.globalAlpha=alpha;
      if(i%4===0 && (key==='valentine'||key==='cny')){
        if(key==='valentine'&&i%8===0)heart(x,y,r*1.3,.56*sin(t*.58+i),false);
        else{
          c.save();c.translate(x,y);c.rotate(t*.73+3*i);c.scale(.32+.64*Math.abs(sin(t*.72+i)),1);
          c.beginPath();c.moveTo(0,-r);c.bezierCurveTo(-r*2,-r*.06,-.5*r,.85*r,.5*r,r);
          c.quadraticCurveTo(1.49*r,-.14*r,0,-r);
          c.fillStyle=metal(0,0,r,key==='cny'?['#ffd4ac','#f5563b','#9c141d']:['#ffefda','#ffa0ab','#a81545']);c.fill();c.restore();
        }
      }else{
        point(x,y,r*1.3,warm?'#ff942d':key==='valentine'?'#ffacac':'#ffd68a',alpha);
        if(i%6===0){
          const color=day?'#a9682c':'#fff3c5';
          line(x-r*.6,y,x+r*.6,y,color,.82);line(x,y-r,x,y+r,color,.82);
        }
      }
    }
    c.globalAlpha=1;
  }
  const {skyStamp,stamp,cascade}=window.BlookWeather.create(ctx,()=>{
    if(reduced.matches&&inView&&current!=='normal')paint();
  });
  function sleighFlight(t){
    const tile=skyStamp('sleigh');
    if(!tile)return;
    const {sin,cos}=Math;
    const width=Math.min(w*(portrait?.50:.265),h*.295*tile.width/tile.height,410);
    const height=width*tile.height/tile.width;
    const p=(.47+t/(portrait?11:14))%1;
    const x=w*(1-p)+width*(.5-p)*1.35;
    const center=portrait?Math.min(h*.3,Math.max(119,h*.136)+height*.49):Math.min(h*.41,Math.max(139,h*.139)+height*.47);
    const y=center+sizeArc(p)+height*.052*sin(2.12*t);
    function sizeArc(q){return height*.37*(1+cos(TAU*q))}
    // Starlight behind the runners.
    for(let i=0;i<17;i++){
      const a=(i*.27+t*.72)%1;
      point(x+width*(.38+a*.42),y+height*(.23+.21*sin(i*8+t)+.18*a),width*(.011+.011*sin(t*2+i)**2),'#ffdf8a',.89*(1-a));
    }
    stamp(tile,x,y,width,.06*sin(TAU*p)+.036*sin(t*1.4),1,1);
  }

  function paint(){
    ctx.clearRect(0,0,w,h);
    if(current!=='newyear'){
      ctx.save();
      try {
        if(current==='christmas')paintChristmas(ctx,w,h,elapsed,scene);
        if(current==='songkran')paintSongkran(ctx,w,h,elapsed,scene);
        if(editions[current])paintEdition(ctx,w,h,elapsed,scene,current);
        if(current==='cny'||current==='halloween'||current==='valentine'||current==='songkran'||current==='christmas'){
          cascade(current,elapsed,w,h,portrait,manual,songkranSprites);
          if(current==='christmas')sleighFlight(elapsed);
        }
      } finally { ctx.restore(); }
      return;
    }
    ctx.globalCompositeOperation='source-over';ctx.lineCap='round';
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
    const dpr=Math.min(devicePixelRatio||1,portrait?1.22:1.15,Math.sqrt(1550000/(w*h)));
    sky.width=Math.round(w*dpr);sky.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    if(keep){
      for(const g of groups)g.y*=h/oldHeight;
      for(const m of motes)m.y*=h/oldHeight;
      paint();
      return;
    }
    motes.length=groups.length=0;slot=0;elapsed=0;
    if(current!=='newyear'){paint();return;}
    for(let i=0;i<(portrait?74:151);i++){
      const x=random(0,w),y=random(h*.1,h);
      if(portrait?Math.abs(x/w-.49)<.26&&y>h*.22:x>w*.64&&x<w*.85&&y>h*.31)continue;
      motes.push({x,y,phase:random(0,TAU),r:random(.9,5.5),speed:random(.18,.82)});
    }
    schedule(-.42);schedule(reduced.matches?-.63:.43);next=.67;
    paint();
  }
  function tick(time){
    if(time-prev>=30){
      elapsed+=Math.min((time-prev)/1000,.075);
      prev=time;
      if(current==='newyear'&&elapsed>=next){schedule(elapsed+.78);next+=slot%3===0?1.25:random(.85,1.09);}
      while(groups.length&&elapsed-groups[0].t0>3.05)groups.shift();
      paint();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    const visible=current!=='normal'&&inView&&!document.hidden&&!document.querySelector('dialog[open],#sub:not([hidden]),#contact-fab.open');
    sky.hidden=!visible;
    const playing=visible&&!reduced.matches;
    if(!playing&&frame){cancelAnimationFrame(frame);frame=0;}
    if(playing&&!frame){prev=performance.now();frame=requestAnimationFrame(tick);}
  }
  // One viewport-sized canvas, clipped at both ends of the welcome area, even
  // when only a sliver of the last photograph is on screen. Never intercept input.
  let compactArt=0;
  function layout(){
    if(current==='normal'){inView=false;return;}
    const previousScene=scene;
    const previousInset=compactArt;
    compactArt=0;
    const top=Math.ceil(Math.max(0,head?.getBoundingClientRect().bottom||0,stage.getBoundingClientRect().top));
    const bottom=Math.floor(Math.min(h,last.getBoundingClientRect().bottom,collection?.getBoundingClientRect().top??h));
    inView=bottom>top+1;
    if(!inView){if(!sky.hidden)sync();return}
    const masks=[];
    if(!portrait)masks.push('radial-gradient(ellipse 94px 166px at calc(100% - 48px) calc(100% - 63px),transparent 54%,#000 100%)');
    let best=0;
    for(let i=0;i<scenes.length;i++){
      const panel=scenes[i].getBoundingClientRect();
      const seen=Math.min(bottom,panel.bottom)-Math.max(top,panel.top);
      if(seen<=0)continue;
      if(portrait&&editions[current]&&(i===1||i===2)){
        const weight=fade((seen/(bottom-top)-.14)/.72);
        compactArt=Math.max(compactArt,weight*weight*(3-2*weight)*(i===1?1:.73));
      }
      if(seen>best){best=seen;scene=scenes[i].id}
      if(!copy[i])continue;
      const box=copy[i].getBoundingClientRect();
      const stacked=i===0?portrait:w<=h;
      if(!stacked){
        // Protect the CTA itself, including the line immediately above it on the first scene.
        const button=scenes[i].querySelector('.solid')?.getBoundingClientRect();
        if(button){
          const cx=Math.round(button.left+button.width/2),cy=Math.round(button.top+button.height*.5-(i===0?26:0));
          const rw=Math.round(Math.max(button.width*.98,i===0?Math.min(260,w*.23):154));
          masks.push('radial-gradient(ellipse '+rw+'px '+(i===0?118:80)+'px at '+cx+'px '+cy+'px,transparent 68%,#000 100%)');
        }
      }
      // Let bursts expand around the names on the car packs and the Argo wordmark.
      if(scenes[i].id==='car-fragrance'){
        const y=panel.top+(stacked?(box.top-panel.top)*.68:h*.64);
        if(stacked){
          const bottleY=Math.round(panel.top+(box.top-panel.top)*.36);
          masks.push(`radial-gradient(ellipse 26% 12% at 70% ${bottleY}px,#0005, #000 100%)`);
        }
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
    if((previousScene!==scene||previousInset!==compactArt) && reduced.matches)paint();
    if(sky.hidden)sync();
  }
  function measure(){
    if(current!=='normal')resize();
    layout();
  }

  function resume(){
    updateSeason();
    if(ctx){measure();sync();}
  }
  window.addEventListener('pageshow',resume);
  window.addEventListener('focus',updateSeason);
  document.addEventListener('visibilitychange',resume);
  window.addEventListener('blook:lang',()=>{localized();if(ctx)measure();});
  if(ctx){
    window.addEventListener('scroll',layout,{passive:true});
    reduced.addEventListener('change',()=>{w=0;measure();sync();});
    const watcher=new MutationObserver(sync);
    document.querySelectorAll('dialog,#sub,#contact-fab').forEach(el=>watcher.observe(el,{attributes:true,attributeFilter:['open','hidden','class']}));
    if('ResizeObserver' in window){
      const observer=new ResizeObserver(measure);
      for(const el of [...scenes,...copy,head])if(el)observer.observe(el);
    }else window.addEventListener('resize',measure,{passive:true});
  }
  // Manual review is intentionally transient, including on normal calendar days.
  let manual='';
  const note=document.createElement('div');
  note.id='bl-season-note';
  note.hidden=true;
  note.innerHTML='<span role="status" aria-live="polite"></span><button type="button"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M3 9a7 7 0 1 1 2 6M3 4v5h5"/></svg></button>';
  document.body.append(note);
  function updateNote(){
   note.hidden=!manual;
   if(!manual)return;
   const en=english();
   const names=en?{christmas:'Christmas',newyear:'New Year',songkran:'Songkran',normal:'Standard'}:
    {christmas:'คริสต์มาส',newyear:'ปีใหม่',songkran:'สงกรานต์',normal:'หน้าปกติ'};
   note.querySelector('[role=status]').textContent=editions[manual]?.[en?1:0]||names[manual];
   const reset=note.querySelector('button');
   reset.setAttribute('aria-label',en?'Back to auto':'กลับตามปฏิทิน');
   reset.title=reset.getAttribute('aria-label');
  }
  function previewWelcome(value){
   if(!['auto','christmas','newyear','songkran','normal',...Object.keys(editions)].includes(value))return;
   manual=value==='auto'?'':value;
   if(manual)document.documentElement.dataset.previewSeason=manual;
   else delete document.documentElement.dataset.previewSeason;
   updateNote();
   updateSeason();
  }
  document.addEventListener('blook:preview-welcome',e=>previewWelcome(e.detail));
  note.querySelector('button').addEventListener('click',()=>{
   previewWelcome('auto');
   document.getElementById('bl-menu')?.focus({preventScroll:true});
  });
  window.addEventListener('blook:lang',updateNote);
  // The shared navigation is mounted on DOMContentLoaded, after this file runs.
  function watchDrawer(){
    head=document.getElementById('bl-bar')||head;
    if(ctx)layout();
   const drawer=document.getElementById('bl-drawer');
   if(ctx&&drawer)new MutationObserver(sync).observe(drawer,{attributes:true,attributeFilter:['open']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watchDrawer,{once:true});
  else watchDrawer();
  function welcomeAt(now){
   const scheduled=seasonAt(now);
   if(!manual)return scheduled;
   // A preview outside the holiday shows the next New Year, except on 1–3 January.
   const bangkok=new Date(now.getTime()+7*3600000);
   const next=bangkok.getUTCFullYear()+Number(bangkok.getUTCMonth()!==0||bangkok.getUTCDate()>3);
   return {...scheduled,theme:manual,year:manual==='newyear'?next:scheduled.year};
  }

  updateSeason();
})();
