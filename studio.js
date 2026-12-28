const sampleMode=document.body.dataset.picker==='on';
const sourcePage=sampleMode?'<!doctype html>\n'+document.documentElement.outerHTML:'';
/* Lifestyle photography. The live site serves WebP, so these are the WebP
   renditions of the V7 stills -- never switch an src back to .jpg/.png. */
const photoSets=[
 [['life-25.webp','แสงเย็นบนเตียง','Argo pillows in warm evening light','49% 62%'],['life-20.webp','ห้องนอนแสงเช้า','Bright bedroom with contoured pillows','51% 83%'],['life-13.webp','แสงอาทิตย์ริมม่าน','Argo Pillow by golden curtains','48% 68%'],['life-17.webp','มุมอ่านหนังสือ','Argo Pillow by a bedside lamp','43% 75%']],
 [['life-07.webp','ขวดดำบนผ้าซาติน','Pocket Hotel on champagne fabric','50% 54%'],['pack50.webp','ขวดพร้อมกล่องและก้าน','Pocket Hotel with box and reeds','46% 55%'],['life-06.webp','โต๊ะข้างโซฟา','Diffuser next to the sofa','67% 60%'],['life-03.webp','ขวดในมือยามเย็น','Hand-held diffuser at sunset','50% 46%']],
 [['life-16.webp','หมอนข้างหน้าต่าง','Pillow beside a window','52% 55%'],['life-17.webp','หมอนกับโคมไฟ','Pillow and bedside lamp','52% 61%'],['life-14.webp','หมอนบนเตียงสีขาว','Pillow on fresh linen','48% 57%'],['life-26.webp','รายละเอียดชั้นหมอน','Layers of Argo pillows','49% 53%']]
];
const photoPath=file=>'media/'+file;
const pickFile=i=>photoPath(photoSets[i][picks[i]][0]);
const packageFile=()=>photoPath(picks[2]%2===0?'life-12.webp':'life-15.webp');
const codes=()=>['A','B','C'].map((c,i)=>c+(1+picks[i])).join(' · ');
const keyV='BLOOK-V7-photo-selection';
let picks=JSON.parse(document.body.dataset.choices);
if(sampleMode)try{
 const saved=JSON.parse(localStorage.getItem(keyV));
 if(Array.isArray(saved)&&saved.length===4&&saved.every((a,i)=>Number.isInteger(a)&&a>=0&&a<(i===3?2:photoSets[i].length)))picks=saved;
}catch{}
// Keep the collection crops independent of the detail galleries and image picker.
const galleryCover = {
 '250':['assets/diffuser_250/8.webp','ก้านหอมขวดสีชาในห้องนั่งเล่น','Reed diffuser in warm daylight'],
};
function collectionImage(it){
 const cover=!sampleMode && galleryCover[it.k];
 const alt=cover?cover[1+lang]:it.cap[lang];
 return `<img loading="lazy" alt="${(alt+' — '+(it.full.includes('BLOOK')?it.full:'BLOOK '+it.full)).replace(/"/g,'&quot;')}" src="${cover?cover[0]:asset(it.img)}">`;
}
function renderChosen(){
 const shot=document.querySelector('#argo .pillow-view'),welcome=photoSets[0][picks[0]];
 if(shot.getAttribute('src')!==pickFile(0)){
   const wrap=shot.parentElement;
   wrap.classList.remove('paired');
   const current=pickFile(0);
   const ready=()=>{if(shot.getAttribute('src')===current&&shot.naturalWidth)wrap.classList.add('paired')};
   shot.onload=ready;shot.onerror=()=>wrap.classList.remove('paired');shot.src=current;
   if(shot.complete)ready();
 }
 shot.style.objectPosition=welcome[3];shot.alt=lang?welcome[2]:'หมอน Argo · '+welcome[1];
 for(const [slot,k] of [[1,'50'],[2,'pillow']]){
  const pic=document.querySelector('#lineup [data-product="'+k+'"] .card-pic');
  if(!pic)continue;
  const img=pic.querySelector('img');
  if(img.getAttribute('src')!==pickFile(slot))img.src=pickFile(slot);
  /* alt: คำบรรยายภาพ + ชื่อสินค้า เพื่อให้ Google และ AI อ่านรูปออก (เพิ่ม 2026-12-27) */
  img.alt=photoSets[slot][picks[slot]][lang?2:1]+' — '+(k==='50'?'BLOOK Pocket Hotel Collection':'BLOOK Argo Pillow');
  img.style.objectPosition=photoSets[slot][picks[slot]][3];
  pic.classList.toggle('packshot',slot===1&&picks[1]===1);
  if(slot===2){
   pic.querySelector('.pkg-detail')?.remove();
   if(picks[3]){
    const inset=document.createElement('span'),box=document.createElement('img');
    box.alt=lang?'BLOOK packaging':'กล่องหมอน BLOOK';box.loading='lazy';box.src=packageFile();
    inset.className='pkg-detail';inset.append(box);pic.append(inset);
   }
  }
 }
}

