/* Original hand-drawn isometric worlds. Canvas geometry is rendered live;
   every purchased object is placed on an actual building plot. */
const WorldArt=(()=>{
const worlds={
 farm:{name:'Groene Boerderij',short:'Boerderij',icon:'🌱',description:'Verzorg dieren, verbouw gewassen en maak van je erf een bruisende boerderij.',tag:'Natuur & dieren',sky:['#9ed9e6','#e8f4cd'],earth:['#91c577','#a0d083','#a9d68b','#98c982'],side:['#729a57','#88b76a'],path:'#d9be8a',accent:'#3d9960',plots:[
 ['barn','Schuur',0,'Je eerste eigen boerderij.'],['field','Akker',30,'Plant wortels in je nieuwe akker.'],['coop','Kippenhok',50,'Geef je kippen een fijn verblijf.'],['greenhouse','Kas',75,'Verbouw groenten in elk seizoen.'],['silo','Graansilo',95,'Bewaar je graan en dierenvoer.'],['pasture','Koeienweide',120,'Ruimte voor vrolijke koeien.'],['windmill','Windmolen',150,'Maal graan tot meel.'],['orchard','Boomgaard',185,'Plant fruitbomen op je erf.'],['market','Boerderijwinkel',230,'Open je eigen streekwinkel.'],
 ['flowerfield','Bloemenveld',25,'Laat kleurrijke bloemen groeien.'],['beehives','Bijenstal',40,'Maak honing met je eigen bijen.'],['pond','Eendenvijver',55,'Een plonsplek voor eenden.'],['pigsty','Varkensstal',65,'Een modderig paradijs voor je varkens.'],['sheep','Schapenweide',75,'Laat de schapen grazen.'],['tractor','Tractorschuur',90,'Stal je tractor en gereedschap.'],['corn','Maïsveld',105,'Verbouwen en oogsten!'],['horse','Paardenstal',125,'Verzorg je eigen paard.'],['solar','Zonnepanelen',140,'Wek energie op voor je boerderij.'],['farmhouse','Boerderijhuis',155,'Een gezellig huis op je erf.'],['bakery','Dorpsbakkerij',175,'Bak brood van eigen graan.']] },
 ski:{name:'Sneeuwtop Resort',short:'Skigebied',icon:'🏔️',description:'Trotseer de bergen en bouw liften, pistes en knusse berghutten.',tag:'Bergen & avontuur',sky:['#a4cfe6','#e8f4fa'],earth:['#e8f4f4','#d8eaf0','#f3faf9'],side:['#91b6c8','#a7c8d6'],path:'#bacfda',accent:'#4388b6',plots:[
 ['chalet','Berghut',0,'Je eerste hut in de sneeuw.'],['slope','Skipiste',30,'Leg de blauwe en groene piste aan. Bij niveau 2 en 3 komen de rode en zwarte afdaling erbij.'],['rental','Skiverhuur',50,'Verhuur ski’s en snowboards.'],['lift','Dalstation stoeltjeslift',75,'Bouw het vertrekstation in het dal.'],['cafe','Bergcafé',95,'Warme chocomelk na het skiën.'],['cabin','Vakantiechalet',120,'Een knusse plek om te slapen.'],['snowpark','Pisteschansen',150,'Vorm twee sneeuwschansen in de blauwe en groene piste. Skiërs springen zodra de bijbehorende lift open is.'],['gondola','Dalstation gondellift',145,'Bouw het vertrekstation van de gondel.'],['spa','Alpenhotel',230,'Een luxe hotel met uitzicht.'],['summit','Bergstation stoeltjeslift',105,'Verbind de kabel met het dalstation.'],['gondolaTop','Bergstation gondellift',185,'Maak de gondelroute naar de bergtop af.'],
 ['skischool','Skischool',80,'Leer de jongste skiërs veilig skiën.'],['cannons','Sneeuwkanonnen',95,'Houd de pistes wit, ook bij minder sneeuw.'],['rescue','Reddingspost',105,'Een veilige plek voor hulpverleners.'],['apres','Après-ski terras',120,'Muziek en warme drankjes na een dag op de piste.'],['iceRink','Schaatsbaan',130,'Open het winterplein met een ijsbaan, kerstboom, lichtslingers en twee kraampjes.'],['snowgarage','Sneeuwmobielgarage',145,'Onderhoud de pistes met je voertuigen.'],['viewpoint','Uitzichtplatform',155,'Kijk uit over de bergen.'],['sled','Rodelbaan',175,'Een aparte baan voor sleeën.'],['mountainRestaurant','Bergrestaurant',205,'Lunch met panoramisch uitzicht.']]},
 hotel:{name:'Zonbaai Hotel',short:'Hotel',icon:'🏝️',description:'Van klein vakantieverblijf tot luxe resort met zwembad en restaurant.',tag:'Zon & vakantie',sky:['#9adaa9','#d8f1e8'],earth:['#e7d8aa','#f1e3be','#dce6aa'],side:['#b8b68c','#d2c49a'],path:'#e5b996',accent:'#e18c58',plots:[
 ['reception','Receptie',0,'Welkom in je eerste hotel.'],['pool','Zwembad',30,'Een frisse duik voor de gasten.'],['bungalow','Bungalow',50,'Voeg een vakantiehuisje toe.'],['terrace','Terras',75,'Een plek om buiten te genieten.'],['garden','Tropische tuin',95,'Palmen en bloemen voor je resort.'],['restaurant','Restaurant',120,'Serveer een heerlijke maaltijd.'],['villa','Luxe villa',150,'Een bijzonder verblijf met uitzicht.'],['sports','Sportveld',185,'Laat gasten lekker bewegen.'],['tower','Grand Hotel',230,'Het kroonjuweel van je resort.'],
 ['beachclub','Strandclub',70,'Ontspan onder parasols aan het strand.'],['waterpark','Waterpark',110,'Bouw glijbanen voor jonge bezoekers.'],['icecream','IJssalon',85,'Serveer verkoelend ijs.'],['hotelSpa','Wellness & spa',125,'Een rustige plek voor ontspanning.'],['dive','Duikschool',140,'Ontdek de wereld onder water.'],['minigolf','Minigolf',115,'Speel een rondje tussen de palmen.'],['boatRental','Bootverhuur',155,'Verken de baai met een bootje.'],['stage','Openluchtpodium',175,'Een mooi podium voor optredens.'],['suites','Luxe suites',220,'Bijzondere kamers met uitzicht.']]},
 park:{name:'WonderPark',short:'Pretpark',icon:'🎢',description:'Open je poort, verkoop kaartjes en bouw je eigen droompretpark. Investeer de opbrengsten van al je bedrijven.',tag:'Jouw grote project',sky:['#b8e3dd','#e9f4d0'],earth:['#9cc47e','#add28c','#93be77'],side:['#75975f','#a0b685'],path:'#e5cdaa',accent:'#ba774c',plots:[
 ['coaster','Achtbaanstation',10,'Open de familiebaan en vergroot de rit in vijf fases.'],['parkGate','Toegangspoort',0,'Bouw de poort aan de hoofdlaan. De deuren gaan open als de kassa er staat.'],['wheel','Reuzenrad',180,'Bewonder het pretpark vanuit de lucht.'],['carousel','Draaimolen',70,'Een vrolijke rit voor de jongste gasten.'],['parkCafe','Pannenkoekenhuis',85,'Serveer een lekkere lunch.'],['bumper','Botsauto’s',115,'Laat bezoekers een rondje rijden.'],['logFlume','Wildwaterbaan',210,'Een spannende afdaling met een plons.'],['arcade','Spellenhal',100,'Geef bezoekers meer speelplezier.'],['parkGarden','Fonteinplein',50,'Maak een rustige plek in het park.'],['gift','Souvenirwinkel',105,'Verkoop herinneringen aan een leuke dag.'],['dropTower','Vrijevaltoren',260,'Een spannende attractie voor durfals.'],['parkStage','Theaterpodium',135,'Organiseer shows in de openlucht.'],['waterPlay','Waterspeeltuin',150,'Laat kinderen heerlijk spetteren.'],['parkService','Technische dienst',95,'Houd je attracties in topvorm.'],['foodCourt','Foodplein',175,'Een centrale plek voor eten en drinken.'],['ticketBooth','Ticketkassa',0,'Verkoop kaartjes en haal je eerste opbrengst op. Meer bezoekers leveren meer op.']]}
};
// Larger missions support a more substantial building economy. Later worlds cost more to develop.
for(const [key,factor] of Object.entries({farm:2.5,ski:4.5,hotel:6.5,park:4}))for(const item of worlds[key].plots)item[2]=Math.round(item[2]*factor/5)*5;
const farmSlots=[[4, 4], [8, 2], [2, 4], [10, 2], [8, 4], [2, 8], [4, 2], [10, 4], [8, 8], [2, 2], [0, 4], [0, 8], [4, 8], [2, 10], [4, 10], [8, 10], [10, 8], [10, 10], [0, 2], [0, 10], [0, -0.18], [2, -0.18], [4, -0.18], [8, -0.18], [10, -0.18]];
const skiSlots=[[8, 8], [7, 3], [10, 8], [10, 2], [8, 0], [8, 10], [4.1, 2.4], [2, 10], [10, 10], [2, 1], [1, 3], [10, 6], [6, 0], [4, 5], [10, 4], [6, 10], [4, 10], [4, 0], [2, 7], [4, 7], [12, 4], [12.6, 6], [12, 8]];
const hotelSlots=[[4.7, 7.35], [7.35, 7.35], [2.7, 2.7], [4.7, 2.7], [7.35, 2.7], [7.35, 9.35], [9.35, 2.7], [2.7, 7.35], [4.7, 0.7], [9.35, 7.35], [9.35, 9.35], [2.7, 9.35], [7.35, 0.7], [9.35, 0.7], [0.7, 7.35], [9.35, 4.7], [0.7, 2.7], [2.7, 0.7], [0.7, 4.7], [2.7, 4.7], [4.7, 4.7], [7.35, 4.7], [0.7, 9.35], [4.7, 9.35]];
const parkSlots=[[3, 5], [6.35, 14.35], [10, 1], [8, 5], [3, 7.6], [10, 3], [10, 7.6], [8, 9.6], [1, 7.6], [10, 9.6], [5, 7.6], [3, 12.2], [1, 12.2], [8, 3], [8, 12.2], [10, 5], [8, 1], [10, 12.2], [8, 7.6], [5.15, 12.2]];
const baseSlots=hotelSlots;
const fixedSki={lift:3,summit:9,gondola:7,gondolaTop:10,slope:1};
const slotsFor=key=>key==='farm'?farmSlots:key==='ski'?skiSlots:key==='park'?parkSlots:baseSlots;
// Sites are keyed by persistent building IDs. Unused terrain is scenery, never a buildable square.
const anchors={
 farm:{barn:0,field:1,coop:2,greenhouse:3,silo:4,pasture:5,windmill:6,orchard:7,market:8,flowerfield:9,beehives:10,pond:11,pigsty:12,sheep:13,tractor:14,corn:15,horse:16,solar:17,farmhouse:18,bakery:23},
 ski:{chalet:0,...fixedSki,rental:2,cafe:4,cabin:5,snowpark:6,spa:8,skischool:11,cannons:12,rescue:13,apres:15,iceRink:21,snowgarage:16,viewpoint:17,sled:18,mountainRestaurant:19},
 hotel:{reception:0,pool:1,bungalow:2,terrace:20,garden:19,restaurant:5,villa:6,sports:7,tower:8,beachclub:22,waterpark:10,icecream:11,hotelSpa:12,dive:13,minigolf:14,boatRental:15,stage:16,suites:21},
 park:{coaster:0,parkGate:1,wheel:2,carousel:3,parkCafe:4,bumper:5,logFlume:6,arcade:7,parkGarden:8,gift:9,dropTower:10,parkStage:11,waterPlay:12,parkService:13,foodCourt:14,ticketBooth:19}
};
// Two farm activities can switch between two prepared sites, including in older saves.
const alternate={field:19,pigsty:22};
const fixedPlot=(key,id)=>anchors[key]?.[id]??null;
const choices=(key,id)=>key==='farm'&&id in alternate?[fixedPlot(key,id),alternate[id]]:[fixedPlot(key,id)];
const siteFor=(key,id,preferred)=>choices(key,id).includes(preferred)?preferred:fixedPlot(key,id);
const reservedFor=(key,index)=>Object.keys(anchors[key]).find(id=>choices(key,id).includes(index))||null;
const plotNames={
 farm:{barn:'Centraal erf',field:'Wortelakker',coop:'Kippenren',greenhouse:'Tuinbouwstrook',silo:'Graanopslag',pasture:'Dierenweide',windmill:'Molenpad',orchard:'Fruitgaard',market:'Marktplein',flowerfield:'Bloementuin',beehives:'Bloemenrand',pond:'Vijverweide',pigsty:'Stalweide',sheep:'Dierenweide',tractor:'Landweg',corn:'Maïsakker',horse:'Ruiterpad',solar:'Zonneweide',farmhouse:'Woonerf',bakery:'Bakkerspad'},
 ski:{slope:'Van bergtop naar dal',snowpark:'Op de blauwe en groene piste',iceRink:'Winterplein in het dal',lift:'Blauwe piste · dal',summit:'Blauwe piste · top',gondola:'Groene piste · dal',gondolaTop:'Groene piste · top',cafe:'Berghelling',viewpoint:'Bergkam',cannons:'Naast de berglift',rescue:'Midden op de berg',sled:'Rodelhelling',mountainRestaurant:'Bergterras'},
 hotel:{reception:'Hotelplein',tower:'Panoramarand',terrace:'Binnenplein',garden:'Palmenhof',pool:'Zwembadterras',beachclub:'Strandboulevard',boatRental:'Aan de baai',waterpark:'Waterplein',dive:'Ooststrand',sports:'Sportzone',minigolf:'Sportzone',stage:'Amfitheater'},
 park:{parkGate:'Hoofdlaan',ticketBooth:'Achter de poort',coaster:'Achtbaanvallei'}
};
function siteName(key,id){
 if(plotNames[key][id])return plotNames[key][id];
 if(key==='park')return ['Familieplein','Kermisplein','Avonturenpark'][parkTiers.findIndex(list=>list.includes(id))];
 return key==='ski'?'Skidorp':key==='hotel'?'Resortboulevard':'Erf'
}
const canTurn=id=>!['iceRink','snowpark','parkGate','ticketBooth','slope','lift','gondola','gondolaTop','summit','windmill','coaster','wheel','logFlume','cannons','dropTower','carousel'].includes(id);
function openRuns(builds,level=1){let ids=new Set(builds.map(b=>b.id));if(!ids.has('slope'))return [];let active=[];if(ids.has('lift')&&ids.has('summit'))active.push(0);if(ids.has('gondola')&&ids.has('gondolaTop'))active.push(1);return active.concat(active.filter(i=>level>=i+2).map(i=>i+2))}

const requires=(key,id)=>key==='ski'?(id==='snowpark'?'slope':id==='summit'?'lift':id==='gondolaTop'?'gondola':null):null;
const W=1200,H=760,OX=600;const BUILD_SCALE=1.30;let SX=46,SY=23,OY=80,N=13;
// Original Blender-rendered miniatures, generated specifically for this game.
// Small shop thumbnails only. No terrain, animation or rotation atlases.
const spriteLists={park:worlds.park.plots.map(p=>p[0]),farm:worlds.farm.plots.map(p=>p[0]),resort:[...worlds.ski.plots.slice(0,11).map(p=>p[0]),...worlds.hotel.plots.slice(0,9).map(p=>p[0])],expansion:[...worlds.ski.plots.slice(11).map(p=>p[0]),...worlds.hotel.plots.slice(9).map(p=>p[0]),'pergola','table'],places:['set-winter'],pavilion:['pav1','pav2','pav3','pav4']};
const images={},spriteData={},assetListeners=[];
function onAssetsReady(fn){assetListeners.push(fn);if(Object.values(images).some(a=>a.ready))fn()}
function requestIcon(id){
 if(typeof Image==='undefined')return;
 const atlas=Object.keys(spriteLists).find(group=>spriteLists[group].includes(id));
 if(atlas&&!images[atlas])loadArt({[atlas]:'shop-'+atlas+'.webp'})
}
function loadArt(files){for(const [id,file] of Object.entries(files)){
 const img=new Image(),entry=images[id]={img,ready:false};img.onload=()=>{entry.ready=true;if(spriteLists[id]){try{const can=document.createElement('canvas');can.width=img.naturalWidth;can.height=img.naturalHeight;const cx=can.getContext('2d',{willReadFrequently:true});cx.drawImage(img,0,0);const data=cx.getImageData(0,0,can.width,can.height).data,cw=can.width/5,ch=can.height/4;entry.alpha=new Uint8Array(data.length/4);for(let n=0;n<entry.alpha.length;n++)entry.alpha[n]=data[4*n+3];entry.width=can.width;for(let i=0;i<spriteLists[id].length;i++){let x=i%5*cw,y=Math.floor(i/5)*ch,minX=cw,minY=ch,maxX=0,maxY=0;for(let yy=0;yy<ch;yy++)for(let xx=0;xx<cw;xx++)if(data[((y+yy)*can.width+x+xx)*4+3]>35){minX=Math.min(minX,xx);minY=Math.min(minY,yy);maxX=Math.max(maxX,xx);maxY=Math.max(maxY,yy)}spriteData[spriteLists[id][i]]={atlas:id,x,y,w:cw,h:ch,minX,minY,maxX,maxY};}}catch{}}for(const fn of assetListeners)fn()};img.onerror=()=>{};img.src=rwBundle[file];}}
function terrainArt(c,key){const a=images[key+'Terrain'];if(!a?.ready)return false;c.save();c.translate(W,0);c.scale(-1,1);c.drawImage(a.img,0,0,W,H);c.restore();return true}
function spriteSpec(id){let meta=spriteData[id];if(meta)return meta;for(const [atlas,ids] of Object.entries(spriteLists)){let i=ids.indexOf(id),a=images[atlas];if(i>=0&&a?.ready){let w=a.img.naturalWidth/5,h=a.img.naturalHeight/4;return {atlas,x:i%5*w,y:Math.floor(i/5)*h,w,h,minX:w*.07,minY:h*.12,maxX:w*.93,maxY:h*.94}}}return null}
function spriteRect(id,x,y,scale=1){let m=spriteSpec(id);if(!m)return null;let width=SX*2/.82*.98*scale,height=width*m.h/m.w;return {m,left:x-width/2,top:y-height*.75,width,height}}
function drawSprite(c,id,x,y,scale=1){let r=spriteRect(id,x,y,scale);if(!r)return false;const a=images[r.m.atlas];if(!a?.ready)return false;c.save();c.translate(x,r.top);c.scale(-1,1);c.drawImage(a.img,r.m.x,r.m.y,r.m.w,r.m.h,-r.width/2,0,r.width,r.height);c.restore();return true}
function drawArtIcon(c,id,w,h,n){requestIcon(id);let m=spriteSpec(id);if(!m)return false;const a=images[m.atlas],sw=m.maxX-m.minX+1,sh=m.maxY-m.minY+1;if(sw<=0||sh<=0)return false;const fit=Math.min(w*.82/sw,h*.84/sh),dw=sw*fit,dh=sh*fit;c.save();c.translate(w/2,(h-dh)/2);c.scale(-1,1);c.drawImage(a.img,m.x+m.minX,m.y+m.minY,sw,sh,-dw/2,0,dw,dh);c.restore();if(n>1){c.font='bold '+Math.max(14,Math.round(h*.09))+'px system-ui';c.fillStyle='#A67924';c.textAlign='right';c.fillText('★'.repeat(n),w-14,22)}return true}
function facingArt(id){return id}
function geometry(key,iconMode=false){const ski=key==='ski'&&!iconMode;SX=ski?44:46;SY=ski?22:23;OY=ski?145:80;N=13}
const p=(x,y,z=0)=>[OX+(x-y)*SX,OY+(x+y)*SY-z];
function poly(c,points,fill,stroke,width=1){c.beginPath();points.forEach((v,i)=>i?c.lineTo(...v):c.moveTo(...v));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}}
function line(c,a,b,color,width=2){c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()}
function ellipse(c,x,y,rx,ry,fill){c.fillStyle=fill;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()}
function round(c,x,y,w,h,r,fill,stroke){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}}
function shadow(c,x,y,r=20){ellipse(c,x+3,y+3,r,r*.44,'#1b473f28')}
function shade(hex,k){if(!/^#[\da-f]{6}$/i.test(hex))return hex;const x=parseInt(hex.slice(1),16);const a=[x>>16,(x>>8)&255,x&255].map(n=>Math.max(0,Math.min(255,Math.round(n*k))));return '#'+a.map(n=>n.toString(16).padStart(2,'0')).join('')}
function prism(c,x,y,w,d,h,color,z=0,topColor=null){let a=p(x,y,z),b=p(x+w,y,z),e=p(x+w,y+d,z),f=p(x,y+d,z),A=p(x,y,z+h),B=p(x+w,y,z+h),E=p(x+w,y+d,z+h),F=p(x,y+d,z+h);
 poly(c,[f,e,E,F],shade(color,.76));poly(c,[b,e,E,B],shade(color,.9));poly(c,[A,B,E,F],topColor||shade(color,1.08));return {A,B,E,F}}
function topTile(c,x,y,w,d,color,z=0,stroke){poly(c,[p(x,y,z),p(x+w,y,z),p(x+w,y+d,z),p(x,y+d,z)],color,stroke)}
function gable(c,x,y,w,d,h,wall,roof,z=0,roofH=18){
 let a=p(x,y,z+h),b=p(x+w,y,z+h),e=p(x+w,y+d,z+h),f=p(x,y+d,z+h),r1=p(x+w/2,y,z+h+roofH),r2=p(x+w/2,y+d,z+h+roofH);
 prism(c,x,y,w,d,h,wall,z);
 poly(c,[f,e,r2],shade(wall,.78));
 poly(c,[a,f,r2,r1],shade(roof,.83));poly(c,[r1,r2,e,b],roof);
 line(c,r1,r2,shade(roof,1.16),2.5);
 return {x,y,w,d,h};
}
function wallWindow(c,x,y,w,h,z,color='#b5e3e1',side='front'){
 if(side==='front'){const a=p(x,y,z),b=p(x+w,y,z),d=p(x+w,y,z+h),e=p(x,y,z+h);poly(c,[a,b,d,e],color,'#ffffffaa',1)}
 else{poly(c,[p(x,y,z),p(x,y+w,z),p(x,y+w,z+h),p(x,y,z+h)],color,'#ffffffaa',1)}
}
function fence(c,x,y,w,d,color='#ac8259'){
 for(let i=0;i<5;i++){let xx=x+w*i/4,yy=y+d*i/4;line(c,p(xx,y+d),p(xx,y+d,9),shade(color,.8),2.5);line(c,p(x+w,yy),p(x+w,yy,9),shade(color,.8),2.5)}
 for(const z of [4,8]){line(c,p(x,y+d,z),p(x+w,y+d,z),color,2);line(c,p(x+w,y,z),p(x+w,y+d,z),color,2)}
}
function tree(c,x,y,world,scale=1){
 const [xx,yy]=p(x,y);shadow(c,xx,yy,12*scale);
 if(world==='hotel'){line(c,[xx,yy],[xx+4*scale,yy-32*scale],'#a77b51',5*scale);const tx=xx+4*scale,ty=yy-32*scale;for(let i=0;i<6;i++){let ang=i*Math.PI/3;let end=[tx+Math.cos(ang)*23*scale,ty+Math.sin(ang)*12*scale];poly(c,[[tx,ty],[tx+Math.cos(ang+.45)*12*scale,ty+Math.sin(ang+.45)*8*scale],end,[tx+Math.cos(ang-.45)*12*scale,ty+Math.sin(ang-.45)*8*scale]],i%2?'#307e61':'#53a76b')}}
 else if(world==='ski'){line(c,[xx,yy],[xx,yy-8*scale],'#8c796a',3*scale);for(let z=0;z<3;z++){let h=(30-z*6)*scale,base=yy-(5+z*13)*scale,rx=(15-z*3)*scale;poly(c,[[xx,base-h],[xx-rx,base],[xx,base+5*scale],[xx+rx,base]],z%2?'#4d8f89':'#367c79');poly(c,[[xx,base-h],[xx-rx,base],[xx,base+5*scale]],'#619a91');poly(c,[[xx,base-h],[xx-rx*.65,base-h*.35],[xx,base-h*.24],[xx+rx*.65,base-h*.35]],'#edf8fa')}}
 else{line(c,[xx,yy],[xx,yy-24*scale],'#936848',4.5*scale);line(c,[xx,yy-13*scale],[xx-8*scale,yy-23*scale],'#936848',2.4*scale);ellipse(c,xx-5*scale,yy-21*scale,13*scale,14*scale,'#327c45');ellipse(c,xx+8*scale,yy-25*scale,13*scale,14*scale,'#479750');ellipse(c,xx-3*scale,yy-35*scale,13.7*scale,13*scale,'#65ad56');ellipse(c,xx-7*scale,yy-39*scale,8*scale,5*scale,'#80c369');ellipse(c,xx+8*scale,yy-28*scale,5*scale,4*scale,'#66af59');for(let i=0;i<4;i++)ellipse(c,xx+(-10+i*5)*scale,yy-(24+(i%3)*5)*scale,2.1*scale,1.3*scale,'#99ca73') }
}
function rock(c,x,y,world){let [xx,yy]=p(x,y);poly(c,[[xx-10,yy],[xx-5,yy-7],[xx+4,yy-10],[xx+11,yy-1],[xx+3,yy+4]],world==='ski'?'#adc2ca':'#8fa393');poly(c,[[xx-5,yy-7],[xx+4,yy-10],[xx+2,yy-2],[xx-10,yy]],'#dbe7db')}
function grass(c,x,y,world){let [xx,yy]=p(x,y);if(world==='ski'){ellipse(c,xx,yy,9,3,'#c8dfe5')}else if(world==='hotel'){for(let i=0;i<3;i++)ellipse(c,xx+i*4-4,yy+i%2,3,2,i%2?'#e98a68':'#faf2a6')}else{for(let i=0;i<3;i++)line(c,[xx+i*3-3,yy],[xx+i*3-5,yy-4-i%2],'#80bd77',1.8)}}
function building(c,id,x,y,world,growth=1){
 let cx=x+.5,cy=y+.5;let [xx,yy]=p(cx,cy);shadow(c,xx,yy,29);
 const house=(wall,roof,h=32,w=.72,d=.68,rh=18)=>{
   let X=cx-w/2,Y=cy-d/2;gable(c,X,Y,w,d,h,wall,roof,0,rh);
   wallWindow(c,X+.12,Y+d,.14,10,9);wallWindow(c,X+w-.26,Y+d,.14,10,9);wallWindow(c,X+w,Y+.18,.16,10,9,'#a8d7dc','side');
   wallWindow(c,X+w*.43,Y+d,.16,17,0,'#805d47');
 };
 const flat=(wall,roof,h,w=.73,d=.70)=>{
   let X=cx-w/2,Y=cy-d/2;prism(c,X,Y,w,d,h,wall);prism(c,X-.025,Y-.025,w+.05,d+.05,4,roof,h);
   for(let z=8;z<h-5;z+=13){for(let j=0;j<3;j++)wallWindow(c,X+.09+j*.2,Y+d,.13,8,z,'#72b7c2');for(let j=0;j<2;j++)wallWindow(c,X+w,Y+.12+j*.24,.15,8,z,'#99d6dc','side')}
   wallWindow(c,X+w*.42,Y+d,.14,13,0,'#315a67');
 };
 switch(id){
 case 'barn':{
    topTile(c,x+.02,y+.05,.96,.93,'#c2af7a');house('#d5a779','#a4463e',39,.82,.72,25);for(let i=0;i<6;i++)line(c,p(x+.11+i*.13,y+.86,2),p(x+.11+i*.13,y+.86,36),'#b68a65',.9);
    wallWindow(c,x+.35,y+.865,.28,25,0,'#803c35');line(c,p(x+.35,y+.865,0),p(x+.63,y+.865,25),'#f5dab9',2);line(c,p(x+.63,y+.865,0),p(x+.35,y+.865,25),'#f5dab9',2);
    wallWindow(c,x+.44,y+.86,.1,9,47,'#493f36');for(let j=0;j<2;j++){let [px,py]=p(x+.16+j*.63,y+.95,3);ellipse(c,px,py,6,4,'#cfa357');ellipse(c,px,py-5,6,4,'#ebc775');line(c,[px-5,py-3],[px+5,py-3],'#b48e50',1)}break;}
 case 'field':topTile(c,x+.09,y+.09,.82,.82,'#a4754a');for(let i=0;i<4;i++){let u=x+.19+i*.19;line(c,p(u,y+.12),p(u,y+.88),'#724b36',4);for(let j=0;j<4;j++){let v=y+.2+j*.2;const [px,py]=p(u,v);if(growth>.55)ellipse(c,px,py-2,4*growth,3*growth,'#ed984a');line(c,[px,py-1],[px-2*growth,py-1-6*growth],'#4a8d48',2);line(c,[px,py-1],[px+3*growth,py-1-5*growth],'#72b760',2)}}break;
 case 'coop':topTile(c,x+.1,y+.1,.8,.8,'#e1c99b');house('#e9c78d','#db9354',22,.5,.5,13);fence(c,x+.12,y+.12,.76,.76);for(let i=0;i<2;i++){let [px,py]=p(x+.22+i*.2,y+.68);ellipse(c,px,py,6,4,'#fff6dd');ellipse(c,px+4,py-3,3,3,'#f9f2dc');ellipse(c,px+5,py-6,1.5,1.5,'#c74c45')}break;
 case 'greenhouse':{
   let X=x+.12,Y=y+.16,w=.76,d=.66,h=23;gable(c,X,Y,w,d,h,'#81cdb6','#bce9d5',0,17);
   for(let j=1;j<4;j++){line(c,p(X+j*w/4,Y+d,0),p(X+j*w/4,Y+d,h),'#e9fff0',2);line(c,p(X+w,Y+j*d/4,0),p(X+w,Y+j*d/4,h),'#effff3',2)}
   line(c,p(X,Y+d,h),p(X+w,Y+d,h),'#fafef8',2);break;}
 case 'silo':{
   let [px,py]=p(cx,cy);round(c,px-19,py-63,38,61,6,'#c9d1c7');ellipse(c,px,py-62,19,9,'#e7ece5');poly(c,[[px-19,py-61],[px,py-84],[px+19,py-61],[px,py-54]],'#848f98');round(c,px-18,py-58,8,55,2,'#9eaca5');line(c,[px-2,py-57],[px-2,py-4],'#f4f6ed',2);break;}
 case 'pasture':topTile(c,x+.08,y+.08,.84,.84,'#89c875');fence(c,x+.08,y+.08,.84,.84);for(let i=0;i<2;i++){let u=x+.31+i*.35,v=y+.39+(i%2)*.24;prism(c,u,v,.24,.14,10,'#fff8e4');prism(c,u+.17,v-.03,.12,.12,7,'#e9d8bd',4);let [px,py]=p(u+.08,v+.14,6);ellipse(c,px,py,5,4,'#574d45');line(c,p(u,v,0),p(u,v,5),'#4d433b',2)}break;
 case 'windmill':{
    prism(c,x+.27,y+.27,.46,.46,48,'#eedbb7');gable(c,x+.22,y+.22,.56,.56,4,'#c9a878','#a24840',48,14);let [px,py]=p(x+.76,y+.76,44);for(let i=0;i<4;i++){let angle=Math.PI/4+i*Math.PI/2;let end=[px+Math.cos(angle)*38,py+Math.sin(angle)*38];line(c,[px,py],end,'#845e40',4);line(c,[px+Math.cos(angle)*11,py+Math.sin(angle)*11],end,'#f6ead1',9)}ellipse(c,px,py,5,5,'#9e734f');break;}
 case 'orchard':for(let i=0;i<4;i++){let u=x+.27+(i%2)*.44,v=y+.27+Math.floor(i/2)*.44;tree(c,u,v,'farm',.68);let [px,py]=p(u,v);for(let j=0;j<3;j++)ellipse(c,px-6+j*5,py-18-j%2*4,2.4,2.4,'#d95149')}break;
 case 'market':house('#e8d8ae','#55956e',32,.78,.72,16);topTile(c,x+.12,y+.79,.76,.18,'#c89465');for(let j=0;j<6;j++){poly(c,[p(x+.1+j*.13,y+.67,23),p(x+.23+j*.13,y+.67,23),p(x+.23+j*.13,y+.95,17),p(x+.1+j*.13,y+.95,17)],j%2?'#f8eaca':'#cb6552')}break;
 case 'flowerfield':{
   topTile(c,x+.07,y+.07,.86,.86,'#75ae66');for(let i=0;i<5;i++)for(let j=0;j<4;j++){let [px,py]=p(x+.18+i*.16,y+.19+j*.20);line(c,[px,py],[px,py-6*growth],'#497b4d',1.8);if(growth>.45){ellipse(c,px,py-7*growth,4*growth,3.8*growth,['#e7b54a','#e58096','#eee1a4','#a17cbf'][(i+j)%4]);ellipse(c,px,py-7*growth,1.3*growth,1.3*growth,'#fbedba')}}break;}
 case 'beehives':{
   topTile(c,x+.08,y+.08,.84,.84,'#8dc17c');for(let i=0;i<3;i++){let u=x+.19+(i%2)*.4,v=y+.2+Math.floor(i/2)*.44;prism(c,u,v,.24,.25,17,'#e3b967');prism(c,u-.02,v-.02,.28,.29,5,'#b17f43',17);line(c,p(u,v+.25,7),p(u+.24,v+.25,7),'#ab793d',1.7);line(c,p(u+.06,v+.25,12),p(u+.18,v+.25,12),'#634c33',2.2);let [px,py]=p(u+.32,v,25);ellipse(c,px,py,3,2,'#f4cb59');line(c,[px,py-2],[px,py+2],'#62492f',1.4)}break;}
 case 'pond':{
   topTile(c,x+.06,y+.06,.88,.88,'#81b974');let [px,py]=p(cx,cy);ellipse(c,px,py,34,17,'#a4d8c9');ellipse(c,px,py-1,29,13,'#59b8c2');for(let i=0;i<2;i++){let dx=px-9+i*19,dy=py-2+i*4;ellipse(c,dx,dy,6,3.6,'#f8e9b5');ellipse(c,dx+4,dy-4,3.5,3.5,'#f7e6a3');ellipse(c,dx+7,dy-3,2.4,1.4,'#e99546')}for(let i=0;i<3;i++)line(c,[px-24+i*4,py+8],[px-26+i*4,py-2],'#537e45',2);break;}
 case 'pigsty':{
   topTile(c,x+.07,y+.07,.86,.86,'#ba9368');gable(c,x+.12,y+.12,.52,.45,21,'#d7ad83','#a66d58',0,12);fence(c,x+.08,y+.08,.83,.83);for(let i=0;i<2;i++){let [px,py]=p(x+.28+i*.38,y+.72);ellipse(c,px,py,9,5,'#e6a1a0');ellipse(c,px+6,py-2,5,4.2,'#f0b5ac');ellipse(c,px+9,py-1,2.5,2,'#d58b8a');ellipse(c,px+4,py-6,2,2.5,'#ecaeaa')}break;}
 case 'sheep':{
   topTile(c,x+.07,y+.07,.86,.86,'#9bca88');fence(c,x+.08,y+.08,.84,.84);for(let i=0;i<3;i++){let [px,py]=p(x+.21+(i%2)*.43,y+.22+Math.floor(i/2)*.43);for(let j=0;j<3;j++)ellipse(c,px-5+j*4,py-5-(j%2)*2,6,6,'#fff4d8');ellipse(c,px+7,py-4,3.5,4,'#796e5b');line(c,[px-4,py],[px-4,py+3],'#766c59',2);line(c,[px+4,py],[px+4,py+3],'#766c59',2)}break;}
 case 'tractor':{
   gable(c,x+.08,y+.08,.64,.54,27,'#c9b8a0','#668578',0,13);wallWindow(c,x+.19,y+.62,.36,20,0,'#6b5545');let [px,py]=p(x+.65,y+.76);ellipse(c,px-11,py,7,9,'#354e4a');ellipse(c,px+10,py+2,5,6,'#354e4a');round(c,px-12,py-12,25,11,3,'#609743');round(c,px-9,py-23,13,13,2,'#6eaa50');round(c,px-7,py-21,8,7,2,'#c3e4dc');ellipse(c,px-11,py,3,4,'#cfb063');ellipse(c,px+10,py+2,2.5,3,'#cfb063');break;}
 case 'corn':{
   topTile(c,x+.07,y+.07,.86,.86,'#a57746');for(let i=0;i<4;i++)for(let j=0;j<4;j++){let [px,py]=p(x+.2+i*.19,y+.2+j*.19);line(c,[px,py],[px,py-19*growth],'#548d43',2.6);line(c,[px,py-8*growth],[px-4*growth,py-15*growth],'#72ac4b',2.3);line(c,[px,py-12*growth],[px+4*growth,py-18*growth],'#71aa48',2.3);if(growth>.65)ellipse(c,px,py-16*growth,2.8*growth,5.4*growth,'#eac55f')}break;}
 case 'horse':{
   gable(c,x+.09,y+.10,.7,.54,29,'#cea87b','#8b5949',0,15);wallWindow(c,x+.18,y+.64,.20,18,0,'#634c3c');wallWindow(c,x+.51,y+.64,.19,18,0,'#634c3c');fence(c,x+.08,y+.10,.84,.82);let [px,py]=p(x+.40,y+.80);ellipse(c,px,py-9,11,5,'#9f6b49');line(c,[px+7,py-9],[px+11,py-18],'#9f6b49',6);ellipse(c,px+13,py-18,5,3,'#ad7a54');line(c,[px-5,py-6],[px-6,py+3],'#714936',3);line(c,[px+5,py-6],[px+6,py+3],'#714936',3);line(c,[px-10,py-9],[px-15,py-5],'#6c4a39',3);break;}
 case 'solar':{
   topTile(c,x+.10,y+.1,.80,.80,'#8bbc83');for(let i=0;i<3;i++){let u=x+.14+i*.25,v=y+.18;line(c,p(u,v+.55),p(u,v+.55,9),'#5e716b',2.4);let points=[p(u,v,20),p(u+.21,v,20),p(u+.21,v+.62,7),p(u,v+.62,7)];poly(c,points,'#436d8d','#dce6e3',1.5);line(c,p(u+.105,v,20),p(u+.105,v+.62,7),'#b2d2db',1);for(let j=1;j<3;j++)line(c,p(u,v+.62*j/3,20-13*j/3),p(u+.21,v+.62*j/3,20-13*j/3),'#b2d2db',1)}break;}
 case 'farmhouse':house('#e6d7b4','#708e6a',38,.8,.72,21);prism(c,x+.64,y+.26,.12,.12,18,'#b9785b',48);tree(c,x+.88,y+.2,'farm',.54);break;
 case 'bakery':house('#e7cda5','#b88055',31,.77,.71,16);prism(c,x+.2,y+.74,.6,.16,3,'#bd9568');for(let i=0;i<4;i++){poly(c,[p(x+.12+i*.19,y+.70,22),p(x+.31+i*.19,y+.70,22),p(x+.31+i*.19,y+.94,16),p(x+.12+i*.19,y+.94,16)],i%2?'#f8edd0':'#d18a58')}break;
 case 'chalet':house('#ba8b64','#507b86',32,.8,.74,23);snowRoof(c,x+.1,y+.13,.8,.74,32,23);break;
 case 'slope':topTile(c,x+.05,y+.05,.9,.9,'#fafdfd');for(let i=0;i<3;i++){let u=x+.22+i*.25;line(c,p(u,y+.12),p(u-.13,y+.9),'#78b6d6',2);let [px,py]=p(u,y+.28+i*.19);line(c,[px,py-9],[px,py+3],'#dc7347',2);poly(c,[[px,py-9],[px+9,py-6],[px,py-3]],'#ee9b51')}break;
 case 'rental':house('#cc9264','#52798a',27,.7,.66,15);for(let j=0;j<4;j++){let [px,py]=p(x+.22+j*.14,y+.93);line(c,[px,py],[px-5,py-17],j%2?'#d9754d':'#4d8cb4',3)}break;
 case 'lift':case 'summit':case 'gondola':case 'gondolaTop':{
    const gond=id==='gondola'||id==='gondolaTop',roof=gond?'#b9685f':'#527f9d';
    prism(c,x+.1,y+.14,.80,.72,17,'#d7e5e8');prism(c,x+.05,y+.1,.9,.80,5,roof,17);
    gable(c,x+.17,y+.2,.48,.54,20,'#b8cbd0',roof,22,10);
    for(let i=0;i<3;i++)wallWindow(c,x+.17+i*.21,y+.86,.14,9,3,'#6fa7bd');
    line(c,p(x+.78,y+.48,22),p(x+.78,y+.48,39),'#566e7b',4);line(c,p(x+.64,y+.48,39),p(x+.94,y+.48,39),'#566e7b',3);
    let [px,py]=p(x+.78,y+.48,35);ellipse(c,px,py,6,3,'#e5e8e4');
    if(gond){prism(c,x+.58,y+.64,.25,.19,11,'#cc6d5f',4);wallWindow(c,x+.60,y+.83,.20,6,8,'#a4d5e0')}
    else{let [sx,sy]=p(x+.78,y+.81,5);round(c,sx-8,sy-8,16,6,2,'#d9aa6a');line(c,[sx-7,sy-9],[sx+8,sy-9],'#5d7983',2)}
    break;}
  case 'cafe':house('#d8b388','#ad5e4d',33,.78,.7,18);snowRoof(c,x+.11,y+.15,.78,.70,33,18);topTile(c,x+.12,y+.82,.76,.17,'#bc9067');break;
 case 'cabin':house('#c19469','#517b8d',37,.75,.73,25);snowRoof(c,x+.125,y+.135,.75,.73,37,25);break;
 case 'snowpark':topTile(c,x+.08,y+.08,.84,.84,'#fbffff');for(let i=0;i<2;i++){prism(c,x+.15+i*.39,y+.38,.21,.38,12,'#b7d8e5');poly(c,[p(x+.15+i*.39,y+.38),p(x+.36+i*.39,y+.38),p(x+.36+i*.39,y+.76,12),p(x+.15+i*.39,y+.76,12)],'#eaf9fa')}line(c,p(x+.16,y+.18,10),p(x+.85,y+.18,10),'#ef8a55',4);break;
 case 'spa':flat('#dedac9','#577f8d',52,.8,.75);prism(c,x+.15,y+.15,.7,.66,7,'#f5fbfb',56);break;
 case 'reception':flat('#f4d5a5','#c6764c',32,.82,.73);prism(c,x+.13,y+.83,.74,.1,3,'#e0ad7b');break;
 case 'pool':{
    topTile(c,x+.05,y+.08,.9,.84,'#f5eedb');prism(c,x+.18,y+.18,.64,.58,3,'#f7f5e8');topTile(c,x+.22,y+.22,.56,.50,'#42b5ce',3);for(let i=0;i<3;i++)line(c,p(x+.25,y+.29+i*.15,4),p(x+.73,y+.29+i*.15,4),'#aaeced',1.3);let [px,py]=p(x+.75,y+.77);ellipse(c,px,py-12,9,5,'#e99a55');line(c,[px,py-12],[px,py+1],'#9c7658',2);break;}
 case 'bungalow':house('#f2d4a9','#db9568',28,.78,.7,17);tree(c,x+.85,y+.2,'hotel',.57);break;
 case 'terrace':topTile(c,x+.07,y+.07,.86,.86,'#d8ad7b');for(let i=0;i<3;i++){let u=x+.25+(i%2)*.45,v=y+.25+Math.floor(i/2)*.45;let [px,py]=p(u,v);ellipse(c,px,py,12,6,'#956f52');line(c,[px,py],[px,py-20],'#ae8963',2.5);ellipse(c,px,py-20,15,8,i%2?'#67aac3':'#f1bb5c');ellipse(c,px-4,py-22,5,2,'#fff3c3')}break;
 case 'garden':topTile(c,x+.07,y+.07,.86,.86,'#9ccc8a');for(let i=0;i<3;i++)tree(c,x+.2+(i%2)*.51,y+.23+Math.floor(i/2)*.48,'hotel',.68);for(let j=0;j<4;j++){let [px,py]=p(x+.23+j*.16,y+.82);ellipse(c,px,py,5,3,j%2?'#dc7959':'#f6d565')}break;
 case 'restaurant':house('#f0d7b6','#529ca5',34,.8,.7,18);topTile(c,x+.09,y+.8,.82,.17,'#c7a375');for(let i=0;i<4;i++)poly(c,[p(x+.08+i*.2,y+.7,23),p(x+.28+i*.2,y+.7,23),p(x+.28+i*.2,y+.93,18),p(x+.08+i*.2,y+.93,18)],i%2?'#fff4d8':'#4b9ba8');break;
 case 'villa':flat('#fae3c0','#bd855f',37,.8,.73);prism(c,x+.13,y+.13,.45,.48,18,'#faf0d8',37);topTile(c,x+.60,y+.19,.22,.42,'#69c8d2',41);break;
 case 'sports':topTile(c,x+.06,y+.06,.88,.88,'#77bb84',1);topTile(c,x+.13,y+.13,.74,.74,'#6cac79',2,'#f2fae4');line(c,p(x+.5,y+.13,3),p(x+.5,y+.87,3),'#f2fae4',2);topTile(c,x+.15,y+.35,.2,.3,null,3,'#f5fae7');topTile(c,x+.65,y+.35,.2,.3,null,3,'#f5fae7');break;
 case 'tower':flat('#f3d9b8','#6aa6a9',78,.80,.76);prism(c,x+.18,y+.18,.64,.55,13,'#fff0d3',82);prism(c,x+.15,y+.15,.70,.61,4,'#cf956d',95);break;
 default:house('#dac099','#769b75');
 }
}
function snowRoof(c,x,y,w,d,h,rh){let r1=p(x+w/2,y,h+rh+1),r2=p(x+w/2,y+d,h+rh+1);poly(c,[r1,r2,p(x+w*.92,y+d,h+3),p(x+w*.9,y,h+4)],'#f3fbfa');poly(c,[p(x+w*.13,y,h+5),p(x+w*.13,y+d,h+5),r2,r1],'#e8f5f7');}
function terrainBg(c,key){
 const world=worlds[key];let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,world.sky[0]);g.addColorStop(1,world.sky[1]);c.fillStyle=g;c.fillRect(0,0,W,H);
 // original distant landscape shapes
 if(key==='ski'){
   for(let i=0;i<5;i++){let x=i*222-70,y=150+(i%2)*35,peak=33+(i%3)*25;
      poly(c,[[x-126,y+24],[x+65,peak],[x+230,y+22]],i%2?'#91b7cc':'#a7c9dc');poly(c,[[x+65,peak],[x+10,peak+49],[x+65,peak+36],[x+107,peak+45]],'#f6fbfc');
   }
 }else if(key==='farm'||key==='park'){
   // Rolling countryside beyond the playable area, with fields, a hamlet and a little sun.
   ellipse(c,780,45,24,24,'#fff2b0');ellipse(c,74,129,285,70,'#9dc8a1');ellipse(c,730,139,360,85,'#91c59c');ellipse(c,360,131,260,55,'#aed39b');
   poly(c,[[0,140],[149,104],[300,142],[300,192],[0,211]],'#b2cd85');poly(c,[[610,141],[746,109],[900,133],[900,196],[691,198]],'#d2d594');
   for(let i=0;i<12;i++){let t=i/12;line(c,[2,156+t*45],[149+t*118,117+t*51],'#a0bb75',2);line(c,[676+t*110,142+t*48],[900,139+t*47],'#b0c37a',2)}
   for(let i=0;i<12;i++){let x=12+i*80,y=139+6*(i%3);ellipse(c,x,y,9,14,'#679c73');ellipse(c,x-4,y-8,7,10,'#7eb482')}
   for(let i=0;i<3;i++){let x=670+i*38,y=116+i%2*8;round(c,x,y-10,23,18,1,'#ead5b1');poly(c,[[x-3,y-10],[x+11,y-22],[x+26,y-10]],'#b96d50');round(c,x+8,y-2,5,10,1,'#8e7758');}
 }else{
   ellipse(c,450,365,520,250,'#78cfd1');ellipse(c,450,340,475,206,'#9bdcda');
   for(let i=0;i<9;i++){let x=30+i*108,y=390+(i%3)*48;line(c,[x,y],[x+24,y+1],'#ddf5eb',2)}
 }
 const clouds=key==='ski'?[[106,41],[767,56]]:[[94,51],[742,48],[564,24]];
 for(const [x,y] of clouds){ellipse(c,x,y,35,10,'#ffffff94');ellipse(c,x-12,y-8,20,13,'#ffffff94');ellipse(c,x+15,y-4,16,11,'#ffffff94')}
}
// Heightfield and raised terraces for the ski world.
function mountain(x,y){
 x=Math.max(0,Math.min(13,x));y=Math.max(0,Math.min(13,y));let h=Math.max(0,188-15*(x+y));h+=20*Math.exp(-((x-.65)**2+(y-1.6)**2)/2.1);
 return Math.max(0,h);
}
function padHeight(x,y){return mountain(x+.5,y+.5)+2}
function terrainHeight(x,y){let h=mountain(x,y),best=1.18,z=null;for(const [i,[a,b]] of skiSlots.entries()){if(i===1||i===6)continue;let dist=(Math.abs(x-a-.5)**6+Math.abs(y-b-.5)**6)**(1/6);if(dist<best){best=dist;z=padHeight(a,b)}}if(z===null)return h;let u=Math.max(0,Math.min(1,(best-.73)/.45));u=u*u*(3-2*u);return z*(1-u)+h*u}
function terrainPoint(x,y,z=0){return p(x,y,terrainHeight(x,y)+z)}
function mountainPad(c,x,y,z,empty=false,selected=false,reserved=false,rich=false){
 let a=p(x-.15,y-.15,z),b=p(x+1.15,y-.15,z),d=p(x+1.15,y+1.15,z),e=p(x-.15,y+1.15,z);
 if(!rich&&(!empty||selected)){poly(c,[p(x-.15,y+1.15,mountain(x-.15,y+1.15)),p(x+1.15,y+1.15,mountain(x+1.15,y+1.15)),d,e],'#91adbb','#819caa');poly(c,[p(x+1.15,y-.15,mountain(x+1.15,y-.15)),p(x+1.15,y+1.15,mountain(x+1.15,y+1.15)),d,b],'#afc4ce','#9eb3bd');poly(c,[a,b,d,e],selected?'#f7e3a9':'#f0f7f9','#bacfd8',1.0)}
 if(selected&&!empty&&rich)poly(c,[a,b,d,e],null,'#f3bb46',2.4);
 if(empty){poly(c,[p(x-.08,y-.08,z+1),p(x+1.08,y-.08,z+1),p(x+1.08,y+1.08,z+1),p(x-.08,y+1.08,z+1)],selected?'#ffeeb967':'#ffffff50',selected?'#be7a25':reserved?'#b47f4a':'#4388b6a0',selected?2.4:1.6);let [px,py]=p(x+.5,y+.5,z+2);ellipse(c,px,py,11,7,'#ffffffdd');line(c,[px-4,py],[px+4,py],reserved?'#b47f4a':'#4388b6',2);line(c,[px,py-4],[px,py+4],reserved?'#b47f4a':'#4388b6',2)}}
// piste corridors are ribbons on the actual terrain, not buildings on a square base.
const SKI_RUNS=[
 {name:'Bergblauw',color:'#397fba',width:.75,pts:[[3.02,1.73],[3.78,2.52],[4.92,3.05],[6.16,3.27],[7.50,3.50],[8.65,3.76],[9.49,3.23],[9.94,2.95]]},
 {name:'Dalgroen',color:'#3c936e',width:.62,pts:[[1.18,4.27],[1.28,5.30],[1.33,6.45],[1.18,7.60],[1.22,8.65],[1.57,9.40],[2.12,10.05]]},
 {name:'Rode bergroute',color:'#b8474b',width:.39,pts:[[5.45,1.12],[5.29,2.23],[5.43,3.35],[5.68,4.55],[5.48,5.65],[5.58,6.75],[5.47,7.94],[5.45,8.88],[5.80,9.55]]},
 {name:'Zwarte afdaling',color:'#364b60',width:.33,pts:[[2.24,3.31],[2.6,4.26],[2.93,5.64],[3.49,6.79],[3.50,7.96],[3.46,8.96],[3.74,9.75]]}];
function headingOf(dx,dy,n=16){return (Math.round(Math.atan2(dy,dx)/(Math.PI*2/n))+n)%n}
function pathPose(points,distance,closed=false){
 let edges=[],total=0;for(let i=1;i<points.length+(closed?1:0);i++){let a=points[i-1],b=points[i%points.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len>1e-6){edges.push({a,b,len});total+=len}}
 if(!edges.length)return {x:points[0][0],y:points[0][1],heading:0,dx:1,dy:0,progress:0,total:0};
 let pos=closed?((distance%total)+total)%total:Math.max(0,Math.min(total-.000001,distance)),prog=pos/total;
 for(let e of edges){if(pos<=e.len){let t=pos/e.len,dx=(e.b[0]-e.a[0])/e.len,dy=(e.b[1]-e.a[1])/e.len;return {x:e.a[0]+(e.b[0]-e.a[0])*t,y:e.a[1]+(e.b[1]-e.a[1])*t,dx,dy,heading:headingOf(dx,dy),progress:prog,total}}pos-=e.len}return {x:points.at(-1)[0],y:points.at(-1)[1],heading:0,dx:1,dy:0,progress:1,total};
}
function smoothPath(points,closed=false){
 let out=[];let n=points.length;
 // Rounded corners via quadratic curves; stay in the local path corridor.
 for(let i=0;i<n;i++){let b=points[i];if(!closed&&(i===0||i===n-1)){out.push(b);continue}let a=points[(i+n-1)%n],d=points[(i+1)%n],la=Math.hypot(b[0]-a[0],b[1]-a[1]),lb=Math.hypot(d[0]-b[0],d[1]-b[1]),r=Math.min(.18,la*.22,lb*.22),u=[b[0]+(a[0]-b[0])*r/la,b[1]+(a[1]-b[1])*r/la],v=[b[0]+(d[0]-b[0])*r/lb,b[1]+(d[1]-b[1])*r/lb];for(let j=0;j<=5;j++){let t=j/5;out.push([(1-t)*(1-t)*u[0]+2*t*(1-t)*b[0]+t*t*v[0],(1-t)*(1-t)*u[1]+2*t*(1-t)*b[1]+t*t*v[1]])}}return out;
}
function samplePath(points,spacing=.15){let total=pathPose(points,0).total,n=Math.max(2,Math.ceil(total/spacing));return Array.from({length:n+1},(_,i)=>pathPose(points,i/n*total))}
const RUN_PATHS=SKI_RUNS.map(r=>smoothPath(r.pts));
const RUN_SAMPLES=RUN_PATHS.map(route=>samplePath(route));
function runEdges(i,scale=1,z=1.3){let spec=SKI_RUNS[i],samples=RUN_SAMPLES[i];let left=[],right=[];for(let j=0;j<samples.length;j++){let q=samples[j],width=spec.width*scale*(.86+.14*Math.sin(Math.PI*q.progress)+.035*Math.sin(j*.4));left.push(terrainPoint(q.x-q.dy*width,q.y+q.dx*width,z));right.push(terrainPoint(q.x+q.dy*width,q.y-q.dx*width,z))}return {left,right,polygon:left.concat(right.slice().reverse())}}
function runTrack(c,i,fraction,color,width=1){let samples=RUN_SAMPLES[i],spec=SKI_RUNS[i];for(let j=1;j<samples.length;j++){let a=samples[j-1],b=samples[j],f=spec.width*fraction;line(c,terrainPoint(a.x-a.dy*f,a.y+a.dx*f,1.7),terrainPoint(b.x-b.dy*f,b.y+b.dx*f,1.7),color,width)}}
function drawRun(c,i,built,selected=false,level=1){
 const spec=SKI_RUNS[i],edges=runEdges(i),ribbon=edges.polygon;
 if(!built){c.save();c.setLineDash([6,7]);poly(c,ribbon,'#80b3d21f',selected?'#ca9736':'#597fa99a',2.2);c.restore();return}
 // Broad snow grooming, soft cut banks and light corduroy tracks.
 poly(c,runEdges(i,1.10,1).polygon,'#8baabc8f');
 poly(c,ribbon,'#f3fbff','#c6dce5',1.2);
 poly(c,runEdges(i,.88,1.55).polygon,'#e7f2f7');
 for(const f of [-.70,-.47,-.23,0,.23,.47,.70])runTrack(c,i,f,'#ffffff95',.85);
 if(selected){poly(c,edges.polygon,null,'#d99b35',2.2)}
 const samples=RUN_SAMPLES[i];
 // Alpine safety poles follow both edges, not a random platform.
 for(let k=2;k<samples.length-1;k+=Math.max(4,9-level)){const q=samples[k];for(const side of [-1,1]){let w=spec.width*.92*side,pos=terrainPoint(q.x-q.dy*w,q.y+q.dx*w,2);line(c,pos,[pos[0],pos[1]-10],'#526a78',1.55);line(c,[pos[0],pos[1]-10],[pos[0],pos[1]-5],spec.color,2.9);if(side===1&&k%3===2)poly(c,[[pos[0],pos[1]-11],[pos[0]+7,pos[1]-8],[pos[0],pos[1]-5]],spec.color)}}
 let q=samples[Math.min(4,samples.length-1)],sign=terrainPoint(q.x-q.dy*spec.width*.95,q.y+q.dx*spec.width*.95,2);line(c,sign,[sign[0],sign[1]-17],'#546f80',2.8);round(c,sign[0]-8,sign[1]-22,16,13,3,spec.color,'#f6fbfb');c.font='bold 9px Nunito, sans-serif';c.fillStyle='#fff';c.textAlign='center';c.fillText(String(i+1),sign[0],sign[1]-12);
}
function inPolygon(x,y,pts){let inside=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){let a=pts[i],b=pts[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside}return inside}
function hitRun(x,y,max=2){for(let i=0;i<max;i++)if(inPolygon(x,y,runEdges(i,1.12).polygon))return i;return null}

function skiPose(index,time,phase=0){let route=RUN_PATHS[index],total=pathPose(route,0).total,cycle=total/.65+2.6,t=((time+phase)%cycle+cycle)%cycle;if(t>total/.65)return null;let pose=pathPose(route,t*.65);pose.alpha=Math.min(1,pose.progress*14,(1-pose.progress)*14);return pose}
// The lip and skiers both use arc length along the same spline.
const lips=[2.09,4.0];
function jumpPose(run,d){
 const u=d-lips[run];
 if(u<-.77||u>1.17)return 0;
 if(u<=0)return 13*((u+.77)/.77)**2;
 const a=u/1.17;return (1-a)*(13+39*a)
}
function jumpPoint(j,d,side=0,z=0){
 const q=pathPose(RUN_PATHS[j],d);return terrainPoint(q.x-q.dy*side,q.y+q.dx*side,z+2);
}
function nearJump(x,y){
 return lips.some((d,j)=>{const [u,v]=jumpPoint(j,d-.32,0,9);return ((u-x)/29)**2+((v-y)/23)**2<=1})
}
function drawRamp(c,j,selected){
 const d=lips[j],w=j?.314:.38;
 let left=[],right=[];
 for(let i=0;i<=10;i++){
  const m=d-(10-i)*.077,h=jumpPose(j,m);
  left.push(jumpPoint(j,m,-w,h));right.push(jumpPoint(j,m,w,h))
 }
 const a=left.at(-1),b=right.at(-1),baseA=jumpPoint(j,d,-w),baseB=jumpPoint(j,d,w);
 poly(c,[...left,baseA],'#7299af');poly(c,[...right,baseB],'#93b7cd');
 poly(c,[baseA,baseB,b,a],'#81accc','#527f9b',.85);
 poly(c,[...left,...right.reverse()],'#ffffff',selected?'#f2ac33':'#b0cfe4',1.25);
 line(c,a,b,selected?'#e78727':'#337da3',2.6);
 for(let k=1;k<=5;k+=2){
  let x=(a[0]*(6-k)+b[0]*k)/6,y=(a[1]*(6-k)+b[1]*k)/6;
  line(c,[x-2,y+7],[x,y+4],'#e7f6ff',1.4);line(c,[x+2,y+7],[x,y+4],'#e7f6ff',1.4)
 }
 for(let side of [-1,1]){
  const [x,y]=jumpPoint(j,d,side*(w+.085));line(c,[x,y],[x,y-25],'#325a6a',1.7);
  poly(c,[[x,y-25],[x+8,y-22],[x,y-18]],'#df4b40')
 }
}
function onJumpSign(px,py){
 let [x,y]=jumpPoint(0,lips[0]-.32,0,10);return Math.abs(px-x)<40&&Math.abs(py-y)<11
}
function jumpSign(c){
 let [x,y]=jumpPoint(0,lips[0]-.32,0,10);
 round(c,x-40,y-10,80,20,7,'#fff7dd','#956633');c.fillStyle='#77451f';c.textAlign='center';c.font='bold 11px Nunito, sans-serif';c.fillText('+ SCHANS',x,y+4)
}
function rampIcon(c,w,h){
 c.save();let old=OY,ox=SX,oy=SY;geometry('ski');
 let [x,y]=jumpPoint(0,lips[0]-.3,0,9),scale=Math.min(w/104,h/79);
 c.translate(w*.5,h*.53);c.scale(scale,scale);c.translate(-x,-y);
 const sample=(a,b)=>Array.from({length:18},(_,i)=>jumpPoint(0,1.08+i*.108,a,b));
 poly(c,[...sample(-.73,0),...sample(.73,0).reverse()],'#e9f4f9','#a4c7df');
 drawRamp(c,0,false);let q=jumpPoint(0,lips[0]+.43,0,21);drawSprite(c,'skiMove1',...q,.75);
 OY=old;SX=ox;SY=oy;c.restore()
}
function glint(c,x,y,phase,col='#ffd576',r=1.5){
 const v=.82+.17*Math.sin(phase);
 ellipse(c,x,y,r*3.4*v,r*3.4*v,col+'31');ellipse(c,x,y,r*1.65*v,r*1.65*v,col+'aa');ellipse(c,x,y,r*v,r*v,'#fffde0')
}
function festoon(c,a,b,drop,count,t,colors){
 let last=a;
 for(let i=1;i<=count;i++){
  let f=i/count,next=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f+drop*4*f*(1-f)];
  line(c,last,next,'#314845',.88);if(i<count)glint(c,next[0],next[1]+1,t*1.72+i*.85,colors[i%colors.length],1.28);last=next
 }
}
function winterLife(c,x,y,t,scale,level){
 const unit=SX*2/.82*.98*scale/3.12;
 const at=(u,v,z)=>[x+(u-v)*.7071*unit,y+((u+v)*.35355-z*.866)*unit];
 const ice=at(.18,.18,.14);
 // Four skaters, staggered strides and nested lanes. Limit distances to the boards.
 let guests=[];
 for(let i=0;i<level+2;i++){
  const a=t*(.48+i*.035)+i*2.39,r=(i%2?.39:.598)*unit;
  let px=ice[0]+Math.cos(a)*r,py=ice[1]+Math.sin(a)*r*.5;
  guests.push({px,py,a,i})
 }
 for(const {px,py,a,i} of guests.sort((a,b)=>a.py-b.py)){
  let glide=Math.sin(t*4.2+i),dx=-Math.sin(a),dy=Math.cos(a)*.5;
  ellipse(c,px,py,5,1.9,'#27617741');
  for(let sign of [-1,1]){
   let xx=px+sign*(1.9+glide*.67),yy=py+sign*dx;
   line(c,[px,py-5],[xx,yy],'#25435e',1.7);line(c,[xx-2*dx,yy-2*dy],[xx+2*dx,yy+2*dy],'#fff',1.05)
  }
  let u=px+dx*1.7,v=py-7+glide*.44,color=['#d53e39','#125a83','#e9902a','#188175','#a466ad'][i];
  line(c,[u-4,py-6+glide],[u+4,py-7-glide],color,2.4);ellipse(c,u,v,3,3.8,color);
  ellipse(c,u+dx*.7,v-4.1,2.65,2.8,'#f9c29a');ellipse(c,u,v-5.8,3.15,2.1,color);ellipse(c,u-.5,v-8.3,1.35,1.35,'#fffbe6')
 }
 let tree=at(-.725,-.725,1.414),colors=['#ffc147','#ff8378','#a5f5ee','#ffe979'];
 glint(c,...tree,t*2,'#ffd44a',3.65);
 for(let side of [-1,1]){
  let start=[x+side*unit*1.087,y-unit*.833],end=[x+side*unit*.41,y-unit*.48];
  festoon(c,start,end,6,8,t,colors);
  festoon(c,start,[x,y-unit*.99],10,12,t+1,colors);
  for(let i=0;i<4;i++){let f=(i/4+t*.23)%1;ellipse(c,x+side*unit*.68+f*10,y-unit*1.11-23*f,2+f*4,2+f*3,'rgba(255,255,255,'+.65*(1-f)+')')}
 }
 for(let [u,v] of [[-.1,1.275],[1.275,-.1],[.85,.85]])glint(c,...at(u,v,.54),t,'#ffc554',3);
 for(let i=0;i<14;i++){let k=i%4;glint(c,x+(i%2?1:-1)*(6+6*k)*Math.cos(i*2.6),tree[1]+20+17*k+4*Math.sin(i),t*2+i,colors[i%4],1.1)}
}
// Tiny 3D foreground and background props, aligned with the walkable corners of each parcel.
const dressing={
 barn:'hay cart',field:'hay fruit',coop:'hay flowerpot',greenhouse:'flowerpot cart',silo:'drums hay',pasture:'hay milk',windmill:'hay drums',orchard:'fruit fruit',market:'stall fruit',flowerfield:'flowerpot flowerpot',beehives:'flowerpot drums',pond:'bench flowerpot',pigsty:'hay cart',sheep:'hay hay',tractor:'drums hay',corn:'cart hay',horse:'hay flowerpot',solar:'flowerpot bench',farmhouse:'bench flowerpot',bakery:'drums stall',
 chalet:'pine skiRack',rental:'skiRack skiRack',lift:'pine lamp',cafe:'pine picnic',cabin:'pine presents',gondola:'pine lamp',spa:'pine lamp',summit:'lamp skiRack',gondolaTop:'lamp skiRack',skischool:'skiRack snow',cannons:'pine lamp',rescue:'pine skiRack',apres:'pine picnic',snowgarage:'drums pine',viewpoint:'pine bench',sled:'pine lamp',mountainRestaurant:'pine bench',
 reception:'palm flowerpot',pool:'palm deckchairs',bungalow:'palm bench',terrace:'palm picnic',garden:'palm bench',restaurant:'picnic flowerpot',villa:'palm deckchairs',sports:'palm bench',tower:'palm lamp',beachclub:'board deckchairs',waterpark:'palm buoy',icecream:'picnic flowerpot',hotelSpa:'palm flowerpot',dive:'board buoy',minigolf:'palm pinwheel',boatRental:'buoy board',stage:'palm lamp',suites:'palm flowerpot',
 coaster:'lamp candy',wheel:'lamp bench',carousel:'candy pinwheel',parkCafe:'picnic flowerpot',bumper:'candy lamp',logFlume:'pine buoy',arcade:'pinwheel candy',parkGarden:'flowerpot bench',gift:'presents presents',dropTower:'lamp candy',parkStage:'lamp lamp',waterPlay:'buoy pinwheel',parkService:'cart drums',foodCourt:'picnic stall'
};
function siteProps(c,id,x,y,t,level,back){
 if(!dressing[id])return;
 const [left,right]=dressing[id].split(' '),type=back?left:right;
 const size=({pine:.59,palm:.62,stall:.61,picnic:.55,bench:.49,lamp:.43,cart:.49,skiRack:.47,candy:.47,deckchairs:.6,board:.52})[type]||.43;
 let side=back?-1:1,dist=['farmhouse','market','barn','tower','greenhouse','pool','waterpark','beachclub','bakery','villa'].includes(id)?48:41;
 if(['viewpoint','rescue','sled','mountainRestaurant'].includes(id))dist=34;
 const px=x+side*(dist-6),py=y+(back?-5:9);
 if(type==='snow'){
  ellipse(c,px,py-5,6,6,'#effaff','#bdd3df');ellipse(c,px,py-13,4.7,4.8,'white');ellipse(c,px,py-17,6,2,'#27556e');round(c,px-3,py-22,6,5,1,'#27556e');line(c,[px,py-13],[px+6,py-12],'#ed792d',2);
 }else drawSprite(c,'set-'+type,px,py,size);
 if(type==='lamp')glint(c,px,py-20,t,'#ffd164',2.5);
 if(back)return;
 if(['apres','foodCourt','parkStage','market','beachclub','stage','parkCafe','gift','arcade','restaurant'].includes(id)){
  let a=[x-37,y-15],b=[x+3,y+1];
  line(c,[a[0],y+3],a,'#63442e',1.7);line(c,[b[0],y+19],b,'#63442e',1.7);
  festoon(c,a,b,5,7,t,['#ffd357','#ff9585','#8edfd6']);
 }
 if(['bakery','parkCafe','cafe','foodCourt','market','restaurant','mountainRestaurant'].includes(id)){
  for(let i=0;i<5;i++){let f=(t*.32+i*.2)%1;ellipse(c,px+f*f*10,py-22-f*19,1+f*3,1+f*3,'rgba(255,255,255,'+(.63*(1-f))+')')}
 }
 if(['orchard','flowerfield','beehives','garden','minigolf','parkGarden'].includes(id)){
  for(let i=0;i<3;i++){let a=t*.78+i*2.1,bx=x+Math.sin(a)*27,by=y-14+Math.cos(a)*9;let r=1.7+.9*Math.sin(a*16);
   for(let j of [-1,1])ellipse(c,bx+j*r,by,r,2.1,['#ed774c','#ffd93d','#faf6e4'][i]);line(c,[bx,by-1],[bx,by+2],'#77431a',.9)}
 }
 if(['field','corn','greenhouse'].includes(id)){
  let k=(t*.21)%1;
  for(let j=0;j<7;j++){let v=(k+j/7)%1;ellipse(c,x+25-v*30,y+12-14*v-13*Math.sin(v*Math.PI),1.2,1.7,'#b4ecffbb')}
 }
 if(level>1)drawSprite(c,'set-flowerpot',x-24,y+12,.35);
 if(level>2)drawSprite(c,'set-lamp',x+23,y+12,.42)
}

