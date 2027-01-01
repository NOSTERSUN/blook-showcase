/* The picker and automatic theme share a single Bangkok calendar. */
(()=>{
 'use strict';
  // The date is always evaluated in Thailand, independently of the visitor's zone.
  const bangkokClock = new Intl.DateTimeFormat('en-GB', {
    timeZone:'Asia/Bangkok',calendar:'gregory',numberingSystem:'latn',hourCycle:'h23',
    year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'
  });
  // Month/day in Bangkok. HKO conversion tables and Goosiam Thai lunar calendar.
  // These are civil festival dates, not the time of the astronomical full moon.
  // https://www.hko.gov.hk/en/gts/time/conversion.htm
  // https://www.goosiam.com/th/festivals/loy-krathong
  const lunarDates = {
    // year: [Chinese New Year, Loy Krathong]
    2025:[129,1105], 2026:[217,1124], 2027:[206,1113], 2028:[126,1101],
    2029:[213,1120], 2030:[203,1109], 2031:[123,1128], 2032:[211,1117],
    2033:[131,1106], 2034:[219,1125], 2035:[208,1115], 2036:[128,1103]
  };
  const futureCny=new Map();
  function chineseNewYear(year){
    if(futureCny.has(year))return futureCny.get(year);
    let result;
    try{
      const fmt=new Intl.DateTimeFormat('en-u-ca-chinese-nu-latn',{timeZone:'Asia/Shanghai',month:'numeric',day:'numeric'});
      if(fmt.resolvedOptions().calendar==='chinese'){
        for(let i=20;i<=52;i++){
          const day=new Date(Date.UTC(year,0,i,4));
          const parts=fmt.formatToParts(day);
          if(['day','month'].every(k=>Number(parts.find(p=>p.type===k)?.value)===1)){
            result=100*(day.getUTCMonth()+1)+day.getUTCDate();break;
          }
        }
      }
    }catch{/* No guesses on a browser without Chinese lunar dates. */}
    futureCny.set(year,result);
    return result;
  }
  function nearbyFestival(p){
    const md=p.month*100+p.day;
    if(md<117||md>224&&md<1028||md>1204)return 'normal';
    const [cny,loy]=lunarDates[p.year]||[md<300?chineseNewYear(p.year):null,null];
    const today=Date.UTC(p.year,p.month-1,p.day);
    const dates=md<300?[[214,'valentine'],[cny,'cny']]:[[1031,'halloween'],[loy,'loykrathong']];
    let dist=4, first=Infinity, choice='normal';
    for(const [when,name] of dates){
      if(!when)continue;
      const event=Date.UTC(p.year,Math.floor(when/100)-1,when%100);
      const d=Math.abs(today-event)/86400000;
      if(d<=3 && (d<dist||d===dist&&event<first)){dist=d;first=event;choice=name}
    }
    return choice;
  }
  function seasonAt(now){
    const p = {};
    for (const {type,value} of bangkokClock.formatToParts(now)) if(type!=='literal')p[type]=Number(value);
    const md=p.month*100+p.day;
    let theme='normal';
    if(md>=409 && md<=418)theme='songkran';
    else if(md>=1222 && md<=1228)theme='christmas';
    else if(md>=1229 || md<=103)theme='newyear';
    else theme=nearbyFestival(p);
    const year=p.year+Number(theme==='newyear' && p.month===12);
    const delay=(86400-p.hour*3600-p.minute*60-p.second)*1000-now.getMilliseconds();
    return {theme,year,delay};
  }



  function menu(now,en){
    const {year}=seasonAt(now);
    const [cny,loy]=lunarDates[year]||[chineseNewYear(year),null];
    const months=(en?'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec':
      'ม.ค. ก.พ. มี.ค. เม.ย. พ.ค. มิ.ย. ก.ค. ส.ค. ก.ย. ต.ค. พ.ย. ธ.ค.').split(' ');
    const events=[
      ['newyear',101],['cny',cny],['valentine',214],['songkran',412,15],
      ['halloween',1031],['loykrathong',loy],['christmas',1225]
    ];
    const approximate=([key,md])=>md||(key==='cny'?201:1115);
    return events.sort((a,b)=>approximate(a)-approximate(b)).map(([key,md,end])=>{
      if(!md)return [key,en?'Lunar date':'ตามจันทรคติ'];
      return [key,String(md%100)+(end?'–'+end:'')+' '+months[Math.floor(md/100)-1]];
    });
  }
  window.BlookCalendar=Object.freeze({menu,seasonAt});
})();