const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const linkedSize = new URLSearchParams(location.search).get('size');
let lang=0,scent=0,size=['50','250','gift'].includes(linkedSize)?linkedSize:'50',expanded=true;
try{lang=Number(localStorage.getItem('blook-lang')==='en')}catch{}
const words={
 helpLine:['ปรึกษาเรื่องกลิ่น สี หรือการเลือกของขวัญกับทีม BLOOK','Ask our team about scents, colours and gifts.'],
 call:['โทรศัพท์','Call'],mail:['อีเมล','Email'],message:['แชต','Chat'],office:['ที่อยู่สำนักงานใหญ่','Head office'],
 officeText:['บริษัท บลู๊ค ลิฟวิ่ง จำกัด (สำนักงานใหญ่)\n3/134 ตำบลบางสมัคร อำเภอบางปะกง จังหวัดฉะเชิงเทรา 24180\nเลขประจำตัวผู้เสียภาษี 0245568003791','BLOOK Living Co., Ltd. (Head Office)\n3/134 Bang Samak, Bang Pakong, Chachoengsao 24180, Thailand\nTax ID 0245568003791'],
 reach:['ติดต่อเรา','Contact'],
 aromaLine:['ก้านหอม 4 กลิ่น ในสไตล์โรงแรมหรู','Four hotel-inspired fragrances for your home.'],
 aromaLink:['ค้นหากลิ่นที่ใช่','Find your scent'],
 pillowLine:['หมอน 5 ชั้น พร้อมพ็อกเก็ตสปริงที่รองรับศีรษะและต้นคออย่างอิสระ','Five layers with independent pocket springs to cradle your head and neck.'],
 pillowLink:['สำรวจหมอน Argo','Explore Argo Pillow'],
 sofaLine:['มุมอ่านหนังสือหรือมุมพักสายตา เลือกมุมโปรดให้โซฟา TOGO','Make room for slow afternoons with the TOGO sofa.'],
 sofaLink:['สำรวจโซฟา','Explore the sofa'],
 products:['สินค้า','Shop'],choose:['เลือกกลิ่น','Scent guide'],gifts:['ของขวัญ','Gifts'],shop:['สั่งซื้อ','Where to buy'],shortRv:['รีวิว','Reviews'],seeReviews:['ดูรีวิวทั้งหมด','All reviews'],buyCopy:['เลือกหน้าร้านที่สะดวก หรือปรึกษาเรื่องสินค้าได้ทาง LINE','Shop at your preferred store or ask us on LINE.'],catalogMenu:['แคตตาล็อก','Catalog'],catalog:['ดูแคตตาล็อก','Catalogue'],gallery:['ชมแกลเลอรี','Visit gallery'],pick:['แตะชื่อกลิ่นเพื่อดูโน้ตกลิ่น แล้วเลือกขนาดที่ต้องการ','Select a scent to discover its notes and sizes.'],sample:['แบบทดลอง · ลิงก์ร้านค้าเปิดเว็บไซต์จริง','Preview · Shop links open real websites'],collection:['สินค้าทั้งหมด','All products'],range:['ดูสินค้า','View product'],reviews:['รีวิวจากลูกค้า','Customer reviews'],about:['เกี่ยวกับเรา','About BLOOK'],journal:['บทความ','Journal'],contact:['ติดต่อทาง LINE','Contact on LINE'],order:['เลือกช่องทางสั่งซื้อ','Where to buy'],direct:['เปิดหน้าร้านเพื่อดูราคาและสินค้าที่มีจำหน่าย หรือสอบถามทีม BLOOK ทาง LINE','Visit a store to check current prices and availability, or ask BLOOK on LINE.'],find:['ค้นหาสินค้า','Search products'],placeholder:['ค้นหาชื่อสินค้า ขนาด หรือกลิ่น','Product, size or fragrance'],empty:['ไม่พบสินค้า ลองค้นหา “ก้านหอม” หรือ “50”','No matches. Try “diffuser” or “50”.'],movie:['วิดีโอสินค้า BLOOK','BLOOK product film'],sizes:['เลือกขนาด','Choose a size'],reeds:['ก้านหอม','Reed diffusers'],ask:['สอบถามทาง LINE','Chat on LINE'],pause:['หยุดวิดีโอ','Pause film'],play:['เล่นวิดีโอ','Play film'],
 reselect:['ลิงก์ด้านล่างเปิดหน้าร้านทั่วไป ไม่ได้ใส่สินค้าลงตะกร้าให้ กรุณาเลือกรุ่นและสีนี้อีกครั้งที่หน้าร้าน','The links below open the shop’s main page — nothing is added to a basket, so please choose this model and colour again there.'],
 original:['ดูต้นฉบับ','View original'],reviewFrom:['รีวิวจาก','Review from']
};
const txt=k=>words[k][lang],icon=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const links=[['gallery','gallery'],['journal','journal'],['reviews','reviews'],['about','about']];
const ext=(href,l,arrow=false)=>`<a href="${href}" target="_blank" rel="noopener noreferrer">${l}${arrow?icon('out'):''}</a>`;
const info=()=>links.map(([k,h])=>`<a href="${h}.html">${txt(k)}</a>`).join('')+`<a href="#contact">${txt('reach')}</a>`;
const asset=key=>key==='pocket'?pickFile(1):key==='argo-pack'?pickFile(2):'media/'+key+'.webp';
/* Product copy, names, sizes and feature claims are the live site's own --
   `card` is the short label the collection grid needs, `full` is the product
   name as the live site states it, and `feats` is its feature table verbatim. */
