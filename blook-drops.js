/* BLOOK · Water R5. Geometry only. The compositor supplies the live background;
   no video copies, pixel reads from the page, or per-frame capture. */
(()=>{
 'use strict';
 const ns='http://www.w3.org/2000/svg';
 const full=matchMedia('(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active), print');
 const canMap=typeof SVGFEImageElement!=='undefined' && typeof SVGFEDisplacementMapElement!=='undefined'
   && window.CSS?.supports('backdrop-filter','url("#bl-drop")') && 'ResizeObserver' in window;
 if(!canMap)return;
 const targets=[
  '#bl-bar','#bl-season-note','#stage #go','#argo .solid','#togo .solid','#car-fragrance .solid',
  ':is(#bk-fab,#contact-fab) :is(.fab-toggle,.fab-share)','#sheet #closeSheet','#sheet #bl-sheet-back'
 ].join(',');
 const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
 const svg=(name,props={})=>{
  const n=document.createElementNS(ns,name);
  for(const key in props)n.setAttribute(key,props[key]);
  return n;
 };
 function setup(){
  if(!document.getElementById('bl-bar')||document.getElementById('bl-drop-defs'))return;
  const holder=svg('svg',{id:'bl-drop-defs',width:0,height:0,'aria-hidden':'true',focusable:'false'});
  holder.style.cssText='position:fixed;left:0;top:0;overflow:hidden;pointer-events:none';
  const defs=svg('defs');holder.append(defs);document.body.append(holder);
  const canvas=document.createElement('canvas'),pen=canvas.getContext('2d');
  if(!pen)return;
  // A spherical cap above a short base of water, n=1.333. Sample toward
  // the axis with increasing curvature near the meniscus, never outside the control.
  const curve=new Float32Array(513);
  for(let i=0;i<=512;i++){
   const q=i/512,angle=Math.asin(q),bent=angle-Math.asin(q/1.333);
   curve[i]=Math.tan(bent)*(.61+.42*Math.cos(angle))*(.64+.48*q*q);
  }
  function vectorField(w,h,bar,beads){
   const radius=Math.min(w,h)/2,scale=radius*1.46;
   const density=Math.min(2,window.devicePixelRatio||1.25,Math.sqrt(148000/(w*h)));
   const nx=canvas.width=Math.ceil(w*density),ny=canvas.height=Math.ceil(h*density);
   const map=pen.createImageData(nx,ny),data=map.data;
   const unit=255*radius/scale;
   for(let j=0,k=0;j<ny;j++){
    const y=(j+.5)*h/ny-h/2;
    const dy=y-clamp(y,radius-h/2,h/2-radius);
    for(let i=0;i<nx;i++,k+=4){
     const x=(i+.5)*w/nx-w/2;
     const dx=x-clamp(x,radius-w/2,w/2-radius);
     const d=Math.sqrt(dx*dx+dy*dy);
     const q=Math.min(d/radius,1);
     const gain=unit*curve[Math.round(q*512)]*(bar?.8+.2*q:1)/(d||1);
     data[k]=127.5-dx*gain; data[k+1]=127.5-dy*gain;data[k+2]=128;data[k+3]=255;
    }
   }
   // The inner controls and outer shell sample the same scene. Fold the
   // smaller lenses into one texture; never apply a filter to a glyph.
   for(const [left,top,width,height] of beads){
    const r=Math.min(width,height)/2;
    for(let j=Math.max(0,Math.floor(top*ny/h));j<Math.min(ny,(top+height)*ny/h);j++){
     const y=(j+.5)*h/ny-top-height/2;
     for(let i=Math.max(0,Math.floor(left*nx/w));i<Math.min(nx,(left+width)*nx/w);i++){
      const x=(i+.5)*w/nx-left-width/2;
      const dx=x-clamp(x,r-width/2,width/2-r);
      const d=Math.sqrt(dx*dx+y*y),q=d/r;
      if(q>=1)continue;
      const k=(j*nx+i)*4;
      const gain=.88*255*r/scale*curve[Math.min(512,Math.round(q*526))]/(d||1);
      const a=Math.min(1,(1-q)*15);
      data[k]+=a*(127.5-dx*gain-data[k]);
      data[k+1]+=a*(127.5-y*gain-data[k+1]);
     }
    }
   }
   pen.putImageData(map,0,0);
   return {url:canvas.toDataURL('image/png'),scale};
  }
  const nodes=new Map(),pool=new Map(),todo=new Set();
  let frame=0,id=0;
  function release(node){
   const entry=nodes.get(node);
   if(!entry)return;
   nodes.delete(node);node.style.removeProperty('--bend');
   if(--entry.count===0){entry.filter.remove();pool.delete(entry.key)}
  }
  function set(node){
   if(!node.isConnected||full.matches){release(node);return}
   const w=node.offsetWidth,h=node.offsetHeight,bar=node.id==='bl-bar';
   if(!w||!h||h>145||w>4096){release(node);return}
   const beads=[];
   if(bar){
    const box=node.getBoundingClientRect();
    for(const el of node.querySelectorAll('#bl-menu,#bl-lang,#bl-back,#bl-bag,#bl-search,#bl-ask,#bl-download')){
     const b=el.getBoundingClientRect();
     if(!b.width)continue;
     const dx=el.id==='bl-lang'||el.id==='bl-download'?0:2;
     const dy=el.id==='bl-download'?0:2;
     beads.push([b.left-box.left+dx,b.top-box.top+dy,b.width-2*dx,b.height-2*dy].map(Math.round));
    }
   }
   const key=w+'x'+h+(bar?'b'+beads.join('|'):'');
   if(nodes.get(node)?.key===key)return;
   release(node);
   let entry=pool.get(key);
   if(!entry){
    const name='bl-cap-'+(++id);
    const filter=svg('filter',{id:name,x:'0%',y:'0%',width:'100%',height:'100%','color-interpolation-filters':'sRGB'});
    const field=vectorField(w,h,bar,beads);
    // Set primitive dimensions in CSS pixels. Some compositors resolve
    // percentages against the SVG viewport instead of the button.
    const image=svg('feImage',{href:field.url,x:0,y:0,width:w,height:h,preserveAspectRatio:'none',result:'field'});
    const displacement=svg('feDisplacementMap',{in:'SourceGraphic',in2:'field',xChannelSelector:'R',yChannelSelector:'G',scale:field.scale.toFixed(2)});
    filter.append(image,displacement);defs.append(filter);
    entry={filter,name,key,count:0};pool.set(key,entry);
   }
   entry.count++;nodes.set(node,entry);
   node.style.setProperty('--bend','url("#'+entry.name+'")');
  }
  function pending(node){
   todo.add(node);
   if(!frame)frame=requestAnimationFrame(()=>{
    frame=0;
    for(const el of todo)set(el);
    todo.clear();
   });
  }
  const observer=new ResizeObserver(rows=>rows.forEach(e=>pending(e.target)));
  const tracked=new Set();
  function sync(){
   for(const el of tracked)if(!el.isConnected){observer.unobserve(el);release(el);tracked.delete(el)}
   for(const el of document.querySelectorAll(targets)){
    if(!tracked.has(el)){observer.observe(el);tracked.add(el)}
    pending(el);
   }
  }
  sync();
  const added=new MutationObserver(changes=>{
   if(changes.some(m=>[...m.addedNodes,...m.removedNodes].some(el=>el.nodeType===1&&
       (el.matches(targets)||el.querySelector(targets)))))sync();
  });
  added.observe(document.body,{childList:true});
  for(const el of document.querySelectorAll('#sheet,#bk-fab,#contact-fab'))added.observe(el,{childList:true,subtree:true});
  full.addEventListener('change',sync);
  window.addEventListener('blook:lang',sync);
  window.addEventListener('pageshow',sync);
 }
 function navTone(){
  const bar=document.getElementById('bl-bar'),collection=document.getElementById('collection');
  if(!bar||!collection)return;
  const source=document.querySelector('header.bl-native');
  function update(){
   const overlap=source?.classList.contains('paper')&&collection.getBoundingClientRect().top>bar.getBoundingClientRect().bottom*.52;
   bar.toggleAttribute('data-on-sofa',!!overlap);
  }
  if(source)new MutationObserver(update).observe(source,{attributes:true,attributeFilter:['class']});
  update();
  window.addEventListener('resize',update,{passive:true});
  window.addEventListener('scroll',update,{passive:true});
 }
 // The deferred file can run during "interactive" before blook-bar's mount.
 const init=()=>{navTone();setup()};
 if(document.getElementById('bl-bar'))init();
 else document.addEventListener('DOMContentLoaded',init,{once:true});
})();
