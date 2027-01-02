/* Automatic product gallery. Keep the collection still for reduced motion. */
(() => {
 const section = document.getElementById('car-fragrance');
 const art = section.querySelector('.journey-art');
 const frames = [...art.children];
 const still = matchMedia('(prefers-reduced-motion: reduce)');
 const connection = navigator.connection;
 let active = 0, timer, ready = false, visible = false, loading = false;

 function schedule(){
   clearTimeout(timer);
   if (still.matches || connection?.saveData) {
     if(active !== 0) paint(0);
     return;
   }
   if (!visible || document.hidden || document.querySelector('dialog[open]')) return;
   if (!ready) {
     if (!loading) {
       loading = true;
       const photos = ['car-scents-v03','car-bottles'].map(name => {
         return new Promise((resolve,reject) => {
           const image = new Image();
           image.onload = resolve;
           image.onerror = reject;
           image.src = 'media/' + name + '.jpg';
         });
       });
       Promise.all(photos).then(() => {ready = true; schedule()})
         .catch(() => {loading = false});
     }
     return;
   }
   timer = setTimeout(() => {
     paint((active+1) % frames.length);
     schedule();
   }, active === 0 ? 5700 : 2750);
 }

 function paint(index){
   frames[active].classList.remove('current');
   active = index;
   frames[active].classList.add('current');
   section.dataset.scent = String(Math.ceil(active / 2));
 }
 const observer = new IntersectionObserver(([entry]) => {
   visible = entry.isIntersecting && entry.intersectionRatio >= .28;
   if (!entry.isIntersecting && active) paint(0);
   schedule();
 }, {threshold:[0,.28]});
 const rect = section.getBoundingClientRect();
 visible = Math.min(innerHeight,rect.bottom)-Math.max(0,rect.top) >= rect.height * .28;
 observer.observe(section);
 schedule();
 document.addEventListener('visibilitychange',schedule);
 still.addEventListener('change',schedule);
 connection?.addEventListener('change',schedule);
 new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:['open'],subtree:true});
})();