const items=[
 {k:'50',card:'Pocket Hotel',full:'Pocket Hotel Collection',img:'pocket',tag:'50 ML',
  eyebrow:'Reed Diffuser · 50 ML',
  cap:['ก้านหอม · 50 มล.','Reed diffuser · 50 ml'],
  sub:['4 กลิ่นโรงแรมหรู','4 Luxury Hotel Scents'],
  body:['สูตรระดับโรงแรมเดียวกัน ในขวดแมตต์แบล็คขนาดกะทัดรัด เหมาะสำหรับโต๊ะทำงาน ห้องนอน และพื้นที่ส่วนตัว สร้างสรรค์ความสงบไปทุกที่','Same hotel-grade formula in a compact matte black bottle. Perfect for desks, bedrooms, and personal spaces — bringing serenity wherever you go.'],
  feats:[['4 กลิ่น','4 Scents','คัดสรรระดับโรงแรม','Hotel-grade selection'],
         ['4–5 สัปดาห์','4–5 Weeks','กลิ่นหอมยาวนาน','Long-lasting fragrance'],
         ['20–30 ㎡','20–30 ㎡','ครอบคลุมพื้นที่','Coverage area'],
         ['พกพาสะดวก','Portable','เหมาะสำหรับเดินทาง/ทดลองใช้','Travel-friendly / Trial size']],
  other:'round'},
 {k:'gift',card:'The Gift Set',full:'The Gift Set',img:'giftbox',tag:'2 × 50 ML',
  eyebrow:'Gift Set · Premium',
  cap:['ชุดของขวัญ · 2 × 50 มล.','Gift set · 2 × 50 ml'],
  sub:['เซ็ทของขวัญน้ำหอมปรับอากาศ','Premium Fragrance Gift Set'],
  body:['2 ขวดขนาด 50 มล. ในแบบแมตต์แบล็คสุดเท่ เลือกกลิ่นได้ตามใจ นำเสนอในกล่องของขวัญแม่เหล็กสุดหรู พร้อมมอบความสงบเป็นของขวัญที่สมบูรณ์แบบ','Two 50ml matte black bottles. Mix and match your favorite scents, presented in a luxurious magnetic gift box — the perfect way to gift serenity.'],
  feats:[['2 ขวด','2 Bottles','50 มล. x 2','50ml x 2'],
         ['คละกลิ่นได้','Mix & Match','เลือกตามใจชอบ','Pick your favorites'],
         ['กล่องแม่เหล็ก','Magnetic Box','แพ็คเกจพรีเมียม','Premium packaging'],
         ['พร้อมมอบ','Gift-Ready','สำหรับเป็นของขวัญสุดพิเศษ','For a truly special gift']],
  other:'giftbox'},
 {k:'250',card:'Luxury Hotel',full:'Luxury Hotel Collection',img:'lavender',tag:'250 ML',
  eyebrow:'Reed Diffuser · 250 ML',
  cap:['ก้านหอม · 250 มล.','Reed diffuser · 250 ml'],
  sub:['ขวด Amber สุดเอกลักษณ์','Signature Amber Bottle'],
  body:['ก้านหอมปรับอากาศสไตล์อะโพเทคารี ระดับพรีเมียม ได้แรงบันดาลใจจากโรงแรมหรูชั้นนำระดับโลก กลิ่นหอมยาวนาน ไม่ระคายเคือง ดีไซน์สุดหรูเพื่อพื้นที่ที่ต้องการความสงบอีกระดับ','Premium apothecary-style reed diffuser inspired by world-class luxury hotels. Long-lasting, gentle fragrance with a refined design for spaces that demand serenity.'],
  feats:[['ไม่ระคายเคือง','Hypoallergenic','สูตรปลอดภัย ผ่านการรับรอง','Safe & certified formula'],
         ['4–5 เดือน','4–5 Months','กลิ่นหอมยาวนาน','Long-lasting fragrance'],
         ['40–50 ㎡','40–50 ㎡','ครอบคลุมพื้นที่ห้อง','Room coverage'],
         ['4 กลิ่น','4 Scents','คัดสรรระดับโรงแรม','Hotel-grade selection']],
  other:'shade'},
 {k:'pillow',card:'Argo Pillow',full:'BLOOK Argo Pillow',img:'argo-pack',tag:'BEDROOM',
  eyebrow:'Pillow · Ergonomic',
  cap:['หมอนรองรับศีรษะและคอ','Contoured pillow'],
  sub:['หมอนพ็อกเก็ตสปริง 5 ชั้น','Five-layer pocket spring pillow'],
  body:['โครงสร้าง 5 ชั้นมีใยรองรับที่ช่วยกระจายน้ำหนักและลดแรงกดทับ พ็อกเก็ตสปริงแต่ละตัวทำงานแยกกันและคืนรูปเร็วเมื่อเปลี่ยนท่านอน','Five layers support your head and neck. Comfort fiber spreads weight to ease pressure, while each pocket spring responds independently and rebounds quickly as you turn.'],
  feats:[['ปลอกถอดซักได้','Washable cover','ผ้านุ่ม ระบายอากาศดี ถอดซักได้','Soft, breathable and removable for washing'],
         ['พ็อกเก็ตสปริง','Pocket spring core','รองรับแยกอิสระ คืนรูปเร็ว','Independent support and quick recovery'],
         ['รับประกันโครงสร้าง','Structure Warranty','หมอน 1 ปี','1-year pillow warranty'],
         ['พร้อมกล่องพรีเมี่ยม','Premium Box','สำหรับมอบเป็นของขวัญเพื่อสุขภาพ','A wellness gift to remember']],
  other:'bed'},
 {k:'sofa',card:'TOGO Sofa',full:'TOGO SOFA',img:'lounge',tag:'FURNITURE',
  eyebrow:'Sofa · Premium',
  cap:['โซฟา · 4 สี','Lounge chair · 4 colours'],
  sub:['มีสีสันให้เลือกหลากหลาย','Available in Multiple Colors'],
  body:['TOGO มี 4 สีให้เลือกสำหรับมุมพักผ่อนของคุณ เราอัดม้วนโซฟาให้พอดีกับกล่องเดียว จึงขนส่งและย้ายเข้าห้องได้สะดวก เมื่อถึงที่หมาย ค่อยเปิดกล่อง นำโซฟาออกมาคลี่ แล้วปล่อยให้เบาะคืนรูป','TOGO comes in four colours for your favourite corner. Each sofa is compressed and rolled into a single box for easier transport. Once it’s in the room, open the box, unroll the sofa and let it regain its shape.'],
  feats:[['คุณภาพสูง','High Quality','ผ้าพรีเมียม / โครงสร้าง Pocket Spring','Premium fabric / Pocket Spring structure'],
         ['รับประกันโครงสร้าง','Structure Warranty','3 ปี','3 years'],
         ['ดีไซน์พรีเมียม','Premium Design','สไตล์หรูหรา','Luxurious style'],
         ['สะดวกสบายสูงสุด','Ultimate Comfort','ออกแบบตามหลักสรีระ','Ergonomically designed']],
  other:'sofa'}
];
const blends=['Marriott','Sheraton','Four Seasons','Shangri-La'].map(name=>{
 const {mood,thai,notes}=BLOOK_SCENTS[name];
 return [name,mood,thai,notes];
});
const panel=$('#sheet'),inner=$('#inside'),clip=$('#cut'),sub=$('#sub');
const stores=Array.from(document.querySelectorAll('#buy .where'),a=>[a.querySelector('span').textContent,a.href]);
function renderScentNote(value){
 if(lang)return value;
 return value.split(' · ').map((term,i,terms)=>
   '<span class="scent-term">'+term+(i<terms.length-1?' ·':'')+'</span>'
 ).join(' ');
}
function showScents(){
 $('#profiles').innerHTML=blends.map(([name,mood,thai,notes],i)=>`<div class="profile"><button class="pick" data-note="${i}" aria-expanded="${expanded&&i===scent}" aria-controls="notes${i}"><span>${name}</span><span>${mood[lang]}</span>${icon('plus')}</button><div class="layers" id="notes${i}" ${expanded&&i===scent?'':'hidden'}>${(lang ? notes : thai).map((v,j)=>`<div><b>${[['กลิ่นแรก','กลิ่นกลาง','กลิ่นฐาน'],['Top','Middle','Base']][lang][j]}</b><span>${renderScentNote(v)}</span></div>`).join('')}</div></div>`).join('');
 $('#sizes').setAttribute('aria-label',txt('sizes'));
 $('#sizes').innerHTML=['50','250','gift'].map(k=>`<button data-size="${k}" aria-pressed="${size===k}">${k==='gift'?['ชุดของขวัญ','Gift set'][lang]:k+[' มล.',' ml'][lang]}</button>`).join('');
 updateVariant();
}
function updateVariant(){
 const sizeText=$('[data-size="'+size+'"]').textContent;
 all('[data-size]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.size===size)));
 $('#selected span').textContent=[txt('range'),blends[scent][0],sizeText].join(' · ');
}
function translate(){
 document.documentElement.lang=lang?'en':'th';
 all('[data-t]').forEach(el=>el.textContent=txt(el.dataset.t));
 $('#language').setAttribute('aria-label',lang?'เปลี่ยนเป็นภาษาไทย':'Switch to English');
 $('#searchOpen').setAttribute('aria-label',txt('find'));
 $('#closeSheet').setAttribute('aria-label',lang?'Close':'ปิด');$('#menuToggle').setAttribute('aria-label',lang?'Menu':'เมนู');
 all('img[data-en]').forEach(img=>{img.dataset.th??=img.alt;img.alt=lang?img.dataset.en:img.dataset.th});
 $('.shop').setAttribute('aria-label',txt('order'));
 const nav=items.map(it=>`<button data-product="${it.k}">${it.card} ${icon('arrow')}</button>`).join('');
 sub.innerHTML=`<a class="sm" href="catalog.html">${txt('catalogMenu')}</a><a href="#collection">${txt('collection')}</a>${nav}<a href="car-fragrance.html">Car Fragrance ${icon('arrow')}</a>${info()}`;
 $('#footlinks').innerHTML=info();
 $('#lineup').innerHTML=items.map(it=>`<button class="card" data-product="${it.k}"><span class="card-pic">${collectionImage(it)}</span><span class="card-info"><strong>${it.card}</strong>${icon('plus')}</span><small>${it.cap[lang]}</small></button>`).join('');
 const giftRange = $('#lineup [data-product="250"]');
 giftRange.insertAdjacentHTML('afterend',`<button type="button" class="card car-tile" data-product="car"><span class="card-pic"><img loading="lazy" src="media/car-cover.jpg" alt="${lang?'Marriott bottle with raised white artwork and burgundy sleeve':'ขวด Marriott ลายเส้นสีขาวนูนคู่กับบรรจุภัณฑ์สีเบอร์กันดี'}"></span><span class="card-info"><strong>Car Fragrance</strong>${icon('plus')}</span><small>${lang?'Car fragrance · 8 ml':'น้ำหอมแขวนรถ · 8 มล.'}</small></button>`);
 renderChosen();refreshHero();showScents();labels();
 document.dispatchEvent(new CustomEvent('blook:lang',{detail:lang?'en':'th'}));
}
function menu(open){sub.hidden=!open;all('[aria-controls="sub"]').forEach(x=>x.setAttribute('aria-expanded',open))}
function openSheet(kind,body){
 menu(false);clip.pause();reel.pause();
 panel.className=kind;inner.innerHTML=body;
 if(!panel.open)panel.showModal();drive();
 inner.scrollTop=0;panel.scrollTop=0;$('#closeSheet').focus({preventScroll:true});
}
/* Product photography is read from the <template id="shots"> in index.html, so
   the owner still edits photo lists in the page itself, exactly as before.
   A <template> is inert: none of these files is fetched until a sheet opens. */
const shotsRoot=document.getElementById('shots')?.content||document;
const shotSet=name=>Array.from(
 shotsRoot.querySelectorAll('[data-set="'+name+'"] img'),
 img=>({src:img.getAttribute('src'),th:img.dataset.th||'',en:img.dataset.en||'',
        focus:img.dataset.focus||'50% 50%',zoom:Number(img.dataset.zoom||1),
        swatch:img.dataset.swatch||''}));
const frame=(src,th,en,focus='50% 50%')=>({src,th,en,focus,zoom:1,swatch:''});
const colours=shotSet('sofa');
const settings=colours.concat(shotSet('sofa-rooms'));
const views={'50':shotSet('50'),'250':shotSet('250'),gift:shotSet('gift'),pillow:shotSet('pillow')};
let currentSet=[],currentProduct='',orderLabel='',colourLabel='';
function frameLabel(f){return lang?(f.en||f.th):(f.th||f.en)}
function switchFrame(b){
 const i=+b.dataset.frame,f=currentSet[i],label=frameLabel(f);
 const img=$('#detailShot');
 img.alt=orderLabel+' · '+label;
 $('#frameCount').textContent=String(i+1).padStart(2,'0')+' / '+String(currentSet.length).padStart(2,'0');
 if(img.getAttribute('src')!==f.src)img.src=f.src;
 all('#sheet .views [data-frame]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
 if(currentProduct==='sofa'&&f.swatch){
  colourLabel=label;
  $('#colourLabel').textContent=(lang?'Colour · ':'สี · ')+label;
  $('#sheet [data-order]').dataset.order=orderLabel+' · '+label;
 }
 img.dataset.index=i;
}
// Keep the title in front of the gallery on phones and next to it on desktop.
const narrowProduct=matchMedia('(max-width:820px) and (min-height:501px), (max-width:569px)');
function positionSheetTitle(){
 const detail=inner.querySelector('.detail');
 if(!detail)return;
 const heading=detail.querySelector('#sheetTitle');
 if(narrowProduct.matches)detail.prepend(heading);
 else detail.querySelector('article .micro').after(heading);
}
narrowProduct.addEventListener('change',positionSheetTitle);
const carItem={
 full:'Car Fragrance',eyebrow:'Hotel Collection · 8 ml',
 sub:['น้ำหอมแขวนรถ 4 กลิ่น','Four scents for the road'],
 body:['ขวดแก้วใสพร้อมฝาไม้และลายเส้นสีขาวนูน เลือกกลิ่นโปรดได้จาก 01 Four Seasons, 02 Marriott, 03 Shangri-La และ 04 Sheraton','A clear glass bottle with a wooden cap and raised white artwork. Choose 01 Four Seasons, 02 Marriott, 03 Shangri-La or 04 Sheraton.'],
 feats:[['8 ml','8 ml','ปริมาตร','Volume'],['25 × 25 × 45 mm','25 × 25 × 45 mm','ขนาดรวมฝาไม้','With wooden cap']]
};
const carPhotos=[
 frame('media/car-cover.jpg','ขวดและบรรจุภัณฑ์ Marriott','Marriott bottle and packaging','50% 50%'),
 frame('media/car-hotel.jpg','ทั้ง 4 กลิ่น','All four scents','50% 50%'),
 frame('media/car-hero.jpg','บรรยากาศในรถ','Inside the car','50% 50%')
];
// A collection card always keeps the store button and links to its own options.
const productOptions={
 '50':    ['scents','เลือกกลิ่น · 50 มล.','Choose a scent · 50 ml'],
 gift:    ['scents','เลือกกลิ่นชุดของขวัญ','Choose a gift set scent'],
 '250':   ['scents','เลือกกลิ่น · 250 มล.','Choose a scent · 250 ml'],
 car:     ['car-experience','เลือกกลิ่นน้ำหอมรถ','Choose a car scent'],
 pillow:  ['pillow-experience','เลือกดูหมอน Argo','Explore Argo Pillow'],
 sofa:    ['sofa-experience','เลือกสีโซฟา','Choose a sofa colour']
};
function optionsUrl(k){
 const [id]=productOptions[k],url=new URL(location.href);
 for(const key of ['product','size','car','view','buy'])url.searchParams.delete(key);
 if(id==='scents')url.searchParams.set('size',k);
 if(k==='car'){
   const choice=document.querySelector('#car-experience [data-car-choice][aria-pressed=true]');
   if(choice)url.searchParams.set('car',choice.dataset.carChoice);
   const view=document.getElementById(id)?.dataset.view;
   if(view)url.searchParams.set('view',view);
 }
 url.hash=id;
 return url;
}
function productActions(k){
 const destination=productOptions[k];
 const more=k==='car'?['car-fragrance.html',lang?'Product details':'รายละเอียดสินค้า']:
   k==='pillow'||k==='sofa'?['catalog.html'+(k==='pillow'?'#argo-pillow':''),txt('catalog')]:null;
 const row=document.createElement('div');
 row.className='option-links';
 const jump=document.createElement('a');
 jump.href=optionsUrl(k).href;
 jump.className='under';
 jump.dataset.configure=k;
 jump.textContent=destination[lang+1];
 jump.insertAdjacentHTML('beforeend',icon('arrow'));
 row.append(jump);
 if(more){
   const other=document.createElement('a');
   other.href=more[0];
   other.textContent=more[1];
   other.insertAdjacentHTML('beforeend',icon('out'));
   row.append(other);
 }
 return row.outerHTML;
}
function goToOptions(k){
 const [id]=productOptions[k],target=document.getElementById(id);
 if(!target)return;
 if(id==='scents'){
   size=k;
   expanded=true;
   showScents();
 }else if(k==='sofa'){
   const idx=colours.findIndex(f=>frameLabel(f)===colourLabel);
   if(idx>=0)target.querySelector('[data-bk="chip"][data-n="'+idx+'"]')?.click();
 }else if(k==='pillow'){
   const src=document.getElementById('detailShot').getAttribute('src');
   const idx=src==='assets/Pillow/argo-comfort-717.webp'?0:src==='media/life-12.webp'?2:1;
   const choice=target.querySelector('[data-bk="pview"][data-n="'+idx+'"]');
   if(choice?.getAttribute('aria-pressed')==='false')choice.click();
 }
 const url=optionsUrl(k);
 panel.close();
 // Wait for native dialog focus restoration before moving down the page.
 requestAnimationFrame(()=>{
   if(panel.open)return;
   if(location.protocol!=='file:'&&url.href!==location.href)history.pushState(null,'',url);
   const title=target.querySelector('h2');
   title.tabIndex=-1;
   title.focus({preventScroll:true});
   // In a stacked layout the film can occupy an entire screen. Keep the
   // controls visible under the masthead, preserving the photo where it fits.
   const control=target.querySelector('#sizes,.car-swatches,.bk71-options,.bk71-chips');
   const top=target.getBoundingClientRect().top;
   const available=window.innerHeight-document.querySelector('header').offsetHeight;
   const belowFold=control && control.getBoundingClientRect().bottom-top>available-12;
   const stacked=matchMedia('(max-width:820px)').matches;
   const start=stacked && (belowFold || id==='scents') ? target.querySelector('.finder') : target;
   start.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});
 });
}
window.addEventListener('popstate',()=>{
 const val=new URLSearchParams(location.search).get('size');
 if(location.hash==='#scents'&&['50','250','gift'].includes(val)){
   size=val;
   showScents();
 }
});
function product(k,variant=false){
 const car=k==='car',it=car?carItem:items.find(x=>x.k===k),fragrance=['250','50','gift'].includes(k);
 const chosen=variant?' · '+blends[scent][0]:'',seat=k==='sofa';
 currentProduct=k;orderLabel=it.full+(fragrance?' · '+it.tag:'')+chosen;colourLabel='';
 currentSet=car?carPhotos:seat?settings:[frame(asset(it.other),'ภาพหลัก','Main view','50% 55%'),...views[k]];
 const choices=currentSet.map((f,i)=>{
  const label=frameLabel(f);
  return `<button type="button" data-frame="${i}" aria-pressed="false" aria-label="${label}" title="${label}">${f.swatch?`<i style="background:${f.swatch}"></i>`:`<img src="${f.src}" alt="" loading="lazy">`}</button>`;
 }).join('');
 const facts=it.feats.map(([ths,ens,thd,end])=>`<div><strong>${lang?ens:ths}</strong><span>${lang?end:thd}</span></div>`).join('');
 openSheet('details',`<div class="detail" data-picked="${variant?'yes':'no'}"><div class="product-media">
 <button type="button" class="photo" aria-label="${lang?'Enlarge image':'ขยายภาพสินค้า'}"><img id="detailShot" alt=""></button>
 <div class="frame-tools">
  <button type="button" data-step="-1" aria-label="${lang?'Previous image':'ภาพก่อนหน้า'}">${icon('arrow')}</button>
  <span id="frameCount" aria-live="polite"></span>
  <button type="button" data-step="1" aria-label="${lang?'Next image':'ภาพถัดไป'}">${icon('arrow')}</button>
  <button type="button" class="expand-image"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15.5 15.5 6 6M7.5 10h5M10 7.5v5"/></svg>${lang?'Enlarge':'ขยายภาพ'}</button>
 </div>
 ${seat?'<div id="colourLabel" aria-live="polite"></div>':''}
  <div role="group" aria-label="${seat?(lang?'Choose colour and view':'เลือกสีและภาพ'):(lang?'Product views':'ภาพสินค้า')}" class="views ${seat?'swatches':''}">${choices}</div>
</div><article>
 <span class="micro">${it.eyebrow}</span><h2 id="sheetTitle">${it.full}</h2><b>${it.sub[lang]}${chosen}</b>
 <p>${it.body[lang]}</p><div class="facts">${facts}</div>

 ${seat?`<small>${lang?'Room photos are illustrative. Please confirm the fabric shade before ordering.':'ภาพประกอบการจัดห้อง กรุณายืนยันสีผ้ากับร้านก่อนสั่งซื้อ'}</small>`:''}
 <button class="solid" data-order="${orderLabel}">${txt('shop')}${icon('arrow')}</button>
 ${productActions(k)}</article></div>`);
 positionSheetTitle();
 switchFrame($('#sheet .views [data-frame]'));
 const chooseFrame=step=>{
   const n=(Number($('#detailShot').dataset.index)+step+currentSet.length)%currentSet.length;
   switchFrame($('#sheet [data-frame="'+n+'"]'));
 };
 all('#sheet [data-step]').forEach(button=>button.onclick=()=>chooseFrame(Number(button.dataset.step)));
 const gallery=$('#sheet .product-media');
 gallery.onkeydown=e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
     e.preventDefault();chooseFrame(e.key==='ArrowRight'?1:-1);
     if(e.target.matches('[data-frame]'))gallery.querySelector('[aria-pressed=true]').focus({preventScroll:true});
   }
 };
 let startX,startY;
 const photo=$('#sheet .photo');
 photo.ontouchstart=e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY};
 photo.ontouchend=e=>{
   const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;
   if(Math.abs(dx)>40&&Math.abs(dx)>1.6*Math.abs(dy))chooseFrame(dx<0?1:-1);
 };
 $('#sheet .expand-image').onclick=photo.onclick=()=>window.bkZoom?.(currentSet,Number($('#detailShot').dataset.index)||0,orderLabel);
}

