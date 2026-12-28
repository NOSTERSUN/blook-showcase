(() => {
 const copy=Array.from(document.querySelectorAll('#car-fragrance [data-car-en]'),el=>[el,el.textContent]);
 function sync(){for(const [el,th] of copy)el.textContent=document.documentElement.lang==='en'?el.dataset.carEn:th}
 document.addEventListener('blook:lang',sync);sync();
})();
