/* BLOOK V7.18 · Animate existing candlelight without new media requests.
   Measurements [wick X, wick Y, flame length] use original media pixels.
   Safe to omit this enhancement if the hero film is replaced. */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const film = document.querySelector('#stage #heroFilm');
  const table = document.querySelector('#buy .shop-image img');
  const still = film?.parentElement.querySelector('picture img');
  const clamp = x => Math.min(1, Math.max(0,x));
  const {sin,cos} = Math;
  // Slow only the flame, keeping the wick and fade locked to the source video.
  const flameRate = 0.8;

  function surface() {
    const tile = document.createElement('canvas');
    tile.width=160; tile.height=224;
    return tile;
  }

  // Map object-fit:cover with the actual object-position for this breakpoint.
  function cover(el,w,h) {
    const [px,py]=getComputedStyle(el).objectPosition.split(' ').map(s=>parseFloat(s)/100);
    const W=el.clientWidth, H=el.clientHeight, s=Math.max(W/w,H/h);
    return {W,H,s,x:(W-w*s)*px,y:(H-h*s)*py};
  }

  // The opening camera move lasts ~84 frames. Fade out before the first
  // dissolve and do not paint anything over the following product shots.
  function tracking(video,time) {
    const p=video.videoWidth===720 && video.videoHeight===1280;
    const d=video.videoWidth===1440 && video.videoHeight===852;
    if (time>=3.45 || !Number.isFinite(time) || Math.abs(video.duration-340/24)>.06) return [];
    if (!(p && /\/portrait\.mp4(?:[?#]|$)/i.test(video.currentSrc)) &&
        !(d && /\/nocturne\.mp4(?:[?#]|$)/i.test(video.currentSrc))) return [];
    const f=time*24, n=f/80;
    return p ?
        [[624+58*n+13*n*n,434-28*n,120+39*n], [63-81*n,440-35*n,100+12*n]] :
        [[1251+23*n+9*n*n,389-22*n,95+31*n], [807-98*n,392-20*n,77+22*n]];
  }
  function fixed(photo) {
    const name=photo.currentSrc || photo.src;
    if (/\/portrait\.webp(?:[?#]|$)/i.test(name)) return [[624,434,120],[63,440,100]];
    if (/\/nocturne\.webp(?:[?#]|$)/i.test(name)) return [[1584,494,120],[1022,501,100]];
    if (/\/living-pocket-04-knit\.webp(?:[?#]|$)/i.test(name)) return [[628,901,58]];
    return [];
  }

  function wick(host,index) {
    const tile=surface(), sample=surface();
    const c=tile.getContext('2d'), src=sample.getContext('2d');
    tile.className='bk718-wick';
    tile.hidden=true;
    tile.setAttribute('aria-hidden','true');
    host.append(tile);
    const hide=()=>{tile.hidden=true};
    let cached=null;
    function draw(el,view,point,t,amount) {
      if (!point || amount<=0 || !view.s) return hide();
      const [wx,wy,h]=point, x=view.x+wx*view.s, y=view.y+wy*view.s, size=h*view.s;
      if (x<-.3*size || x>view.W+.3*size || y<0 || y-1.2*size>view.H) return hide();
      // Preserve the real colours, bokeh and blue base. Sample only the
      // neighbourhood of the wick, once per video frame or per still image.
      if (el===film || cached!==el.currentSrc) {
        src.clearRect(0,0,160,224);
        src.drawImage(el,wx-.5*h,wy-1.3*h,h,1.4*h,0,0,160,224);
        cached=el.currentSrc;
      }
      const P=t+index*3.77;
      // Slow airflow shared by both candles, faster fluctuations with
      // independent phase. The wick stays fixed. The hot tip trails the flow.
      const breeze=.081*sin(5.73*t)+.042*sin(12.63*P+.53)+.027*cos(21.51*P);
      const lift=amount*(.049*sin(12.5*P)+.027*cos(21.9*P)+.017*sin(32.6*P));
      const energy=amount*(.11+.042*sin(11.9*P)+.028*cos(22.8*P)+2*lift*.21);
      function drift(v) {
        const u=clamp(v);
        return amount*160*u*u*(breeze+.032*sin(7*u-15.4*P)+.019*sin(11*u-26.5*P));
      }
      c.resetTransform();
      c.clearRect(0,0,160,224);
      // Contiguous strips share their end points, tapering off at the
      // anchored base. No frame-wide filters or video pixel readbacks.
      let from=drift(1);
      for (let y0=0;y0<208;y0+=16) {
        const to=drift((192-y0)/160);
        const slope=(to-from)/16;
        c.setTransform(1,0,slope,1,from-y0*slope,0);
        c.drawImage(sample,0,208+(y0-208)/(1+lift),160,16/(1+lift),0,y0,160,16);
        from=to;
      }
      c.resetTransform();
      c.drawImage(sample,0,208,160,16,0,208,160,16);
      const glow=c.createRadialGradient(80,132,6,80,132,93);
      glow.addColorStop(0,'rgba(255,197,106,'+energy+')');
      glow.addColorStop(1,'rgba(255,136,38,0)');
      c.globalCompositeOperation='lighter';
      c.fillStyle=glow;
      c.fillRect(0,0,160,224);
      c.globalCompositeOperation='source-over';
      tile.style.transform='translate3d('+(x-size*.5)+'px,'+(y-size*1.3)+'px,0) scale('+(size/160)+')';
      tile.hidden=false;
    }
    return {draw,hide};
  }

  function mount(photo,video) {
    if(!photo || !window.ResizeObserver || !window.IntersectionObserver) return;
    const host=video?.parentElement || photo.parentElement;
    if(host.querySelector('.bk718-wick')) return;
    const lights=Array.from({length:video?2:1},(_,i)=>wick(host,i));
    let visible=false, raf=0, vfc=0, view=null, previous=0;
    const clear=()=>lights.forEach(l=>l.hide());
    function frame(ms,meta) {
      const moving=video?.classList.contains('ready') && video.readyState>=2;
      const el=moving?video:photo;
      const w=moving?video.videoWidth:photo.naturalWidth, h=moving?video.videoHeight:photo.naturalHeight;
      const time=meta?.mediaTime ?? video?.currentTime;
      const points=moving?tracking(video,time):fixed(photo);
      if (ms-previous>=27 || meta || !points.length) {
        previous=ms;
        if(!w||!h||!points.length) clear();
        else {
          if(!view || view.el!==el || view.width!==w) view={...cover(el,w,h),el,width:w};
          const intensity=moving ? clamp((3.45-time)*3.1) : 1;
          lights.forEach((l,i)=>{
            let a=intensity*(i ? .67 : 1);
            if(moving && video.videoWidth===720 && i===1) a*=clamp((2.6-time)*1.6);
            l.draw(el,view,points[i],(ms/1000)*flameRate,a);
          });
        }
      }
      if(moving && video.requestVideoFrameCallback) vfc=video.requestVideoFrameCallback(frame);
      else raf=requestAnimationFrame(frame);
    }
    function refresh() {
      cancelAnimationFrame(raf);
      if(vfc) video?.cancelVideoFrameCallback?.(vfc);
      vfc=0; view=null; previous=0; clear();
      if(!visible || document.hidden || reduce.matches || navigator.connection?.saveData ||
         document.querySelector('dialog[open]') || document.documentElement.classList.contains('looking')) return;
      raf=requestAnimationFrame(frame);
    }
    new IntersectionObserver(([e])=>{visible=e.isIntersecting; refresh()}).observe(host);
    new ResizeObserver(refresh).observe(host);
    const observer=new MutationObserver(refresh);
    if(video) {
      observer.observe(video,{attributes:true,attributeFilter:['class','src']});
      video.addEventListener('loadeddata',refresh);
    }
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
    observer.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
    photo.addEventListener('load',refresh);
    document.addEventListener('visibilitychange',refresh);
    reduce.addEventListener('change',refresh);
    navigator.connection?.addEventListener?.('change',refresh);
  }
  mount(still,film);
  mount(table,null);
})();
