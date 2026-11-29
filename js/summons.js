const summonStats={
 station:{name:'Аптечка Пэм',hp:4800,r:95},turret:{name:'Турель Джесси',hp:4200,r:25},
 bear:{name:'Медведь Ниты',hp:6000,r:38},head:{name:'Голова Тика',hp:2400,r:65}
};
function summon(type,point){
 const stats=summonStats[type];
 zones=zones.filter(z=>z.type!==type);
 const unit={type,...point,r:stats.r,hp:stats.hp,maxHp:stats.hp,age:0,team:0,hitFlash:0,life:Infinity};
 if(type==='turret'&&current==='Jessie'&&p.passiveChoice==='1')unit.hp=unit.maxHp=stats.hp+1000;
 if(type==='bear'&&current==='Nita')Object.assign(unit,{fastClaws:p.passiveChoice==='0',sharedHeal:p.passiveChoice==='1'});
 if(type==='station'&&current==='Pam'){
  if(p.passiveChoice==='0')unit.r=122;
  if(p.passiveChoice==='1')unit.healPower=780;
 }
 zones.push(unit);
}
function summonPulse(unit,normal,accelerated){
 const interval=unit.overclock>0?accelerated:normal;
 if(unit.overclock>0)unit.overclock--;
 unit.pulseAge=(unit.pulseAge||0)+1;
 if(unit.pulseAge<interval)return false;
 unit.pulseAge=0;
 return true;
}
function healAtStation(station,amount){
 for(const ally of arena?.actors||[p]){
  if(!ally.out&&(ally===p||ally.team===p.team)&&inPlane(ally)&&dist(ally,station)<=station.r){
   ally.hp=Math.min(ally.maxHp,ally.hp+amount);
  }
 }
}
function hostileSummons(actor){
 return !realm && actor!==p && (!arena || actor.team!==0)?zones.filter(z=>summonStats[z.type] && z.hp>0):[];
}
function strikeSummon(z,damage){
 z.hp=Math.max(0,z.hp-Math.round(damage*(z.guard>0?.5:1)));z.hitFlash=9;
 if(!z.hp){z.type='debris';z.life=12;z.r=18;}
}
function drawSummon(z,brush=ctx){
 const stats=summonStats[z.type];if(!stats)return false;
 const pulse=Math.sin(z.age*.14);
 brush.save();brush.translate(z.x,z.y);
 if(z.type==='station'){
   brush.fillStyle='#67e8ad16';brush.strokeStyle='#a9f8c177';brush.lineWidth=2;
   brush.beginPath();brush.arc(0,0,z.r,0,7);brush.fill();brush.stroke();
   brush.strokeStyle='#9affb95c';brush.beginPath();brush.arc(0,0,z.r*((z.age%45+1)/46),0,7);brush.stroke();
 }
 brush.fillStyle='#15233366';brush.beginPath();brush.ellipse(0,11,20,7,0,0,7);brush.fill();
 if(z.type==='bear'){
   brush.fillStyle=z.hitFlash?'#fff1db':'#a85436';
   for(const [x,y,r] of [[-11,-12,7],[11,-12,7],[0,0,17],[-10,13+pulse*2,6],[10,13-pulse*2,6]]){
     brush.beginPath();brush.arc(x,y,r,0,7);brush.fill();
   }
   brush.fillStyle='#f3bc86';brush.beginPath();brush.ellipse(0,6,8,5,0,0,7);brush.fill();
   brush.fillStyle='#262231';brush.fillRect(-8,-3,4,4);brush.fillRect(4,-3,4,4);
 }else if(z.type==='head'){
   brush.rotate(pulse*.1);brush.fillStyle=z.hitFlash?'white':'#739bad';brush.beginPath();brush.arc(0,0,16,0,7);brush.fill();
   brush.fillStyle='#17273c';brush.fillRect(-11,-5,22,9);brush.fillStyle='#ffcd62';brush.fillRect(-8,-3,5,4);brush.fillRect(3,-3,5,4);
   brush.strokeStyle='#ffbc62';brush.beginPath();brush.moveTo(0,-15);brush.lineTo(4,-22);brush.stroke();
 }else{
   brush.fillStyle='#28384a';brush.fillRect(-18,7,36,9);
   brush.fillStyle=z.hitFlash?'white':z.type==='station'?'#379f83':'#d47345';brush.fillRect(-15,-12,30,24);
   if(z.type==='station'){brush.fillStyle='white';brush.fillRect(-3,-9,6,18);brush.fillRect(-9,-3,18,6);}
   else {brush.save();brush.rotate(z.angle||0);brush.fillStyle='#3c5064';brush.fillRect(0,-5,23,10);brush.restore();}
 }
 brush.textAlign='center';brush.font='bold 11px system-ui';brush.lineWidth=3;brush.strokeStyle='#142034';brush.fillStyle='white';
 const label=stats.name+' · '+Math.ceil(z.hp);brush.strokeText(label,0,-33);brush.fillText(label,0,-33);
 brush.fillStyle='#243345';brush.fillRect(-23,-28,46,4);brush.fillStyle='#8ce5bd';brush.fillRect(-23,-28,46*z.hp/z.maxHp,4);brush.restore();return true;
}
function drawSamGloves(brush,x,y,angle,grounded=false){
 brush.save();brush.translate(x,y);brush.rotate(angle);
 if(grounded){
   brush.strokeStyle='#ffda9c';brush.lineWidth=2;
   brush.beginPath();brush.ellipse(0,5,18,11,0,0,Math.PI*2);brush.stroke();
 }
 for(const side of [-1,1]){
   brush.fillStyle='#e1a567';brush.strokeStyle='#663e33';brush.lineWidth=2;
   brush.beginPath();brush.ellipse(4,side*7,11,6,0,0,Math.PI*2);brush.fill();brush.stroke();
   brush.fillStyle='#fff2c9';brush.fillRect(-5,side*7-2,5,4);
 }
 brush.restore();
}

