/* BLOOK Living — TOGO, an original continuous-line gesture, drawn at display resolution.
   The transparent layer never paints over the source photos. 1448 x 1086 photo coordinates. */
(() => {
 'use strict';
 const min=Math.min, max=Math.max, clamp=v=>max(0,min(1,v)), lerp=(a,b,t)=>a+(b-a)*t;
 const sin=Math.sin,cos=Math.cos,pi=Math.PI,abs=Math.abs;
 const plus=([x,y],[u,v])=>[x+u,y+v], minus=([x,y],[u,v])=>[x-u,y-v];
 const mul=([x,y],k)=>[x*k,y*k], blend=(a,b,s)=>plus(a,mul(minus(b,a),s));
 const length=v=>Math.hypot(...v), unit=v=>mul(v,1/(length(v)||1));
 const rotate=([x,y],angle)=>[x*cos(angle)-y*sin(angle),x*sin(angle)+y*cos(angle)];
 const normal=([x,y])=>[-y,x];
 const polar=(r,angle)=>[sin(angle)*r,cos(angle)*r];
 const ramp=(t,a,b)=>{const s=clamp((t-a)/(b-a));return s*s*(3-2*s)};
 // Finite tangents keep the feet fixed during support and soften changes in direction.
 function spline(t,points){
   if(t<=points[0][0])return points[0].slice(1);
   const end=points.length-1;
   if(t>=points[end][0])return points[end].slice(1);
   const i=points.findIndex(k=>k[0]>t)-1, a=points[i],b=points[i+1], prev=points[max(0,i-1)],next=points[min(end,i+2)];
   const dt=b[0]-a[0], v=(t-a[0])/dt, f=v*v*(3-2*v);
   return a.slice(1).map((value,k)=>{
     const j=k+1;
     const m=(value-prev[j])*(b[j]-value)<=0?0:(b[j]-prev[j])/(b[0]-prev[0]);
     const n=(b[j]-value)*(next[j]-b[j])<=0?0:(next[j]-value)/(next[0]-a[0]);
     return lerp(value,b[j],f)+dt*v*(1-v)*((1-v)*m-v*n);
   });
 }
 // Project a two-bone chain, retaining the same bend direction at full extension.
 function joint(a,b,first,last,side){
   const d=minus(b,a),l=length(d)||1,k=max(0,min(l,(l*l+first*first-last*last)/(2*l)));
   const arc=Math.sqrt(max(0,first*first-k*k));
   return plus(plus(a,mul(d,k/l)),mul(normal(d),side*arc/l));
 }
 // The back hairline, rather than the base of the neck, meets the seam.
 // Sampled at x = 945..950 in the four 1448 × 1086 product cutouts.
 const crest={brown:267,orange:266,white:266,yellow:266};
 // One uniform scale from the first step through the final breathing pose.
 const ratio=.74, originX=88, floorY=891, originY=floorY-948*ratio;
 function posture(t,tone){
   const q=min(4.8,(t-.28)/.70), s=t-3.52;
   const turn=ramp(q,3.02,4.76), seat=ramp(s,.22,1.69);
   const breath=sin((s-2.65)*1.88)*ramp(s,2.55,3.28);
   const rest=ramp(t,5.22,6.06);
   const [x]=spline(q,[[-1,1940],[0,1600],[1,1260],[2,920],[3,580],[4,352],[4.8,316]]);
   const [xx,y,lean,tilt]=spline(s,[
     [-.14,316,225,-.036,-.055],[.13,318,229,-.09,-.105],[.48,326,278,-.30,-.21],
     [.88,394,391,-.474,-.238],[1.32,515,506,-.32,-.13],[1.57,556,540,-.105,-.033],
     [1.87,577,527,.121,.079],[2.49,609,532,.556,.221],[2.84,611,528,.541,.19],[3.45,611,529,.549,.204]
   ]);
   const approach=ramp(q,1.8,4.25);
   const offset=98*approach+10*seat;
   const hip=[x+xx-316+offset,y+(12.3*cos(q*2*pi)+14)*(1-turn)-40*seat-25*(1-ramp(s,-.1,.8))];
   const gait=cos(q*pi)*(1-turn), bob=sin(q*2*pi)*(1-turn);
   const angle=lean+.017*bob+.005*breath;
   const head=tilt-.017*bob+.011*breath;
   const chest=(u,v)=>plus(hip,rotate([u,v],angle));
   const neck=chest(-4,-389);
   // In a three-quarter view the two clavicles recede into the picture.
   // Pitch moves the shoulder girdle as a unit, not one shoulder up the neck.
   const relax=ramp(t,4.98,5.99);
   const line=chest(0,-332-2*breath);
   const shoulderAt=side=>blend(
     plus(line,[side*(29+turn*42-14*gait),side*(5+turn*3)]),
     plus(neck,[side>0?46:-96,(side>0?103:88)-1.2*breath]),relax);
   const crown=plus(neck,rotate([-13,-86],head));
   const hairline=plus(crown,rotate([41,25],head));
   const nape=[hairline,plus(neck,[28,-23]),plus(neck,[25,-1]),plus(neck,[37,15])];
   // Keep the head on the seam during the rebound. Ankles stay in world space.
   const shift=[originX+150*seat,lerp(originY,crest[tone]-ratio*hairline[1],rest)];
   function leg(near){
     const side=near?1:-1;
     const h=plus(hip,[side*(9+turn*34+10*gait),side*(6+turn*9)]);
     const steps=near?[1770,1090,533,465]:[2110,1430,770,313];
     const tick=q+(near?1:2);
     const n=max(0,min(2,Math.floor(tick/2)));
     const phase=tick-2*n, p=ramp(phase,1,2);
     const finalStep=near?ramp(q,4.36,4.79):ramp(q,3.81,4.1);
     const [roll,rise]=spline(phase,[
       [0,.16,0],[.2,0,0],[.76,0,0],[1,-.30,0],[1.29,-.75,36],[1.55,-.48,49],[1.83,.072,24],[2,.16,0]
     ]);
     const twist=roll*(1-finalStep);
     const floor=948+side*(9+turn*17)-turn*(near?0:4);
     const heel=twist<0?126*sin(twist):-27*sin(twist);
     // The heels use floor coordinates. Compensate for the pelvis moving back
     // so neither foot follows it across the floor when the seat takes weight.
     const ax=lerp(lerp(steps[n],steps[n+1],p),steps[3],turn**3)+max(0,1-cos(twist))*-120;
     const a=[ax-(shift[0]-originX)/ratio,floor-43+heel-rise*(1-finalStep)-(shift[1]-originY)/ratio];
     const thigh=352+turn*10, shin=379+turn*10;
     const k=joint(h,a,thigh,shin,1);
     return {h,k,a,roll:twist,side,turn};
   }
   function arm(near){
     const side=near?1:-1;
     const shoulder=shoulderAt(side);
     // Shoulder and elbow angles evolve together for balance. Both arms keep
     // their lengths even when the torso tilts forward during the squat.
     const [a,b]=spline(s,[
       [-.18,.06,-.20],[.15,.015,-.27],[.53,-.10,-.66],
       [.88,-.29,-1.13],[1.21,-.385,-1.37],[1.59,-.54,-1.395],
       [1.92,-.56,-1.34],[2.48,-.76,-1.35]
     ]);
     const support=ramp(s,.1,.9)*(1-ramp(s,1.9,2.45));
     const swing=-.435*gait*side-.05*bob;
     const upper=a+swing+side*.125*support;
     const lower=b+swing-.105*side*gait+side*.045*support;
     const elbow=plus(shoulder,polar(211+10*turn,upper));
     const wrist=plus(elbow,polar(178+14*turn,lower));
     // Palms come to rest as the body settles. The far thigh projects higher.
     const place=ramp(t,4.97,5.98);
     const anchoredWrist=plus(hip,near?[-154,-41]:[-269,-71]);
     const anchoredElbow=plus(hip,near?[42,-80]:[-74,-115]);
     return {shoulder,elbow:blend(elbow,anchoredElbow,place),
       wrist:blend(wrist,anchoredWrist,place),
       hand:lerp(-lower*.86,near?1.39:1.32,place)};
   }
   return {hip,angle,head,turn,seat,breath,arm,leg,gait,neck,shift,crown,nape,relax};
 }
 // A single gold stroke with clear interiors. The foremost contour
 // erases the line behind it. No highlight outlines or fabric hatching.
 function draw(ctx,pose,scale,tone){
   const {hip,angle,head,arm,leg,shift}=pose;
   ctx.save();
   ctx.translate(...shift);
   ctx.scale(ratio,ratio);
   const path=s=>new Path2D(s);
   // The centre of the line crosses the cushion. Adapt its value to the cloth,
   // preserving one stroke, with a darker gold against the surrounding pale set.
   const ink='#965b0d';
   const size=Math.max(4.9,1.58/(scale*ratio));
   ctx.lineCap='round';ctx.lineJoin='round';
   function stroke(p,weight=1){
     ctx.strokeStyle=ink;ctx.lineWidth=weight*size;
     ctx.stroke(typeof p==='string'?path(p):p);
   }
   function shape(p,weight=1){
     if(typeof p==='string')p=path(p);
     ctx.globalCompositeOperation='destination-out';ctx.fillStyle='#000';ctx.fill(p);
     ctx.globalCompositeOperation='source-over';
     if(weight)stroke(p,weight);
   }
   function local(origin,r,fn){
     ctx.save();ctx.translate(...origin);ctx.rotate(r);fn();ctx.restore();
   }
   const {neck,crown,relax,seat,turn}=pose;
   const frontLeg=leg(true),farLeg=leg(false),nearArm=arm(true);
   const body=(x,y)=>plus(hip,rotate([x,y],angle));
   const upper=(x,y,dx,dy)=>blend(body(x,y),plus(neck,[dx,dy]),relax);
   const front=plus(crown,rotate([-21,54],head));
   const [back,nape1,nape2,nape3]=pose.nape;
   const joined=ramp(seat,.44,1);
   const shoulderJoin=ramp(seat,.19,.56);
   // When the feet plant, the front contour runs from the neck to the
   // leading knee. The trailing leg stops short of that contour.
   // Switch the leading thigh during its overlap with the other leg.
   const facing=ramp(turn,.006,.043);
   const opening=ramp(seat,.20,.96);
   const collar=upper(-50,-360,-46,32);
   const leanIn=ramp(seat,.02,.28);
   const elbowTip=({shoulder:s,elbow:e,wrist:w})=>{
     const outward=normal(unit(plus(unit(minus(e,s)),unit(minus(w,e)))));
     return plus(e,mul(outward,32));
   };
   // As the body lowers, the front of the arm becomes the outer silhouette.
   // Both strokes meet at one elbow instead of fading between two outlines.
   const elbow=blend(elbowTip(nearArm),plus(nearArm.elbow,[-105+47*relax,-53+7*relax]),ramp(seat,.27,.94));
   const elbowSlope=blend([6,-43],[34,-26],relax);
   // Follow one uninterrupted line from the nape, round the seat and
   // under the knee to the instep. No garment seam at the waist or hips.
   function outline(leg,near){
     const {h,k,a,roll,side}=leg;
     const f=unit(minus(k,h)),d=unit(minus(a,k)),l=normal(f),b=normal(d);
     const mid=unit(plus(l,b));
     const thigh=(ax,off)=>plus(plus(h,mul(f,ax)),mul(l,off));
     const shin=(ax,off)=>plus(plus(k,mul(d,ax)),mul(b,off));
     const knee=(ax,off)=>plus(plus(k,mul(f,ax)),mul(l,off));
     const cuff=(ax,off)=>plus(plus(a,mul(d,ax)),mul(b,off));
     const toe=(x,y)=>plus(a,rotate([x*(1-turn*(side===1?.145:.185)),y],roll));
     let p=new Path2D();
     const underside=thigh(28,-86), rear=body(86,-154);
     if(near){
       p.moveTo(...back);
       p.bezierCurveTo(...nape1,...nape2,...nape3);
       p.bezierCurveTo(...upper(97,-318,104,89),...body(107,-248),...rear);
       // The underside must meet the already registered hip marker.
       p.bezierCurveTo(...body(61,-43),...plus(underside,mul(f,-157+43*seat)),...underside);
     }else{
       p.moveTo(...thigh(-50,-8));
       p.quadraticCurveTo(...thigh(-69,-81),...underside);
     }
     const fold=min(117,56*abs(f[0]*d[1]-f[1]*d[0])/max(.24,1+f[0]*d[0]+f[1]*d[1]));
     p.bezierCurveTo(...thigh(122,-86),...knee(-fold-78,-58),...knee(-fold-26,-56));
     // Keep both calf contours, but show only the outline of the joined
     // thighs in profile, whichever knee is leading during this stride.
     if(!near&&facing<1){
       farThigh=new Path2D(p);
       farThigh.quadraticCurveTo(...knee(-fold,-56),...shin(fold+10,-56));
       farThigh.lineTo(...shin(10,55));
       farThigh.quadraticCurveTo(...plus(k,mul(mid,65)),...knee(-43,56));
       farThigh.bezierCurveTo(...knee(-69,56),...thigh(225,65),...thigh(182,72));
       farThigh.quadraticCurveTo(...thigh(69,89),...thigh(-39,51));
       farThigh.closePath();
     }
     p.quadraticCurveTo(...knee(-fold,-56),...shin(fold+36,-56));
     if(!near){
       // The return line stops partway up the calf, leaving air between
       // the two knees. Neither the planted heel nor the instep moves.
       ctx.save();ctx.globalAlpha*=1-facing;stroke(p,.84);ctx.restore();
       p=new Path2D();
       const foldIn=ramp(turn,.09,.36)*(1-opening);
       const start=blend(shin(fold+36+opening*103,-56+opening*9),cuff(-86,-33),foldIn);
       p.moveTo(...start);
       p.bezierCurveTo(...blend(shin(fold+120+opening*54,-56),cuff(-60,-28),foldIn),
         ...cuff(-112+foldIn*70,-19),...cuff(-23,-23));
     }else p.bezierCurveTo(...shin(fold+120,-56),...cuff(-112,-19),...cuff(-23,-23));
     p.bezierCurveTo(...toe(25,11),...toe(35,46),...toe(6,43));
     p.bezierCurveTo(...toe(-48,37),...toe(-80,45),...toe(-119,43));
     p.bezierCurveTo(...toe(-151,42),...toe(-142,25),...toe(-113,19));
     p.bezierCurveTo(...toe(-63,9),...toe(-31,1),...cuff(-42,24));
     p.bezierCurveTo(...cuff(-127,36),...shin(124,54),...shin(47,55));
     p.quadraticCurveTo(...plus(k,mul(mid,75)),...knee(-43,56));
     const short=near?facing:0;
     const cut=near?short:opening;
     const edge=near?blend(thigh(182,72),knee(-47,57),cut):blend(thigh(182,72),knee(-51-31*joined-40*relax,60),cut);
     const tangent=blend(thigh(225,65),knee(near?-46:-67,near?57:58),cut);
     p.bezierCurveTo(...blend(knee(-69,56),knee(-44,56),short),...tangent,...edge);
     if(near){
       nearEdge=edge;
       const arc=new Path2D();
       arc.moveTo(...front);
       arc.quadraticCurveTo(...plus(neck,[-13,9]),...collar);
       // Only the foreground stroke stays as the shoulder and arm align.
       const fore=new Path2D();
       const join=blend(blend(body(-81,-102),plus(nearArm.elbow,[-24,-11]),leanIn),elbow,shoulderJoin);
       const control=plus(farEdge,mul(farDirection,length(minus(join,farEdge))*.38));
       fore.moveTo(...blend(edge,farEdge,facing));
       fore.bezierCurveTo(...blend(thigh(88,82),control,facing),...blend(body(-78,-33),plus(join,[-49,36]),leanIn),...join);
       const chest=new Path2D();
       chest.moveTo(...join);
       const chestControl=blend(plus(collar,[-54,47]),plus(collar,[-63,34]),relax);
       const chestEnd=plus(join,elbowSlope);
       // Subdivide the seated cubic at its midpoint for a smooth handover
       // from the two curves used during the stride.
       const lo=blend(join,chestEnd,.5),midpoint=blend(chestEnd,chestControl,.5),hi=blend(chestControl,collar,.5);
       const q1=blend(lo,midpoint,.5),q2=blend(midpoint,hi,.5);
       const blendChest=(a,b)=>blend(a,b,shoulderJoin);
       chest.bezierCurveTo(...blendChest(blend(body(-84,-158),plus(join,[-15,-42]),leanIn),lo),
         ...blendChest(body(-93,-168),q1),...blendChest(upper(-98,-207,-152,145),blend(q1,q2,.5)));
       chest.bezierCurveTo(...blendChest(upper(-110,-264,-126,103),q2),...blendChest(upper(-96,-320,-106,63),hi),...collar);
       if(turn<.85){
         const shell=new Path2D(p);
         const cover=ramp(turn,.04,.12);
         shell.bezierCurveTo(...thigh(88,82-78*cover),...body(-78+65*cover,-33),...body(-81+68*cover,-102));
         shell.quadraticCurveTo(...body(-140,-258),...collar);
         shell.quadraticCurveTo(...plus(neck,[-13,9]),...front);
         shape(shell,0);
       }
       ctx.save();
       if(farThigh){
         if(facing>0){
           ctx.globalAlpha=facing;stroke(p);ctx.globalAlpha=1;
         }
         const outside=new Path2D();
         outside.rect(-2000,-2000,6000,5000);
         outside.addPath(farThigh);
         ctx.clip(outside,'evenodd');
       }
       stroke(p);
       ctx.save();ctx.globalAlpha=1-shoulderJoin;stroke(fore);ctx.restore();
       ctx.restore();
       stroke(chest);stroke(arc);
       if(shoulderJoin>0){
         const lap=new Path2D();
         lap.moveTo(...farEdge);
         lap.quadraticCurveTo(...plus(farEdge,mul(farDirection,35)),...plus(farEdge,[34+45*joined,5]));
         ctx.save();ctx.globalAlpha=shoulderJoin;stroke(lap,.92);ctx.restore();
       }
     }else{
       farEdge=edge;farDirection=unit(minus(edge,tangent));
       stroke(p,.92);
       if(facing<1){
         const end=new Path2D();end.moveTo(...edge);
         end.quadraticCurveTo(...thigh(69,89),...thigh(-39,51));
         ctx.save();ctx.globalAlpha*=1-facing;stroke(end,.88);ctx.restore();
       }
     }
   }
   // Two short, open brush lines describe a swing. The near one becomes a
   // long gesture from the jaw to the fingertips when the figure sits.
   function armLines({shoulder:s,elbow:e,wrist:w,hand},near){
     const u=unit(minus(e,s)),v=unit(minus(w,e)),l=normal(u),b=normal(v);
     const at=(p,d,along,n,off)=>plus(plus(p,mul(d,along)),mul(n,off));
     const a=(x,y)=>at(s,u,x,l,y), h=(x,y)=>at(w,v,x,b,y);
     const palm=(x,y)=>plus(w,rotate([x,y],hand));
     const v0=near?ramp(seat,.425,.92):0;
     const fit=(first,final)=>blend(first,final,v0);
     const top=new Path2D(),low=new Path2D();
     // The hand settles against the near thigh. Keep a single shared
     // fingertip for both curves, including the frames before contact.
     const contact=near?nearEdge:w;
     const rest=near?[max(contact[0]+57,w[0]),contact[1]-34]:w;
     const bend=near?elbow:elbowTip({shoulder:s,elbow:e,wrist:w});
     const wrist=fit(h(1,18),plus(rest,[-12,-17]));
     const fingers=fit(palm(3,83),contact);
     const inner=new Path2D();
     inner.moveTo(...(near?a(83,39):blend(a(14,39),s,.76)));
     inner.bezierCurveTo(...a(near?133:86,41),...at(e,u,-20,l,32),...bend);
     const traceHand=pen=>{
       pen.bezierCurveTo(...fit(at(e,v,37,b,28),minus(bend,elbowSlope)),
         ...fit(h(-60,21),plus(rest,[25,-26])),...wrist);
       pen.bezierCurveTo(...fit(palm(-22,26),plus(rest,[-40,-11])),
         ...fit(palm(-25,64),plus(contact,[-3,-27])),...fingers);
     };
     top.moveTo(...bend);traceHand(top);
     low.moveTo(...fingers);
     // The swinging arm follows the back of the shoulder when it passes
     // behind the hip. The anchor lies on the shoulder curve itself.
     const sweep=near?ramp(-pose.gait,.16,.82)*(1-facing):0;
     const tuck=near?facing*(1-leanIn):0;
     // Narrow the resting arm without moving the shoulder or the hand contact.
     let tip=fit(a(24+54*tuck,-40+23*tuck),plus(s,[-51-8*relax,6]));
     let guide=fit(a(99,-48+23*tuck),plus(s,[-65-9*relax,79]));
     if(sweep){
       const k=.23;
       const m=body(97,-318),n=body(107,-248);
       const mid=blend(m,n,k);
       const A=blend(blend(plus(neck,[37,15]),m,k),mid,k);
       const B=blend(mid,blend(n,body(86,-154),k),k);
       tip=blend(tip,blend(A,B,k),sweep);
       guide=blend(guide,blend(A,B,1.37),sweep);
     }
     const outsideElbow=plus(e,mul(unit(plus(l,b)),-32));
     const tangent=mul(unit(plus(u,v)),34);
     const under=(pen)=>{
       pen.bezierCurveTo(...fit(palm(19,93),plus(contact,[2,6])),
         ...fit(palm(19,45),plus(rest,[-46,17])),...fit(h(1,-17),plus(rest,[1,18])));
       pen.bezierCurveTo(...fit(h(-63,-20),plus(rest,[52,19])),
         ...fit(plus(outsideElbow,tangent),plus(e,[-38,34])),...fit(outsideElbow,plus(e,[-9,11])));
       pen.bezierCurveTo(...fit(minus(outsideElbow,tangent),plus(e,[34,-22])),...guide,...tip);
     };
     under(low);
     if(near){
       const mask=new Path2D(inner);traceHand(mask);under(mask);shape(mask,0);
     }
     ctx.save();if(near)ctx.globalAlpha=1-shoulderJoin;stroke(inner,near?.97:.87);ctx.restore();
     stroke(top,near?.97:.87);stroke(low,near?.9:.87);
   }
   let farEdge,farDirection,farThigh,nearEdge;
   const farAlpha=.90-.07*joined;
   for(const {a,roll,side} of [farLeg,frontLeg]){
     const contact=clamp(1-abs(roll)*1.8);
     if(contact<.06)continue;
     local([a[0]-45,a[1]+43],0,()=>{
       ctx.globalAlpha=contact*(side<0?farAlpha:1)*.20;
       ctx.scale(117,12);
       const shadow=ctx.createRadialGradient(0,0,0,0,0,1);
       shadow.addColorStop(0,'#68441e');shadow.addColorStop(1,'rgba(104,68,30,0)');
       ctx.fillStyle=shadow;ctx.fillRect(-1,-1,2,2);
     });
   }
   ctx.save();ctx.globalAlpha=farAlpha;outline(farLeg,false);ctx.restore();
   if(turn<.043){ctx.save();ctx.globalAlpha=(1-ramp(turn,0,.043))*.81;armLines(arm(false),false);ctx.restore()}
   outline(frontLeg,true);
   armLines(nearArm,true);
   local(crown,head,()=>{
     shape('M-21 54 C-37 66 -60 78 -64 57 Q-65 49 -71 42 Q-76 38 -74 32 L-77 20 Q-94 19 -86 9 Q-77 -4 -76 -20 C-72 -80 -9 -98 40 -67 C68 -96 106 -76 102 -43 Q100 -19 72 -16 Q71 25 41 25');
     stroke('M-74 -32 Q-52 -29 -38 -47 Q-24 -1 50 8',.81);
     stroke('M-69 -5 Q-60 3 -49 -3',.78);
   });
   ctx.restore();
   // Tint only the existing stroke over the seat. Match the common silhouette
   // in photo coordinates so the gold stays legible on either side of its edge.
   ctx.save();
   ctx.globalCompositeOperation='source-atop';
   const overSeat=ctx.createLinearGradient(820,220,610,910);
   const swatches={brown:['#ffe5a2','#fac965'],orange:['#fff1c5','#ffdc8b'],
     white:['#874806','#9b5908'],yellow:['#6f3706','#814507']}[tone];
   overSeat.addColorStop(0,swatches[0]);overSeat.addColorStop(1,swatches[1]);
   ctx.fillStyle=overSeat;ctx.fill(seatOutline);
   ctx.restore();
 }
 const seatOutline=new Path2D('M226 668 Q317 554 370 560 C577 584 617 554 685 398 Q746 226 793 227 Q912 301 1177 230 Q1168 593 1096 843 Q903 901 696 906 L299 808Z');



 // Contact positions are on the underside of the front thigh, the pelvis,
 // the back of the torso and the nape. They move with the same pose as the ink.
 function supportPoints(pose){
   const {nape,hip,angle,shift}=pose;
   const {h,k}=pose.leg(true);
   const underside=mul(normal(unit(minus(k,h))),-1);
   // Pin the marker to the nape curve below the hairline, including on a breath.
   const u=.41, v=1-u;
   const support=plus(plus(mul(nape[0],v**3),mul(nape[1],3*v*v*u)),
     plus(mul(nape[2],3*v*u*u),mul(nape[3],u**3)));
   return [
     plus(blend(k,h,.16),mul(underside,59)),
     plus(blend(h,k,.08),mul(underside,86)),
     plus(hip,rotate([86,-154],angle)),
     support
   ].map(v=>plus(shift,mul(v,ratio)));
 }
 const supportNames=[['ใต้เข่า','Knees'],['สะโพก','Hips'],['แผ่นหลัง','Back'],['ต้นคอ','Neck']];
 function supportOverlay(t,pose,tone,x,y,s){
   const show=ramp(t,6.18,6.44)*(1-ramp(t,11.40,11.92));
   if(!show){
     if(lastSupport!==0){
       for(const el of tips)el.style.opacity='0';
       supportTitle.style.opacity='0';
     }
     lastSupport=0;
     return;
   }
   lastSupport=show;
   const fit=clamp((width-335)/540),rim=6.5+4.1*fit;
   const offset=(12+fit*5).toFixed(2)+'px';
   if(box.style.getPropertyValue('--tm-rule')!==offset)box.style.setProperty('--tm-rule',offset);
   const screenX=v=>x+(v-724)*s,screenY=v=>y+(v-543)*s;
   const labelsX=[max(62,screenX(304)), min(width-68,screenX(1218))];
   const dark=tone==='orange'||tone==='brown';
   const points=supportPoints(pose);
   const settle=1-ramp(t,11.40,11.92);
   supportTitle.style.opacity=String(show);
   ctx.save();
   ctx.setTransform(dpr,0,0,dpr,0,0);
   ctx.lineJoin='round';ctx.lineCap='round';
   const circle=(x,y,r,fill,stroke,w=1)=>{
     ctx.beginPath();ctx.arc(x,y,r,0,2*pi);
     if(fill){ctx.fillStyle=fill;ctx.fill()}
     if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke()}
   };
   points.forEach(([u,v],i)=>{
     const dt=t-6.18-i*.245;
     const dot=ramp(dt,0,.26)*settle;
     const phase=ramp(dt,.09,.53);
     const tx=labelsX[i?1:0], ty=screenY([971,752,369,119][i]);
     const tip=tips[i],left=tx.toFixed(1)+'px',top=ty.toFixed(1)+'px';
     if(tip.style.left!==left)tip.style.left=left;
     if(tip.style.top!==top)tip.style.top=top;
     tip.style.opacity=String(ramp(dt,.29,.55)*settle);
     if(dot===0)return;
     const ax=screenX(u),ay=screenY(v);
     const endY=ty+12+fit*5;
     const sign=i?1:-1;
     const endX=tx-sign*2;
     const dx=endX-ax,dy=endY-ay;
     // Extend the cubic only up to its current tip so the free end always
     // arrives tangent to the hairline underneath the caption.
     if(phase>0){
       const start=[ax,ay],end=[endX,endY];
       const cp1=[ax+dx*[.17,.36,.36,.32][i],ay+dy*[.56,.18,.12,.14][i]];
       const cp2=[ax+dx*(i?.51:.24),endY];
       const a=blend(start,cp1,phase),b=blend(cp1,cp2,phase),c=blend(cp2,end,phase);
       const d=blend(a,b,phase),e=blend(b,c,phase);
       const leader=new Path2D();
       leader.moveTo(ax,ay);leader.bezierCurveTo(...a,...d,...blend(d,e,phase));
       ctx.globalAlpha=dot;
       ctx.lineWidth=.92+.22*fit;
       ctx.strokeStyle='#22595b';ctx.stroke(leader);
       ctx.save();
       ctx.translate(screenX(0),screenY(0));ctx.scale(s,s);ctx.clip(seatOutline);
       ctx.setTransform(dpr,0,0,dpr,0,0);
       ctx.strokeStyle=dark?'#b5f7ef':'#074648';
       ctx.stroke(leader);ctx.restore();
     }
     // A subtle pool of light with a single pearl at the centre. No repeating blink.
     const pulse=ramp(dt,.02,.96),r=rim*(.62+.38*dot);
     ctx.globalAlpha=dot;
     const halo=r*(2.45+1.1*sin(pi*pulse));
     const light=ctx.createRadialGradient(ax,ay,0,ax,ay,halo);
     light.addColorStop(0,dark?'#eafffff2':'#f6fffae8');
     light.addColorStop(.35,dark?'#84e9dd72':'#70c7b655');
     light.addColorStop(1,'#56b2ac00');
     circle(ax,ay,halo,light);
     circle(ax,ay,r*.96,dark?'#13424299':'#f9fffcab',dark?'#cffdf0de':'#0c565ac9',.95);
     circle(ax,ay,r*.5,dark?'#c6fff3':'#085551',dark?'#153638':'#fffffb',1);
   });
   ctx.restore();
 }

 // R7 is the only owner of the actual product selection and the order CTA.
 // Use its event for the figure, and let its own materials observer update Inside.
 function linkSofaColours(){
   const materials=document.getElementById('togo-materials');
   const zones=[anchor,scene,materials].filter(Boolean);
   const getChip=i=>anchor.querySelector('button[data-bk="chip"][data-n="'+i+'"]');
   const chosen=()=>Number(anchor.querySelector('[data-bk="chip"][aria-pressed="true"]')?.dataset.n);
   const onScreen=new Set();
   const delay=6000;
   let timer=0,automatic=null,locked=false,pointer=null;
   function cancel(){clearTimeout(timer);timer=0}
   function manual(){locked=true;cancel()}
   function canCycle(){
     return !locked && pointer===null && onScreen.size>0 &&
       !document.hidden && !less.matches && !navigator.connection?.saveData &&
       !document.querySelector('dialog[open],#sub:not([hidden])') &&
       !zones.some(zone=>zone.contains(document.activeElement)&&document.activeElement.matches(':focus-visible'));
   }
   function schedule(){
     if(!canCycle()){cancel();return}
     if(!timer)timer=setTimeout(advance,delay);
   }
   function advance(){
     timer=0;
     if(!canCycle())return;
     const next=getChip((chosen()+1)%tones.length);
     if(next && !next.disabled){
       // The product renderer replaces its buttons every time. Distinguish
       // this one click, including on a page where a user picks the same shade.
       automatic=next;
       try{next.click()}finally{automatic=null}
     }
     schedule();
   }
   anchor.addEventListener('click',e=>{
     if(automatic && e.target===automatic)e.stopPropagation();
   });
   document.addEventListener('click',e=>{
     const b=e.target.closest('button');
     if(!b || b===automatic)return;
     if(b.matches('#sofa-experience [data-bk="chip"],#inside-togo [data-ti-tone],#togo-materials [data-finish]'))manual();
     if(b.matches('#sheet .views.swatches [data-frame]') && b.querySelector('i')){
       manual();
       const index=Number(b.dataset.frame);
       if(chosen()!==index)getChip(index)?.click();
     }
   },true);
   anchor.addEventListener('blook:sofa-colour',e=>{
     const index=tones.findIndex(([key])=>key===e.detail.shade);
     // Unchanged shade events are also fired on first view and TH/EN changes.
     if(index<0 || index===current)return;
     if(!automatic)manual(); // includes native left/right and swipe gestures
     showTone(index);
   });
   const initial=chosen();
   if(tones[initial])showTone(initial);
   if(!window.IntersectionObserver)return;
   const watch=new IntersectionObserver(entries=>{
     for(const entry of entries){
       if(entry.isIntersecting && entry.intersectionRatio>=.12)onScreen.add(entry.target);
       else onScreen.delete(entry.target);
     }
     schedule();
   },{threshold:[0,.12]});
   for(const zone of zones){
     watch.observe(zone);
     zone.addEventListener('pointerdown',e=>{pointer=e.pointerId;cancel()},{passive:true});
     zone.addEventListener('focusin',schedule);
     zone.addEventListener('focusout',()=>queueMicrotask(schedule));
   }
   function release(e){if(e.pointerId===pointer){pointer=null;schedule()}}
   window.addEventListener('pointerup',release,{passive:true});
   window.addEventListener('pointercancel',release,{passive:true});
   window.addEventListener('blur',()=>{pointer=null;schedule()});
   window.addEventListener('pageshow',schedule);
   window.addEventListener('pagehide',cancel);
   document.addEventListener('visibilitychange',schedule);
   less.addEventListener?.('change',schedule);
   navigator.connection?.addEventListener?.('change',schedule);
   const gate=new MutationObserver(schedule);
   gate.observe(document.body,{attributes:true,subtree:true,attributeFilter:['open']});
   const menu=document.getElementById('sub');
   if(menu)gate.observe(menu,{attributes:true,attributeFilter:['hidden']});
 }


 // Only the colour follows the storefront. The seating gesture keeps its own clock.
 const anchor=document.getElementById('sofa-experience');
 if(!anchor||document.getElementById('togo-moment'))return;
 const scene=document.createElement('section');
 scene.id='togo-moment';
 scene.setAttribute('aria-labelledby','moment-title');
 scene.innerHTML=`
 <style>
 #togo-moment{
   position:relative;isolation:isolate;display:grid;grid-template-columns:42% 58%;align-items:center;
   overflow:hidden;min-height:0; color:#36291d;
   background:radial-gradient(110% 120% at 14% 22%,#fffdf6 0%,#faf3e8a6 43%,transparent 77%),
     radial-gradient(70% 86% at 55% 78%,#fff6df,transparent 83%),
     linear-gradient(112deg,#eee3d5 15%,#e5d5c2 60%,#c7ac90 100%);
   border-block:1px solid #88613d20
 }
 #togo-moment:before{
   content:"";position:absolute;inset:-12% -8% 20% 16%;z-index:-2;
   background:linear-gradient(124deg,transparent 22%,#fffdf3a8 23% 31%,transparent 32% 34%,#fffdf58c 35% 46%,transparent 47% 49%,#fffaf08f 50% 60%,transparent 61%),
    linear-gradient(125deg,transparent 61%,#99693824 62%,transparent 73%);filter:blur(16px);
   mask-image:linear-gradient(115deg,transparent 14%,#000 67%)
 }
 #togo-moment:after{
   content:"";position:absolute;inset:62% -2% -5%;z-index:-1;pointer-events:none;
   background:linear-gradient(161deg,#eadbcb99 8%,#fdf7ed 37%,#e2cbb390 92%),#e7d7c2;
   mask-image:linear-gradient(180deg,transparent 0%,#000 58%)
 }
 #togo-moment .tm-copy {padding:44px 0 36px clamp(30px,8vw,220px);z-index:1;position:relative}
 #togo-moment .tm-overline{display:flex;align-items:center;gap:14px;font:500 clamp(10px,.88vw,15px)/1.5 Plex,sans-serif;letter-spacing:.24em;color:#82512c}
 #togo-moment .tm-overline:before{content:"";width:clamp(30px,3.6vw,72px);height:1px;background:#a67b4d}
 #togo-moment h2{margin:.3em 0 .28em;font:500 clamp(56px,7.55vw,170px)/.92 Cormorant,Georgia,serif;letter-spacing:-.048em}
 #togo-moment h2 em{font-weight:500;color:#915e31}
 #togo-moment p{font:400 clamp(16px,1.42vw,27px)/1.65 Plex,sans-serif;color:#654f39;max-width:25em;text-wrap:pretty}
 #togo-moment .tm-copy p strong{font-weight:600;color:#70431e;white-space:nowrap}
 #togo-moment .tm-label{display:flex;gap:15px;align-items:center;margin:clamp(26px,3.3vw,68px) 0 0;letter-spacing:.04em;font:400 clamp(13px,1.08vw,20px)/1.6 Plex,sans-serif;color:#5e4936}
 #togo-moment .tm-index{font:italic 500 clamp(22px,2vw,42px)/1 Cormorant,serif;font-variant-numeric:tabular-nums;color:#84542e}
 #togo-moment .tm-label i{height:1px;width:clamp(44px,5.2vw,106px);background:#a0846694}
 #togo-moment .tm-support-title{border-left:1px solid #9867336b;padding-left:.88em;opacity:0;color:#23494a;letter-spacing:.015em;white-space:nowrap}
 #togo-moment .tm-tip{position:absolute;opacity:0;pointer-events:none;white-space:nowrap;color:#123a3b;font:600 clamp(13px,1.42vw,20px)/1.4 Plex,sans-serif;transform:translateY(-50%);text-shadow:0 1px 5px #fff6e6cc}
 #togo-moment:lang(en) .tm-tip{font:italic 600 clamp(18px,2vw,32px)/1.1 Cormorant,serif;letter-spacing:-.025em}
 #togo-moment .tm-tip:after{content:"";position:absolute;inset:calc(50% + var(--tm-rule,12px)) -4px auto -3px;height:1px;transform:translateY(-50%);background:linear-gradient(90deg,#22595b,#37696380 60%,transparent)}
 #togo-moment .tm-left:after{transform:translateY(-50%) scaleX(-1)}
 #togo-moment .tm-left{transform:translate(-100%,-50%)}
 #togo-moment .tm-stage{height:clamp(475px,50vw,1100px);position:relative;width:100%;overflow:hidden;pointer-events:none}
 #togo-moment .tm-stage:before{
   content:"";position:absolute;left:var(--tm-x,50%);top:var(--tm-y,80%);width:var(--tm-w,80%);
   height:var(--tm-h,12%);transform:translate(-47%,-42%) rotate(2deg);
   background:radial-gradient(ellipse at center,#3e241872 0%,#49240e36 38%,transparent 71%)
 }
 #togo-moment .tm-stage img,#togo-moment canvas{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none}
 #togo-moment .tm-stage img{object-position:center;transform:var(--tm-camera,scale(1.06));transform-origin:center}
 #togo-moment .tm-stage img+img{opacity:0}
 @media(max-width:760px){
   #togo-moment{grid-template-columns:100%;background:radial-gradient(85% 63% at 15% 27%,#fffdf8,transparent),linear-gradient(120deg,#f1e8dc 30%,#d9c2ac 100%)}
   #togo-moment .tm-copy{padding:34px 6vw 4px}
   #togo-moment .tm-overline{font-size:10px;gap:10px;width:max-content}
   #togo-moment h2{font-size:clamp(38px,10.45vw,76px);margin:.38em 0 .32em}
   #togo-moment h2 br{display:none}
   #togo-moment p{font-size:clamp(14px,3.85vw,18px);line-height:1.55;max-width:none}
   #togo-moment .tm-label{position:absolute;top:33px;right:6vw;margin:0;font-size:13px;gap:8px}
   #togo-moment .tm-label .tm-support-title{order:-1;border:0;border-right:1px solid #9867336b;padding:0 8px 0 0}
   #togo-moment .tm-index{font-size:17px}
   #togo-moment .tm-label i{width:21px}
   #togo-moment .tm-stage{height:clamp(320px,96vw,625px)}
   #togo-moment:before{inset:18% -12% 10% 8%;filter:blur(10px)}
 }
 @media(max-width:360px){#togo-moment .tm-label i{width:14px} #togo-moment .tm-overline{letter-spacing:.15em}}
 @media(max-width:495px){#togo-moment .tm-support-title{font-size:11px}}
 @media(max-width:360px){#togo-moment .tm-support-title{display:none}}
 </style>
 <div class="tm-copy"><div class="tm-overline">TOGO SOFA</div>
   <h2 id="moment-title">A moment <br>of <em>calm</em></h2><p></p>
   <div class="tm-label" aria-hidden="true"><span class="tm-index">01</span><i></i><span class="tm-name"></span><span class="tm-support-title"></span></div>
 </div>
 <div class="tm-stage" role="img"></div>`;
 const box=scene.querySelector('.tm-stage');
 const tones=[['brown','น้ำตาล','Brown'],['orange','ส้ม','Orange'],['white','ขาว','White'],['yellow','เหลือง','Yellow']];
 const photos=tones.map(([shade],i)=>{
   const img=new Image(1448,1086);
   img.alt='';img.decoding='async';img.draggable=false;
   img.dataset.file='media/sofa-718/real-togo-r5-'+shade+'.webp';
   if(i===0){img.loading='lazy';img.src=img.dataset.file}
   box.append(img);return img;
 });
 const canvas=document.createElement('canvas');
 canvas.setAttribute('aria-hidden','true');box.append(canvas);
 const ctx=canvas.getContext('2d');
 const supportTitle=scene.querySelector('.tm-support-title');
 const tips=supportNames.map((pair,i)=>{
   const tip=document.createElement('span');
   tip.className='tm-tip'+(i?'':' tm-left');tip.setAttribute('aria-hidden','true');
   box.append(tip);return tip;
 });
 let lastSupport=-1;
 let current=0;
 function words(idx=current){
   const english=document.documentElement.lang.startsWith('en');
   const label=tones[idx][english?2:1];
   scene.querySelector('p').innerHTML=english
     ?'Settle in and lean back. The <strong>Pocket Spring</strong> system responds to pressure point by point, distributing your weight for a comfortable, supportive seat.'
     :'<strong>Pocket Spring</strong> ในเบาะยุบตัวตามแรงกดแต่ละจุด ช่วยกระจายน้ำหนักและโอบรับสรีระ ให้คุณนั่งสบายเมื่อเอนหลังพักผ่อน';
   scene.querySelector('.tm-index').textContent='0'+(idx+1);
   scene.querySelector('.tm-name').textContent=label;
   supportTitle.textContent=english?'4 support points':'4 จุดรองรับ';
   tips.forEach((el,i)=>el.textContent=supportNames[i][english?1:0]);
   box.setAttribute('aria-label',english?'A gold figure settles into the '+label.toLowerCase()+' TOGO sofa. Four support points are marked at the knees, hips, back and neck.':'คนเส้นทองนั่งพิงโซฟา TOGO สี'+label+' จุดรองรับทั้ง 4 อยู่ที่ใต้เข่า สะโพก แผ่นหลัง และต้นคอ');
 }
 words();anchor.after(scene);
 document.addEventListener('blook:lang',()=>words());
 if(location.hash==='#togo-moment'){
   const go=()=>{if(location.hash==='#togo-moment')scene.scrollIntoView({behavior:'instant',block:'center'})};
   requestAnimationFrame(go);
   if(document.readyState!=='complete')window.addEventListener('load',go,{once:true});
 }
 const less=matchMedia('(prefers-reduced-motion: reduce)');
 let width,height,dpr,visible=false,playing=false,prior=0,elapsed=0,frame,cam,lastFade=-1;
 function size(){
   const rect=box.getBoundingClientRect();
   width=rect.width;height=rect.height;
   if(!(width&&height))return;
   dpr=min(max(1.4,devicePixelRatio||1),2.5,1950/max(width,height));
   canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);cam=null;lastFade=-1;
 }
 function paint(t,still=false){
   if(!width||!height)return;
   if(still)t=8;
   const base=min(width/1448,height/1086);
   const seat=ramp(t,4.28,6.35)*(1-ramp(t,13.4,15.92));
   const s=lerp(min(width/1396,height/1376),min(width/(width<400?1400:1310),height/1114),seat);
   const x=width*(.49+.02*ramp(t,1.26,3.66)*(1-ramp(t,4.45,6.35))-.024*seat);
   const y=max(height*.49,(790-212*seat)*s);
   const move='translate3d('+(x-width/2).toFixed(2)+'px,'+(y-height/2).toFixed(2)+'px,0) scale('+(s/base).toFixed(5)+')';
   if(move!==cam){
     box.style.setProperty('--tm-camera',move);
     for(const [prop,value] of [['x',x],['y',y+329*s],['w',1110*s],['h',171*s]])box.style.setProperty('--tm-'+prop,value.toFixed(2)+'px');
     cam=move;
   }
   const opacity=.96*ramp(t,.12,.87)*(1-ramp(t,11.95,13.05));
   if(lastFade===0 && opacity===0)return;
   ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
   if(lastFade!==opacity)canvas.style.opacity=opacity;
   lastFade=opacity;
   ctx.setTransform(s*dpr,0,0,s*dpr,(x-724*s)*dpr,(y-543*s)*dpr);
   const tone=tones[current][0],pose=posture(t,tone);
   if(opacity>0)draw(ctx,pose,s,tone);
   supportOverlay(t,pose,tone,x,y,s);
 }
 function showTone(index){
   if(current===index)return;
   current=index;
   words();
   const photo=photos[index];
   if(!photo.hasAttribute('src'))photo.src=photo.dataset.file;
   // Don't restart the movement or lose the markers when the colour changes.
   function reveal(){
     if(index!==current)return;
     const smooth=visible && !less.matches && !navigator.connection?.saveData;
     photos.forEach((img,i)=>{
       img.style.transition=smooth?'opacity 680ms cubic-bezier(.22,.61,.36,1)':'none';
       img.style.opacity=i===index?1:0;
     });
     if(ctx&&visible)sync();
   }
   if(photo.naturalWidth)reveal();
   else photo.addEventListener('load',reveal,{once:true});
 }
 function animate(now){
   if(!playing)return;
   if(!prior)prior=now;
   if(now-prior>=1000/42){
     elapsed+=min(now-prior,85)/1000;prior=now;
     if(elapsed>=16)elapsed=0;
     paint(elapsed);
   }
   frame=requestAnimationFrame(animate);
 }
 function sync(){
   const staticOnly=less.matches||navigator.connection?.saveData;
   const shouldPlay=visible && !document.hidden && !document.querySelector('dialog[open]') && photos[current].naturalWidth>0 && !staticOnly;
   if(!shouldPlay){
     if(playing)cancelAnimationFrame(frame);
     playing=false;prior=0;
     if(!visible||staticOnly){
       elapsed=0;photos.forEach((img,i)=>img.style.opacity=i===current?1:0);
       if(visible&&staticOnly)size();
       words();if(width)paint(0,staticOnly);
     }
   }else if(!playing){
     playing=true;prior=0;size();paint(elapsed);frame=requestAnimationFrame(animate);
   }
 }
 linkSofaColours();
 if(!ctx||!window.IntersectionObserver||!window.ResizeObserver)return;
 new ResizeObserver(()=>{if(visible){size();paint(elapsed,less.matches||!!navigator.connection?.saveData)}}).observe(box);
 new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting && entry.intersectionRatio>=.13;
   sync();
 },{threshold:[0,.13]}).observe(box);
 box.addEventListener('load',sync,true);
 document.addEventListener('visibilitychange',sync);
 less.addEventListener?.('change',sync);
 navigator.connection?.addEventListener?.('change',sync);
 window.addEventListener('pageshow',sync);
 new MutationObserver(sync).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
})();