function drawHanging(c,id,mx,my,scale=.65){let r=spriteRect(id,mx,0,scale);if(!r)return false;let y=my+(.75-r.m.minY/r.m.h)*r.height;return drawSprite(c,id,mx,y,scale)}
function cableLoop(points){let start=points[0],end=points.at(-1),dx=end[0]-start[0],dy=end[1]-start[1],l=Math.hypot(dx,dy)||1,ox=-dy/l*5.2,oy=dx/l*5.2,up=points.map(([x,y])=>[x+ox,y+oy]),down=points.slice().reverse().map(([x,y])=>[x-ox,y-oy]);return smoothPath([...up,...down],true)}
// Fixed venues can extend beyond one parcel. Their scenery appears with the purchase.
function venueGround(c,key,owned,t){
 if(key==='ski'&&owned.iceRink!==undefined){
  for(const [u,v] of [[11.9,9.55],[12.18,8.25],[12.87,8.47]])glint(c,...p(u,v,40),t,'#ffd688',2.4);
  for(let i=0;i<2;i++){
   const phase=(t*.045+.5*i)%1;
   let a=pathPose([[10.7,9.6],[11.95,9.19],[12.47,8.48],[12.71,7.53]],(i?1-phase:phase)*3.16);
   let q=p(a.x,a.y,1);
   c.save();c.globalAlpha=Math.min(1,phase*18,(1-phase)*18);
   drawSprite(c,(i?'lemon':'ocean')+'walk'+(Math.floor(t*3)%2?'A':'B')+headingOf(a.dx*(i?-1:1),a.dy*(i?-1:1),8),q[0],q[1],.58);
   c.restore()
  }
 }
 if(key==='hotel'){
  if(owned.beachclub!==undefined){
   for(let j=0;j<3;j++){
    const x=196+j*48,y=398+j*23;
    drawSprite(c,'set-deckchairs',x,y,.93);
    drawSprite(c,'set-deckchairs',x+40,y-19,.93)
   }
   for(const [x,y] of [[166,390],[348,459]])drawSprite(c,'set-palm',x,y,.88);
   drawSprite(c,'lemonwalkA2',253,405,.64);drawSprite(c,'oceanwalkB6',328,434,.61)
  }
  if(owned.boatRental!==undefined){
   // Join the existing jetty to a boarding platform at the actual waterline.
   for(let j=0;j<14;j++){
    let x=992+j*5.2,y=521+j*2.6;
    line(c,[x-13,y+6.5],[x+13,y-6.5],'#885b40',5.5);
    line(c,[x-13,y+5.5],[x+13,y-7.5],j%2?'#d6a86e':'#cfa06a',4.2)
   }
   for(let j of [1,7,13])for(let s of [-1,1]){
    let x=992+j*5.2+13*s,y=521+j*2.6-6.5*s;
    line(c,[x,y+3],[x,y-11],'#77513a',4);ellipse(c,x,y-11,2.4,1.3,'#fcedbb')
   }
   drawSprite(c,'set-buoy',984,538,.49);
   drawSprite(c,'boatMove2',1047,566+Math.sin(t*1.6)*1.5,1.16);
   drawSprite(c,'walkA0',1019,534,.64)
  }
  if(owned.stage!==undefined){
   for(let j=0;j<3;j++)for(let i=0;i<2;i++)drawSprite(c,'set-bench',440-23*j+31*i,196+12*j+16*i,.63)
  }
 }
 if(key==='farm'&&owned.bakery!==undefined){
  drawSprite(c,'set-cart',970,287,.72);
  for(let i=0;i<3;i++)drawSprite(c,'set-hay',990+i*14,289+6*i,.46)
 }
 if(key==='park'&&owned.foodCourt!==undefined){
  for(let k=0;k<3;k++){
   let x=515+32*k,y=633+14*k;
   drawSprite(c,'set-picnic',x,y,.76);
   drawSprite(c,'oceanwalkA3',x+13,y+5,.53)
  }
 }
}