function drawCombatProjectile(b){
 if(b.special==='Rytma'){
   ctx.save();ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(b.vy,b.vx));
   ctx.fillStyle=b.rytmaRecall?'#b9f8ff':'#ffabc7';ctx.strokeStyle='#402443';ctx.lineWidth=2;
   ctx.beginPath();ctx.moveTo(11,0);ctx.lineTo(2,-8);ctx.lineTo(-7,-4);ctx.lineTo(-7,4);ctx.lineTo(2,8);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.fillStyle='#fff';ctx.fillRect(-20,-2,10,4);ctx.restore();
   return;
 }
 if(b.special==='samGlove'||b.special==='samRecall'){
   drawSamGloves(ctx,b.x,b.y,Math.atan2(b.vy,b.vx));return;
 }
 if(b.rytmaRecall){
   ctx.save();ctx.strokeStyle='#ffa6e7';ctx.lineWidth=3;
   ctx.beginPath();ctx.moveTo(b.x-b.vx*1.8,b.y-b.vy*1.8);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.restore();
 }
 if(b.meepleTrail?.length){
   ctx.save();ctx.strokeStyle=b.meepleGlow>0?'#ffe7fa':'#e8a4d1';ctx.lineWidth=b.meepleGlow>0?5:2;ctx.lineCap='round';
   ctx.beginPath();ctx.moveTo(b.meepleTrail[0].x,b.meepleTrail[0].y);
   for(const point of b.meepleTrail)ctx.lineTo(point.x,point.y);
   ctx.lineTo(b.x,b.y);ctx.stroke();ctx.restore();
 }
 ctx.save();ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(b.vy||0,b.vx||1));
 if(originalFighters[b.special]){
   ctx.fillStyle=ctx.strokeStyle=originalFighters[b.special].color;
   ctx.lineWidth=2;
   switch(b.special){
     case 'Kestrel':
       ctx.beginPath();ctx.moveTo(-13,-5);ctx.lineTo(7,0);ctx.lineTo(-13,5);ctx.stroke();break;
     case 'Basalt':
       ctx.fillRect(-7,-5,12,9);ctx.fillRect(3,-2,4,4);break;
     case 'Byron':
       ctx.fillStyle='#d9fff2';ctx.fillRect(-7,-2,16,4);
       ctx.fillStyle='#56d292';ctx.fillRect(-5,-3,7,6);
       ctx.beginPath();ctx.moveTo(16,0);ctx.lineTo(7,-2);ctx.lineTo(7,2);ctx.fill();break;
     case 'Rytma':
       ctx.beginPath();ctx.arc(0,0,7,0,Math.PI*2);ctx.stroke();
       for(let i=0;i<6;i++){
         const angle=i*Math.PI/3;
         ctx.beginPath();ctx.moveTo(Math.cos(angle)*6,Math.sin(angle)*6);
         ctx.lineTo(Math.cos(angle)*12,Math.sin(angle)*12);ctx.stroke();
       }
       break;
     case 'Lumen':
       ctx.beginPath();ctx.arc(0,0,6,0,Math.PI*2);ctx.stroke();
       ctx.fillRect(-3,-1,6,2);ctx.fillRect(-1,-3,2,6);break;
     case 'Vortex':
       ctx.beginPath();ctx.arc(0,0,8,.25,5.6);ctx.arc(0,0,3,1,5);ctx.stroke();break;
     case 'Ember': case 'Pearl':
       ctx.beginPath();ctx.moveTo(8,0);ctx.quadraticCurveTo(-3,-10,-12,0);
       ctx.quadraticCurveTo(-1,7,8,0);ctx.fill();break;
     case 'Meridian':
       ctx.fillRect(-22,-2,28,4);ctx.fillStyle='#fff';ctx.fillRect(1,-3,9,6);break;
     case 'Meeple':
       ctx.fillRect(-5,-5,10,10);ctx.fillStyle='#533354';ctx.fillRect(-2,-2,4,4);break;
     default:
       ctx.fillRect(-5,-6,12,12);ctx.fillRect(-10,1,6,5);
   }
 }else if(b.special==='shoe'){
   ctx.fillStyle='#ec9959';ctx.fillRect(-8,-5,8,8);ctx.fillRect(-2,-1,11,5);ctx.fillStyle='#fff1db';ctx.fillRect(-8,4,18,3);
 }else if(b.special==='Bea'){
   ctx.fillStyle=b.charged?'#ffe055':'#eab879';ctx.beginPath();ctx.ellipse(0,0,b.charged?12:7,b.charged?7:4,0,0,7);ctx.fill();
   ctx.fillStyle='#3b304a';ctx.fillRect(-2,-4,3,8);
 }else if(b.special==='Spike'){
   ctx.fillStyle='#82d05e';ctx.strokeStyle='#286745';ctx.lineWidth=2;ctx.beginPath();
   for(let i=0;i<16;i++){const r=i%2?7:11,a=i*Math.PI/8;ctx.lineTo(r*Math.cos(a),r*Math.sin(a));}ctx.closePath();ctx.fill();ctx.stroke();
 }else if(b.special==='thorn'){
   ctx.fillStyle='#b8ee70';ctx.beginPath();ctx.moveTo(8,0);ctx.lineTo(-5,-3);ctx.lineTo(-5,3);ctx.closePath();ctx.fill();
 }else{
   ctx.strokeStyle=b.special==='hostile'||b.owner?.team?'#ff9c85':b.isUlt?'#ffe184':b.special==='Piper'?'#ffc2e8':'#b9e6ff';
   ctx.lineWidth=b.special==='Piper'?4:2;ctx.beginPath();ctx.moveTo(-Math.min(22,Math.hypot(b.vx||0,b.vy||0)),0);ctx.lineTo(0,0);ctx.stroke();
   ctx.fillStyle=b.special==='poison'?'#82e588':ctx.strokeStyle;ctx.beginPath();ctx.arc(0,0,b.size||5,0,7);ctx.fill();
 }
 ctx.restore();
}