function order(name='',carChoice=null){
 /* Every link below opens a general storefront, not a pre-filled basket, so the
    buyer is told plainly that the size and colour must be chosen again there. */
 const notice=carChoice ? (lang?'Store links open the main storefront. Choose this fragrance again there, or ask us on LINE.':'ลิงก์ร้านค้าจะเปิดหน้าร้าน กรุณาเลือกกลิ่นนี้อีกครั้ง หรือสอบถามทาง LINE') : txt('reselect');
 const again=name?`<div class="reselect">${notice}</div>`:'';
 openSheet('channels',`<div class="channel"><div class="micro">BLOOK LIVING</div><h2 id="sheetTitle">Where to buy</h2>${name?'<b>'+name+'</b>':''}${again}${carChoice?'':'<p>'+txt('direct')+'</p>'}${stores.map(([n,url])=>ext(n==='LINE' && carChoice?carChoice.line:url,n==='LINE'?txt('ask'):n,true)).join('')}</div>`);
}
function search(){
 openSheet('search',`<div class="channel"><h2 id="sheetTitle">Search</h2><input id="query" type="search" autocomplete="off" aria-label="${txt('find')}" placeholder="${txt('placeholder')}"><div id="matches" aria-live="polite"></div></div>`);
 const q=$('#query');
 q.oninput=()=>{
  const term=q.value.trim().toLowerCase();
  const match=items.filter(it=>[it.k,it.card,it.full,it.tag,it.eyebrow,...it.cap,...it.sub,...it.body,
    it.feats.flat().join(' '),
    ['250','50','gift'].includes(it.k)?blends.flat(2).join(' ')+' แมริออต แมริออท เชอราตัน โฟร์ซีซัน โฟร์ซีซั่น แชงกรีล่า แชงกรีลา shangri la shangrila น้ำหอม ก้านหอม ดิฟฟิวเซอร์':'',
    it.k==='pillow'?'หมอน หมอนสุขภาพ argo pillow':'',
    it.k==='sofa'?'โซฟา togo เก้าอี้ sofa น้ำตาล ส้ม ขาว เหลือง brown orange white yellow':''
   ].join(' ').toLowerCase().includes(term));
  const carTerms='car fragrance น้ำหอมรถยนต์ น้ำหอมแขวนรถ น้ำหอมในรถ น้ำหอมติดรถ หอมปรับอากาศในรถ 8 ml 8ml 8 มล. hotel collection four seasons marriott sheraton shangri-la shangri la shangrila แมริออท แมริออต เชอราตัน โฟร์ซีซัน โฟร์ซีซั่น แชงกรีล่า แชงกรีลา';
  const carMatch=carTerms.includes(term)?`<button type="button" class="result" data-car-result><img src="media/car-cover.jpg" alt=""><span>Car Fragrance · ${lang?'8 ml':'น้ำหอมแขวนรถ 8 มล.'}</span>${icon('arrow')}</button>`:'';
  $('#matches').innerHTML=carMatch+match.map(it=>`<button class="result" data-product="${it.k}"><img src="${asset(it.img)}" alt="${(it.cap[lang]+' — '+(it.full.includes('BLOOK')?it.full:'BLOOK '+it.full)).replace(/"/g,'&quot;')}"><span>${it.card} · ${it.cap[lang]}</span>${icon('arrow')}</button>`).join('')||'<p>'+txt('empty')+'</p>';
 };q.oninput();q.focus();
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let inView=false;
function drive(){document.documentElement.classList.toggle("still",!allowed()||document.hidden||panel.open);refreshHero();if(inView&&!panel.open&&!document.hidden&&allowed())clip.play().catch(()=>{});else clip.pause()}

new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;drive()},{threshold:.24}).observe(clip);
document.addEventListener('visibilitychange',drive);
reduce.addEventListener('change',drive);