function drawSki(c,builds,selected,preview,motion=0,extras={},rich=false){
 const slots=skiSlots,occupied=new Map(builds.map(b=>[b.plot,b])),owned=new Set(builds.map(b=>b.id));
 if(!rich){terrainBg(c,'ski');for(let sum=0;sum<2*N-1;sum++)for(let x=0;x<N;x++){let y=sum-x;if(y<0||y>=N)continue;poly(c,[terrainPoint(x,y),terrainPoint(x+1,y),terrainPoint(x+1,y+1),terrainPoint(x,y+1)],['#e7f2f6','#f3f9fa','#dcecf2','#e1eef4'][(x*17+y*11)%4],'#d2e3eb',.55)}}
 // Wide valley promenade and marked access roads.
 for(let x=1;x<12;x+=.5){let a=terrainPoint(x,9.45,1),b=terrainPoint(x+.5,9.45,1);line(c,a,b,'#becbd0',15);line(c,terrainPoint(x+.05,9.45,2),terrainPoint(x+.23,9.45,2),'#f5fbfb',2)}
 for(let y=7.1;y<11.85;y+=.35)line(c,terrainPoint(7.5,y,1),terrainPoint(7.5,y+.35,1),'#d0dbe0',12);
 const level=extras.upgrades?.slope||1,nRuns=owned.has('slope')?1+level:0;
 const ramps=!!nRuns&&owned.has('snowpark');
 if(nRuns){for(let j=0;j<nRuns;j++)drawRun(c,j,true,selected===1,extras.upgrades?.slope||1)}else if(!preview&&extras.showLots&&!extras.moving){for(let j=0;j<2;j++)drawRun(c,j,false,selected===1)}
 if(ramps){for(const j of [0,1])drawRamp(c,j,selected===6)}
 else if(nRuns&&!preview&&extras.showLots&&!extras.moving)jumpSign(c);
 // Empty terraces and all existing buildings processed in true projection order.
 for(let i=0;i<slots.length;i++){if(i===1)continue;let [x,y]=slots[i],obj=occupied.get(i);if(preview&&!obj)continue;if(!obj)plotMarker(c,'ski',i,selected,extras)}
 let actors=builds.filter(b=>b.id!=='slope'&&b.id!=='snowpark').map(b=>{let [x,y]=slots[b.plot];return {x:x+.5,y:y+.5,b}});
 if(!preview)for(const j of openRuns(builds,level))for(let i=0;i<2;i++){let pose=skiPose(j,motion,i*5.2+j*1.7);if(pose)actors.push({...pose,skier:true,jump:ramps&&j<2?jumpPose(j,pose.progress*pose.total):0})}
 actors.sort((a,b)=>a.x+a.y-b.x-b.y||a.x-b.x);
 for(const a of actors){if(a.b){let [x,y]=slots[a.b.plot],z=padHeight(x,y);if(a.b.id!=='iceRink')mountainPad(c,x,y,z,false,selected===a.b.plot,!!reservedFor('ski',a.b.plot),rich);let old=OY;OY-=z;upgradedBuilding(c,a.b.id,x,y,'ski',extras,1,motion);OY=old}
  else{let [x,y]=terrainPoint(a.x,a.y,2);c.save();c.globalAlpha=a.alpha;if(a.jump>0){ellipse(c,x,y,5,2,'#31587755');y-=a.jump}
  if(!drawSprite(c,'skiMove'+a.heading,x,y,.64))person(c,x,y,'#d07565',true,motion);c.restore()}
 }
 // A continuous two-direction cable circuit. The car's hook meets the cable.
 for(const [low,high,lo,hi] of [['lift','summit',3,9],['gondola','gondolaTop',7,10]]){if(!owned.has(low)||!owned.has(high))continue;
  let [lx,ly]=slots[lo],[hx,hy]=slots[hi],points=[];
  for(let k=0;k<5;k++){if(low==='gondola'&&k===2)continue;let t=low==='gondola'?[0,.22,.5,.635,1][k]:k/4,x=lx+.5+(hx-lx)*t,y=ly+.5+(hy-ly)*t,z=k===0?padHeight(lx,ly)+47:k===4?padHeight(hx,hy)+47:terrainHeight(x,y)+54,top=p(x,y,z),ground=terrainPoint(x,y,1);points.push(top);if(k>0&&k<4){line(c,[ground[0]+2,ground[1]+2],[top[0]+2,top[1]+2],'#35556835',7);line(c,ground,top,'#768b97',5.5);line(c,[top[0]-13,top[1]+1],[top[0]+13,top[1]-1],'#657c88',3.3);ellipse(c,ground[0],ground[1],7,4,'#c7d7de')}}
  let spans=[];for(let i=1;i<points.length;i++){let a=points[i-1],b=points[i];for(let j=0;j<8;j++){let t=j/8;spans.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])+Math.sin(Math.PI*t)*2.5])}}spans.push(points.at(-1));let circuit=cableLoop(spans);for(let i=0;i<circuit.length;i++)line(c,circuit[i],circuit[(i+1)%circuit.length],'#415b66',1.6);
  let length=pathPose(circuit,0,true).total,count=low==='gondola'?7:9;for(let i=0;i<count;i++){let q=pathPose(circuit,motion*13+i*length/count,true);if(!drawHanging(c,low==='gondola'?'movinggondola':'movingchair',q.x,q.y,.73)){line(c,[q.x,q.y],[q.x,q.y+8],'#415b66',1.8);round(c,q.x-7,q.y+8,14,10,3,low==='gondola'?'#b86655':'#3b7698')}}
 }
 // Snow spray only when a snowmaking installation has been built.
 if(owned.has('cannons')&&owned.has('slope')&&!preview){let plot=slots[builds.find(b=>b.id==='cannons').plot];let [x,y]=p(plot[0]+.88,plot[1]+.65,padHeight(...plot)+17);for(let i=0;i<14;i++){let t=(i/14+motion*.35)%1;ellipse(c,x+t*29,y-t*13+Math.sin(i*12.7)*t*6,1.1+t*1.5,1.0+t*.7,'rgba(250,255,255,'+(.82*(1-t))+')')}}
 mapDecor(c,'ski',extras);
 function labelAt(text,x,y,z,fill='#ffffffec',color='#254c64'){let q=p(x,y,z);c.font='bold 12px system-ui';let width=c.measureText(text).width+14;round(c,q[0]-width/2,q[1]-12,width,19,5,fill,'#d7e5e9');c.textAlign='center';c.fillStyle=color;c.fillText(text,q[0],q[1]+1)}
 if(!preview&&extras.showLots&&!extras.moving&&!owned.has('slope'))labelAt('+ SKIPISTE AANLEGGEN',7.5,3.5,terrainHeight(7.5,3.5)+10,'#e6f4ff','#2e6188');

 if(!preview&&extras.showLots&&!extras.moving)for(const [id,index] of Object.entries(fixedSki)){let [x,y]=slots[index];if(!occupied.has(index)&&id!=='slope')labelAt(({lift:'DAL • LIFT',summit:'TOP • LIFT',gondola:'DAL • GONDEL',gondolaTop:'TOP • GONDEL'})[id],x+.5,y+.5,padHeight(x,y)+27,'#fff8e6','#9a6830')}
}
function landscapeDetails(c,key){
 if(key==='farm'){
   // Distant stream and marsh reeds. The main creek is drawn on the map itself.
   let river=[[50,179],[33,237],[45,289],[28,343],[42,396],[28,466],[54,560]];
   for(let i=1;i<river.length;i++){line(c,river[i-1],river[i],'#8db6a0',26);line(c,river[i-1],river[i],'#6db8bc',18);line(c,[river[i-1][0]+2,river[i-1][1]],[river[i][0]+2,river[i][1]],'#9cd9d6',9)}
   for(let j=0;j<8;j++){let x=70+(j%2)*18,y=232+j*39;ellipse(c,x,y,9,4,'#8fbf7f');line(c,[x,y],[x-3,y-10],'#739a55',2);line(c,[x+3,y],[x+5,y-7],'#759e55',2)}
   for(let j=0;j<5;j++){let x=795+j*15;ellipse(c,x,385+j*27,28,12,'#a2cd85');ellipse(c,x-9,380+j*27,13,7,'#b7d88e')}
 }else if(key==='hotel'){
   for(let j=0;j<14;j++){let x=25+(j*97)%840,y=370+(j*41)%167;line(c,[x,y],[x+20,y+2],'#e1f8f6',2)}
   // sailboat and a little pier just offshore
   const x=104,y=414;ellipse(c,x,y+12,28,5,'#4faebd80');poly(c,[[x-24,y],[x+25,y],[x+14,y+11],[x-11,y+9]],'#aa7d5b');line(c,[x,y],[x,y-41],'#826e5b',2);poly(c,[[x+2,y-39],[x+2,y-2],[x+24,y-2]],'#fff9e8');poly(c,[[x-2,y-33],[x-2,y-2],[x-20,y-2]],'#d78d62');
   let bx=785,by=354;poly(c,[[bx-23,by],[bx+42,by+31],[bx+30,by+38],[bx-35,by+10]],'#c7986c');for(let i=0;i<5;i++){line(c,[bx-26+i*13,by+5+i*6],[bx-25+i*13,by+20+i*6],'#896f56',2.7);line(c,[bx-23+i*13,by+i*6],[bx-35+i*13,by+10+i*6],'#ad7e5b',1.5)}
 }
}
function farmGround(c){
 const stream=[[8.43,0],[8.18,.85],[8.37,1.8],[8.59,2.66],[8.36,3.55],[8.16,4.45],[8.44,5.32],[8.66,6.20],[8.37,7.15],[8.18,8.15],[8.46,9]];
 for(let i=1;i<stream.length;i++){let a=p(...stream[i-1],1),b=p(...stream[i],1);line(c,a,b,'#729f73',31);line(c,a,b,'#8cba9a',26);line(c,a,b,'#489ea9',20);line(c,[a[0]-1,a[1]-1],[b[0]-1,b[1]-1],'#77c5c6',13);if(i%2===0){let m=[(a[0]+b[0])/2,(a[1]+b[1])/2];line(c,[m[0]-5,m[1]],[m[0]+3,m[1]+3],'#c4ede1',1.7)}}
 // Timber bridge where the central dirt lane crosses the creek.
 topTile(c,7.91,3.14,1.09,.72,'#b98c57',4,'#986d46');for(let j=0;j<8;j++)line(c,p(7.94+j*.14,3.16,5),p(7.94+j*.14,3.84,5),'#d9b581',2.5);
 for(let v of [3.13,3.87]){line(c,p(7.95,v,13),p(8.99,v,13),'#8f6948',2.5);for(let u of [7.95,8.3,8.65,8.99])line(c,p(u,v,4),p(u,v,14),'#896548',2.6)}
 // A natural pond at the far end of the meadow, reeds and lily pads.
 let [px,py]=p(.5,7.55);ellipse(c,px,py,30,17,'#79aa75');ellipse(c,px,py,25,13,'#6fb9b4');ellipse(c,px+2,py-1,20,9,'#94d4c6');for(let i=0;i<3;i++){ellipse(c,px-9+i*9,py+4-(i%2)*5,4,2.5,'#579253');if(i===1)ellipse(c,px,py-1,2.2,2,'#efc1c3')}
 for(let i=0;i<4;i++){let u=px-20+i*9,v=py+10;line(c,[u,v],[u-2,v-8],'#5b814e',1.8)}
 // Orchard and pasture are buildable; along the lanes, permanent flower borders and stone strips.
 for(let n=0;n<9;n++){let [a,b]=p(3.12,n+.15,1);ellipse(c,a,b,4,2.1,'#9caa74');let [d,e]=p(n+.18,3.91,1);ellipse(c,d,e,3.8,1.8,'#aaad77');}
}
function farmDecor(c,x,y){
 let [px,py]=p(x+.5,y+.5);if((x===0&&y===7)||x===8){if(x===8&&y!==3){let [a,b]=p(x+.06,y+.35);for(let j=0;j<3;j++){line(c,[a+j*3,b],[a+j*3-2,b-8-(j%2)*4],'#5b8c5a',1.6);if(j===1)ellipse(c,a+j*3-2,b-9,1.5,3,'#9c7750')}}return true}
 if((x===0||y===0||y===8)&&((x*5+y*3)%4!==2)){tree(c,x+.5,y+.47,'farm',.85+((x*11+y*7)%4)*.1);if((x+y)%3===1){ellipse(c,px-10,py+4,7,3,'#729c54');for(let j=0;j<4;j++)ellipse(c,px-14+j*3,py+2,2.5,2,j%2?'#ecc768':'#e7ebd1')}return true}
 if((x*7+y*13)%5===0){topTile(c,x+.12,y+.12,.76,.76,'#82b66b');for(let i=0;i<5;i++){let [a,b]=p(x+.2+(i%3)*.26,y+.27+Math.floor(i/3)*.35);line(c,[a,b],[a,b-6],'#508e47',1.6);ellipse(c,a,b-6,3,2.8,['#fcdf88','#e5a0ad','#fff1bb','#c9a2c6','#f3e5b3'][i]);}return true}
 if((x*11+y*5)%9===2){let [a,b]=p(x+.5,y+.5);for(let i=0;i<2;i++){ellipse(c,a-9+i*14,b,8,4,'#aa9853');round(c,a-15+i*14,b-9,13,10,3,'#deb961');ellipse(c,a-9+i*14,b-9,6.5,3,'#edca76');line(c,[a-13+i*14,b-6],[a-13+i*14,b-1],'#b39651',1.2)}return true}return false
}
function person(c,x,y,color,skis=false,t=0){if(drawSprite(c,skis?'skier':color==='#d07565'?'guestred':'guestblue',x,y,.50))return;shadow(c,x,y,6);let walk=Math.sin(t*7)*2;line(c,[x,y-5],[x-3+walk,y+1],'#394c4b',2.2);line(c,[x,y-5],[x+3-walk,y+1],'#394c4b',2.2);line(c,[x,y-5],[x,y-13],color,5);ellipse(c,x,y-16,3,3,'#f1c59c');if(skis){line(c,[x-7,y+3],[x+4,y-1],'#3e5c70',1.8);line(c,[x-4,y+4],[x+7,y],'#3e5c70',1.8);line(c,[x-3,y-10],[x-7,y+1],'#466373',1)}}
const landColors={
 farm:['#674830','#e9c381','#fcf1cc','#406f42','#577e3a'],
 ski:['#346085','#edf8ff','#ffffff','#307897','#7eaac1'],
 hotel:['#976b42','#fee9b0','#fffaf0','#157d83','#469296'],
 park:['#93413a','#ffe2a2','#fff9de','#ae4240','#7e8847']
};
function lot(key,i){
 let [x,y]=slotsFor(key)[i],w=1.48,h=1.48;
 if(key==='farm'){w=x===0?1.52:x===4?1.70:x===10?1.56:1.82;h=y<0?1.49:y===2?1.64:y===8?1.56:1.74;if(i===10)h=1.27}
 else if(key==='ski'){w=1.25;h=1.25;if([18,19,13].includes(i))w=1.15}
 else if(key==='park'){w=1.42;h=1.43;if(y===5||y===9.6)h=1.36}
 else{w=1.55;h=1.55}
 return {x:x+.5,y:y+.5,w,h}
}
function plotMarker(c,key,i,selected,extras){
 if(!extras.showLots&&!extras.moving)return;
 const fixed=reservedFor(key,i);if(!fixed)return;
 if(extras.moving){if(extras.moving!==fixed)return}
 else if(i!==fixedPlot(key,fixed)||extras.indexById[fixed]!==undefined)return;
 if(key==='ski'&&fixed==='snowpark')return;
 if(key==='ski'&&fixed==='iceRink'){
  let [u,v]=plotCenter(key,i);
  ellipse(c,u,v,97,46,'#b4d7e288','#edf8ff');
  for(let n=0;n<12;n++){const q=n*Math.PI/6;ellipse(c,u+97*Math.cos(q),v+46*Math.sin(q),2.6,2.6,'#ffd57b')}
  round(c,u-53,v-9,106,22,9,'#28556a','#f7feff');c.fillStyle='#fffbdb';c.font='bold 12px Nunito, sans-serif';c.textAlign='center';c.fillText('+ WINTERPLEIN',u,v+6);return
 }
 let {x,y,w,h}=lot(key,i),z=key==='ski'?padHeight(x-.5,y-.5)+1:1;
 const [rim,wood,light,ink,base]=landColors[key],hot=selected===i,fill=hot?'#ffde82':extras.moving?'#fff9c6':light;
 let corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>p(x+u*w*.47,y+v*h*.47,z));
 poly(c,corners,hot?'#ffd97260':key==='ski'?'#ffffff49':'#fffde422',hot?'#bf752a':null,2);
 for(let j=0;j<4;j++){
  const a=corners[j];for(let n of [(j+1)%4,(j+3)%4]){let b=corners[n];line(c,a,[a[0]+(b[0]-a[0])*.18,a[1]+(b[1]-a[1])*.18],hot?'#ffe170':light,1.9)}
  if(key==='farm'){line(c,a,[a[0],a[1]-5],rim,2.7);ellipse(c,a[0],a[1]-5,1.7,1,wood)}
  if(key==='park'&&j%2)ellipse(c,a[0],a[1],2,2,'#ffb73f');
 }
 let [u,v]=p(x,y,z);ellipse(c,u+1,v+2,14,5,'#223c412d');
 if(key==='farm'){
  for(let dx of [-7,7])line(c,[u+dx,v+2],[u+dx,v-10],rim,3);
  round(c,u-14,v-19,28,18,3,rim);round(c,u-13,v-18,26,15,2,hot?fill:wood);for(let dx of [-10,10])ellipse(c,u+dx,v-10,1,1,rim);
 }else if(key==='ski'){
  line(c,[u,v+2],[u,v-14],rim,3);poly(c,[[u-14,v-11],[u-7,v-21],[u+7,v-21],[u+14,v-11],[u+7,v-2],[u-7,v-2]],fill,rim,1.8);
 }else if(key==='hotel'){
  line(c,[u,v+1],[u,v-12],rim,3);round(c,u-14,v-20,28,19,8,fill,ink);line(c,[u-8,v-18],[u+8,v-18],wood,2);
 }else{
  round(c,u-15,v-19,30,19,4,ink);round(c,u-13,v-17,26,15,3,fill);for(let d of [-11,11])for(let dy of [-14,-6])ellipse(c,u+d,v+dy,1.2,1.2,'#da9d35');
 }
 const plus=hot?'#794711':ink;
 line(c,[u-4.6,v-10],[u+4.6,v-10],plus,2.6);line(c,[u,v-14.6],[u,v-5.4],plus,2.6);
 if(fixed&&spriteSpec(fixed)&&!extras.moving){
  ellipse(c,u,v-13,19,19,'#233c422d');ellipse(c,u,v-16,18.3,18.3,hot?'#ffde82':light,rim);
  c.save();c.translate(u-18,v-34);drawArtIcon(c,fixed,36,36,1);c.restore();
  ellipse(c,u+13,v-3,8.5,8.5,hot?'#ffdc62':'#206854','#fff3ce');
  for(let d of [0,1])line(c,[u+13-3.5*d,v-3-3.5*(1-d)],[u+13+3.5*d,v-3+3.5*(1-d)],hot?'#745221':'#fff7dd',2.1)
 }
}
function placement(key,id,index){
 let parcel=lot(key,index),crop=key==='farm'&&['field','corn','flowerfield','pasture','sheep','pigsty','horse','orchard','pond','coop'].includes(id);
 let sx=crop?parcel.w:BUILD_SCALE,sy=crop?parcel.h:BUILD_SCALE;
 if(key==='farm'&&index===10){sx=Math.min(sx,1.42);sy=Math.min(sy,1.23)}
 if(key==='ski'&&[13,18,19].includes(index)){sx=sy=1.13}
 if(id==='iceRink')sx=sy=2.21;
 else if(key==='hotel'&&['tower','beachclub','pool','stage','waterpark','villa'].includes(id))sx=sy=1.56;
 else if(key==='farm'&&['bakery','market','farmhouse','greenhouse','barn'].includes(id))sx=sy=1.46;
 else if(key==='park'&&['arcade','parkStage','foodCourt','parkGarden','bumper','waterPlay'].includes(id))sx=sy=1.49
 let size=(sx+sy)/2,skew=(sx-sy)/(sx+sy);
 return {size,skew}
}
function placeSprite(c,art,px,py,shape){
 if(!shape.skew)return drawSprite(c,art,px,py,shape.size);
 c.save();c.translate(px,py);c.transform(1,shape.skew/2,shape.skew*2,1,0,0);let drawn=drawSprite(c,art,0,0,shape.size);c.restore();return drawn
}
function decorateLot(c,key,index,style){
 if(!style)return;let {x,y,w,h}=lot(key,index),t=key==='ski'?2:1;
 // Two short segments on the front edge leave a clear entrance in the middle.
 for(let side of [-1,1]){
  let xx=x+.33*w*side,yy=y+.45*h;
  if(style===1){
   let a=key==='ski'?'#638496':'#45703b';prism(c,xx-.16,yy-.045,.32,.10,3,a,t);
   for(let j=-1;j<2;j++){let q=p(xx+j*.10,yy,t+4),z=5+(j===0?3:0);
    line(c,q,[q[0],q[1]-z],'#4c843f',1.4);ellipse(c,q[0],q[1]-z,2.7,2.2,['#ffce58','#fff7cc','#ee8877'][j+1])}
  }else if(style===2){
   let q=p(xx,yy,t);ellipse(c,q[0],q[1],3.7,2,'#345048');line(c,q,[q[0],q[1]-16],'#385551',2.2);
   round(c,q[0]-3.4,q[1]-20,6.8,7.3,1.7,'#ffdb85','#4e665f');line(c,[q[0]-4,q[1]-21],[q[0]+4,q[1]-21],'#334743',2.8);
   ellipse(c,q[0],q[1]-16,7,7,'#ffd96629');
  }else{
   let col=key==='farm'?'#925e37':key==='ski'?'#557284':'#e6d3a8';
   for(let d of [-.16,0,.16])prism(c,xx+d-.024,yy,.048,.045,10,col,t);
   for(let z of [4,8])line(c,p(xx-.17,yy+.023,z+t),p(xx+.17,yy+.023,z+t),key==='farm'?'#dbac6f':'#fcf1d8',2.4)
  }
 }
}
function upgradedBuilding(c,id,x,y,key,extras,growth=1,motion=0){
 let n=extras.upgrades?.[id]||1,[px,py]=p(x+.5,y+.5),selected=extras.selected===id;let art=id==='iceRink'?'set-winter':id;if(id==='windmill'&&spriteSpec('mill0'))art='mill'+(Math.floor(motion*4)%8);
 if(growth<1&&['field','corn','flowerfield'].includes(id)){let name=id==='flowerfield'?'flower':id;art=name+(growth<.48?'small':'mid');if(!spriteSpec(art))art=id}
 if(id!=='iceRink'&&(n>1||selected)){topTile(c,x-.15,y-.15,1.30,1.30,selected?'#fce5a97b':n===3?'#e7cb7f88':'#cbdac1aa',1,selected?'#e4ae40':'#ac9560');}
 let index=extras.indexById?.[id]??0,shape=placement(key,id,index),turn=extras.turns?.[id]||0;
 if(turn&&art===id)art=facingArt(id,turn);else if(turn&&spriteSpec(art+'@'+turn))art+='@'+turn;
 let rise=extras.assembly?.id===id?Math.min(1,Math.max(0,(motion-extras.assembly.start)/.95)):1;
 if(rise<1){c.save();c.beginPath();c.rect(px-130,py+42-188*rise,260,190);c.clip()}
 if(id==='barn'){
  const t=motion%12,amount=t<3?0:t<4?t-3:t<7?1:t<8?8-t:0;
  let frame='door'+(turn*5+Math.round(4*amount));if(spriteSpec(frame))art=frame
 }
 siteProps(c,id,px,py,motion,n,true);
 if(!placeSprite(c,art,px,py,shape))building(c,id,x,y,key,growth);
 if(id==='iceRink')winterLife(c,px,py,motion,shape.size,n);
 else siteProps(c,id,px,py,motion,n,false);
 if(rise<1){c.restore();for(let j=0;j<12;j++){let a=j*2.4,r=22+rise*48;ellipse(c,px+r*Math.cos(a),py+Math.sin(a)*r*.34-rise*14,7*(1-rise),5*(1-rise),'#f8eabdbe')}}
 if(id!=='iceRink')decorateLot(c,key,index,extras.borders?.[id]);
 if(key==='ski'&&['chalet','cafe','rental','cabin'].includes(id)){
  let dx=-.39,dy=-.268;for(let i=0;i<turn;i++)[dx,dy]=[dy,-dx];
  let u=SX*2/.82*.98*shape.size/3.12;
  for(let i=0;i<5;i++){let f=(i/5+.31*motion)%1;
   ellipse(c,px+(dx-dy)*u*.707+f*f*15+2*f*Math.sin(i+motion*1.5),py+u*((dx+dy)*.354-1.47*.866)-f*29,2.4+5*f,2.7+4*f,'rgba(255,255,255,'+.59*(1-f)+')')}
 }
 if(n>1){let [sx,sy]=p(x+.87,y+.87,4);ellipse(c,sx,sy,8.5,8.5,'#fff2c7');c.font='bold 10px system-ui';c.textAlign='center';c.fillStyle='#8c661d';c.fillText(String(n),sx,sy+3.5)}
 if(selected){let [sx,sy]=p(x+.5,y+.5,-7);round(c,sx-17,sy-2,34,14,7,'#17493bdb');c.font='bold 9px system-ui';c.textAlign='center';c.fillStyle='#fff';c.fillText('✓',sx,sy+8)}
}
function mapDecor(c,key,extras){let owned=extras.decor||[];if(!owned.length)return;let spots=key==='ski'?[[11.1,10.05],[7.9,11.65],[11.6,11.6]]:key==='farm'?[[5.5,5.7],[5.6,7.4],[7.5,11.6]]:key==='park'?[[4.0,9.5],[1.3,10.3],[5.5,10.45]]:[[1.25,1.1],[2.65,1.3],[1.55,1.90]];let loc=i=>key==='ski'?terrainPoint(...spots[i],2):p(...spots[i],2);
 if(owned.includes('flowers')){let [x,y]=loc(0);for(let i=0;i<7;i++){let a=x-15+i*5,b=y+i%2*4;line(c,[a,b],[a,b-7],'#4c854d',1.6);ellipse(c,a,b-7,3,3,['#e8a4b7','#e8c65c','#f7eee3'][i%3])}}
 if(owned.includes('lanterns')){let [x,y]=loc(1);for(let i=0;i<2;i++)drawSprite(c,'lanternMonument',x+i*16,y+i*7,.98)}
 if(owned.includes('monument')){let [x,y]=loc(2);drawSprite(c,'trophyMonument',x,y,1.35)}
}
function capsulePose(seconds,xc,y0,y1,r,speed){let L=y1-y0,C=Math.PI*r,period=2*L+2*C,t=((seconds*speed)%period+period)%period,x,y,dx,dy;if(t<L){x=xc+r;y=y0+t;dx=0;dy=1}else if((t-=L)<C){let a=t/r;x=xc+r*Math.cos(a);y=y1+r*Math.sin(a);dx=-Math.sin(a);dy=Math.cos(a)}else if((t-=C)<L){x=xc-r;y=y1-t;dx=0;dy=-1}else{t-=L;let a=Math.PI+t/r;x=xc+r*Math.cos(a);y=y0+r*Math.sin(a);dx=-Math.sin(a);dy=Math.cos(a)}return {x,y,dx,dy,heading:headingOf(dx,dy)}}
function tractorPose(seconds){return capsulePose(seconds,6.5,1.45,11.30,.16,.29)}
function boatPose(seconds){return capsulePose(seconds,15.25,5.4,9.4,.42,.37)}
function plotCenter(key,index){geometry(key);let xy=slotsFor(key)[index];return xy?p(xy[0]+.5,xy[1]+.5,key==='ski'?(index===1?terrainHeight(xy[0]+.5,xy[1]+.5):padHeight(...xy)):0):[W/2,H/2]}
function drawMovingTractor(c,pose){let [x,y]=p(pose.x,pose.y,1),id='tractor'+pose.heading;if(!drawSprite(c,id,x,y,.91)&&!drawSprite(c,'movingtractor',x,y,.91)){ellipse(c,x,y+3,14,5,'#264e4933');ellipse(c,x-9,y,6,7,'#354644');ellipse(c,x+9,y+3,4,5,'#354644');round(c,x-10,y-8,20,10,3,'#5b943c');round(c,x-5,y-17,11,10,2,'#83ba5b')}}
const HOTEL_WALKS=[
 [[.03,.03],[6.52,.03],[6.52,6.52],[.03,6.52]],
 [[6.52,.03],[11.45,.03],[11.45,6.52],[6.52,6.52]],
 [[6.52,6.52],[11.45,6.52],[11.45,11.45],[6.52,11.45]],
 [[.03,6.52],[6.52,6.52],[6.52,11.45],[.03,11.45]]
].map(a=>smoothPath(a,true));
function guestPose(i,time){return pathPose(HOTEL_WALKS[i%4],time*.26+i*4.38,true)}
function animalPose(x,y,motion,id){let phase=motion*.48+id.length,rx=id==='pond'?.32:.30,ry=id==='pond'?.26:.27;return {x:x+.5+rx*Math.cos(phase),y:y+.5+ry*Math.sin(phase),heading:headingOf(-rx*Math.sin(phase),ry*Math.cos(phase),4)}}
function buildingActors(c,key,b,motion){let slots=slotsFor(key),[x,y]=slots[b.plot];if(key==='farm'){
  let types={pond:'duck'};let type=types[b.id];
  if(type){let q=animalPose(x,y,motion,b.id),[px,py]=p(q.x,q.y,b.id==='pond'?5:1),art=['cow','sheep','duck'].includes(type)?type+'Move'+q.heading:type;drawSprite(c,art,px,py,type==='duck'?.51:.58)||drawSprite(c,type,px,py,.55)}
  if(b.id==='beehives'){let [px,py]=p(x+.55,y+.6,18);for(let i=0;i<4;i++){let a=motion*1.25+i*1.6,bx=px+8*Math.cos(a),by=py+5*Math.sin(a);ellipse(c,bx,by,2,1.4,'#d7a840');line(c,[bx-1,by-1],[bx+1,by+1],'#4a452d',1)}}
 }else if(key==='hotel'){
  if(b.id==='pool'||b.id==='waterpark'){let a=motion*.48,[px,py]=p(x+.5+.18*Math.cos(a),y+.5+.12*Math.sin(a),5);ellipse(c,px,py,4.5,3,'#e7c4a0');line(c,[px-7,py+3],[px+6,py-1],'#d2f3f6b8',1.4);ellipse(c,px,py+4,8+2*Math.sin(a),3,'#e5ffff35')}
  if(b.id==='garden'){let [px,py]=p(x+.5,y+.5,20);for(let i=0;i<6;i++){let q=(i/6+motion*.7)%1;ellipse(c,px+Math.cos(i*2.4)*q*6,py-7*q*(1-q)*4,1.2,1.2,'rgba(211,250,255,'+(1-q)+')')}}
 }}
