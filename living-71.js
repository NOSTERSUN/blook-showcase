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
  // Start a direct visit on the requested section without animating through
  // all the preceding galleries. Keep ordinary in-page navigation smooth.
  if(['#pillow-experience','#togo-unbox'].includes(location.hash) && document.readyState!=='complete'){
    const html=document.documentElement;
    html.classList.add('comfort-arrival');
    window.addEventListener('load',()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
      html.classList.remove('comfort-arrival');
    })),{once:true});
  }
    // Argo: articulate the line drawing over a fixed photograph. Coordinates
  // are relative to the same 3:4 plate as the original comfort image.
  function argoTurn(img){
    const slide=document.createElement('span');
    slide.className='ar10-slide';
    const ink=document.createElement('canvas');
    const note=document.createElement('span');
    note.className='ar10-note';
    ink.setAttribute('aria-hidden','true');
    note.setAttribute('aria-hidden','true');
    slide.append(img,ink,note);
    const ctx=ink.getContext('2d');
    if(!ctx)throw new Error('No 2D canvas');
    const lerp=(a,b,t)=>a+(b-a)*t;
    const ease=(t,a,b)=>{
      const u=Math.min(1,Math.max(0,(t-a)/(b-a)));
      return u*u*u*(u*(u*6-15)+10);
    };
    // Three articulated poses in the 1086 × 1448 photograph. Keep a single
    // contour per joint, with separate depth for the near and far shoulders.
    // Monotone cubic arcs pass through the middle pose without overshooting.
    function arc(a,m,b,u){
      const p=m-a,q=b-m,d=p*q>0?2*p*q/(p+q):0;
      if(u<=.5){
        const f=u*2;
        return a+f*(p+(p-d)*f*(1-f));
      }
      const f=(1-u)*2;
      return b-f*(q+(q-d)*f*(1-f));
    }
    // Curves are numeric, no SVG parsing or image deformation per frame.
    // The neck endpoints follow the skull while the shoulders roll ahead
    // of it. Only the head lifts slightly, never the whole outline.
    function track(commands,a,m,b,neckWeights){
      return (path,u,head=u,rise=0,join=false)=>{
        let i=0;
        const next=()=>{
          const j=i++,weight=neckWeights?.[j>>1] || 0;
          return arc(a[j],m[j],b[j],lerp(u,head,weight)) - ((j&1)?rise*weight:0);
        };
        for(const op of commands){
          if(op==='M'){if(join)path.lineTo(next(),next());else path.moveTo(next(),next());}
          if(op==='C')path.bezierCurveTo(next(),next(),next(),next(),next(),next());
          if(op==='Q')path.quadraticCurveTo(next(),next(),next(),next());
        }
      };
    }
    // Contours in the original photograph's coordinates. Points shared
    // across the jaw, throat, shoulder and scalp must land together.
    // Side keyframe only. Control points follow the red stroke centres in
    // the 1503 × 1090 guide, fitted as a unit at the contact under the cheek.
    const trace=points=>points.map((coord,i)=>coord*.65+((i&1)?345:-33));
    const profile=track('MCCCCCC',
      [603,520, 552,521,545,552,483,563, 473,568,486,575,488,583, 484,590,483,598,473,603, 462,607,464,614,459,617, 450,622,454,634,449,637, 432,644,423,662,443,676],
      [539,535,513,551,489,576,477,594,470,604,466,611,462,618,458,626,456,631,454,638,452,645,450,652,450,659,450,667,452,675,457,681,462,687,468,692,476,696],
      trace([905,383,871,393,852,415,825,431,805,443,805,453,785,468,772,480,763,504,758,521,748,552,749,564,757,589,763,611,776,640,795,651,817,662,837,678,861,678]));
    const jaw=track('MCC',
      [443,676,470,692,524,698,568,692,592,691,604,680,608,665],
      [476,696,510,716,565,739,596,729,626,720,651,704,666,672],
      trace([861,678,896,678,957,656,1000,637,1077,606,1050,616,1108,568]));
    const temple=track('MCCC',
      [608,665,606,653,620,652,633,637,653,609,645,601,619,564,609,551,603,536,603,520],
      [666,672,686,640,667,609,640,588,611,565,608,537,575,533,562,531,547,532,539,535],
      trace([1108,568,1140,540,1154,499,1155,450,1157,410,1109,347,1050,349,987,353,957,351,905,383]));
    const hair=track('MCCCC',
      [603,520,638,518,674,536,698,557,737,592,757,667,723,721,706,745,684,762,640,774,599,783,578,788,552,804],
      [539,535,590,485,652,491,702,529,761,576,777,660,747,711,729,739,701,739,679,737,662,736,646,735,633,711],
      trace([924,360,958,347,1024,316,1063,321,1127,325,1203,352,1233,379,1313,421,1303,468,1248,516,1204,554,1194,602,1108,568]));
    const roots=track('MC',
      [603,520,603,520,603,520,603,520],
      [539,535,539,535,539,535,539,535],
      trace([905,383,908,373,913,366,924,360]));
    const hairSweep=track('MCC',
      [626,550,650,599,727,631,684,709,671,733,648,745,620,752],
      [617,522,660,529,731,577,726,655,722,687,702,709,677,716],
      trace([1173,425,1189,421,1204,439,1212,449,1224,468,1235,460,1246,463]));
    // The bun appears from behind the back of the head as it rolls.
    const bun=track('MCCC',
      [659,641,647,620,631,606,627,586,625,580,620,576,603,570,590,567,605,573,610,557],
      [661,570,689,542,695,525,708,533,724,541,735,553,739,569,742,578,729,588,691,618],
      trace([1211,406,1235,333,1258,308,1294,314,1324,321,1339,371,1324,389,1306,403,1318,431,1254,448]));
    const ear=track('MCCCQ',
      [569,677,550,699,589,727,617,706,642,686,618,660,597,679,589,686,578,667,580,687,585,702,602,699],
      [592,720,584,744,621,764,644,744,670,719,635,704,624,721,615,731,596,708,603,728,609,739,629,728],
      [644,725,642,730,650,731,653,729,655,726,653,723,648,726,646,728,646,726,645,726,646,728,650,727]);
    const brow=track('MC',
      [532,563,550,553,570,557,588,573],
      [587,589,606,593,618,601,627,622],
      trace([1018,503,1058,496,1044,582,1062,580]));
    const eye=track('MC',
      [518,586,529,596,546,597,565,591],
      [567,612,575,626,590,635,608,634],
      trace([984,522,1003,534,1013,569,1013,587]));
    const farBrow=track('MC',
      [535,554,535,554,535,554,535,554],
      [519,567,533,564,550,573,558,583],
      trace([958,374,998,382,973,416,1005,420]));
    const farEye=track('MC',
      [513,559,513,559,513,559,513,559],
      [499,586,505,597,515,601,532,601],
      trace([925,393,940,410,957,426,957,443]));
    const nose=track('MCQ',
      [488,583,492,580,499,578,501,581,502,582,503,586],
      [542,616,535,628,518,631,523,640,525,644,531,644],
      trace([973,462,903,471,900,453,887,499,885,511,914,527]));
    const lips=track('MQQMQ',
      [463,614,474,618,485,614,492,613,499,614,467,620,478,626,486,621],
      [489,648,493,655,504,656,515,661,526,661,497,659,503,667,513,667],
      trace([835,471,853,471,861,527,877,562,877,580,835,471,801,549,877,580]));
    // The top of the shoulder stays in front of the pillow. The underside
    // of the neck is progressively hidden by the cheek.
    const shoulder=track('MCCC',
      [-10,840,96,807,152,740,245,768,311,790,373,818,424,738,444,706,452,689,443,676],
      [-10,733,132,720,188,632,241,611,322,572,388,645,445,638,466,635,499,604,532,592],
      trace([-65,487,100,528,200,488,300,426,374,376,427,306,500,321,589,341,549,446,764,509]),[0,0,0,0,0,.04,.22,.52,.83,1]);
    const throat=track('MCC',
      [589,709,526,736,488,799,476,862,514,888,503,940,476,963],
      [590,690,540,748,474,798,398,839,333,876,312,919,242,925],
      trace([885,652,723,752,670,784,538,802,451,822,344,849,289,901]),[1,.81,.23,0]);
    const lower=track('MC',
      [476,963,433,999,358,1024,306,1055],
      [242,925,160,950,20,951,-60,969],
      trace([289,901,219,904,145,902,-25,915]));
    const collar=track('MCC',
      [245,768,282,779,303,814,340,824,388,837,430,836,476,862],
      [271,645,285,680,232,728,206,769,183,804,166,840,158,866],
      trace([509,544,494,582,457,678,443,702,432,730,419,774,424,787]));
    const sleeve=track('MCQ',
      [0,1003,150,993,201,977,276,943,322,921,354,907],
      [-5,901,53,878,110,828,133,790,144,776,168,768],
      [117,640,160,681,171,705,181,754,183,771,196,783]);
    // Outside of the upper arm, elbow, then the forearm up to the chin.
    const outsideArm=track('MCCCCCC',
      [-91,794,-105,845,-130,879,-154,929,-165,975,-172,1019,-108,1023,-73,1026,-57,1015,-40,1012,-31,997,-18,987,-8,974,5,965,44,941,48,914,54,881,24,882,7,892],
      [50,756,15,811,-27,869,-22,915,-18,961,17,977,59,968,104,959,181,920,230,891,269,872,306,848,338,823,363,799,406,795,421,762,438,720,394,729,363,742],
      trace([346,446,319,573,231,789,234,910,234,950,257,960,319,966,380,975,391,947,444,935,534,915,692,817,781,785,804,777,861,710,916,682,949,666,944,647,886,670]));
    const insideArm=track('MCC',
      [-108,936,-91,925,-79,936,-52,915,-20,895,-11,896,7,892],
      [80,881,126,857,176,855,232,817,299,778,300,772,363,742],
      trace([366,812,423,789,447,813,543,780,663,748,762,713,886,670]));
    const innerReturn=track('MCC',
      [7,892,-11,896,-20,895,-52,915,-79,936,-91,925,-108,936],
      [363,742,300,772,299,778,232,817,176,855,126,857,80,881],
      trace([886,670,762,713,663,748,543,780,447,813,423,789,366,812]));
    // Three strokes from the neck sketch. The lower one ends just above
    // the forearm so the lines still read separately on a small phone.
    const neckLines=new Path2D(
      'M360 688 C362 718 368 754 381 766 '+
      'M362 705 C384 705 433 694 448 682 '+
      'M397 807 C410 794 445 791 477 789'
    );
    let live=false,stopped=false,run=0,last=0,seconds=0,w,h,scale,x,y,dpr,tx,ty,drop=0,tight=0;
    function words(){
      note.textContent=t('รองรับต้นคอ','Neck support');
    }
    // Use the existing photo caption. The name changes only while the
    // caption is faded out, never during an adjacent gallery slide.
    function positionLabel(turn){
      const panel=slide.closest('.bk71-visual');
      if(!panel?.parentElement.classList.contains('bk-argo-rest') || slide.nextElementSibling)return;
      const caption=panel.querySelector('.rv-pages>div>span');
      if(!caption)return;
      const label=turn<.5?t('นอนหงาย','On your back'):t('นอนตะแคง','On your side');
      if(caption.textContent!==label){
        caption.parentElement.setAttribute('aria-live','off');
        caption.textContent=label;
      }
      const alpha=ease(Math.abs(turn-.5),.055,.35).toFixed(2);
      if(caption.style.getPropertyValue('--rest-opacity')!==alpha)
        caption.style.setProperty('--rest-opacity',alpha);
    }
    function draw(){
      if(!w||!h)return;
      const still=save(),time=still?0:Math.min(seconds,8.2);
      // Both turns start from rest. The shoulder leads the face by 120 ms.
      const sweep=(a,b)=>{
        const u=Math.max(0,Math.min(1,(time-a)/(b-a)));
        return .5-.5*Math.cos(Math.PI*u);
      };
      const body=sweep(1.24,3.19)-sweep(5.16,7.11);
      const turn=sweep(1.36,3.31)-sweep(5.28,7.23);
      const land=at=>{
        const u=(time-at)/.55;
        return u<=0||u>=1?0:3.3*Math.sin(u*Math.PI)**2;
      };
      const rise=11*Math.sin(Math.PI*turn) - land(3.07) - land(6.99);
      positionLabel(turn);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.clearRect(0,0,w,h);
      ctx.save();
      ctx.translate(x,y);ctx.scale(scale,scale);
      ctx.lineJoin='round';ctx.lineCap='round';
      const gauge=Math.max(5.8,2.08/scale);
      const gold=ctx.createLinearGradient(430,516,590,935);
      [[0,'#ffdd87'],[.23,'#e69920'],[.48,'#ffd66a'],[.69,'#cc7715'],[.94,'#ffdc7a']].forEach(([u,c])=>gold.addColorStop(u,c));
      const stroke=(path,alpha=1,weight=1)=>{
        if(alpha<=.01)return;
        ctx.save();
        ctx.globalAlpha=alpha;
        ctx.lineWidth=gauge*weight+1;ctx.strokeStyle='#8f510e';
        ctx.shadowColor='#542b0550';ctx.shadowOffsetY=1.15*dpr;ctx.shadowBlur=1.7*dpr;
        ctx.stroke(path);ctx.shadowColor='transparent';
        ctx.translate(-.45,-.95);ctx.lineWidth=gauge*weight*.88;ctx.strokeStyle=gold;ctx.stroke(path);
        ctx.translate(-.6,-.95);ctx.lineWidth=gauge*weight*.28;ctx.strokeStyle='#fff8ca';ctx.stroke(path);
        ctx.restore();
      };
      const shape=(...parts)=>{
        const p=new Path2D();
        parts.forEach((part,i)=>part(p,turn,turn,0,i>0));
        return p;
      };
      // A single local head space keeps the face and the moving edges
      // registered. The bed itself is never animated or recoloured.
      const features=shape(profile,jaw,temple);
      features.closePath();
      const scalp=shape(roots,hair);
      scalp.bezierCurveTo(leg(585,639,687.2),leg(769,707,714.2),leg(627,654,687.2),leg(721,694,714.2),leg(608,666,687.2),leg(665,672,714.2));
      temple(scalp,turn,turn,0,true);
      scalp.closePath();
      function leg(a,b,c){return arc(a,b,c,turn)}
      function cover(exclude){
        const mask=new Path2D();mask.rect(-200,-200,1600,1900);
        mask.addPath(exclude);ctx.clip(mask,'evenodd');
      }
      const torso=new Path2D();
      const silhouette=new Path2D();
      shoulder(silhouette,body,turn,rise);
      if(body<=.001)shoulder(torso,body,turn,rise);
      throat(torso,body,turn,rise);lower(torso,body);
      const veil=new Path2D();
      shoulder(veil,body,turn,rise);
      throat(veil,body,turn,rise,true);lower(veil,body,body,0,true);
      veil.lineTo(-20,1120);veil.closePath();
      const trim=new Path2D();collar(trim,body);
      const seam=new Path2D();sleeve(seam,body);
      // The near arm lies over the pillow edge with its fingertips tucked
      // under the cheek. Bring the elbow forward and then fold the wrist in.
      const settle=ease(body,.04,.98);
      const bent=ease(body,.08,.36);
      const sideLabel=ease(body,.30,.86);
      const upper=new Path2D(),inside=new Path2D();
      outsideArm(upper,body);insideArm(inside,body);
      const armMask=new Path2D(upper);
      innerReturn(armMask,body,body,0,true);
      armMask.lineTo(arc(-70,158,237,body),arc(885,855,849,body));
      armMask.quadraticCurveTo(arc(-56,179,254,body),arc(854,806,764,body),arc(-49,255,293,body),arc(815,705,689,body));
      armMask.quadraticCurveTo(arc(-70,186,262,body),arc(792,660,595,body),arc(-91,50,191.9,body),arc(794,756,634.9,body));
      armMask.closePath();
      const insideCut=new Path2D(inside);
      insideCut.bezierCurveTo(arc(24,394,581,body),arc(882,729,765,body),arc(54,438,584,body),arc(881,720,778,body),arc(48,421,562,body),arc(914,762,788,body));
      insideCut.lineTo(arc(135,451,645,body),1060);insideCut.lineTo(-135,1060);insideCut.closePath();
      ctx.save();
      if(turn>.4){
        ctx.save();ctx.translate(590,768);ctx.rotate(-.33);ctx.scale(1,.17);
        const imprint=ctx.createRadialGradient(0,0,0,0,0,148);
        imprint.addColorStop(0,'rgba(72,41,18,.26)');imprint.addColorStop(1,'rgba(72,41,18,0)');
        ctx.globalAlpha=ease(turn,.45,1);ctx.fillStyle=imprint;
        ctx.fillRect(-149,-149,298,298);ctx.restore();
      }
      ctx.translate(0,-rise);cover(features);cover(scalp);ctx.translate(0,rise);
      ctx.save();
      const fabric=ctx.createLinearGradient(0,628-55*settle,0,960+6*settle);
      fabric.addColorStop(0,'rgba(255,247,232,'+(.65+.09*settle)+')');
      fabric.addColorStop(1,'rgba(255,248,234,'+(.12+.33*settle)+')');
      ctx.fillStyle=fabric;ctx.fill(veil);
      if(body>.001)stroke(silhouette);
      if(bent>.001)cover(armMask);
      stroke(torso);
      stroke(seam,1-ease(body,0,.14));
      // Roll the neckline with the shoulder; reveal it only when the
      // chin has settled clear of the chest. No change to the back pose.
      const neckOpacity=ease(Math.min(turn,body),.73,.97);
      if(neckOpacity>.01){
        ctx.save();
        ctx.clip(veil);
        ctx.translate(360-31*(1-body),688-46*(1-body)-rise*.45);
        ctx.rotate(-.32*(1-turn));
        ctx.translate(-360,-688);
        stroke(neckLines,neckOpacity,.8);
        ctx.restore();
      }
      ctx.restore();
      if(bent>.001){
        ctx.save();cover(veil);
        ctx.fillStyle='rgba(255,247,230,'+(.61*bent)+')';ctx.fill(armMask);
        ctx.restore();
        stroke(upper,bent);stroke(inside,bent);
        // Only the turning frames show fingers. They tuck out of sight at rest.
        const fingerFade=ease(body,.14,.36)*(1-ease(body,.57,.83));
        if(fingerFade>.01){
          const fingers=new Path2D();
          const fx=arc(48,421,562.4,body),fy=arc(914,762,788.3,body);
          fingers.moveTo(fx+2,fy-8);fingers.quadraticCurveTo(fx-25,fy-5,fx-62,fy+11);
          fingers.moveTo(fx-9,fy+14);fingers.quadraticCurveTo(fx-31,fy+17,fx-56,fy+30);
          stroke(fingers,fingerFade*.86,.74);
        }
      }
      ctx.save();
      if(bent>.001)cover(insideCut);
      stroke(trim,1-.92*(ease(body,.095,.2)-ease(body,.24,.375)));ctx.restore();
      ctx.restore();
      ctx.translate(0,-rise);
      if(turn>.45){
        const knot=shape(bun),depth=ease(turn,.45,.81);
        ctx.save();cover(scalp);cover(features);
        ctx.fillStyle='rgba(109,66,36,'+(.34*depth)+')';ctx.fill(knot);
        stroke(knot,depth);ctx.restore();
      }
      const light=ctx.createLinearGradient(0,550,0,805);
      light.addColorStop(0,'rgba(255,250,239,.67)');
      light.addColorStop(.5,'rgba(255,250,239,.88)');
      light.addColorStop(1,'rgba(255,248,231,.44)');
      ctx.globalAlpha=.41+.59*ease(turn,0,.39);
      ctx.fillStyle=light;ctx.fill(features);
      if(turn>0){
        ctx.globalAlpha=.63*turn;ctx.fillStyle='#fff9ee';ctx.fill(features);
      }
      ctx.globalAlpha=1;
      ctx.fillStyle='rgba(109,66,36,'+(.27+.14*turn)+')';ctx.fill(scalp);
      const outline=shape(profile,jaw,temple);
      roots(outline,turn);hair(outline,turn);
      // Tuck the single interior strand behind the temple during the roll.
      if(turn<=.47)hairSweep(outline,turn);
      stroke(outline);
      if(turn>.47){
        const strand=1-ease(turn,.47,.61)+ease(turn,.80,.99);
        stroke(shape(hairSweep),strand);
      }
      const facial=new Path2D();
      for(const detail of [brow,eye,nose,lips])detail(facial,turn);
      stroke(facial,1,.85);
      if(turn<.71)stroke(shape(ear),1-ease(turn,.48,.71));
      if(turn>.19){
        const far=new Path2D();farEye(far,turn);farBrow(far,turn);
        stroke(far,ease(turn,.19,.41),.85);
      }

      ctx.restore();
      // Anchor the dot on the pillow just below the neck, not on the moving hair.
      const dotX=x+scale*arc(527,542,555,turn),dotY=y+scale*arc(825,834,845,turn);
      const pulse=still?0:Math.sin(6*Math.PI*time/8.2);
      const r=Math.min(9,Math.max(6,w*.015));
      ctx.lineCap='round';
      // Keep the label above the gallery controls.
      const offset=drop*sideLabel, labelY=ty+offset;
      const labelX=tx+tight*sideLabel;
      const transform='translateY('+offset.toFixed(2)+'px) scale('+(1-(tight ? .1 : 0)*sideLabel).toFixed(3)+')';
      if(note.style.transform!==transform)note.style.transform=transform;
      ctx.beginPath();ctx.moveTo(labelX,labelY+1);
      ctx.bezierCurveTo(labelX-12,labelY-(labelY-dotY)*(.69-.06*sideLabel), dotX+(labelX-dotX)*.43,dotY,dotX,dotY);
      ctx.lineWidth=3;ctx.strokeStyle='rgba(255,255,255,.65)';ctx.stroke();
      ctx.lineWidth=1.25;ctx.strokeStyle='#145759';ctx.stroke();
      const circle=(radius,colour)=>{ctx.beginPath();ctx.arc(dotX,dotY,radius,0,2*Math.PI);ctx.fillStyle=colour;ctx.fill()};
      circle(r*(1.65+.14*pulse),'rgba(43,154,153,.17)');
      circle(r+.5,'#146063');circle(r-.7,'#e6f8f5');circle(r*.47,'#155c5f');
    }
    // Preserve seasonal effects around the image, but keep the face and the
    // support point legible. Only a visible first slide can own this mask.
    const ambient=document.querySelector('canvas.bl-ambient');
    let masking=false;
    function shield(){
      if(!ambient||stopped||!live||!scale)return;
      const panel=slide.closest('.bk71-visual');
      if(!panel||slide.nextElementSibling)return;
      const frame=panel.getBoundingClientRect();
      const px=v=>Math.round(v)+'px';
      const spot=px(frame.left+x+scale*587)+' '+px(frame.top+y+scale*663);
      ambient.style.setProperty('--argo-clear','radial-gradient(ellipse '+px(scale*364)+' '+px(scale*317)+' at '+spot+',transparent 69%,#000 100%)');
      ambient.argoOwner=slide;
    }
    function shieldVisible(enable){
      if(!ambient||masking===enable)return;
      masking=enable;
      if(enable){
        window.addEventListener('scroll',shield,{passive:true});
        shield();
      }else{
        window.removeEventListener('scroll',shield);
        if(ambient.argoOwner===slide){
          ambient.style.removeProperty('--argo-clear');
          delete ambient.argoOwner;
        }
      }
    }
    function size(){
      w=slide.clientWidth;h=slide.clientHeight;
      if(!w||!h||stopped)return;
      dpr=Math.min(2.5,devicePixelRatio||1,2160/Math.max(w,h));
      ink.width=Math.round(w*dpr);ink.height=Math.round(h*dpr);
      scale=Math.max(w/1086,h/1448);
      x=(w-1086*scale)*.5;y=(h-1448*scale)*.60;
      const py=y+scale*830;
      const limit=h-Math.max(78,Math.min(h*.20,112))-note.offsetHeight;
      note.style.top=Math.max(py+13,Math.min(py+.073*h,limit))+'px';
      tx=note.offsetLeft+note.offsetWidth*.33;
      ty=note.offsetTop;
      note.style.transformOrigin='right top';
      const pager=slide.closest('.bk71-visual')?.querySelector('.rv-pages');
      const floor=pager?pager.getBoundingClientRect().top-slide.getBoundingClientRect().top:h-15;
      tight=w<=380?note.offsetWidth*.067:0;
      drop=Math.max(0,Math.min(y+scale*1000,floor-note.offsetHeight*(tight ? .90 : 1)-5)-ty);
      shield();
      draw();
    }
    // Advance the gallery after the completed turn. No second wall clock
    // can cut the pose short after a modal, a hidden tab or a slow frame.
    function tick(now){
      if(stopped)return;
      if(!last)last=now;
      const step=now-last;
      const moving=(seconds>1.17 && seconds<3.68)||(seconds>5.08 && seconds<7.6);
      if(step>=(moving?1000/65:1000/15)){
        seconds=Math.min(8.2,seconds+Math.min(step,90)/1000);
        last=now;
        draw();
      }
      if(seconds>=8.2){
        run=last=0;
        slide.turnComplete=true;
        slide.dispatchEvent(new CustomEvent('blook:argo-rested',{bubbles:true}));
        return;
      }
      run=requestAnimationFrame(tick);
    }
    function refresh(){
      if(stopped)return;
      if(save()){ seconds=0;slide.turnComplete=false; }
      const awake=live&&!slide.turnComplete&&!document.hidden&&!document.querySelector('dialog[open]')&&!save();
      if(!awake){
        cancelAnimationFrame(run);run=last=0;
        if(live)draw();
      }else if(!run)run=requestAnimationFrame(tick);
    }
    const langChanged=()=>{words();size()};
    const resize=new ResizeObserver(size), visibility=new IntersectionObserver(([entry])=>{
      live=entry.isIntersecting && entry.intersectionRatio>=.25;
      shieldVisible(live);
      refresh();
    },{threshold:[0,.25]});
    const dialog=new MutationObserver(refresh);
    dialog.observe(document.body,{attributes:true,subtree:true,attributeFilter:['open']});
    resize.observe(slide);resize.observe(note);visibility.observe(slide);
    document.addEventListener('blook:lang',langChanged);
    document.addEventListener('visibilitychange',refresh);
    reduced.addEventListener?.('change',refresh);
    network?.addEventListener?.('change',refresh);
    words();
    slide.initTurn=size;
    slide.releaseTurn=()=>{
      stopped=true;cancelAnimationFrame(run);shieldVisible(false);
      resize.disconnect();visibility.disconnect();dialog.disconnect();
      document.removeEventListener('blook:lang',langChanged);
      document.removeEventListener('visibilitychange',refresh);
      reduced.removeEventListener?.('change',refresh);
      network?.removeEventListener?.('change',refresh);
    };
    return slide;
  }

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
    const opening=el===bed && f===pillows[comfortView] && window.ResizeObserver &&
      window.IntersectionObserver && window.Path2D && Path2D.prototype.addPath;
    const plate='assets/Pillow/argo-rest-r10.webp';
    const loaded=opening?preload({src:plate}).catch(()=>preload(f)):preload(f);
    loaded.then(async img => {
      if (ticket!==st.ticket) return;
      let incoming=img;
      if(opening && img.getAttribute('src')===plate){
        try{incoming=argoTurn(img)}
        catch{img=await preload(f);incoming=img}
      }
      if (ticket!==st.ticket) return;
      img.alt='';
      img.style.objectPosition=f.focus;
      if (contain) img.className='bk71-contain';
      const old=zoom.lastElementChild?.matches('img,.ar10-slide')?zoom.lastElementChild:null;
      zoom.append(incoming);
      incoming.initTurn?.();
      const finish=()=>{ if (old){old.releaseTurn?.();old.remove()} };
      if (!old || reduced.matches || !incoming.animate) finish();
      else {
        const offset=el===bed ? (st.direction||1)*6 : 0;
        const frames=offset ? [{opacity:0,transform:'translateX('+offset+'%)'},{opacity:1,transform:'translateX(0)'}] : [{opacity:0},{opacity:1}];
        incoming.animate(frames,{duration:680,easing:'cubic-bezier(.22,.61,.36,1)'}).finished.then(finish,finish);
      }
      st.shown=f;
      if(el===bed && f===pillows[comfortView])st.restart?.();
    }).catch(()=>{
      if(ticket!==st.ticket) return;
      st.key='';
      zoom.querySelectorAll(':scope > img,:scope > .ar10-slide').forEach(n=>{n.releaseTurn?.();n.remove()});
      st.shown=null;
      if(el===bed)st.restart?.();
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
    const currentTurn=()=>pillowShot===comfortView && visual.querySelector('.bk71-zoom > .ar10-slide:last-child');
    let visible=false,holding=false,timer;
    const eligible=()=>visible && !holding && !document.hidden && !save() &&
      (pillowShot!==comfortView || !state.get(bed).key || state.get(bed).shown===pillows[comfortView]) &&
      !document.querySelector('dialog[open]') && !visual.querySelector(':focus-visible');
    function restart(){
      clearTimeout(timer);
      if(!eligible())return;
      const scene=currentTurn();
      if(scene && !scene.turnComplete)return;
      timer=setTimeout(()=>{
        if(eligible())cycle(1,true);
      },scene ? 1100 : pillowShot===comfortView ? 8200 : 4000);
    }
    visual.addEventListener('blook:argo-rested',event=>{
      if(event.target!==currentTurn() || !eligible())return;
      clearTimeout(timer); cycle(1,true);
    });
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
    const intro=t('ส่วนโค้งของ Argo โอบรับต้นคอ ช่วยรองรับน้ำหนักศีรษะเมื่อคุณพลิกตัว','The curve of Argo cradles your neck and supports the weight of your head as you turn.');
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
    st.restart=restart;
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
