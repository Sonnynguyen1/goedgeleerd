'use strict';
// Coordinates are in the same island space as the exported Blender meshes.
const LagoonScene=(()=>{
 const {plots,bank,slide}=LagoonData;
 const {PI,cos,sin,atan2}=Math;
 const clamp=x=>Math.min(1,Math.max(0,x));
 function slideAt(u){
  const q=clamp(u)*100,i=Math.min(99,Math.floor(q)),a=slide[i],b=slide[i+1];
  return [...a.map((v,k)=>v+(b[k]-v)*(q-i)),atan2(b[1]-a[1],b[0]-a[0])]
 }
 function vessel(t){
  // The excursion starts just outside the pier. The bow follows the tangent.
  const a=t*.212;
  return [.07+2.945*cos(a),6.93+1.047*sin(a),.017*sin(2.7*t),atan2(1.047*cos(a),-2.945*sin(a))]
 }
 function scene(builds,extra,t){
  const list=[],add=(id,x=0,y=0,z=0,a=0,s=1,h=s,k=0,pitch=0)=>list.push([id,x,y,z,a,s,h,k,pitch]);
  add('land');add('cascade',0,0,0,0,1,1,5);add('mist',0,0,0,0,1,1,6);add('leaves',0,0,0,0,1,1,1);add('sea',0,0,0,0,1,1,2);
  add('surf',0,0,0,0,1,1,3);add('lights',0,0,0,0,1,1,7);
  for(const b of builds){
   const {id}=b,[x,y,z]=plots[b.plot],lvl=extra.upgrades[id]||1;
   const a=LagoonData.angles[b.plot]+(b.turn||0)*PI/2,cs=cos(a),sn=sin(a);
   const p=extra.assembly?.id===id?clamp((t-extra.assembly.start)/.94):1;
   const rise=.025+.975*(1-(1-p)**3)+.052*sin(PI*p);
   const big=['tower','suites','garden','waterpark','pool','reception','boatRental'].includes(id);
   const s=big?1:1.16+.031*(lvl-1),h=s*rise*(big&&!bank[id+'_L2']&&id!=='suites'?1:1+.076*(lvl-1));
   function local(name,u,v,d,angle=0,scale=1,kind=0){
    add(name,x+s*(cs*u-sn*v),y+s*(sn*u+cs*v),z+d*h,a+angle,s*scale,h*scale,kind)
   }
   for(const [suffix,kind] of [['',0],['_glass',4],['_light',7],['_water',9]]){
    if(bank[id+suffix])local(id+suffix,0,0,0,0,1,kind)
   }
   if(id==='reception'){
    const stars=Math.min(5,1+Math.floor((builds.length-1)/17*4));
    for(let i=0;i<stars;i++)local('star',(i-(stars-1)/2)*.241,.634,1.216,0,1,7)
   }
   if(b.border&&id==='boatRental')local('edge'+b.border,0,.29,0,0,.46);
   else if(b.border)local('edge'+b.border,0,0,0,0,.91);
   if(lvl>1&&!bank[id+'_L2'])local('flag',id==='boatRental'? .51:.786,id==='boatRental'?0:-.793,0,0,.92);
   if(p<1)continue;
   if(id==='waterpark'){
    for(let i=0;i<2;i++){
     const u=(t*.156+i*.5)%1,[u1,v1,d,angle]=slideAt(.34*u+.66*u*u);
     local('rider',u1,v1,d+.014,angle,.861*clamp(23*Math.min(u,1-u)));
     if(u<.071)for(let j=0;j<7;j++){
      const q=u/.071;
      local('ball',.23*q*cos(j*2.7)-.16*q,.745+.15*q*sin(j*2.7),.16+1.15*q*(1-q),0,.41*(1-q),9)
     }
    }
   }
   if(id==='pool')for(let j=0;j<3;j++){
    const u=t*.95+j*2.1;
    local('swimmer',.52*cos(u),.116+.486*sin(u),.046+.011*sin(u*4),u+PI/2,.87)
   }
   if(id==='boatRental'){
    const [u,v,w,r]=vessel(t);
    add('boat0',u,v,w,r,1,1,0,.035*sin(t*2.7));
    add('wake',u,v,.012,r,1,1,3);
    add('boat1',5.376,6.11,.011*sin(t*2),PI/2,.837);
   }
   if(id==='dive'){
    for(let i=0;i<2;i++){
     const a=t*.325+PI*i;
     add('diver',10.29+.54*cos(a),2.93+1.34*sin(a),.018+.016*sin(4*t+i),atan2(1.34*cos(a),-.54*sin(a)),.86);
    }
   }
   if(id==='sports'){
    const u=t*2.31;
    local('ball',.456*cos(u),.23*sin(u*.5),.136+.146*sin(u)**2,0,.69);
    for(const k of [-1,1])local('walk0'+(k+1),.567*k,.23*sin(u*.5),.055,k>0?PI:0,.54)
   }
   if(id==='stage')for(let j=0;j<3;j++){
    local('stageSpot'+j,(j-1)*.52,.207,.975,0,.7+.28*sin(3.64*t+j*2));
    local('walk'+[0,1,0,-1][Math.floor(t*4+j)%4]+j,(j-1)*.321,-.074,.243+.067*Math.abs(sin(4*t+j)),PI*.5+.38*sin(t*3+j),.68)
   }
  }
  for(let i=0;i<Math.min(14,2+Math.floor(builds.length*.72));i++){
   const road=LagoonData.walks[i%3],u=(i*.618+t*(.012+i*.00039))%1*(road.length-1);
   const k=Math.floor(u),[x,y]=road[k],dx=road[k+1][0]-x,dy=road[k+1][1]-y;
   const a=atan2(dy,dx),j=[1,0,-1,0][Math.floor(t*6+i)%4],side=.105*sin(i*48);
   add('walk'+j+(i%3),x+dx*(u-k)-side*sin(a),y+dy*(u-k)+side*cos(a),.355,a,.59)
  }
  for(let i=0;i<5;i++){
   const a=t*.159+i*1.22;
   add('bird'+[0,1,0,-1][Math.floor(t*5+i)%4],9.1*cos(a),6.83*sin(a),2.71+.52*sin(2*a+i),atan2(6.83*cos(a),-9.1*sin(a)),.68)
  }
  if(extra.decor.includes('lanterns'))add('strings');
  for(const id of extra.decor)if(bank[id])add(id,id==='monument'? .642:0,id==='monument'?3.833:0,id==='monument'? .32:0,0,1,1,id==='lanterns'?7:0);
  return list
 }
 return {scene,slideAt,vessel}
})();