panel.onclose=()=>{if(panel.open)return;inner.querySelector('video')?.pause();inner.replaceChildren();drive()};
$('#closeSheet').onclick=()=>panel.close();
panel.addEventListener('click',e=>{if(e.target===panel)panel.close()});
$('#language').onclick=()=>{lang=1-lang;try{localStorage.setItem('blook-lang',lang?'en':'th')}catch{}translate()};

$('#go').onclick=()=>{
 $('#scents').scrollIntoView({behavior:reduce.matches?'instant':'smooth'});
};
$('#selected').onclick=()=>product(size,true);
$('#searchOpen').onclick=search;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sub.hidden){menu(false);($('#menuToggle').offsetWidth?$('#menuToggle'):$('#productsToggle')).focus()}});
document.addEventListener('click',e=>{
 const t=e.target.closest('button,a');
 if(t?.getAttribute('aria-controls')==='sub'){menu(sub.hidden);return}
 if(!sub.hidden)menu(false);
 if(!t)return;
 const d=t.dataset;
 if(d.frame!==undefined){
   switchFrame(t);
   const img=$('#detailShot').getBoundingClientRect(),view=inner.getBoundingClientRect();
   if(img.top<view.top-2||img.bottom>view.bottom+2)inner.scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'});
   return;
 }

 if('carResult' in d){
   panel.close();
   location.assign('car-fragrance.html');
   return;
 }
 if('product'in d)product(d.product);
 if('order'in d)order(d.order);

 if('size'in d){size=d.size;updateVariant()}
 if('note'in d){
  const next=Number(d.note);expanded=next!==scent||!expanded;scent=next;
  all('[data-note]').forEach((button,i)=>{
   const open=expanded&&i===scent;
   button.setAttribute('aria-expanded',String(open));$('#notes'+i).hidden=!open;
  });
  updateVariant();
 }
 if('configure' in d && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey){
   e.preventDefault();
   goToOptions(d.configure);
 }
});
const reel=$('#heroFilm'),vertical=matchMedia('(max-aspect-ratio: 9/8)');
const heroPanel=$('#stage');
let onscreen=true,mode=null;
reel.autoplay=false;reel.muted=true;
function allowed(){return !document.documentElement.classList.contains("looking")&& !reduce.matches&&!navigator.connection?.saveData}
/* The hero film. Most BLOOK customers arrive from a TikTok LIVE on a phone over
   mobile data, so it is never requested when the browser reports Data Saver or
   a 2G/3G connection -- the poster still is shown instead.
   body[data-film] decides who else gets it:
     all     (default) every screen, as in the V7 prototype
     desktop only windows 900px and wider -- the lightest option for phones
     off     nobody; the poster still is always used                       */