function drawArenaPulse(brush,z){
 const theme=z.theme||'fracture';
 const palette={rhythm:'#ff9cce',heat:'#ffb077',tonic:'#a4f4a4',fracture:'#94f1df'};
 const progress=z.pulseBlast?1-z.life/10:1-z.life/(z.total||22);
 brush.save();brush.translate(z.x,z.y);
 brush.strokeStyle=brush.fillStyle=palette[theme];brush.lineWidth=z.pulseBlast?4:2;
 brush.globalAlpha=z.pulseBlast?Math.max(.12,1-progress):.85;
 const reach=z.pulseBlast?z.r*(.45+progress*.55):z.r;
 if(!z.pulseBlast)brush.setLineDash([8,7]);
 brush.beginPath();brush.arc(0,0,reach,0,Math.PI*2);brush.stroke();brush.setLineDash([]);
 for(let i=0;i<8;i++){
   const a=i*Math.PI/4+progress*.45;
   brush.save();brush.rotate(a);
   const position=reach*(.58+progress*.16);
   brush.beginPath();
   brush.moveTo(position-8,-5);brush.lineTo(position+6,0);brush.lineTo(position-8,5);
   brush.stroke();brush.restore();
 }
 if(theme==='tonic'){
   brush.fillRect(-12,-3,24,6);brush.fillRect(-3,-12,6,24);
 }else{
   brush.beginPath();brush.moveTo(-10,-8);brush.lineTo(5,-4);brush.lineTo(-4,4);brush.lineTo(11,8);brush.stroke();
 }
 brush.restore();
}
