'use strict';
// Each train uses a timetable derived from elevation and arc length. Cars behind
// the locomotive are offset in metres, not time, so the couplings stay together.
const FairScene=(()=>{
 const {plots,bank,routes,flume}=FairData,{sin,cos,PI,atan2,hypot}=Math,T=2*PI;
 const mod=(a,n)=>((a%n)+n)%n,clamp=x=>Math.min(1,Math.max(0,x));
 function sample(path,i){
  const u=mod(i,path.length-1),k=Math.floor(u),a=path[k],b=path[k+1];
  return a.map((v,j)=>{let d=b[j]-v;if(j>=3)d=atan2(sin(d),cos(d));return v+d*(u-k)})
 }
 const train=routes.map((path,stage)=>{
  const peak=Math.max(...path.map(q=>q[2])),times=[0];
  for(let i=1;i<path.length;i++){
   const [x,y,z]=path[i],a=path[i-1];
   const speed=i<path.length*.24&&x>=0&&z>a[2]?1.49+.12*stage:Math.sqrt(4.5+5.25*(peak-z));
   times.push(times[i-1]+hypot(x-a[0],y-a[1],z-a[2])/speed)
  }
  const period=times.at(-1)+1.55;
  function pose(t,j=0){
   const f=Math.max(0,mod(t,period)-1.55);
   let k=1;while(k<times.length-1&&times[k]<f)k++;
   return sample(path,k-1+(f-times[k-1])/(times[k]-times[k-1])+(1.84-j)*2.65)
  }
  return {period,pose}
 });
 // Follow the centre lines of the main avenue, booth queue and connecting paths.
 function route(points){
  const arc=[0];
  for(let i=1;i<points.length;i++)arc.push(arc.at(-1)+hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));
  return u=>{
   const d=mod(u,1)*arc.at(-1);let k=1;while(arc[k]<d)k++;
   const [x,y]=points[k-1],dx=points[k][0]-x,dy=points[k][1]-y,q=(d-arc[k-1])/(arc[k]-arc[k-1]);
   return [x+q*dx,y+q*dy,atan2(dy,dx)]
  }
 }
 const walk=FairData.walks.map(route);
 function scene(builds,extra,t){
  const cmds=[],add=(id,x=0,y=0,z=0,a=0,s=1,h=s,k=0,pitch=0)=>cmds.push([id,x,y,z,a,s,h,k,pitch]);
  const level=extra.coasterLevel||1,visitors=WorldArt.guestCount(builds,level,extra.ticketPrice||6);
  add('land');add('leaves',0,0,0,0,1,1,1);add('bulbs',0,0,0,0,1,1,7);
  add('water',0,0,0,0,1,1,2);add('falls',0,0,0,0,1,1,5);add('foam',0,0,0,0,1,1,6);
  add('aerostat',9.85*cos(t*.048),-9+1.23*sin(.122*t),4.21+.53*sin(.29*t),t*.106,.87);
  for(const s of [-1,1])add('balloons',s*1.77,6.72,.274,t*.67+s,.967);
  const taken=new Set(builds.map(b=>b.plot));
  if(!taken.has(0))add('forest');
  if(!taken.has(0)||level>=3)add(taken.has(0)&&level>=4?'isle1':'isle0');
  add('minute',-6.07,4.676,.458,t*.17);add('hour',-6.07,4.676,.498,t*.17/12+1.68);
  plots.forEach((v,i)=>{if(v&&!taken.has(i)&&i!==1&&i!==19)add('grove',...v,i*.737,.55+.114*(i%4))});
  for(const b of builds){
   const {id}=b,[x,y,z]=plots[b.plot],a=FairData.angles[b.plot]+(b.turn||0)*PI/2,n=extra.upgrades[id]||1;
   let rise=extra.assembly?.id===id?clamp((t-extra.assembly.start)/.93):1;
   rise=.025+.975*(1-(1-rise)**3)+.062*sin(PI*rise);
   const s=({parkGate:1.482,ticketBooth:.91,parkGarden:1.284,waterPlay:1.173,foodCourt:1.186,parkCafe:1.232,parkStage:1.177,parkService:1.227,gift:1.187,arcade:1.219})[id]||1;
   const h=s*rise*(1+(bank[id+'_L2']? .085:.045)*(n-1));
   function local(name,u=0,v=0,w=0,angle=0,sz=1,k=0,pitch=0){
    add(name,x+s*(u*cos(a)-v*sin(a)),y+s*(u*sin(a)+v*cos(a)),z+h*w,a+angle,s*sz,h*sz,k,pitch)
   }
   for(const [suffix,kind] of [['',0],['_glass',4],['_light',7],['_water',9]])if(bank[id+suffix])local(id+suffix,0,0,0,0,1,kind);
   if(b.border)local('edge'+b.border,0,0,0,0,id==='parkGate'? .67:1);
   if(n>1&&!bank[id+'_L2'])local('flag',.78,-.78,0,0,.916);
   if(id==='parkGate'){
    const open=visitors?(extra.assembly?.id==='ticketBooth'?clamp((t-extra.assembly.start)*1.25):1):0;
    for(const k of [-1,1])local('gateLeaf',k*.42,0,.062,(k>0?PI:0)+k*open*PI*.5)
   }
   if(id==='coaster'){
    add('rails'+level,0,0,0,0,1,1,11);add('runLights'+level,0,0,0,0,1,1,12);
    for(let i=0;i<Math.min(5,2+level);i++){
     const [u,v,w,yaw,pitch]=train[level-1].pose(t,i);
     add('car'+(i%3),u,v,w,yaw,1,1,0,pitch)
    }
   }
   if(id==='wheel'){
    const angle=t*.391;
    local('rim',0,0,2.108,0,1,11,angle);local('rimGlow',0,0,2.108,0,1,12,angle);
    for(let i=0;i<12;i++){
     const r=angle+i*T/12;
     local('cab'+(i%6),1.559*cos(r),0,2.108+1.559*sin(r),0,1,0,.047*sin(t*1.4+r))
    }
   }
   if(id==='carousel'){
    local('poles',0,0,0,t*.84);
    for(let i=0;i<8;i++){
     const r=t*.84+i*PI/4;
     local('horse'+(i%2),.759*cos(r),.759*sin(r),.588+.139*sin(i*PI+t*3),r+PI/2)
    }
   }
   if(id==='dropTower'){
    const q=t%10,u=clamp(q/5),drop=clamp((q-6.66)/.853);
    const y=u*u*(3-2*u)-drop*drop;
    local('liftRing',0,0,.204+2.768*y+(q>7.513? .32*Math.abs(sin((q-7.513)*7))*Math.exp(-(q-7.513)*2.8):0))
   }
   if(id==='bumper')for(let j=0;j<3;j++){
    const r=t*1.547+j*T/3;
    local('buggy'+j,.711*cos(r),.524*sin(r),.144,r+PI/2+.24*sin(r*4))
   }
   if(id==='logFlume'){
    const f=t/7.42%1;
    for(let j=0;j<2;j++){
     const u=(f+j*.5)%1,p=sample(flume,100*u),q=sample(flume,100*u+.348);
     local('log',...p,atan2(q[1]-p[1],q[0]-p[0]));
     // The hull and passengers follow the slope of the chute.
     cmds.at(-1)[8]=atan2(q[2]-p[2],hypot(q[1]-p[1],q[0]-p[0]));
     const splash=(u-.158)/.112;
     if(splash>=0&&splash<1)for(let k=0;k<14;k++)local('splash',p[0]+splash*.38*cos(k*8),p[1]+splash*.41*sin(k*8),p[2]+splash*(1-splash)*(1.8+.58*sin(k*7)),0,.82*(1-splash),9)
    }
   }
   if(id==='parkGarden'||id==='waterPlay')local('jet',0,0,id==='parkGarden'?0:.316,t*.42,.964+.09*sin(2*t),9);
   if(id==='parkStage')for(let j=0;j<3;j++)local('walk'+[0,1,0,-1][Math.floor(t*4+j)%4]+j,(j-1)*.321,-.074,.243+.067*Math.abs(sin(4*t+j)),PI*.5+.38*sin(t*3+j),.68);
   if(id==='gift'||id==='ticketBooth')local('bunch',-.79,.291,.04,t*.396,.872)
  }
  for(let i=0;i<visitors;i++){
   const k=i<3?0:i%walk.length,step=[-1,0,1,0][Math.floor(t*6.67+i)%4];
   const [x,y,a]=walk[k](i*.381966+t*(.024+.001*(i%5)));
   add('walk'+step+(i%4),x-.107*sin(a)*sin(i*31),y+.107*cos(a)*sin(i*31),.282,a,.49+.061*(i%3));
  }
  for(const name of extra.decor)if(bank[name])add(name,name==='monument'?2.31:0,name==='monument'?6.419:0,name==='monument'? .288:0,0,1,1,name==='lanterns'?7:0)
  return cmds
 }
 function railHits(cam,project,level,hits){
  routes[level-1].forEach((p,i)=>{
   if(i%2)return;
   const [x,y,d]=project(cam,...p),r=820*.312/d;
   if(d>1)hits.push({x,y,d,rx:r,ry:r,path:true,id:'coaster',plot:0})
  })
 }
 // Two distant fountains of sparks behind the coaster, only at night in phase 5.
 function fireworks(c,cam,project,t,night){
  c.save();
  for(let j=0;j<2;j++){
   const q=mod(t+j*3.86,8.35);
   if(q>2.65)continue;
   const [x,y,d]=project(cam,j?5.15:-5.39,-9.41,4.14);
   if(d<2||y<0||y>690)continue;
   const k=820/d,f=Math.max(0,q-.81);
   c.strokeStyle=j?'#ffd379':'#ffb8db';c.lineCap='round';
   if(!f){
    const v=y+3.46*k*(1-q/.81)**2;
    c.lineWidth=2;c.beginPath();c.moveTo(x,v);c.lineTo(x,v+.19*k);c.stroke();
   }else for(let i=0;i<34;i++){
    const a=2.4*i,r=(1.61+.28*sin(i*7))*(1-Math.exp(-1.78*f))*k;
    const px=x+r*cos(a),py=y+r*sin(a)+k*.56*f*f;
    c.globalAlpha=clamp(1.47-.804*f)*night;c.lineWidth=i%3===0?2.54:1.55;
    c.beginPath();c.moveTo(px,py);c.lineTo(px-.1*k*cos(a),py-.11*k*(sin(a)+f));c.stroke()
   }
  }
  c.restore()
 }
 return {scene,train,railHits,fireworks}
})();