const bigScreen=matchMedia('(min-width: 900px)');
const filmMode=document.body.dataset.film||'all';
function filmAllowed(){
 if(filmMode==='off')return false;
 const c=navigator.connection;
 if(c&&(c.saveData||/(^|-)2g$|^3g$/.test(c.effectiveType||'')))return false;
 return filmMode==='desktop'?bigScreen.matches:true;
}
function dropFilm(){
 reel.pause();reel.classList.remove('ready');mode=null;
 if(reel.getAttribute('src')){reel.removeAttribute('src');reel.load()}
}
function refreshHero(){
 $('.down').setAttribute('aria-label',lang?'Explore car fragrances':'เลื่อนดูน้ำหอมแขวนรถ');
 if(!filmAllowed()){dropFilm();return}

 if(!allowed()||document.hidden||!onscreen||panel.open){reel.pause();return}
 if(mode!==vertical.matches){
  mode=vertical.matches;reel.classList.remove('ready');
  reel.src=mode?'media/portrait.mp4':'media/nocturne.mp4';
 }
 if(reel.paused)reel.play().catch(e=>{if(e.name!=='AbortError'){reel.classList.remove('ready');}});
}
bigScreen.addEventListener('change',refreshHero);
navigator.connection?.addEventListener?.('change',refreshHero);
reel.onplaying=()=>reel.classList.add('ready');
reel.onerror=()=>reel.classList.remove('ready');
vertical.addEventListener('change',refreshHero);
new IntersectionObserver(entries=>{onscreen=entries[0].isIntersecting;refreshHero()}).observe(heroPanel);
drive();
const scenes=new IntersectionObserver(entries=>{for(const entry of entries){
 entry.target.classList.toggle('in-frame',entry.isIntersecting);
 if(entry.isIntersecting)entry.target.classList.add('seen');
}});
all('.feature').forEach(el=>scenes.observe(el));
addEventListener('pageshow',()=>{try{const v=Number(localStorage.getItem('blook-lang')==='en');if(lang!==v){lang=v;translate()}}catch{}drive()});
function showStory(index){
 const card=all('.story')[index];
 const img=card.querySelector('img');
 const quote=card.querySelector(lang?'.en-quote':'.th-quote')||card.querySelector('q');
 const where=card.dataset.source?' · '+card.dataset.source:'';
 openSheet('original',`<div class="viewer"><h2 id="sheetTitle">${card.querySelector('.product-name').textContent} · ${card.querySelector('time').textContent}${where}</h2><img src="${img.getAttribute('src')}" alt="${quote?quote.textContent:''}"></div>`);
}
function labels(){
 $('#voices h2').innerHTML=lang?'Customer <em>reviews</em>':'รีวิวจาก<em>ลูกค้าจริง</em>';
 all('.story').forEach((el,i)=>{
  el.querySelector('.score').setAttribute('aria-label',lang?'5 out of 5 stars':'5 ดาว');
  el.querySelector('.en-quote').hidden=!lang;el.querySelector('.th-quote').hidden=!!lang;
  el.querySelector('.zoom').textContent=txt('original');
  el.setAttribute('aria-label',[txt('reviewFrom'),el.dataset.source||'',
   el.querySelector('.product-name').textContent].filter(Boolean).join(' · '));
 });
}
all('.story').forEach((btn,i)=>btn.onclick=()=>showStory(i));
document.querySelector('.shop').onclick=()=>{menu(false);$('#buy').scrollIntoView({behavior:reduce.matches?'instant':'smooth'})};
translate();

const linkedProduct = new URLSearchParams(location.search).get('product');
if(linkedProduct==='car'||items.some(it=>it.k===linkedProduct)) {
  window.addEventListener('load',()=>product(linkedProduct), {once:true});
}