function waterDetails(c,key,motion){if(key==='farm'){for(let i=0;i<18;i++){let y=1+i*.65,x=12.2+.22*Math.sin(y*.75),phase=(motion*.23+i*.37)%1;let q=p(x+.1*Math.sin(i),y+phase*.18,1);line(c,[q[0]-5,q[1]],[q[0]+6,q[1]+1],'rgba(208,247,247,'+(.18+.28*Math.sin(Math.PI*phase))+')',1.2)}}
 else if(key==='hotel')for(let i=0;i<16;i++){let y=1.3+i*.72,x=i%2?15.05:-1.9,phase=(motion*.15+i*.39)%1,q=p(x+phase*.21,y,0);line(c,[q[0]-9,q[1]],[q[0]+8,q[1]+1],'rgba(220,250,246,'+(.15+.18*Math.sin(Math.PI*phase))+')',1.5)}}
// A genuine closed circuit: the same path drives its rails and train.
function coasterPoint(level,t){
 level=Math.max(1,Math.min(5,level||1));t=((t%1)+1)%1;
 let a=t*Math.PI*2,rx=[0,1.30,1.75,2.13,2.60,2.96][level],ry=[0,1.10,1.45,1.73,2.05,2.22][level],height=[0,25,46,80,113,148][level],twist=Math.max(0,level-2)/3;
 let x=3.5+rx*Math.sin(a)*(1-.19*twist*(.5+.5*Math.cos(2*a))),y=5.50-ry*(1-Math.cos(a))+.28*twist*Math.sin(a*2)*Math.sin(a/2)**2;
 let hill=.50-.50*Math.cos(a),z;
 if(level<=2)z=8+height*hill*(.68+.24*Math.cos(a*2-.5)+.08*Math.sin(a*3));
 else{let peak=(at,w)=>Math.exp(-(((t-at)/w)**2));let envelope=Math.sin(Math.PI*t)**.75;z=8+height*envelope*(.24+.80*peak(.27,.105)+.60*peak(.69,.09)+.20*peak(.48,.06));}
 return {x,y,z,t};
}
function coasterPose(level,seconds,phase=0){let a=((seconds/(29+level*3)+phase)%1+1)%1;
 // Motion is quicker after the crest and slower approaching the station.
 let t=a-.10*Math.sin(2*Math.PI*a)/(2*Math.PI),point=coasterPoint(level,t),prev=coasterPoint(level,t-.002),next=coasterPoint(level,t+.002);return {...point,dx:next.x-prev.x,dy:next.y-prev.y,dz:next.z-prev.z}}
