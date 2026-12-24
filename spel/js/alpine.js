'use strict';
// The terrain export supplies centre lines identical to the meshes on screen.
const AlpineScene=(()=>{
 const {plots,bank,routes,lines,ramps}=AlpineData;
 const {PI,sin,cos,atan2,hypot}=Math;
 const clamp=x=>Math.min(1,Math.max(0,x));
 function sample(path,u){
  const n=path.length-1,d=clamp(u)*n,j=Math.min(n-1,Math.floor(d)),f=d-j;
  return path[j].map((p,i)=>p+(path[j+1][i]-p)*f)
 }
 function skier(i,u,jumps,phase){
  const path=routes[i],r=ramps[i];
  const at=d=>{
   const p=sample(path,d);
   p[0]+=(i<2? .195:i===4?0:.092)*sin(d*PI*7+phase)*sin(d*PI);
   if(jumps&&r){
    const t=d-r;
    if(t<0&&t>=-.075)p[2]+=.32*((t+.075)/.075)**2;
    if(t>=0&&t<.185){
     const f=t/.185,lip=sample(path,r)[2]+.32,end=sample(path,r+.185)[2];
     p[2]=lip+(end-lip)*f+1.91*f*(1-f)
    }
   }
   return p
  };
  const [x,y,z]=at(u),a=at(u-.003),b=at(u+.003);
  const tilt=atan2(b[2]-a[2],hypot(b[1]-a[1],b[0]-a[0]));
  return [x,y,z+.016,atan2(b[1]-a[1],b[0]-a[0]),Math.max(-.84,Math.min(.38,tilt))]
 }
 function scene(builds,extra,t){
  const list=[],add=(id,x=0,y=0,z=0,a=0,s=1,h=s,k=0,pitch=0)=>list.push([id,x,y,z,a,s,h,k,pitch]);
  const ids=new Set(builds.map(b=>b.id)),level=extra.upgrades.slope||1;
  add('land');add('village_glass',0,0,0,0,1,1,4);add('leaves',0,0,0,0,1,1,1);add('frozen',0,0,0,0,1,1,9);add('glow',0,0,0,0,1,1,7);
  const connected=[ids.has('lift')&&ids.has('summit'),ids.has('gondola')&&ids.has('gondolaTop')];
  for(let i=0;i<2;i++)if(connected[i]){
   add('cable'+i);
   const count=i?4:6;
   for(let j=0;j<count;j++){
    // Two straight spans and semicircular returns under the station roofs.
    const u=(t/(i?25:29)+j/count)%1,up=u>=.5;
    const r=.299,span=8.8,travel=(u*2%1)*(span+PI*r);
    const bend=Math.max(0,travel-span)/r;
    const [x,y,z]=sample(lines[i],up?1-travel/span:travel/span);
    const a=(up?PI:0)-bend,px=x-r*cos(a),py=y-r*sin(a);
    add(i?'car':'chair',px,py,z,a,.87);
    if(!i&&up&&ids.has('slope')&&travel<span)add('rider',px,py,z,a,.87)

   }
  }
  if(ids.has('slope')){
   for(let n=0;n<1+level;n++)add('run'+n,0,0,0,0,1,1,10);
   add('pisteLights');add('pisteLights_light',0,0,0,0,1,1,7);
   if(ids.has('snowpark'))add('jumps',0,0,0,0,1,1,10)
  }
  if(ids.has('sled'))add('run4',0,0,0,0,1,1,10);
  const runs=WorldArt.openRuns(builds,level);
  if(ids.has('sled'))runs.push(4);
  for(const i of runs){
   const count=i>=2?2:3;
   for(let j=0;j<count;j++){
    const u=(t/(11.8-i*1.14)+j/count+i*.117)%1;
    const [x,y,z,a,pitch]=skier(i,u,ids.has('snowpark'),j*1.72);
    const size=(i===4? .94:.77)*clamp(31*Math.min(u,1-u));
    if(size>.015)add(i===4?'sleigh':'ski'+((i+j)%4),x,y,z,a,size,size,0,pitch)
   }
  }
  for(const b of builds){
   const id=b.id;
   if(['slope','sled','snowpark'].includes(id))continue;
   const [x,y,z]=plots[b.plot],lvl=extra.upgrades[id]||1,station=['lift','summit','gondola','gondolaTop'].includes(id);
   const a=(b.turn||0)*PI/2;
   const f=extra.assembly?.id===id?clamp((t-extra.assembly.start)/.95):1;
   const rise=.03+.97*(1-(1-f)**3)+.09*sin(f*PI);
   const s=station||id==='iceRink'?1:(id==='chalet'?1.21:1.04)+.036*(lvl-1);
   const h=s*rise*(station||id==='iceRink'?1:1+.08*(lvl-1));
   add(id,x,y,z,a,s,h);
   for(const [suffix,kind] of [['_glass',4],['_light',7],['_ice',9]]){
    if(bank[id+suffix])add(id+suffix,x,y,z,a,s,h,kind)
   }
   if(b.border)add('edge'+b.border,x,y,z,a,1,rise);
   if(lvl>1&&!bank[id+'_L2'])add('flag',x+.72,y-.68,z,0,.79,.78+(lvl-2)*.34);
   if(id==='iceRink'&&f===1){
    for(let i=0;i<4;i++){
     const a=t*(i===3?-.79:.92)+i*PI*2/3,r=i===3? .24:.553;
     const cx=.18+r*cos(a),cy=.18+r*sin(a),turn=(b.turn||0)*PI/2;
     add('hiker'+(i%3-1),x+cx*cos(turn)-cy*sin(turn),y+cy*cos(turn)+cx*sin(turn),z+.143,turn+a+(i===3?-1:1)*PI/2,.47)
    }
   }
  }
  for(let i=0;i<Math.min(7,1+Math.floor(builds.length/3));i++){
   const k=i%2?-1:1,phase=(.09*i+t*.013)%1;
   const x=-5.87*cos(2*PI*phase);
   add('walker'+[0,1,0,-1][Math.floor(t*5+i)%4],x,4.52+.134*k,.278,phase>.5?PI:0,.68)
  }
  for(const id of extra.decor)if(bank[id])add(id,id==='monument'?1.48:0,id==='monument'?7.26:0,id==='monument'? .24:0,0,1,1,id==='lanterns'?7:0);
  return list
 }
 function snow(c,cam,t,builds,project,night){
  c.save();
  for(let i=0;i<166;i++){
   const x=(i*83.3+2*t+11*sin(.52*t+i*.52))%1218,y=(i*147.03+t*(13+i%17))%773;
   c.fillStyle='rgba(255,255,255,'+(.32+.1*(i%4))+')';
   c.beginPath();c.arc(x,y,.62+.41*(i%4),0,2*PI);c.fill()
  }
  for(const b of builds)if(['chalet','cafe','cabin','apres','mountainRestaurant','cannons'].includes(b.id)){
   const cannon=b.id==='cannons',a=(b.turn||0)*PI/2,[x,y,z]=plots[b.plot];
   for(let i=0;i<(cannon?54:7);i++){
    const f=(t*(cannon? .68:.27)+i*.38197)%1;
    const u=cannon?(i%2? .42:-.42)+.23+f*1.4:-.41+.34*f*f;
    const v=cannon?(i%2? .27:-.28)+.34*sin(i*7)*f:-.25;
    const h=cannon? .51+f*(1.55+.45*sin(i*3))-1.91*f*f:1.42+.85*f;
    const [px,py,d]=project(cam,x+cos(a)*u-sin(a)*v,y+sin(a)*u+cos(a)*v,z+h);
    if(d<1)continue;
    c.fillStyle='rgba(255,255,255,'+(1-f)*(cannon? .95:.33)+')';
    c.beginPath();c.arc(px,py,(cannon?24+34*f:43+118*f)/d,0,2*PI);c.fill()
   }
  }
  c.restore()
 }
 function ground(y){
  const u=clamp((y+5.25)/8.45);
  return .24+5.28*(1-.32*u-.68*u*u*(3-2*u))
 }
 function routeHits(cam,project,builds,extra,hits,selected,hover,c){
  const ids=new Set(builds.map(b=>b.id)),jumps=ids.has('snowpark');
  for(let i=0;i<5;i++){
   const sled=i===4,visible=sled?ids.has('sled'):ids.has('slope')&&i<1+(extra.upgrades.slope||1);
   if(!visible)continue;
   const glow=selected===(sled?18:1)||hover===(sled?18:1);
   if(glow)c.beginPath();
   routes[i].forEach((p,j)=>{
    if(j%3)return;
    const jump=jumps&&i<2&&Math.abs(j/120-ramps[i]+.031)<.048;
    const [x,y,d]=project(cam,p[0],p[1],p[2]+(jump? .13:0));
    if(d<1)return;
    const radius=820*(i<2? .53:.31)/d;
    hits.push({x,y,d,rx:radius,ry:radius,plot:jump?6:sled?18:1,id:jump?'snowpark':sled?'sled':'slope',path:true});
    if(glow)c.lineTo(x,y)
   });
   if(glow){c.strokeStyle='#ffbd3c';c.lineWidth=3.4;c.stroke()}
  }
 }
 return {scene,skier,sample,snow,ground,routeHits}
})();
