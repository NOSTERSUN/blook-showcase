// BLOOK fragrance notes by name. Sample numbers are independent of the retail order.
const BLOOK_SCENTS = {
  "Four Seasons": {
    "sample": "25/0246-1",
    "mood": [
      "สะอาด โล่ง ๆ โปร่ง ๆ หรู",
      "Clean, airy and refined."
    ],
    "notes": [
      "Citrus · Bergamot · Lemon",
      "Floral (Jasmine, Rose) · Green · Herbal · Watery",
      "Woody · Sandalwood · Amber · Musk"
    ],
    "thai": [
      "ซิตรัส · เบอร์กามอต · เลมอน",
      "ดอกไม้ (มะลิ กุหลาบ) · ใบไม้เขียว · สมุนไพร · กลิ่นไอน้ำ",
      "ไม้หอม · ไม้จันทน์ · แอมเบอร์ · มัสก์"
    ]
  },
  "Marriott": {
    "sample": "25/0246-4",
    "mood": [
      "หอมหรู อโรม่า กลิ่นผ่อนคลาย",
      "A luxurious, relaxing aroma."
    ],
    "notes": [
      "Bergamot · Lime · Mandarin · Citrus · Soft Powdery",
      "Lavender Oil · Geranium Oil · Jasmine · Lily of the Valley · Ylang Ylang · Neroli · Basil · Sage · Iris",
      "Cedarwood · Wood · Musk · Amber · Vanilla"
    ],
    "thai": [
      "เบอร์กามอต · มะนาว · แมนดาริน · ซิตรัส · แป้งบางเบา",
      "น้ำมันลาเวนเดอร์ · น้ำมันเจอเรเนียม · มะลิ · ลิลลี่ออฟเดอะวัลเลย์ · กระดังงา · เนโรลี · โหระพา · เสจ · ไอริส",
      "ไม้ซีดาร์ · ไม้หอม · มัสก์ · แอมเบอร์ · วานิลลา"
    ]
  },
  "Shangri-La": {
    "sample": "25/0246-3",
    "mood": [
      "ความสดใส มีชีวิตชีวา กระปรี้กระเปร่า ออกแนวผลไม้ ๆ",
      "Bright and lively with an energising fruity note."
    ],
    "notes": [
      "Tangerine · Bergamot · Orange · Blackcurrant · Cantaloupe",
      "Peony · Jasmine · Rose · Orange Flower · Lily of the Valley · Light Marine Steam",
      "Musk · Oakmoss · Patchouli"
    ],
    "thai": [
      "แทนเจอรีน · เบอร์กามอต · ส้ม · แบล็กเคอร์แรนต์ · แคนตาลูป",
      "พีโอนี · มะลิ · กุหลาบ · ดอกส้ม · ลิลลี่ออฟเดอะวัลเลย์ · ไอทะเลบางเบา",
      "มัสก์ · โอ๊กมอส · แพตชูลี"
    ]
  },
  "Sheraton": {
    "sample": "25/0246-2",
    "mood": [
      "หวานหรูละมุน โรแมนติก สไตล์ดอกไม้ แต่ไม่ได้หวานเลี่ยน",
      "Soft, romantic florals with a delicate sweetness."
    ],
    "notes": [
      "Bergamot · Lime · Mandarin · Orange · Blackcurrant · Tangerine",
      "Rose · Jasmine · Peony · Lily of the Valley · Orange Flower · Neroli · Green & Herbal (Basil, Sage, Iris)",
      "Musk · Wood · Amber · Oakmoss · Patchouli"
    ],
    "thai": [
      "เบอร์กามอต · มะนาว · แมนดาริน · ส้ม · แบล็กเคอร์แรนต์ · แทนเจอรีน",
      "กุหลาบ · มะลิ · พีโอนี · ลิลลี่ออฟเดอะวัลเลย์ · ดอกส้ม · เนโรลี · ใบไม้เขียวและสมุนไพร (โหระพา เสจ ไอริส)",
      "มัสก์ · ไม้หอม · แอมเบอร์ · โอ๊กมอส · แพตชูลี"
    ]
  }
};

// Retail numbering is the order on the packaging, shared by home and car fragrances. Keep lab samples unchanged.
const BLOOK_CAR=[
 {name:'Four Seasons',shade:'#f4ecdf',accent:'#694426',swatch:'#d9b787'},
 {name:'Marriott',shade:'#f4e7e4',accent:'#702533',swatch:'#732a35'},
 {name:'Shangri-La',shade:'#eaecdf',accent:'#414927',swatch:'#4c5032'},
 {name:'Sheraton',shade:'#e6ebef',accent:'#1c324c',swatch:'#1b2a42'}
];
const BLOOK_SCENT_ORDER = Object.freeze(BLOOK_CAR.map(entry=>entry.name));
const BLOOK_LAYERS = [['ท็อป','มิดเดิล','เบส'],['Top','Middle','Base']];
function carIndex(code){
 return Math.max(0,BLOOK_CAR.findIndex((_,i)=>String(i+1).padStart(2,'0')===code));
}
function carSelection(index,packed,en){
 const {name}=BLOOK_CAR[index],code=String(index+1).padStart(2,'0');
 const id='BLOOK Car Fragrance '+code+' '+name+' 8 ml';
 const message=en?'Hello, could you share the price and availability of '+id+'?':'สนใจ '+id+' ขอทราบราคาและช่องทางสั่งซื้อ';
 return {id,code,query:'car='+code+'&view='+(packed?'pack':'bottle'),
   line:'https://line.me/R/oaMessage/%40blookliving/?'+encodeURIComponent(message)};
}
