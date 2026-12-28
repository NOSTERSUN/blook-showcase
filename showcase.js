/* Only the four opening scenes advance in steps. Let the rest of the page,
   dialogs, menus, horizontal gestures and pinch zoom scroll natively. */
(() => {
 const head=document.querySelector('header');
 const panels=['stage','car-fragrance','argo','togo','collection'].map(id=>document.getElementById(id));
 const last=panels.length-1;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const busy=()=>document.querySelector('dialog[open],#sub:not([hidden]),#contact-fab.open,[aria-modal="true"]:not([hidden])') ||
   (window.visualViewport && visualViewport.scale>1.01);
 // All four welcome images extend behind the fixed masthead. Only the
 // collection and later content need to clear its bottom edge.
 const offsets=()=>panels.map((p,i)=>scrollY+p.getBoundingClientRect().top-
   (i===last?head.getBoundingClientRect().height:0));
 function navigationTint(){
   const y=scrollY,mid=y+head.offsetHeight/2;
   const paper=y>=positions[last]-1;
   head.classList.toggle('paper',paper);
   head.classList.toggle('over-argo',!paper&&mid>=positions[2]&&mid<positions[3]);
   head.classList.toggle('over-togo',!paper&&mid>=positions[3]);
 }
 function destination(dir){
   const tops=offsets();
   if(scrollY>tops[last]+2 || (dir>0&&scrollY>=tops[last]-2) || (dir<0&&scrollY<=2))return;
   return dir>0?tops.find(y=>y>scrollY+2):tops.reverse().find(y=>y<scrollY-2);
 }
 let until=0, previous=0;
 function move(y){
   until=performance.now()+(reduced.matches?120:540);
   window.scrollTo({top:y,behavior:reduced.matches?'instant':'smooth'});
 }
 window.addEventListener('wheel',event=>{
   if(!event.cancelable||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||
      Math.abs(event.deltaX)>=Math.abs(event.deltaY)||busy())return;
   const now=performance.now();
   if(now<until || (previous && now-previous<150)){
     previous=now;event.preventDefault();return;
   }
   const y=destination(Math.sign(event.deltaY));
   if(y===undefined)return;
   event.preventDefault();
   if(!event.deltaMode && Math.abs(event.deltaY)<1)return;
   previous=now;move(y);
 },{passive:false});

 let swipe=null;
 window.addEventListener('touchstart',e=>{
   swipe=null;
   if(e.touches.length!==1||busy()||scrollY>offsets()[last]+2)return;
   const {clientX:x,clientY:y}=e.touches[0];
   swipe={x,y,handled:false};
 },{passive:true});
 window.addEventListener('touchmove',e=>{
   if(!swipe||e.touches.length!==1||!e.cancelable||e.defaultPrevented||busy()){swipe=null;return}
   if(swipe.handled){e.preventDefault();return}
   const dx=swipe.x-e.touches[0].clientX,dy=swipe.y-e.touches[0].clientY;
   if(Math.abs(dx)>Math.abs(dy)){swipe=null;return}
   if(!dy)return;
   const y=destination(Math.sign(dy));
   if(y===undefined){swipe=null;return}
   e.preventDefault();
   if(Math.abs(dy)<16)return;
   swipe.handled=true;
   if(performance.now()>=until)move(y);
 },{passive:false});
 for(const type of ['touchend','touchcancel'])window.addEventListener(type,()=>{swipe=null},{passive:true});

 // Keep the same scene aligned when rotating the phone or resizing the window.
 let positions=offsets(),anchor=positions.findIndex(y=>Math.abs(scrollY-y)<2),resizeTimer;
 navigationTint();
 window.addEventListener('pageshow',navigationTint);
 window.addEventListener('scroll',()=>{
   navigationTint();
   if(!resizeTimer)anchor=positions.findIndex(top=>Math.abs(scrollY-top)<2);
 },{passive:true});
 window.addEventListener('resize',()=>{
   clearTimeout(resizeTimer);
   resizeTimer=setTimeout(()=>{
     resizeTimer=null;
     positions=offsets();
     if(anchor>=0&&anchor<last&&!busy())window.scrollTo({top:positions[anchor],behavior:'instant'});
     navigationTint();
   },110);
 });
})();
