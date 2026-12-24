'use strict';
// WebGL landscape with a transparent canvas for buttons, labels and input.
function makeLandscape(worldId,data){
 const fair=worldId==='park',beach=worldId==='hotel',alpine=worldId==='ski',mapName=fair?'WonderPark':beach?'Zonbaai Hotel':alpine?'Skigebied':'Boerderij';
 const {plots,bank,loop=[]}=data,PI=Math.PI,cos=Math.cos,sin=Math.sin;
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const vs=`
 precision highp float;
 attribute vec3 point,normal,color;
 uniform vec4 pose,form,eye,rightAxis,upAxis;
 uniform float clock,night;
 varying vec3 world,rgb,shade;
 vec2 turn(vec2 p,float a){return mat2(cos(a),sin(a),-sin(a),cos(a))*p;}
 void main(){
  vec3 p=point/512.,n=normal;
  float kind=form.z;
  if(kind==13.||kind==14.){
   // Cut at the nearest planting centre, keeping the whole plant together.
   float centre=.39*floor((p.x+.59)/.39+.5)-.59;
   float cut=smoothstep(-.072,.048,form.w-(kind==13.?centre:-centre));
   p.z=mix(p.z,.17,cut);
  }else if(form.w!=0.){p.xz=turn(p.xz,form.w);n.xz=turn(n.xz,form.w);}
  if(kind==8.){
   float phase=clock*3.1+pose.x+pose.y;
   float stepWeight=1.-smoothstep(.01,.14,p.z);
   float leg=sin(phase)*sign(p.x*p.y);
   p.x+=.035*leg*stepWeight;
   p.z+=.02*max(leg,0.)*stepWeight;
   p.z-=.036*smoothstep(.12,.25,p.x)*(.5+.5*sin(phase*.66));
  }
  p.xy=turn(p.xy,pose.w)*form.x;n.xy=turn(n.xy,pose.w);p.z*=form.y;
  p+=pose.xyz;
  if(kind==1.)p.xy+=vec2(.045,.018)*sin(clock*1.52+p.x*.72+p.y*.33)*clamp(point.z/540.,.18,1.);
  ${beach?`if(kind==3.)p.xy+=.064*normalize(p.xy+.01)*sin(2.1*clock+p.x*2.3+p.y);`:'if(kind==3.)p.y+=.16*sin(.77*clock+p.x*4.);'}
  if(kind==6.)p.z+=.072*sin(clock*4.8+p.x*12.);
  world=p;
  shade=vec3(.5+(p.xy+vec2(.65,.39)*p.z)/32.,(p.z+3.)/16.);
  float light=dot(n,normalize(vec3(-.65,-.39,1.)));
  rgb=color*(.78+.38*max(light,0.)+.055*n.z);
  vec4 v=vec4(p,1.);
  float depth=dot(eye,v);
  gl_Position=vec4(dot(rightAxis,v),dot(upAxis,v),${beach?'1.053*depth-3.63':'1.027*depth-1.85'},depth);
 }`;
 const fs=`
 precision highp float;
 uniform sampler2D shadows;
 uniform float clock,night;
 varying vec3 world,rgb,shade;
 uniform vec4 form;
 float lit(vec2 off){
  vec2 val=texture2D(shadows,shade.xy+off/1536.).rg;
  return step(val.x+val.y/255.,shade.z+.003);
 }
 void main(){
  float kind=form.z;vec3 col=rgb;
  float sun=1.;
  if(max(abs(shade.x-.5),abs(shade.y-.5))<.497){
   sun=.25*(lit(vec2(-.55,.55))+lit(vec2(.55,-.55))+lit(vec2(.55,.55))+lit(vec2(-.55,-.55)));
  }
  col*=mix(vec3(.66,.77,.84),vec3(1.),sun);
  if(kind==2.){
   vec2 p=world.xy;
   float w=sin(4.*p.x+sin(7.*p.y+clock*1.4))+sin(19.*p.y+clock*2.+sin(3.*p.x))+sin(p.x*3.+clock);
   float edge=sin(p.x*1.25+p.y*.6)+cos(1.7*p.y-.4*p.x);
   col=mix(vec3(.07,.57,.81),vec3(.23,.94,.87),clamp(.45+edge*.18+w*.05,0.,1.));
   ${beach?`float dr=sin(.91*p.x+.53*p.y+sin(.66*p.y+clock*.61))+.5*cos(p.x*2.7+.3*p.y);
   w=sin(4.5*p.x+dr+sin(7.*p.y+clock*1.4))+sin(19.*p.y+clock*2.+dr*2.2+sin(3.*p.x))+sin(p.x*3.+dr*1.4+clock);
   float reef=smoothstep(7.,10.4,length(p*vec2(.793,1.))+.18*w+.56*dr);
   col=mix(vec3(.16,.856,.812),vec3(.044,.481,.721),reef)+.045*w;
   col+=.116*(1.-reef)*pow(abs(sin(p.x*3.+sin(p.y*4.+clock))*.53+sin(p.y*4.+p.x+clock*.82)*.46),5.);`:''}
   col+=vec3(.42,.27,.15)*smoothstep(2.44,2.95,w);
   col*=.83+.17*sun;
  }
  if(kind==5.){
   float stream=sin(world.x*44.+sin(world.z*4.+clock*4.)*.43);
   float sparkle=sin(world.z*9.+clock*8.+stream*2.+world.x*11.);
   col+=.17+.115*stream+.06*sparkle;
  }
  if(kind==6.||kind==3.)col*=1.22;
  if(kind==9.)col+=.056+.028*sin(world.x*2.+sin(world.y*4.)+clock*.56)+.033*sin(world.y*1.71+world.x);
  ${alpine?'col*=vec3(.895,.956,1.02);':''}
  col*=mix(vec3(1.04,1.,.94),vec3(.34,.48,.76),night);
  ${alpine?`
  if(night>.001){
   vec3 p=world-vec3(0.,5.46,.54);
   float square=1.-smoothstep(.42,3.55,length(p*vec3(.69,1.,1.61)));
   float light=1.-smoothstep(.02,1.48,length(vec3(mod(p.x+1.15,2.3)-1.15,p.y+.98,p.z)));
   col+=night*rgb*(vec3(.37,.203,.044)*square+vec3(.38,.225,.083)*light);
   if(kind==10.)col+=night*rgb*vec3(.27,.225,.14);
   if(kind==9.)col+=night*vec3(.064,.2,.24)*square;
  }`:''}
  ${beach?`
  if(kind==3.){
   float foam=sin(world.x*3.1+world.y*4.+clock*2.)+.61*cos(world.x*7.2+clock);
   foam+=.26*sin(world.y*39.+world.x*34.+clock*2.1);
   if(foam<.18)discard;
   col=mix(vec3(.27,.873,.835),vec3(.891,1.,1.),smoothstep(.16,1.4,foam));
   col*=mix(vec3(1.),vec3(.33,.51,.73),night);
  }
  if(night>.001){
   vec3 q=world-vec3(0.,0.,.37);
   float path=abs(q.y-.39+.42*cos(.57*q.x));
   float bay=abs(q.y-3.21-.25*sin(1.51*q.x));
   float steps=abs(q.y+3.06-.025*q.x*q.x);
   float fall=1.-smoothstep(.01,.97,min(min(path,bay),steps));
   fall*=.67+.27*cos(2.95*q.x+sin(1.7*q.y));
   col+=night*rgb*vec3(.55,.28,.099)*fall*(1.-smoothstep(.3,1.65,abs(q.z)))*(1.-smoothstep(6.6,8.4,abs(q.x)));
   if(kind==9.)col+=vec3(.06,.45,.37)*night;
   if(kind==2.){
    vec2 rp=world.xy-vec2(10.9,-4.8);
    float beam=max(0.,dot(normalize(rp),vec2(cos(clock*.62),sin(clock*.62))));
    col+=night*vec3(.66,.65,.29)*pow(beam,88.)*(1.-smoothstep(2.,11.,length(rp)));
   }
  }`:''}
  ${fair?`
  if(night>.001){
   vec3 q=world-vec3(0.,.47,.38);
   vec2 path=abs(mod(q.xy+vec2(.02,1.42),vec2(3.018,2.81))-vec2(1.509,1.405));
   float fall=1.-smoothstep(.0,1.64,length(path));
   col+=night*rgb*vec3(.69,.362,.112)*fall*(1.-smoothstep(.3,1.75,abs(q.z)))*(1.-smoothstep(3.84,5.33,abs(q.y-2.)));
   if(kind==9.)col+=vec3(.07,.41,.42)*night;
   if(kind==11.)col+=night*rgb*vec3(.81,.52,.49);
   float square=1.-smoothstep(.48,2.52,length(world-vec3(0.,6.26,1.3)));
   float castle=1.-smoothstep(.6,2.86,length(world-vec3(0.,-5.22,1.2)));
   col+=night*rgb*(square*vec3(.64,.36,.11)+castle*vec3(.47,.32,.49));
   if(kind==12.){
    float seq=.5+.5*cos(clock*2.7-world.x*1.63+world.y*1.3-world.z);
    col=mix(vec3(.37,.95,1.),vec3(1.,.61,.24),seq);
   }
  }`:''}
  if(kind==4.)col=mix(col,vec3(1.,.76,.29),night);
  if(kind==7.)col=vec3(1.,.83,.4);
  float fog=smoothstep(${beach?'23.,38.':alpine?'24.,46.':'22.,44.'},1./gl_FragCoord.w);
  gl_FragColor=vec4(mix(col,mix(vec3(.69,.88,.94),vec3(.09,.17,.34),night),fog*.91),1.);
 }`;
 const depthVS=vs.slice(0,vs.indexOf('  float light='))+' gl_Position=vec4(shade.xy*2.-1.,1.-2.*shade.z,1.);}';
 const depthFS='precision highp float;void main(){float v=(1.-gl_FragCoord.z)*255.;gl_FragColor=vec4(floor(v)/255.,fract(v),0.,1.);}';
 function program(g,a,b){
  const prog=g.createProgram();
  for(const [type,src] of [[g.VERTEX_SHADER,a],[g.FRAGMENT_SHADER,b]]){
   const s=g.createShader(type);g.shaderSource(s,src);g.compileShader(s);
   if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(s));
   g.attachShader(prog,s);g.deleteShader(s)
  }
  ;['point','normal','color'].forEach((name,i)=>g.bindAttribLocation(prog,i,name));
  g.linkProgram(prog);
  if(!g.getProgramParameter(prog,g.LINK_STATUS))throw Error(g.getProgramInfoLog(prog));
  const result={prog};for(const k of ['pose','form','eye','rightAxis','upAxis','clock','night'])result[k]=g.getUniformLocation(prog,k);
  return result
 }
 function graphics(surface,data){
  const g=surface.getContext('webgl',{alpha:false,antialias:true,preserveDrawingBuffer:false,powerPreference:'low-power'});
  if(!g)throw Error('WebGL ontbreekt');
  const main=program(g,vs,fs),depth=program(g,depthVS,depthFS);
  const buffer=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,buffer);g.bufferData(g.ARRAY_BUFFER,data,g.STATIC_DRAW);
  [g.SHORT,g.BYTE,g.UNSIGNED_BYTE].forEach((type,i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,3,type,i!==0,12,[0,6,9][i])});
  const fbo=g.createFramebuffer(),rbo=g.createRenderbuffer(),texture=g.createTexture();
  g.bindTexture(g.TEXTURE_2D,texture);
  g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1536,1536,0,g.RGBA,g.UNSIGNED_BYTE,null);
  for(const par of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,par,g.NEAREST);
  for(const par of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,par,g.CLAMP_TO_EDGE);
  g.bindRenderbuffer(g.RENDERBUFFER,rbo);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT16,1536,1536);
  g.bindFramebuffer(g.FRAMEBUFFER,fbo);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,texture,0);
  g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,rbo);
  if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('Schaduwbuffer ontbreekt');
  g.enable(g.DEPTH_TEST);
  let prev='';
  function pass(pr,commands,cam,t,n){
   const shadow=pr===depth;
   g.useProgram(pr.prog);
   g.bindTexture(g.TEXTURE_2D,shadow?null:texture);
   g.bindFramebuffer(g.FRAMEBUFFER,shadow?fbo:null);
   g.viewport(0,0,shadow?1536:surface.width,shadow?1536:surface.height);
   g.clearColor(shadow?0:.69-.60*n,shadow?0:.88-.71*n,shadow?0:.94-.6*n,1);
   g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
   g.uniform1f(pr.clock,t);g.uniform1f(pr.night,n);
   if(!shadow){g.uniform4fv(pr.eye,cam.eye);g.uniform4fv(pr.rightAxis,cam.right);g.uniform4fv(pr.upAxis,cam.up)}
   for(const [id,x,y,z,yaw,size,h,kind,blade] of commands){
    if(shadow&&(kind===2||kind===3||kind===6))continue;
    const mesh=bank[id];if(!mesh)continue;
    g.uniform4f(pr.pose,x,y,z,yaw);g.uniform4f(pr.form,size,h,kind,blade);
    g.drawArrays(g.TRIANGLES,mesh[0],mesh[1])
   }
  }
  return (commands,cam,t,n,key)=>{
   if(key!==prev){pass(depth,commands,cam,t,n);prev=key}
   pass(main,commands,cam,t,n)
  }
 }
 const animals={coop:[['chicken',.36,.41],['chicken',-.33,.48],['chicken',.49,-.13]],pasture:[['cow',-.35,-.3],['cow',.28,.101],['cow',-.4,.48]],sheep:[['sheep',-.35,-.3],['sheep',.28,.28],['sheep',-.4,.48]],pigsty:[['pig',.38,.47],['pig',-.22,.42]],horse:[['horse',.25,.42]],pond:[['duck',-.32,.15],['duck',.26,-.17]]};
 const lengths=[0];for(let i=1;i<loop.length;i++)lengths.push(lengths[i-1]+Math.hypot(loop[i][0]-loop[i-1][0],loop[i][1]-loop[i-1][1]));
 function travel(d){
  d=(d%lengths.at(-1)+lengths.at(-1))%lengths.at(-1);
  const i=lengths.findIndex(v=>v>d),k=(d-lengths[i-1])/(lengths[i]-lengths[i-1]);
  return loop[i].map((v,j)=>loop[i-1][j]*(1-k)+v*k)
 }
 function route(d,side=0){
  const [x,y,z]=travel(d),a=travel(d-.14),b=travel(d+.14),r=Math.atan2(b[1]-a[1],b[0]-a[0]);
  return [x-side*sin(r),y+side*cos(r),z,r]
 }
 function scene(builds,extra,t){
  const list=baseScene(builds,extra,t);
  // Architectural pieces inherit the parent's exact pose, including its
  // orientation, assembly animation and scale. Upgrades remain cumulative.
  const length=list.length;
  for(let i=0;i<length;i++){
   const [id,x,y,z,yaw,s,h]=list[i],level=extra.upgrades[id]||1;
   if(level<2||!bank[id+'_L2'])continue;
   for(let j=2;j<=level;j++){
    const name=id+'_L'+j;
    for(const [suffix,kind] of [['',0],['_glass',4],['_light',7],['_water',9]]){
     if(bank[name+suffix])list.push([name+suffix,x,y,z,yaw,s,h,kind,0])
    }
   }
  }
  return list
 }
 function baseScene(builds,extra,t){
  if(fair)return FairScene.scene(builds,extra,t);
  if(beach)return LagoonScene.scene(builds,extra,t);
  if(alpine)return AlpineScene.scene(builds,extra,t);
  const list=[],add=(id,x=0,y=0,z=0,yaw=0,s=1,h=s,k=0,b=0)=>list.push([id,x,y,z,yaw,s,h,k,b]);
  add('land');add('leaves',0,0,0,0,1,1,1);add('river',0,0,0,0,1,1,2);add('foam',0,0,0,0,1,1,3);
  add('falls',0,0,0,0,1,1,5);add('spray',0,0,0,0,1,1,6);add('glow',0,0,0,0,1,1,7);
  const occupied=new Set(builds.map(b=>b.plot));if(extra.pavilion)occupied.add(25);
  plots.forEach((p,i)=>{if(p&&!occupied.has(i))add('meadow'+i,0,0,0,0,1,1,1)});
  if(extra.pavilion)add('pav'+extra.pavilion,...plots[25]);
  if(extra.decor.includes('flowers'))add('flowers');
  if(extra.decor.includes('lanterns'))add('lanterns',0,0,0,0,1,1,7);
  if(extra.decor.includes('monument'))add('monument',-.66,5.93,.29);
  for(const b of builds){
   const id=b.id,[x,y,z]=plots[b.plot],a=(b.turn||0)*PI/2,lvl=extra.upgrades[id]||1;
   const f=extra.assembly?.id===id?clamp((t-extra.assembly.start)/.94,0,1):1;
   const rise=.03+.97*(1-Math.pow(1-f,3))+.09*sin(f*PI);
   const crop=id in extra.growth,s=(id==='barn'?1.16:1.04)+(lvl-1)*.025,h=s*rise*(crop? .48+.52*(extra.growth[id]??1) : 1+(lvl-1)*.095);
   add(id,x,y,z,a,s,h);
   if(bank[id+'_glass'])add(id+'_glass',x,y,z,a,s,h,4);
   const local=(u,v)=>[x+s*(cos(a)*u-sin(a)*v),y+s*(sin(a)*u+cos(a)*v)];
   if(id==='windmill')add('blades',...local(0,.43),z+1.13*h,a,s,h,0,t*.84);
   if(b.border)add('edge'+b.border,x,y,z,a,1,rise);
   if(lvl>1&&!bank[id+'_L2'])add('flag',...local(.78,-.77),z,a,.8,.82+(lvl-2)*.32);
   for(const [i,[pet,u,v]] of (animals[id]||[]).entries()){
    const phase=t*.85+i*2.7,w=pet==='duck'? .146 : .068;
    const scale=pet==='sheep'||pet==='duck'? .86 : 1;
    const feeding=pet==='cow'&&i===1?clamp(Math.min(t%18-4.1,14.8-t%18)*.74,0,1):0;
    const facing=(.36*sin(phase)+(i%2?PI:0))*(1-feeding)+feeding*PI/2;
    add('pet_'+pet,...local(u+w*sin(phase)*(1-feeding),v+w*.6*cos(phase)+feeding*.038),z+(id==='pond'? .104*h : .006),a+facing,s*scale*rise,s*scale*rise,pet==='duck'?0:8);
   }
   if(id==='pasture'){
    const u=t%18,f=clamp(Math.min(u,18-u)/5,0,1),v=1.228-f*.604;
    const step=f===1?0:[0,1,0,-1][Math.floor(t*7)%4];
    add('farmer'+step,...local(.29,v),z,a+(u>13?1:-1)*PI/2,.67);
    add('trough',...local(.26,.497),z,a,.79);
    if(u>5.28)add('hay',...local(.26,.497),z,a,.79,Math.min(.79,(u-5.28)*3,(18-u)*.3));
    else add('hay',...local(.29,v-.135),z+.142,a,.6)
   }
   if(id==='market'){
    for(let i=0;i<3;i++){
     const u=(t+i*6)%18;
     if(u>=6&&u<9)continue;
     const enter=u<6,v=enter?u/6:1-(u-9)/9;
     const f=clamp((v-.91)/.09,0,1),scale=.627*(1-f);
     add('walker'+[0,-1,0,1][Math.floor(t*7+i)%4],...local(.05*(i-1),1.37-.96*v),z+.018,a+(enter?-1:1)*PI/2,scale)
    }
   }
   if(id==='field'||id==='corn'){
    const working=builds.some(v=>v.id==='tractor')&&id===(builds.some(v=>v.id==='corn')?'corn':'field');
    const order=[0,1,2,3,4,3,2,1],cycle=5.1,u=t/cycle,leg=Math.floor(u)%8,time=u%1;
    for(let j=0;j<5;j++){
     let growth=1;
     if(working){
      let ago=0;while(order[(leg+8-ago)%8]!==j)ago++;
      growth=ago===0?1:clamp((time+ago-1)*.84,.028,1)
     }
     const active=working&&j===order[leg];
     add(id+'row'+j,x,y,z+.171*h*(1-growth),a,s,h*growth,active?13+leg%2:0,active?1.28*clamp(time/.78,0,1)-.531:0)
    }
    if(working){
     const dir=leg%2===0?1:-1,from=order[leg],to=order[(leg+1)%8];
     const turn=clamp((time-.78)/.22,0,1)*PI;
     const tx=dir*(1.28*clamp(time/.78,0,1)-.64+.15*sin(turn)),ty=.3*(from-2+(to-from)*(.5-.5*cos(turn)));
     const facing=a+(dir===1?0:PI)+turn*dir*(to-from);
     tractor(...local(tx,ty),z+.185*h,facing,.629*rise)
    }
   }
   if(id==='tractor'&&!builds.some(v=>['field','corn'].includes(v.id)))tractor(...route(.68*t),.92*rise)
  }
  function tractor(tx,ty,tz,dir,scale){
    add('engine',tx,ty,tz,dir,scale);
    for(const side of [-1,1])for(const [axle,radius] of [[-.22,.19],[.24,.13]]){
     const u=axle*.92*scale,v=side*.242*.92*scale,r=radius*.92*scale;
     add('spokes',tx+u*cos(dir)-v*sin(dir),ty+u*sin(dir)+v*cos(dir),tz+r,dir,r*5,r*5,0,-t*.68/(radius*.92*.92))
    }
  }
  // Pickup van pauses beside the shop. The load appears at the loading stop.
  if(builds.some(b=>b.id==='market')){
   const total=lengths.at(-1),u=(t*.733+total-3)% (total+4);
   const p=route(u<4?6.26:6.26+u-4,-.038);
   add('truck',...p,.77);
   if(u>=2&&u<total*.62){
    const up=clamp((u-2)*1.5,0,1);
    add('cargo',p[0],p[1],p[2]+.32*(1-up),p[3],.77*up)
   }
  }
  for(let i=0;i<Math.min(5,1+Math.floor(builds.length/4));i++){
   const d=i*5.26+t*.36+1.87;
   add('walker'+[0,1,0,-1][Math.floor(t*6+i)%4],...route(d,.245),.66)
  }
  return list
 }
 const home=()=>fair?{angle:.145,tilt:.685,x:0,y:.716,zoom:1}:beach?{angle:.19,tilt:.741,x:0,y:.73,zoom:1}:alpine?{angle:.16,tilt:.55,x:0,y:1.55,zoom:1}:({angle:.24,tilt:.71,x:0,y:-.88,zoom:1});
 let camera=home();
 function basis(v){
  const {angle:a,tilt,x,zoom}=v,f=2.16;
  // Looking downhill, centre the view further up the mountain to keep the summit in frame.
  const back=alpine?Math.max(0,-cos(a))*clamp(2-zoom,0,1):0;
  const y=v.y-1.6*back,dist=(fair?20.49:beach?19.23+1.9*Math.max(0,-sin(a))*clamp(2-zoom,0,1):alpine?18.95+1.25*back:17.4)/zoom;
  const b=alpine?Math.max(tilt,.47+.41*Math.max(0,-cos(a))):tilt;
  const z=fair?(v.z??.97):beach?(v.z??.693):alpine?(v.z??(1.94+clamp((zoom-1)/1.3,0,1)*(AlpineScene.ground(y)-1.21))):.48;
  const row=(i,j,k,w=0)=>[i,j,k,w-i*x-j*y-k*z];
  const right=row(cos(a)*f*760/1200,-sin(a)*f*760/1200,0);
  const up=row(-sin(a)*sin(b)*f,-cos(a)*sin(b)*f,cos(b)*f);
  const eye=row(-sin(a)*cos(b),-cos(a)*cos(b),-sin(b),dist);
  return {right,up,eye}
 }
 function project(cam,x,y,z){
  const dot=r=>x*r[0]+y*r[1]+z*r[2]+r[3],d=dot(cam.eye);
  return [600*(1+dot(cam.right)/d),380*(1-dot(cam.up)/d),d]
 }
 // UI controls and projected hit areas share the exact same camera as the shaders.
 let surface,drawGL,loading,overlay,failed=false,light='auto',hits=[],hover=-1;
 const active=()=>!!(drawGL&&!failed&&currentKey===worldId&&overlay&&overlay===el('mapCanvas'));
 const center=plot=>project(basis(camera),...plots[plot]);
 const sun=t=>light==='auto'?clamp((-.53-cos(t*.031))*3,0,1):light==='night'?1:0;
 function hud(canvas,cam,builds,extra,selected,t,night){
  const c=canvas.getContext('2d'),scale=canvas.width/1200;
  c.setTransform(scale,0,0,scale,0,0);c.clearRect(0,0,1200,760);
  const marker=clamp(1200/(canvas.clientWidth||900),.88,1.58);
  const dot=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()};
  hits=[];
  if(alpine)AlpineScene.snow(c,cam,t,builds,project,night);
  if(night>.01){
   for(const [x,y,z] of (fair||beach||alpine)?data.lamps:[[-6.07,1.78,1.1],[-.39,1.46,1.03],[4.57,1.51,1.47],[1.98,5.93,1.11],[4.52,-1.06,1.41],[-3.36,-1.86,.94],[-1.61,3.98,1.02],[6.1,-1.84,1.35],[-5.41,-3.32,1.15],[1.8,-4.15,1.24]]){
    const [u,v,d]=project(cam,x,y,z);if(d<=1)continue;
    const r=500/d,g=c.createRadialGradient(u,v,0,u,v,r);
    g.addColorStop(0,'rgba(255,230,121,'+night*.9+')');g.addColorStop(1,'rgba(255,177,53,0)');dot(u,v,r,g)
   }
  }
  const tags=[],plan=fair?WorldArt.parkPlan(builds):null;
  for(const [plot,loc] of plots.entries()){
   if(!loc)continue;
   const [x,y,z]=loc,[u,v,d]=project(cam,x,y,z);
   if(d<1||u<-120||v<-100||u>1320||v>940)continue;
   const b=builds.find(b=>b.plot===plot);
   const id=plot===25&&extra.pavilion?'pavilion':b?.id;
   const move=extra.moving&&WorldArt.choices(worldId,extra.moving).includes(plot)&&!id;
   const site=WorldArt.reservedFor(worldId,plot);
   const lot=!id&&(site!=='snowpark'||builds.some(b=>b.id==='slope'))&&!extra.moving&&extra.showLots&&site&&WorldArt.fixedPlot(worldId,site)===plot&&!builds.some(b=>b.id===site);
   const gold=move||extra.guidePlot===plot||!!(site&&plan?.required===site);
   const visible=lot&&(!plan||plan.available.includes(site))&&(extra.guidePlot===null||gold)||move;
   if(!id&&!visible)continue;
   const extent=Math.max(bank[id]?.[2]||0,bank[id+'_L'+extra.upgrades[id]]?.[2]||0);
   const height=id==='wheel'?3.69*(1+.085*((extra.upgrades.wheel||1)-1)):
    id==='parkGate'?1.482*extent*(1+.085*((extra.upgrades.parkGate||1)-1)):
    id==='pavilion'?2:extent*(1.02+.1*((extra.upgrades[id]||1)-1));
   const top=project(cam,x,y,z+height)[1];
   const k=820/d,rx=k*(id?1.04:.76),ry=k*.63;
   hits.push({plot,id,x:u,base:v,y:(v+top)/2,rx,ry:ry+Math.abs(v-top)*.5,d});
   if(id==='wheel'){
    // The gondolas extend beyond the footprint of the supports.
    for(let i=0;i<24;i++){
     const a=i*PI/12,[px,py,depth]=project(cam,x+1.559*cos(a),y,z+height*(2.108+1.559*sin(a))/3.69);
     if(depth>1)hits.push({plot,id,x:px,y:py,rx:266/depth,ry:355/depth,d:depth,path:true})
    }
   }
   if(selected===plot||hover===plot||gold){
    c.beginPath();for(let i=0;i<33;i++){const a=i/32*2*PI,p=project(cam,x+cos(a)*1.02,y+sin(a)*1.02,z+.035);c.lineTo(p[0],p[1])}
    c.strokeStyle=gold?'#ffdc51':'#fffad1';c.lineWidth=3*marker;c.stroke()
   }
   const badge=extra.businessBadges[id];
   if(visible||badge||id==='pavilion'){
    const r=marker*(gold?19:visible?13:11),cy=(id?top:v)-r*.76-(gold?3*sin(t*3):0);
    tags.push({plot,id,x:u,y:cy,d,rx:r+5,ry:r+5,r,gold,visible,badge})
   }
  }
  if(fair&&builds.some(b=>b.id==='coaster')){
   FairScene.railHits(cam,project,extra.coasterLevel||1,hits);
   if(extra.coasterLevel===5&&night>.24)FairScene.fireworks(c,cam,project,t,night)
  }
  if(alpine)AlpineScene.routeHits(cam,project,builds,extra,hits,selected,hover,c);
  hits.sort((a,b)=>a.d-b.d);tags.sort((a,b)=>b.d-a.d);
  for(const h of tags){
   const {x,r,gold,visible,badge,plot}=h;
   // A tall roof can line up with the entrance of the next plot after a turn.
   // Keep the badge on its own building and leave that entrance tappable.
   const own=hits.find(p=>p.plot===plot&&!p.path);
   if(own&&!visible&&hits.some(p=>!p.r&&!p.path&&p!==own&&Math.hypot(p.x-x,p.base-h.y)<r+18))h.y=own.y;
   const y=h.y;
   hits.unshift(h);
   if(badge==='ready'&&typeof incomeArt!=='undefined'&&incomeArt?.naturalWidth){
    c.drawImage(incomeArt,x-1.42*r,y-1.32*r,r*2.84,r*2.69);
    continue
   }
   dot(x,y+3,r+2,'#183e396a');dot(x,y,r+2,'#fff9d8');
   dot(x,y,r,gold?'#ffbf2c':visible?hover===plot?'#156549':'#287d5b':badge==='service'?'#d46533':'#ffce55');
   c.lineWidth=r*.23;c.strokeStyle=gold?'#6c4012':'#fffdf2';c.lineCap='round';
   if(visible){
    c.beginPath();c.moveTo(x-r*.44,y);c.lineTo(x+r*.44,y);c.moveTo(x,y-r*.44);c.lineTo(x,y+r*.44);c.stroke()
   }else{
    c.fillStyle=badge==='service'?'white':'#714717';c.textAlign='center';c.textBaseline='middle';c.font='900 '+r*1.35+'px Nunito, sans-serif';c.fillText(badge==='service'?'!':badge?'€':'★',x,y+1)
   }
  }
  if(hover>=0&&mapDialogMode!=='building'){
   const h=hits.find(it=>it.plot===hover&&!it.path)||hits.find(it=>it.plot===hover);
   if(h){
    const label=h.id==='pavilion'?'Sterrenpaviljoen':worlds[worldId].plots.find(it=>it[0]===(h.id||WorldArt.reservedFor(worldId,hover)))?.[1];
    if(label){
     const hint=extra.businessBadges[h.id]==='ready'?label+' · Opbrengst ophalen':label;
     c.font='800 18px Nunito, sans-serif';const w=c.measureText(hint).width+26,xx=clamp(h.x-w/2,4,1196-w),yy=clamp(h.y-h.ry-41,5,716);
     c.fillStyle='#153e39ed';c.beginPath();c.roundRect(xx,yy,w,34,10);c.fill();c.fillStyle='#fffbea';c.textAlign='center';c.textBaseline='middle';c.fillText(hint,xx+w/2,yy+18)
    }
   }
  }
 }
 function hit(e){
  const r=overlay.getBoundingClientRect(),x=(e.clientX-r.left)*1200/r.width,y=(e.clientY-r.top)*760/r.height;
  const near=hits.filter(p=>((x-p.x)/p.rx)**2+((y-p.y)/p.ry)**2<=1);
  return near.find(p=>p.r&&Math.hypot(x-p.x,y-p.y)<p.r*.85)||
   near.find(p=>!p.r&&!p.path&&Math.hypot(x-p.x,y-p.base)<Math.min(18,p.rx*.35))||
   near.find(p=>p.r)||near.sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0]||null
 }
 function paint(canvas,builds,selected,t,extra){
  if(!active()||canvas!==overlay)return false;
  const cam=basis(camera),night=sun(t);
  const key=JSON.stringify([builds.map(b=>[b.id,b.plot,b.turn,b.border]),extra.upgrades,extra.coasterLevel,extra.pavilion,extra.decor,Math.floor(t*2)]);
  drawGL(scene(builds,extra,t),cam,t,night,key);
  hud(canvas,cam,builds,extra,selected,t,night);
  return true
 }
 function update(){
  if(!active())return;
  renderMap();
  if(mapDialogMode==='building')positionBuildingPopover()
 }
 function zoom(idx,reset=false){
  if(!active())return;
  if(reset)camera=home();
  if(idx===0){camera.x=0;camera.y=home().y}
  camera.zoom=MAP_ZOOMS[idx];mapZoomByWorld[worldId]=idx;
  el('zoomPercent').textContent=Math.round(100*camera.zoom)+'%';
  el('zoomOut').disabled=idx===0;el('zoomIn').disabled=idx===MAP_ZOOMS.length-1;
  el('mapContent').style.width='100%';
  el('mapViewport').scrollLeft=el('mapViewport').scrollTop=0;
  update()
 }
 function focus(plot){
  if(!active()||!plots[plot])return;
  const [u,v]=center(plot);
  // In het overzicht staat alles al in beeld. Schuif dan alleen bij als de plek echt buiten de rand valt.
  const far=mapZoomByWorld[worldId]===0?-140:0;
  if(u<140+far||u>1060-far||v<130+far||v>665-far*.7){
   camera.x=plots[plot][0];camera.y=plots[plot][1];update()
  }
 }
 function rotate(a){camera.angle+=a;update()}
 function controls(){
  const view=el('mapViewport'),buttons=el('farmCamera');
  buttons.hidden=false;
  el('farmLight').textContent=({day:'Dag',night:'Nacht',auto:'Dag/nacht'})[light];
  view.classList.toggle('valley-on',true);
  view.setAttribute('aria-label',mapName+' in 3D. Sleep om te draaien. Na inzoomen sleep je om te verplaatsen. Gebruik de pijltjestoetsen om te draaien.');
  overlay.setAttribute('aria-label',mapName+' in 3D met bouwplekken. Gebruik ook Bouwen of Mijn gebouwen.');
  overlay.before(surface);camera=home();zoom(0);
  if(mapDialogMode==='building')positionBuildingPopover()
 }
 function bindEvents(c){
  let drag=null;
  const view=el('mapViewport');
  el('farmCamera').addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.id==='farmLight'){
    light=light==='auto'?(sun(motionTime)<.5?'night':'day'):light==='night'?'day':'auto';
    b.textContent=({day:'Dag',night:'Nacht',auto:'Dag/nacht'})[light];update()
   }else if(b.dataset.orbit)rotate(Number(b.dataset.orbit)*PI/6)
  });
  view.addEventListener('keydown',e=>{
   if(!active()||e.target!==view)return;
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){rotate(e.key==='ArrowRight'?PI/12:-PI/12);e.preventDefault()}
   if(e.key==='Home'){zoom(0,true);e.preventDefault()}
  });
  c.addEventListener('pointerdown',e=>{
   if(!active()||e.button!==0||!e.isPrimary)return;
   mapDragged=false;drag={x:e.clientX,y:e.clientY,id:e.pointerId,cam:{...camera},orbit:camera.zoom===1||e.shiftKey};
   c.setPointerCapture?.(e.pointerId)
  });
  c.addEventListener('pointermove',e=>{
   if(!active())return;
   if(!drag){const h=hit(e)?.plot??-1;if(h!==hover){hover=h;c.style.cursor=h>=0?'pointer':'grab';if(motionPaused)update()}return}
   if(e.pointerId!==drag.id)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!mapDragged&&Math.hypot(dx,dy)<6)return;
   if(!mapDragged&&mapDialogMode==='building'){closeMapDialog();selectedPlot=null}
   hover=-1;mapDragged=true;
   const initial=drag.cam;
   if(drag.orbit){
    camera.angle=initial.angle-dx/c.clientWidth*PI*1.5;
    camera.tilt=clamp(initial.tilt+dy/c.clientHeight,.48,1.13)
   }else{
    const a=initial.angle,k=(fair?30:beach?28.2:alpine?30.4:25.4)/(c.clientWidth*camera.zoom);
    camera.x=clamp(initial.x-k*(dx*cos(a)+dy*sin(a)/sin(initial.tilt)),fair?-9:beach?-8:alpine?-7:-6,fair||beach?8:alpine?7:6);
    camera.y=clamp(initial.y-k*(-dx*sin(a)+dy*cos(a)/sin(initial.tilt)),fair?-9:beach?-8:alpine?-7:-6,fair||beach?8:alpine?7:6)
   }
   if(motionPaused)update()
  });
  for(const name of ['pointerup','pointercancel','lostpointercapture'])c.addEventListener(name,e=>{if(drag?.id===e.pointerId){drag=null;if(mapDragged)update()}});
  c.addEventListener('pointerleave',()=>{hover=-1;if(motionPaused)update()})
 }
 function load(ready){
  if(typeof document.createElement!=='function'||typeof window.WebGLRenderingContext==='undefined'||failed)return;
  if(drawGL){ready();return}
  const filename=fair?'fair':beach?'lagoon':alpine?'alpine':'valley';
  if(!loading)loading=fetch(rwBundle[filename+'.bin']).then(r=>{
   if(!r.ok)throw Error('Kaart niet geladen');return r.arrayBuffer()
  }).then(async data=>{
   const magic=new Uint8Array(data,0,2);
   if(magic[0]===31&&magic[1]===139){
    const raw=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'));
    data=await new Response(raw).arrayBuffer()
   }
   const length=Math.max(...Object.values(bank).map(m=>m[0]+m[1]))*12;
   if(data.byteLength!==length)throw Error('Onvolledige kaart');
   surface=document.createElement('canvas');surface.width=window.innerWidth<750?1080:1560;surface.height=surface.width*760/1200;
   surface.id='valleyGL';surface.setAttribute('aria-hidden','true');
   drawGL=graphics(surface,data);
   surface.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    failed=true;drawGL=null;
    if(overlay===el('mapCanvas')&&currentKey===worldId){
     surface.remove();el('mapViewport').classList.toggle('valley-on',false);el('farmCamera').hidden=true;setMapZoom(0);renderMap()
    }
   })
   surface.addEventListener('webglcontextrestored',()=>{
    failed=false;loading=null;surface=null;overlay=null;
    if(currentKey===worldId&&view==='game'&&tab==='world')mount();
    else if(view==='lobby'&&selectedWorld===worldId)welcome()
   })
  }).catch(err=>{failed=true;console.warn('Eenvoudige kaart in gebruik.',err.message)});
  loading.then(ready)
 }
 function mount(){
  if(currentKey!==worldId)return;
  const canvas=el('mapCanvas');
  load(()=>{
   if(!canvas||canvas!==el('mapCanvas')||currentKey!==worldId)return;
   if(failed){renderMap();return}
   overlay=canvas;hover=-1;bindEvents(canvas);controls()
  })
 }
 function welcome(){
  if(drawGL||failed||loading)return;
  load(()=>{
   if(!failed&&view==='lobby'){drawHome(worldId);gameTour.draw()}
  })
 }
 function preview(canvas,builds,extras,t,plot=null){
  if(!drawGL||failed)return false;
  const camera=home(),close=plot!==null&&plots[plot];
  if(close){camera.x=close[0];camera.y=close[1];camera.angle=.44;camera.tilt=.61;camera.zoom=2.95;
   if(fair){
    camera.z=plot===2||plot===10?2.287:1.207;camera.zoom=plot===2||plot===10?2.36:3.26;
    if(plot===0)Object.assign(camera,{angle:.104,tilt:.765,y:-4.68,zoom:1.785})
   }
   if(beach){camera.z=close[2]+(plot===8?1.845:plot===21?1.22:.60);camera.zoom=plot===8?2.16:plot===21?2.73:3.47}
   if(alpine){
    camera.z=close[2]+.57;camera.angle=.19;
    if(plot===1||plot===18)Object.assign(camera,home(),{z:1.82});
    if(plot===6)camera.zoom=2.34
   }
  }
  const data={growth:{},upgrades:{},decor:[],...extras,assembly:null};
  drawGL(scene(builds,data,t),basis(camera),t,0,'preview:'+builds.map(b=>b.id+'-'+b.plot).join()+':'+Math.floor(t));
  const c=canvas.getContext('2d');c.setTransform(1,0,0,1,0,0);
  const height=Math.min(surface.height,surface.width*canvas.height/canvas.width);
  c.drawImage(surface,0,(surface.height-height)*.5,surface.width,height,0,0,canvas.width,canvas.height);
  if(active())paint(overlay,current().builds,selectedPlot,motionTime,businessExtras());
  return true
 }
 // Posters keep other worlds off the GPU until the player visits them.
 const busy=()=>!!loading&&!failed&&!drawGL;
 let poster;
 function cover(canvas){
  if(drawGL||failed||typeof Image==='undefined'||typeof window.WebGLRenderingContext==='undefined')return false;
  if(!poster){
   poster=new Image();
   poster.onload=()=>{
    if(view==='lobby'){drawHome(worldId);gameTour.draw()}
    else if(currentKey===worldId&&busy()&&el('mapCanvas'))renderMap()
   };
   poster.src=rwBundle['cover-'+worldId+'.webp']
  }
  const c=canvas.getContext('2d');
  c.setTransform(1,0,0,1,0,0);
  if(poster.naturalWidth)c.drawImage(poster,0,0,canvas.width,canvas.height);
  else{c.fillStyle='#badcb1';c.fillRect(0,0,canvas.width,canvas.height)}
  return true
 }
 return {mount,active,paint,zoom,hit,center,focus,welcome,preview,busy,cover}
}
const incomeArt=typeof Image==='undefined'?null:new Image();
if(incomeArt)incomeArt.src=rwBundle['icons/collect.svg'];
const Valley=(()=>{
 const maps={farm:makeLandscape('farm',ValleyData)};
 if(typeof AlpineData!=='undefined')maps.ski=makeLandscape('ski',AlpineData);
 if(typeof LagoonData!=='undefined')maps.hotel=makeLandscape('hotel',LagoonData);
 if(typeof FairData!=='undefined')maps.park=makeLandscape('park',FairData);
 const methods={};
 for(const fn of ['mount','active','paint','zoom','hit','center','focus','busy'])methods[fn]=(...args)=>maps[currentKey]?.[fn](...args)??false;
 methods.cover=(key,canvas)=>maps[key]?.cover(canvas)??false;
 methods.welcome=(key='farm')=>maps[key]?.welcome();
 methods.preview=(...args)=>maps['farm'].preview(...args);
 methods.previewWorld=(key,...args)=>maps[key]?.preview(...args)??false;
 return methods
})();
