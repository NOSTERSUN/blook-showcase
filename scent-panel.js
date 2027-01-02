/* BLOOK • Home & Car Fragrance. Loaded after studio.js and car-fragrance.js on the homepage. */
(() => {
  'use strict';
  const section = document.getElementById('scents');
  const finder = section?.querySelector('.finder');
  const profiles = finder?.querySelector('#profiles');
  const sizes = finder?.querySelector('#sizes');
  const action = finder?.querySelector('#selected');
  const label = action?.querySelector('span');
  const question = finder?.querySelector('p[data-t="pick"]');
  if (!label || !question || !sizes || !profiles || section.classList.contains('sp-ready') ||
      typeof blends === 'undefined' || typeof BLOOK_LAYERS === 'undefined' ||
      typeof openSheet !== 'function' || blends.length !== 4 ||
      profiles.querySelectorAll('[data-note]').length !== 4) return;

  // Small illustrations of one botanical found in each fragrance.
const sprig = (index, id, gold=false)=>{
 const paper=['#76748d','#a46a65','#6c8061','#b67332'][index], stroke=gold?'#fff4da':paper;
 const paint=gold?'#f9deaa':['#b29dbe','#e8a093','#a5b28a','#fab058'][index];
 const around=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const leaf=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
   <path d="M0 0Q-14-13 0-34Q14-15 0 0Z" fill="${paint}" fill-opacity=".28"/>
   <path d="M0 0Q2-20 0-34M0-9L5-19M1-14L-4-22M0-19L3-24" stroke-width=".84"/>
 </g>`;
 const lavender=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
   <path d="M0 0Q-3-29 0-62"/>
   <path d="M-1-10Q-14-22-11-32Q-6-17-1-10M-1-7Q10-18 11-27Q4-13-1-7"/>
   ${around(7,n=>`<g transform="translate(${n*.27-1.7} ${-33-n*4.25}) scale(${1-n*.075})" fill="${paint}" fill-opacity=".58" stroke-width="1.06">
     <path d="M0 1Q-12-1-8-9Q-3-10 0 1Z"/><path d="M0 0Q12-3 8-10Q4-11 0 0Z"/>
   </g>`)}
   <path d="M0-61C-4-68 1-74 2-75C5-73 6-65 0-61Z" fill="${paint}" fill-opacity=".54"/>
 </g>`;
 const drawings=[
  ()=>`${lavender(64,78,-32,.84)}${lavender(54,79,34,.85)}${lavender(56,80,5,1.02)}`,
  ()=>`<path d="M52 81Q59 53 65 39M57 65Q36 60 28 44M55 71Q74 67 88 53"/>${leaf(50,63,-57,.98)}${leaf(68,66,56,.96)}${leaf(79,58,16,.65)}
  <g transform="translate(61 31) rotate(12)">
    <path d="M-21-11Q-17-26-7-21Q4-30 16-18Q27-19 23-7Q33 1 21 10Q16 24 6 22Q-7 31-17 17Q-33 10-23-1Q-30-11-21-11Z" fill="${paint}" fill-opacity=".24"/>
    <path d="M-22-10Q-1-12 12 10Q-3 24-16 14Q-22 8-23-1M-13 15Q-10-6 21-11Q24 4 16 11L8 16M-16-9Q-11-22 6-17Q12-16 17-11M-11-7C-7-14 10-17 9-8Q6-1 1-3Q-6-6 1-10Q6-10 5-6M-19-5Q-18 8-9 10M20-5Q16 1 10 3M-7-21Q-4-18 3-18M-6 11Q-3 3 6 6"/>
  </g>`,
  ()=>`<path d="M34 76Q49 57 66 24Q72 15 89 11M53 47L31 26M46 59Q75 57 83 41"/>
  ${leaf(46,61,-11,.91)}${leaf(50,52,69,1.2)}${leaf(57,40,-18,1.05)}${leaf(66,26,75,.91)}
  <g transform="translate(82 26)">${around(5,i=>`<path transform="rotate(${i*72})" d="M0 0Q-16-20 0-19Q14-15 0 0Z" fill="#fffdf3" fill-opacity=".7"/>`)}<circle r="3.5" fill="${paint}"/></g>
  <path d="M51 45Q27 48 26 24Q48 22 51 45Z" fill="${paint}" fill-opacity=".2"/><path d="M51 45L27 25"/>`,
  ()=>`${leaf(54,27,-62,1.08)}${leaf(58,22,64,1.16)}<path d="M52 34L61 11"/>
  <path d="M54 28C88 20 87 73 52 73C17 73 16 22 54 28Z" fill="${paint}" fill-opacity=".42"/>
  <path d="M47 30Q55 36 62 29M30 43Q32 36 40 34M34 63L37 65M30 55L31 57"/>
  <g transform="translate(77,57)"><circle r="19.5" fill="#fff4dc"/><circle r="16.3" fill="${paint}" fill-opacity=".48"/>${around(9,i=>`<path transform="rotate(${40*i})" d="M0-2L-5-14Q-1-16 4-14Z" stroke-width=".84"/>`)}</g>`
 ];
 return `<svg viewBox="0 0 120 86" class="botanic" aria-hidden="true" stroke="${stroke}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" fill="none"><defs><radialGradient id="soft-${id}"><stop stop-color="${paint}" stop-opacity=".36"/><stop offset="1" stop-color="${paint}" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="60" cy="45" rx="58" ry="40" fill="url(#soft-${id})" stroke="none"/>${drawings[index]()}</svg>`;
};

  // Original botanical artwork & highlights are keyed to the fragrance, not to shelf order.
  const artIndex = {Marriott:0, Sheraton:1, 'Four Seasons':2, 'Shangri-La':3};
  const words = [
    ['หรู ผ่อนคลาย', 'Relaxing'], ['หวาน โรแมนติก', 'Romantic'],
    ['สะอาด โปร่งเบา', 'Clean & airy'], ['สดใส มีชีวิตชีวา', 'Energising']
  ];
  const layerNames = BLOOK_LAYERS[0].map((name,i)=>[name,BLOOK_LAYERS[1][i]]);
  const captions = {
    '50': ['20–30 ตร.ม.', '20–30 m²'], '250': ['40–50 ตร.ม.', '40–50 m²'],
    gift: ['2 × 50 มล.', '2 × 50 ml']
  };
  const extras = {
    '50': ['1 เดือน', '1 month'], '250': ['5 เดือน', '5 months'],
    gift: ['(คละกลิ่นได้)', '(Mix & match)']
  };
  // Two highlights per layer. The complete lists and original mood are read from studio.js.
  const pairs = [
    [[0,2],[0,2],[0,4]], [[0,4],[0,2],[0,2]],
    [[1,2],[1,3],[1,2]], [[0,3],[0,3],[0,2]]
  ];
  const symbols = {
    check: 'm4 12 5 5L20 6', out: 'M5 19 19 5M6 5h13v13'
  };
  const glyph = key => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+symbols[key]+'"/></svg>';
  const layer = i => '<div class="sp-layer">'+layerNames[i][lang]+'</div>';
  function fragranceFace(name, code, kind) {
    const art = artIndex[name];
    const caption = lang ? words[art][1] : words[art][0].replace(' ', '<span> ')+'</span>';
    const badge = name === 'Four Seasons' ? '<span class="'+kind+'-best">'+(lang ? 'Best seller' : 'กลิ่นขายดี')+'</span>' : '';
    const tick = kind === 'sp' ? '<i>'+glyph('check')+'</i>' : '<span class="car-tick">'+glyph('check')+'</span>';
    return '<span class="'+kind+'-code">'+code+'</span>'+badge+
      sprig(art,kind+'-scent-'+code)+'<strong>'+name+'</strong><small>'+caption+'</small>'+tick;
  }

  // Keep the original car buttons, their focus and their pack, URL and buying handlers.
  const carChoices = document.querySelectorAll('#car-experience .car-swatches [data-car-choice]');
  function paintCarChoices() {
    for (const button of carChoices) {
      const code = button.dataset.carChoice;
      const name = BLOOK_CAR[Number(code)-1]?.name;
      if (artIndex[name] === undefined) continue;
      button.dataset.botanic = artIndex[name];
      button.innerHTML = fragranceFace(name,code,'car');
    }
  }
  if (carChoices.length && typeof BLOOK_CAR !== 'undefined') {
    paintCarChoices();
    carChoices[0].parentElement.classList.add('car-botanicals');
    document.addEventListener('blook:lang',paintCarChoices);
  }
  const asTerms = terms => terms.map(note => '<span>'+note+'</span>').join('<b> · </b>');
  const summary = document.createElement('div');
  summary.className = 'sp-summary';
  summary.innerHTML = '<div class="sp-line"><strong aria-live="polite"></strong>'+
    '<button type="button" aria-haspopup="dialog" class="sp-notes"></button></div><div class="sp-trio"></div>';
  const title = document.createElement('div');
  title.className = 'sp-size-title';
  sizes.before(summary, title);
  profiles.setAttribute('role','group');
  sizes.setAttribute('role','group');
  const notesButton = summary.querySelector('.sp-notes');
  const trio = summary.querySelector('.sp-trio');

  // Keep the original buttons, focus, keyboard order, deep links and product handlers.
  function refresh() {
    question.textContent = lang ? 'How would you like your home to feel?' : 'อยากให้บ้านรู้สึกแบบไหน';
    profiles.setAttribute('aria-label',lang ? 'Choose a scent' : 'เลือกกลิ่น');
    for (const button of profiles.querySelectorAll('[data-note]')) {
      const i = Number(button.dataset.note);
      if (!button.classList.contains('sp-card')) {
        const name = blends[i][0], art = artIndex[name];
        button.className = 'sp-card sp-card-'+art;
        button.innerHTML = fragranceFace(name,String(i+1).padStart(2,'0'),'sp');
      }
      button.removeAttribute('aria-controls');
      button.removeAttribute('aria-expanded');
      button.setAttribute('aria-pressed',String(i === scent));
    }
    for (const button of sizes.querySelectorAll('[data-size]')) {
      const text = captions[button.dataset.size]?.[lang];
      if (!text) continue;
      // CSS adds the caption without changing the size text read by updateVariant().
      button.dataset.spCaption = text;
      button.dataset.spExtra = extras[button.dataset.size][lang];
      button.setAttribute('aria-label',[button.textContent,text,button.dataset.spExtra].join(', '));
    }
    title.textContent = lang ? 'Choose a size' : 'เลือกขนาด';
    if (summary.dataset.key === scent+'-'+lang) return;
    summary.dataset.key = scent+'-'+lang;
    summary.querySelector('strong').textContent = (lang ? 'Highlights of ' : 'กลิ่นเด่นของ ')+blends[scent][0];
    notesButton.innerHTML = (lang ? 'All notes' : 'ดูโน้ตทั้งหมด')+glyph('out');
    trio.innerHTML = blends[scent][lang ? 3 : 2].map((line,i) => {
      const list = line.split(' · ');
      const short = pairs[artIndex[blends[scent][0]]][i].map(k => list[k]).filter(Boolean);
      return '<div>'+layer(i)+'<p>'+asTerms((short.length ? short : list.slice(0,2))
        .map(note => note.replace(/^(น้ำมัน)| Oil$/g,'')))+'</p></div>';
    }).join('');
  }

  notesButton.addEventListener('click', () => {
    const profile = blends[scent];
    const full = profile[lang ? 3 : 2].map((line,i) =>
      '<div class="sp-row">'+layer(i)+'<p>'+asTerms(line.split(' · '))+'</p></div>').join('');
    openSheet('sp-detail',
      '<article><div class="sp-heading">'+sprig(artIndex[profile[0]],'sp-dialog')+
      '<div><div class="micro">Scent notes</div><h2 id="sheetTitle">'+profile[0]+'</h2></div></div>'+
      '<p class="sp-mood">'+profile[1][lang]+'</p>'+full+
      '<button type="button" class="solid sp-product"><span>'+label.textContent+
      '</span><svg aria-hidden="true"><use href="#arrow"/></svg></button></article>');
    document.querySelector('#sheet .sp-product').addEventListener('click', () => action.click(), {once:true});
  });

  refresh();
  section.classList.add('sp-ready');
  // The original updateVariant() always updates this label, also on language and URL changes.
  new MutationObserver(refresh).observe(label,{childList:true,characterData:true,subtree:true});
})();