function coasterBands(level,t){let q=coasterPoint(level,t),a=coasterPoint(level,t-.001),b=coasterPoint(level,t+.001),dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,w=.10;return {q,left:p(q.x-dy/d*w,q.y+dx/d*w,q.z),right:p(q.x+dy/d*w,q.y-dx/d*w,q.z)}}
function drawCoaster(c,level,motion,preview,selected){
 let n=112,r=Array.from({length:n+1},(_,i)=>coasterBands(level,i/n)),color=level===1?'#bd5e49':level===2?'#b95644':level===3?'#bd5145':level===4?'#a4473b':'#9f3b3c';
 for(let i=0;i<n;i+=7){let q=r[i].q;if(q.z<13)continue;let f=p(q.x,q.y,0),h=p(q.x,q.y,q.z-4);ellipse(c,f[0]+3,f[1]+1,8,4,'#405c3c33');line(c,f,h,'#667b76',5);line(c,[f[0]-7,f[1]+3],h,'#a4b8ac',2.4);line(c,[f[0]+7,f[1]+3],h,'#a4b8ac',2.4);ellipse(c,f[0],f[1],5,2.5,'#adb8a8')}
 let seg=[];for(let i=1;i<=n;i++)seg.push({a:r[i-1],b:r[i],i});
 seg.sort((a,b)=>(a.a.q.x+a.a.q.y)-(b.a.q.x+b.a.q.y));
 // Wooden/steel cross-ties and both rails sit on the very same supports.
 for(let {a,b,i} of seg){let p1=p(a.q.x,a.q.y,a.q.z-3),p2=p(b.q.x,b.q.y,b.q.z-3);line(c,p1,p2,selected?'#e4ad43':'#714742',5.5);if(i%2===0)line(c,a.left,a.right,'#965e40',4.4);line(c,a.left,b.left,color,2.9);line(c,a.right,b.right,color,2.9);line(c,[a.left[0],a.left[1]-.8],[b.left[0],b.left[1]-.8],'#f6b27b',.85)}
 // Independent cars follow the correct tangent and incline; no sliding along straight chords.
 for(let j=3;j>=0;j--){let q=coasterPose(level,preview?11:motion,.09-j*.0135),at=p(q.x,q.y,q.z+2),front=p(q.x+q.dx*1.6,q.y+q.dy*1.6,q.z+q.dz*1.6+2),dx=front[0]-at[0],dy=front[1]-at[1],len=Math.hypot(dx,dy)||1;let ca=dx/len,sa=dy/len;
 c.save();c.translate(...at);c.rotate(Math.atan2(sa,ca));round(c,-8,-4,16,8,3,j===0?'#d95d39':'#e5ad4a','#733e2c');round(c,-5,-5,9,7,2,'#31535a');ellipse(c,-1,-5,2.3,2.3,'#f8d3ad');ellipse(c,5,-4,2.1,2.2,'#f2c5a4');c.restore()}
}
function parkRideMotion(c,id,x,y,motion,preview){let center=p(x+.5,y+.5),[px,py]=center;
 if(id==='bumper'){
  for(let i=0;i<13;i++){
   let u=i/12;glint(c,px-57+u*57,py-45+u*27,motion*4+i,['#ff8278','#ffe977','#91e6f4'][i%3],1.22)
  }
 }
 if(id==='gift'||id==='parkStage'){
  for(let i=0;i<3;i++){
   let x=px+36+Math.sin(motion*1.37+i)*3+(i-1)*7,y=py-32-12*(i%2)+Math.cos(motion*1.5+i)*2;
   line(c,[px+36,py+5],[x,y],'#664e44',.7);ellipse(c,x,y,5.5,7.8,['#e75549','#ffbe3c','#379ea0'][i]);ellipse(c,x-1.6,y-2.8,1.25,1.75,'#ffffffaa')
  }
 }
 if(id==='wheel'){let unit=SX*2/.82*.98*BUILD_SCALE/3.12,hub=[px,py-1.20*unit*.866];for(let i=0;i<8;i++){let a=motion*.23+i*Math.PI/4,bx=hub[0]+Math.cos(a)*.85*unit*.707,by=hub[1]+Math.cos(a)*.85*unit*.354-Math.sin(a)*.85*unit*.866;line(c,hub,[bx,by],'#a2b3aa',1.5);line(c,[bx,by],[bx,by+5],'#436b6e',1.4);round(c,bx-6,by+4,12,9,3,['#e2af45','#c75a4c','#5a9caf','#71ad7b'][i%4],'#45696a');line(c,[bx-3,by+7],[bx+3,by+7],'#fcf2d5',1.1)}}
 if(id==='carousel'&&!preview){for(let i=0;i<6;i++){let a=motion*.65+i*Math.PI/3,q=p(x+.5+.35*Math.cos(a),y+.5+.35*Math.sin(a),16+Math.sin(motion*1.6+i)*3);ellipse(c,q[0],q[1],7,4,i%2?'#b77a48':'#f3e7d0');ellipse(c,q[0]+3,q[1]-3,3,3,i%2?'#b77a48':'#f3e7d0');line(c,[q[0],q[1]-7],[q[0],q[1]+1],'#d2aa4a',1.2)}}
 if(id==='dropTower'){let t=motion%8,pos=t<4.6?.12+.86*(1-Math.cos(t/4.6*Math.PI))/2:t<5.7?.98:t<6.45?.98-.86*((t-5.7)/.75)**2:.12+.115*Math.abs(Math.sin(7*(t-6.45)))*Math.exp(-3*(t-6.45)),y2=py-6-75*pos;round(c,px-13,y2,26,10,3,'#e5ac45','#566d64');for(let i=0;i<4;i++){ellipse(c,px-9+i*6,y2-2,2,2,'#f6cfaa');line(c,[px-9+i*6,y2+7],[px-9+i*6,y2+12],'#334e56',2)}}
 if(id==='parkGarden'||id==='waterPlay'){for(let i=0;i<6;i++){let t=(motion*.58+i/6)%1;ellipse(c,px+Math.cos(i*2.4)*t*9,py-17-12*t*(1-t)*4,1.2,1.2,'rgba(226,253,255,'+(1-t)+')')}}
 if(id==='logFlume'&&!preview){let t=(motion*.11)%1,q=p(x+.5,y+.13+t*.75,Math.max(3,40*(1-t)));round(c,q[0]-5,q[1]-3,11,7,3,'#876340');ellipse(c,q[0],q[1]-3,2.2,2.2,'#f5d2ac');if(t>.8)for(let i=0;i<5;i++)ellipse(c,q[0]+(i-2)*4,q[1]-3-Math.sin(i)*t*4,2.2,1.5,'#e6faff')}
}
const PARK_WALKS=[[[7.05,.18],[7.05,6.75],[11.85,6.75],[11.85,.18]],[[7.05,6.75],[11.85,6.75],[11.85,11.35],[7.05,11.35]],[[.05,6.75],[7.05,6.75],[7.05,11.35],[.05,11.35]]].map(a=>smoothPath(a,true));
function parkGuestPose(i,time){return pathPose(PARK_WALKS[i%3],time*.42+Math.floor(i/3)*2.19+i%3,true)}
// Fixed entrance sequence, then three neighbourhoods with freedom of placement.
const parkStart=['parkGate','ticketBooth','coaster'];
const parkTiers=[['parkGarden','carousel','parkCafe','gift','parkService'],['wheel','bumper','foodCourt','arcade','parkStage'],['waterPlay','logFlume','dropTower']];
function parkPlan(builds){
 let ids=new Set(builds.map(b=>b.id)),step=parkStart.findIndex(id=>!ids.has(id)),n=ids.size;
 if(step>=0)return {step,required:parkStart[step],available:[parkStart[step]],name:['De ingang','Kaartverkoop','De eerste rit'][step],hint:['Plaats de toegangspoort aan het einde van de laan.','Zet de kassa achter de poort. Dan kunnen bezoekers een kaartje kopen.','Bouw de achtbaan. Haal zo nodig eerst de kaartverkoop op.'][step]};
 let tier=n<6?0:n<10?1:2;
 return {step:3+tier,available:parkTiers.slice(0,tier+1).flat().filter(id=>!ids.has(id)),name:['Familieplein','Kermisplein','Avonturenpark'][tier],hint:tier===2?'Bouw alle attracties en verbeter de achtbaan tot fase 5.':'Nog '+((tier?10:6)-n)+' te bouwen voor '+(tier?'de wildwaterbaan.':'het reuzenrad.')};
}
function guestCount(builds,level=1,price=6){
 const ids=new Set(builds.map(b=>b.id));
 if(!ids.has('ticketBooth')||!ids.has('parkGate'))return 0;
 let base=3+Math.max(0,ids.size-2)*2+(ids.has('coaster')?level:0);
 const premium=.36+.025*ids.size+.035*level;
 return price===4?Math.min(40,Math.ceil(base*1.35)):price===9?Math.max(1,Math.floor(base*premium)):Math.min(34,base);
}
function entranceAnimations(c,id,px,py,motion,open){
 const u=SX*2/.82*.98*BUILD_SCALE/3.12;
 if(id==='parkGate'){
  for(let i=0;i<13;i++){
   let a=i*Math.PI/12,x=.59*Math.cos(a),z=.92+.43*Math.sin(a);
   let lamp= open&&((Math.floor(motion*5)+i)%4<2);
   let xx=px+(x-.14)*u*.707,yy=py+((x+.14)*.354-z*.866)*u;
   if(lamp)ellipse(c,xx,yy,4.2,4.2,'#ffec7855');
   ellipse(c,xx,yy,1.65,1.65,lamp?'#fffbd8':open?'#ffcd49':'#c37a38');
  }
  if(!open)for(let i=0;i<6;i++)line(c,[px-19+5*i,py-15+i*2.5],[px-14+5*i,py-12.5+i*2.5],i%2?'#ffefdf':'#cc4731',4)
 }
 if(id==='ticketBooth'){
  const t=(motion%3.3)/3.3;
  if(t<.68){let z=t/.68;c.save();c.globalAlpha=Math.sin(z*Math.PI);c.translate(px+10+z*13,py-41-z*24);c.rotate(-.27+z*.5);round(c,-9,-5,18,10,2,'#ffd965','#8e5a20');line(c,[-3,-4],[-3,4],'#bf6d35',1);c.restore()}
 }
}
// Approach from the avenue, pause at the counter, then enter the park.
function arrivalPose(t){
 let knots=[[0,6.85,20.6],[7,6.85,14.7],[9.6,6.54,12.76],[11.3,6.54,12.76],[13.2,7.05,11.35],[20,7.05,6.75],[27,11.85,6.75],[34,11.85,11.35],[41,7.05,11.35],[46,7.23,14.85],[54,7.23,20.6]];
 t=(t+54)%54;
 let k=knots.findIndex(q=>q[0]>t),[s,x,y]=knots[k-1],[e,a,b]=knots[k],f=(t-s)/(e-s);
 return {x:x+(a-x)*f,y:y+(b-y)*f,dx:a-x||(! (b-y)?-1:0),dy:b-y,still:a===x&&b===y}
}
function plotPulse(c,key,i,motion){
 let [x,y]=plotCenter(key,i),beat=.5+.5*Math.sin(motion*3);
 ellipse(c,x,y,39+beat*6,20+beat*3,'#ffdf657d');
 c.beginPath();c.ellipse(x,y,40+beat*6,21+beat*3,0,0,Math.PI*2);c.strokeStyle='#fff9cd';c.lineWidth=3;c.stroke();
 let top=y-16-beat*4;
 line(c,[x,top],[x,y],'#704928',5);
 ellipse(c,x,top,18,18,'#305a45');ellipse(c,x,top-2,16,16,'#ffe273');
 line(c,[x-7,top-2],[x+7,top-2],'#194e3f',4);line(c,[x,top-9],[x,top+5],'#194e3f',4)
}
function drawPark(c,builds,selected,preview,motion,extras,rich){let slots=parkSlots,owned=new Map(builds.map(b=>[b.plot,b]));if(!rich){terrainBg(c,'park');for(let x=0;x<13;x++)for(let y=0;y<13;y++)topTile(c,x,y,1,1,(x===7||x===11||y===6||y===10)?'#dfc6a0':worlds.park.earth[(x+y)%3])}
 const plan=parkPlan(builds),visitors=guestCount(builds,extras.coasterLevel,extras.ticketPrice),target=anchors.park[plan.required];
 if(!preview&&extras.showLots){
  if(plan.required&&!extras.moving)plotPulse(c,'park',target,motion);
  else for(let i=1;i<slots.length;i++){
    let fixed=reservedFor('park',i);
    if(!owned.has(i)&&plan.available.includes(fixed))plotMarker(c,'park',i,selected,extras)
  }
 }
 if(owned.has(0))drawCoaster(c,preview?5:extras.coasterLevel||1,motion,preview,selected===0);
 let actors=builds.map(b=>{let [x,y]=slots[b.plot];return {x:x+.5,y:y+.5,b}});
 if(!preview&&visitors){
   const q=Math.min(9,visitors);
   for(let i=0;i<q;i++)actors.push({...arrivalPose(motion+i*54/q),guest:i});
   for(let i=0;i<visitors-q;i++)actors.push({...parkGuestPose(i,motion),guest:i+q});
 }
 actors.sort((a,b)=>a.x+a.y-b.x-b.y);
 for(let a of actors){if(a.b){let [x,y]=slots[a.b.plot];upgradedBuilding(c,a.b.id,x,y,'park',extras,1,motion);if(extras.assembly?.id!==a.b.id||motion-extras.assembly.start>=.95){parkRideMotion(c,a.b.id,x,y,motion,preview);entranceAnimations(c,a.b.id,...p(a.x,a.y),motion,visitors>0)}}else{let q=p(a.x,a.y,2),heading=headingOf(a.dx,a.dy,8),step=(!a.still&&Math.floor(motion*3.4+a.guest)%2?'A':'B');drawSprite(c,['','ocean','lemon'][a.guest%3]+'walk'+step+heading,q[0],q[1],.58-(a.guest%4===2?.11:0))||person(c,...q,'#d07565',false,motion)}}
 mapDecor(c,'park',extras);
}
function drawBusinessBadges(c,key,builds,extras){if(!extras.businessBadges)return;for(const b of builds){let badge=extras.businessBadges[b.id];if(!badge)continue;let xy=slotsFor(key)[b.plot];if(!xy)continue;let q=p(xy[0]+.5,xy[1]+.5,key==='ski'?padHeight(...xy):0),x=q[0]+34,y=q[1]-15;ellipse(c,x,y,9.5,9.5,badge==='ready'?'#ffefb5':'#e6eddf');ellipse(c,x,y,7.3,7.3,badge==='ready'?'#d39832':'#66827b');c.fillStyle='#fff';c.textAlign='center';c.font='bold 13px Nunito,sans-serif';c.fillText(badge==='ready'?'€':'!',x,y+4)}}
function pavilionIcon(canvas,tier){
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);
 if(!drawArtIcon(c,'pav'+tier,w,h,1)){c.fillStyle='#ffbf4a';c.font='bold 54px system-ui';c.textAlign='center';c.fillText('★',w*.5,h*.65)}
}
function hitPavilion(canvas,e){
 const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*W/b.width-363,y=(e.clientY-b.top)*H/b.height-589;
 return x*x/3600+(y+34)**2/5100<1
}
function atmosphere(c,key,t,extras){
 c.save();
 if(key==='farm'&&extras.pavilion){
  const [x,y]=p(8.5,13.65),n=extras.pavilion;
  ellipse(c,x,y,54,22,'#3459252e');drawSprite(c,'pav'+n,x,y,1.58);
  for(let i=0;i<4;i++){let a=t*.66+i*1.57,xx=x+Math.sin(a)*31,yy=y-69+Math.cos(a)*20,r=Math.max(0,Math.sin(t*2+i*4))*4;if(r>.25){line(c,[xx-r,yy],[xx+r,yy],'#fff4b0',1.4);line(c,[xx,yy-r],[xx,yy+r],'#fff4b0',1.4)}}
  if(!extras.home&&extras.businessBadges?.pavilion==='ready'){
   ellipse(c,x+40,y-35,12,12,'#fff6b8');ellipse(c,x+40,y-35,9,9,'#d58b23');c.fillStyle='#fff';c.font='bold 14px Nunito, sans-serif';c.textAlign='center';c.fillText('€',x+40,y-30)
  }
 }
 if(key==='ski'){
  for(let i=0;i<88;i++){let u=t*(9+i%9),x=(i*347+u*.36+12*Math.sin(i+t*.42))%1220,y=(i*71+u)%770;ellipse(c,x,y,1+i%3*.39,1+i%3*.39,'#ffffffe3')}
  for(let [x,y] of [[5.15,14.76],[10.35,14.85],[16.64,9.98],[16.67,6.28]]){
   let q=p(x-.43,y-.23,87);
   for(let j=0;j<5;j++){let v=(t*.21+x+j*.2)%1;ellipse(c,q[0]+v*v*18,q[1]-v*32,3+6*v,4+4*v,'rgba(255,255,255,'+.52*(1-v)+')')}
  }
 }
 if(key==='hotel'){
  let [x,y]=p(13.22,12.33,99);let h=Math.pow(Math.max(0,Math.cos(t*1.65)),6);
  ellipse(c,x,y,5+13*h,5+12*h,'rgba(255,237,131,'+.4*h+')');
  for(let i=0;i<54;i++){
   let a=i*2.39,b=8.65+.66*Math.sin(i*37)+.15*Math.sin(t+i),q=p(6.5+b*Math.cos(a),6.5+b*Math.sin(a),-16);
   let v=.5+.5*Math.sin(i*3+t*1.3);line(c,[q[0]-4*v,q[1]],[q[0]+6*v,q[1]],'rgba(245,255,255,'+v*.85+')',1.8)
  }
 }
 if(key==='farm'||key==='hotel'){
  for(let i=0;i<4;i++){
   let x=(t*27)%1650-180-i*26,y=94+i*13+23*Math.sin(t*.39-i*.3),z=5*Math.sin(t*4.6-i*.54);
   let color=key==='farm'?'#35504cbd':'#fffdf3';
   line(c,[x-9,y+z],[x,y+1],color,2.1);line(c,[x,y+1],[x+8,y+z],color,2.1)
  }
 }
 if(key==='park'&&extras.indexById.ticketBooth!==undefined){
  for(let side of [-1,1])for(let i=0;i<3;i++){
   let [x,y]=p(6.85+1.24*side,15.1),xx=x+Math.cos(t+i*1.2)*3+(i-1)*8,yy=y-41-10*(i%2)+3*Math.sin(t*1.6+i);
   line(c,[x,y-3],[xx,yy],'#996b5999',1);ellipse(c,xx,yy,5,7,['#e65642','#f2bd30','#279b9a'][i]);ellipse(c,xx-2,yy-2,1.3,1.6,'#ffffffaa')
  }
 }
 c.restore()
}
function drawMap(canvas,key,builds,selected=null,preview=false,motion=0,extras={}){
 geometry(key);const slots=slotsFor(key),c=canvas.getContext('2d');const scale=canvas.width/W,scy=canvas.height/H;c.setTransform(scale,0,0,scy,0,0);c.clearRect(0,0,W,H);const rich=terrainArt(c,key);if(!rich)terrainBg(c,key);const w=worlds[key];extras={showLots:true,...extras,indexById:Object.fromEntries(builds.map(b=>[b.id,b.plot])),borders:Object.fromEntries(builds.map(b=>[b.id,b.border||0])),turns:Object.fromEntries(builds.map(b=>[b.id,b.turn||0])),selected:builds.find(b=>b.plot===selected)?.id||null};
 venueGround(c,key,extras.indexById,motion);
 if(key==='park'){drawPark(c,builds,selected,preview,motion,extras,rich);if(!preview){atmosphere(c,key,motion,extras);drawBusinessBadges(c,key,builds,extras)}c.setTransform(1,0,0,1,0,0);return}
 if(key==='ski'){drawSki(c,builds,selected,preview,motion,extras,rich);if(!preview){atmosphere(c,key,motion,extras);drawBusinessBadges(c,key,builds,extras)}c.setTransform(1,0,0,1,0,0);return}
 if(!rich){for(let sum=0;sum<2*N-1;sum++)for(let x=0;x<N;x++){let y=sum-x;if(y<0||y>=N)continue;let path=key==='farm'?(x===6||y===6):([0,6,11].includes(x)||[0,6,11].includes(y));poly(c,[p(x,y),p(x+1,y),p(x+1,y+1),p(x,y+1)],path?w.path:w.earth[(x*17+y*11)%w.earth.length],'#ffffff40',.7)}}
 if(!preview)waterDetails(c,key,motion);let occupied=new Map(builds.map(b=>[b.plot,b]));
 for(let i=0;i<slots.length;i++)if(!occupied.has(i)&&!preview){if(i===extras.guidePlot)plotPulse(c,key,i,motion);else if(extras.guidePlot==null)plotMarker(c,key,i,selected,extras)}
 const actors=builds.map(b=>{let [x,y]=slots[b.plot];return {x:x+.5,y:y+.5,b}});
 if(!preview&&key==='farm'&&builds.some(b=>b.id==='tractor'))actors.push({...tractorPose(motion),tractor:true});
 if(!preview&&key==='hotel'){for(let i=0;i<Math.min(11,builds.length+1);i++)actors.push({...guestPose(i,motion),guest:i});
  if(builds.some(b=>b.id==='boatRental'))actors.push({...boatPose(motion),boat:true});
 }
 actors.sort((a,b)=>a.x+a.y-b.x-b.y||a.x-b.x);
 for(let a of actors){if(a.b){let [x,y]=slots[a.b.plot];upgradedBuilding(c,a.b.id,x,y,key,extras,extras.growth?.[a.b.id]??(a.b.plantedAt?Math.min(1,Math.max(.15,(Date.now()-a.b.plantedAt)/60000)):1),motion);if(!preview)buildingActors(c,key,a.b,motion)}
  else if(a.tractor)drawMovingTractor(c,a);
  else if(a.boat){let [x,y]=p(a.x,a.y,0),heading=headingOf(a.dx,a.dy,8);for(let i=1;i<5;i++){let wake=p(a.x-a.dx*i*.095,a.y-a.dy*i*.095,0);ellipse(c,wake[0],wake[1],6-i*.63,2,'rgba(237,255,255,'+(.36-i*.055)+')')}drawSprite(c,'boatMove'+heading,x,y,1)}
  else if(a.guest!==undefined){let [x,y]=p(a.x,a.y,2),heading=headingOf(a.dx,a.dy,8),step=(!a.still&&Math.floor(motion*3.4+a.guest)%2?'A':'B');if(!drawSprite(c,['','ocean','lemon'][a.guest%3]+'walk'+step+heading,x,y,.57))person(c,x,y,'#d07565',false,motion)}
 }
 mapDecor(c,key,extras);if(!preview){atmosphere(c,key,motion,extras);drawBusinessBadges(c,key,builds,extras)}c.setTransform(1,0,0,1,0,0);
}
function pickBuilding(canvas,ev,key,builds,extras={}){
 geometry(key);const slots=slotsFor(key),bounds=canvas.getBoundingClientRect();if(!bounds.width||!bounds.height)return null;let px=(ev.clientX-bounds.left)/bounds.width*W,py=(ev.clientY-bounds.top)/bounds.height*H;
 if(key==='ski'&&builds.some(b=>b.id==='slope')&&(nearJump(px,py)||!builds.some(b=>b.id==='snowpark')&&onJumpSign(px,py))){
  const ramp=builds.find(b=>b.id==='snowpark');if(ramp||extras.showLots!==false)return ramp||null
 }
 const list=builds.slice().sort((a,b)=>{let x=slots[a.plot],y=slots[b.plot];return (y[0]+y[1])-(x[0]+x[1])||y[0]-x[0]});
 for(const b of list){if(key==='ski'&&(b.id==='slope'||b.id==='snowpark'))continue;let xy=slots[b.plot];if(!xy)continue;let [cx,cy]=p(xy[0]+.5,xy[1]+.5,key==='ski'?padHeight(...xy):0),shape=placement(key,b.id,b.plot),r=spriteRect(b.id==='iceRink'?'set-winter':facingArt(b.id,b.turn||0),cx,cy,shape.size);if(r){let f=shape.skew,dx=px-cx,dy=py-cy,xx=cx+(dx-2*f*dy)/(1-f*f),yy=cy+(dy-f*dx/2)/(1-f*f);let sx=Math.floor((1-(xx-r.left)/r.width)*r.m.w),sy=Math.floor((yy-r.top)/r.height*r.m.h);if(sx>=0&&sx<r.m.w&&sy>=0&&sy<r.m.h){let a=images[r.m.atlas];if(a?.alpha){let i=(r.m.y+sy)*a.width+r.m.x+sx;if(a.alpha[i]>35)return b}else if(sx>=r.m.minX&&sx<=r.m.maxX&&sy>=r.m.minY&&sy<=r.m.maxY)return b}}
   else{let low=['field','flowerfield','pond','slope','pool','sports','solar','pasture','sheep','corn','snowpark'].includes(b.id),height=low?20:['tower','windmill','silo'].includes(b.id)?90:60;if(Math.abs(px-cx)<=SX*1.1&&py>=cy-height&&py<=cy+SY*.75)return b}
 }
 if(key==='hotel'){
  if(Math.abs(py-398-(px-196)*.48)<40&&px>166&&px<350&&py>376){let club=builds.find(b=>b.id==='beachclub');if(club)return club}
  if(px>968&&px<1094&&py>502&&py<584){let dock=builds.find(b=>b.id==='boatRental');if(dock)return dock}
 }
 if(key==='park'){let coaster=builds.find(b=>b.id==='coaster');if(coaster){for(let i=0;i<90;i++){let q=coasterPoint(extras.coasterLevel||1,i/90),r=p(q.x,q.y,q.z);if(Math.hypot(px-r[0],py-r[1])<12)return coaster}}}
 if(key==='ski'){let slope=builds.find(b=>b.id==='slope');if(slope&&hitRun(px,py,1+(extras.upgrades?.slope||1))!==null)return slope}
 return null;
}
function pickBusinessBadge(canvas,ev,key,builds,extras={}){geometry(key);let bounds=canvas.getBoundingClientRect();if(!bounds.width||!bounds.height)return null;let px=(ev.clientX-bounds.left)/bounds.width*W,py=(ev.clientY-bounds.top)/bounds.height*H;for(const b of builds){if(!extras.businessBadges?.[b.id])continue;let xy=slotsFor(key)[b.plot],q=p(xy[0]+.5,xy[1]+.5,key==='ski'?padHeight(...xy):0);if(Math.hypot(px-q[0]-34,py-q[1]+15)<14)return b}return null}
function pickSlot(canvas,ev,key='farm',slopeBuilt=true){
 geometry(key);const slots=slotsFor(key);
 let bounds=canvas.getBoundingClientRect(),px=(ev.clientX-bounds.left)/bounds.width*W,py=(ev.clientY-bounds.top)/bounds.height*H;
 if(key==='ski'){let [u,v]=plotCenter('ski',21);if(((px-u)/96)**2+((py-v)/45)**2<1)return 21}
 if(key==='ski'&&slopeBuilt&&(nearJump(px,py)||onJumpSign(px,py)))return 6;
 if(key==='ski'){let q=terrainPoint(7.5,3.5,14);if(Math.abs(px-q[0])<78&&Math.abs(py-q[1])<12)return 1}
 let nearest=null;for(let i=0;i<slots.length;i++){let s=slots[i],center=p(s[0]+.5,s[1]+.5,key==='ski'?(i===1?terrainHeight(s[0]+.5,s[1]+.5):padHeight(s[0],s[1])):0);let dist=Math.abs(px-center[0])/SX+Math.abs(py-center[1])/SY;let t=lot(key,i),xx=(px-center[0])/SX,yy=(py-center[1])/SY;if((Math.abs(xx+yy)<=t.w&&Math.abs(yy-xx)<=t.h||Math.hypot(px-center[0],py-center[1]+15)<20)&&(!nearest||dist<nearest.dist))nearest={index:i,dist}}if(nearest)return nearest.index;if(key==='ski'&&hitRun(px,py,2)!==null)return 1;return null;
}
function icon(canvas,key,id,n=1){
 geometry(key,true);
 let c=canvas.getContext('2d');c.setTransform(1,0,0,1,0,0);let w=canvas.width,h=canvas.height;let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,worlds[key].sky[1]);g.addColorStop(1,worlds[key].earth[0]);c.fillStyle=g;c.fillRect(0,0,w,h);if(id==='snowpark'){rampIcon(c,w,h);return}
 if(drawArtIcon(c,id==='iceRink'?'set-winter':id,w,h,n))return;
 // Recenter plot (0,0) at middle of card with enough room for tallest pieces.
 let s=Math.min(w/110,h/116);c.setTransform(s,0,0,s,w/2-OX*s,h*.77-(OY+SY)*s);
 topTile(c,-.08,-.08,1.16,1.16,worlds[key].earth[1]);building(c,id,0,0,key);c.setTransform(1,0,0,1,0,0);
}
function preview(canvas,key){drawMap(canvas,key,worlds[key].plots.map((p,i)=>({id:p[0],plot:fixedPlot(key,p[0])??i})),null,true)}
return {siteName,choices,siteFor,jumpPose,pavilionIcon,hitPavilion,worlds,parkPlan,guestCount,arrivalPose,openRuns,canTurn,lot,placement,slots:baseSlots,slotsFor,fixedPlot,reservedFor,requires,drawMap,pickSlot,pickBuilding,pickBusinessBadge,plotCenter,tractorPose,boatPose,guestPose,skiPose,pathPose,smoothPath,animalPose,runEdges,hitRun,coasterPoint,coasterPose,parkGuestPose,mapSize:{width:W,height:H},buildingScale:BUILD_SCALE,icon,preview,onAssetsReady}
})();
