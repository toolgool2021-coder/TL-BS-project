const objectives={
 solo:['Одиночное столкновение','Останься последним на сужающейся арене.'],
 duo:['Парное столкновение','Выживи с напарником против двух других пар.'],
 knockout:['Нокаут 3×3','Выиграй два раунда. Выбывшие возвращаются в следующем раунде.'],
 ball:['Броулбол 3×3','Подбери мяч и атакуй в сторону ворот. Побеждает команда с двумя голами.'],
 gems:['Захват кристаллов','Собери 10 кристаллов командой и удерживай их 15 секунд.'],
 zone:['Горячая зона','Удерживай центральную зону без противника до 100%.'],
 heist:['Ограбление','Разрушь вражеский сейф и защити свой.'],
 custom:['Пользовательский бой','Выбери число устранений для победы.']
};
let arena=null, realm=null;
function inPlane(actor){return !realm || actor===p || actor===realm.target;}
function playerAllies(){return (arena?.actors||[p]).filter(a=>!a.out&&(a===p||a.team===p.team)&&inPlane(a));}
function combatTargets(){return [enemy,...trainingTargets].filter(t=>!t.out && inPlane(t));}
function startRealm(target){
 if(target.safe) return;
 realm={target,left:current==='Cordelius'&&p.passiveChoice==='1'?600:480};
 clearCombatTimers();bullets.length=0;zones.length=0;throws.length=0;
 if(arena?.carrier===p || arena?.carrier===target) {Object.assign(arena.ball,{x:arena.carrier.x,y:arena.carrier.y});arena.carrier=null;}
}
function initObjective(){
 realm=null;arena=null;delete p.out;delete enemy.out;delete p.spawnShield;delete enemy.spawnShield;
 const humans=window.humanRoomSize?.()||0;
 if((!objectives[match.mode]&&!(humans&&match.mode==='arms')) || match.mode==='custom') return;
 const solo=match.mode==='solo', duo=match.mode==='duo';
 const teams=solo?[0,1,2,3,4,5]:duo?[0,1,0,1,2,2]:[0,1,0,1,0,1];
 const actors=[p,enemy,...Array.from({length:humans?humans-2:4},()=>({maxHp:5500}))];
 arena={actors,score:[0,0],age:0,drops:[],hold:0,leader:-1,ball:{},carrier:null,safes:[]};
 arena.walls=tlbsMapWalls;
 const lineup=[current,'Shelly','Colt','Brock','Jessie','Bull'];
 actors.forEach((a,i)=>{a.team=humans&&match.mode==='arms'?i:teams[i];a.slot=i;a.fighter=window.roomLoadout?.(i)?.fighter||lineup[i];a.roomKills=0;if(i)a.maxHp=BRAWLERS[a.fighter].hp||practiceHp[a.fighter]||7000;});
 resetField();
 if(match.mode==='heist') arena.safes=[0,1].map(team=>({team,safe:true,x:tlbsWorld.width/2,y:team?40:tlbsWorld.height-40,hp:32000,maxHp:32000}));
 trainingTargets=actors.filter(a=>a!==enemy && a.team!==0).concat(arena.safes.filter(a=>a.team===1));
}
function addHumanRoomActor(){
 const i=arena.actors.length;
 const fighter=window.roomLoadout?.(i)?.fighter||['Colt','Jessie','Brock','Bull'][i-2];
 const team=match.mode==='arms'||match.mode==='solo'?i:match.mode==='duo'?[0,1,0,1,2,2][i]:i%2;
 const maxHp=BRAWLERS[fighter].hp||practiceHp[fighter]||7000;
 const homeX=tlbsWorld.width*(Math.floor(i/2)+1)/4;
 const homeY=i%2?65:tlbsWorld.height-65;
 const actor={slot:i,team,fighter,maxHp,hp:maxHp,out:false,respawn:0,gems:0,roomKills:0,x:homeX,y:homeY,homeX,homeY,spawnShield:90};
 arena.actors.push(actor);
 if(team!==p.team)trainingTargets.push(actor);
 emitSkinFx('spawn',actor);
}
function roomRaceElimination(source,target){
 if(!window.humanRoomSize?.()||match.mode!=='arms'||!source||source===target)return;
 source.roomKills++;
 if(source.roomKills>=match.order.length*2){finishMatch(source===p);return;}
 if(source.roomKills%2===0){
   const fighter=match.order[source.roomKills/2];
   source.fighter=fighter;
   if(source===p){
     clearCombatTimers();current=fighter;resetFighterStage();ammo=BRAWLERS[current].maxAmmo;renderAmmo();
   }
   source.maxHp=BRAWLERS[fighter].hp||practiceHp[fighter]||7000;
   source.hp=source.maxHp;
 }
}
function resetField(){
 tickTemporaryWalls(true);
 resetFighterStage();tlbsCrowPoison.clear();
 clearAttachment();realm=null;clearCombatTimers();bullets.length=0;zones.length=0;throws.length=0;
 p.motion=null;p.isFlying=false;p.scale=1;p.shield=0;p.hiddenTicks=0;pip.active=false;
 for(const a of arena.actors){
    if(a!==p)resetBotAbility(a,a.botGadgetUses===undefined);
    a.stun=0;a.slow=0;a.spawnShield=match.mode==='gems'?90:0;
    const slot=Math.floor(a.slot/2);
    a.homeX=tlbsWorld.width*(slot+1)/4;a.homeY=a.slot%2?65:tlbsWorld.height-65;
    Object.assign(a,{x:a.homeX,y:a.homeY,hp:a.maxHp,out:false,respawn:0,gems:0,cool:45+a.slot*7});
    emitSkinFx('spawn',a);
 }
 arena.ball={x:tlbsWorld.width/2,y:tlbsWorld.height/2,vx:0,vy:0,lock:0};arena.carrier=null;
 ammo=BRAWLERS[current].maxAmmo;
}
function objectiveDeath(a){
 byronPoison.delete(a);
 if(a.out || match.finished) return;
 tlbsCrowPoison.delete(a);a.slow=0;
 if(a.safe){finishMatch(a.team===1);return;}
 emitSkinFx('death',a);
 if(realm && inPlane(a)) realm=null;
 if(a===arena.carrier){arena.ball.x=a.x;arena.ball.y=a.y;arena.carrier=null;}
 for(let i=0;i<a.gems;i++) arena.drops.push({x:a.x+Math.sin(i)*14,y:a.y+Math.cos(i)*14});
 if(a===p){resetFighterStage();match.deaths++;}
 else resetBotAbility(a);
 a.out=true;a.gems=0;a.hp=0;
 a.respawn=['ball','zone','gems','heist','arms'].includes(match.mode)?150:0;
}
function objectiveHit(a,dmg,source){
 if((a.altitude||0)>0 || a.out || a.spawnShield>0 || match.finished) return;
 const reduction=a===p&&p.shield>0?.3:a.botShield>0?.55:1;
 a.hp=Math.max(0,a.hp-Math.round(dmg*reduction));if(a.hp===0){objectiveDeath(a);roomRaceElimination(source,a);}
}
function kickBall(a,angle){
 if(!arena || arena.carrier!==a) return false;
 arena.carrier=null;Object.assign(arena.ball,{x:a.x,y:a.y,vx:8*Math.cos(angle),vy:8*Math.sin(angle),lock:15,kicker:a});return true;
}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

function ballChasers(field){
 const target=field.carrier||field.ball;
 const chasers=new Map();
 for(const actor of field.actors){
   if(actor===p||actor.out||actor.stun>0||!inPlane(actor)||window.roomControlledBot?.(actor))continue;
   const previous=chasers.get(actor.team);
   if(!previous||dist(actor,target)<dist(previous,target))chasers.set(actor.team,actor);
 }
 return chasers;
}

function ballGuard(team,field,chasers){
 const goal={x:tlbsWorld.width/2,y:team?0:tlbsWorld.height};
 return field.actors.filter(a=>a!==p&&a.team===team&&!a.out&&!a.stun&&
   !window.roomControlledBot?.(a)&&a!==chasers.get(team)&&a!==field.carrier&&inPlane(a))
   .sort((a,b)=>dist(a,goal)-dist(b,goal))[0];
}
function ballLaneOpen(from,to,rivals){
 if(!visibleTo(from,to))return false;
 const length=dist(from,to);
 if(!length)return false;
 const dx=(to.x-from.x)/length,dy=(to.y-from.y)/length;
 return !rivals.some(r=>{
   const x=r.x-from.x,y=r.y-from.y,along=x*dx+y*dy;
   return along>0&&along<length&&Math.abs(x*dy-y*dx)<27+along*.055;
 });
}
function ballBotKick(actor,field,rivals){
 const direction=actor.team?-1:1;
 const goal={x:tlbsWorld.width/2,y:actor.team?tlbsWorld.height:0};
 if(dist(actor,goal)<230){
   for(const offset of [0,-38,38]){
     const post={x:goal.x+offset,y:goal.y};
     if(ballLaneOpen(actor,post,rivals))return post;
   }
 }
 const contest=rivals.some(r=>dist(r,actor)<155)||!ballLaneOpen(actor,goal,rivals);
 if(!contest)return null;
 return field.actors.filter(a=>a!==actor&&!a.out&&!a.stun&&inPlane(a)&&a.team===actor.team&&
   (actor.y-a.y)*direction>34&&dist(actor,a)<270&&dist(actor,a)>60&&
   !rivals.some(r=>dist(r,a)<55)&&ballLaneOpen(actor,a,rivals))
   .sort((a,b)=>dist(a,goal)-dist(b,goal))[0]||null;
}

function ballBotGoal(actor,field,chasers,guards){
 const owner=field.carrier;
 const ball=owner||field.ball;
 const w=tlbsWorld.width,h=tlbsWorld.height;
 const direction=actor.team===0?-1:1;
 const ownGoalY=actor.team===0?h:0;
 if(owner===actor)return {x:w/2,y:actor.team===0?0:h};
 if(owner?.team!==actor.team&&chasers.get(actor.team)===actor)return ball;
 if(guards?.get(actor.team)===actor&&owner?.team!==actor.team){
   const x=w/2+Math.max(-52,Math.min(52,(ball.x-w/2)*.27));
   return {x,y:ownGoalY+direction*(owner?82:105)};
 }

 const side=actor.slot<3?-1:1;
 const attacking=owner?.team===actor.team;
 const x=Math.max(80,Math.min(w-80,ball.x+side*w*(attacking?.14:.10)));
 const targetY=attacking?ball.y+direction*105:ball.y+(ownGoalY-ball.y)*.45;
 return {x,y:Math.max(65,Math.min(h-65,targetY))};
}
function tickObjective(){
 if(!arena || match.finished)return;
 const A=arena,mode=match.mode,c={x:tlbsWorld.width/2,y:tlbsWorld.height/2};
 A.age++;
 const chasers=mode==='ball'?ballChasers(A):null;
 const guards=chasers?new Map([0,1].map(team=>[team,ballGuard(team,A,chasers)])):null;
 for(const a of A.actors) {
   if(a.spawnShield>0)a.spawnShield--;
   if(a.out){
      if(a.respawn && --a.respawn===0){
         Object.assign(a,{out:false,spawnShield:match.mode==='gems'?90:0,hp:a.maxHp,x:a.homeX,y:a.homeY});
         emitSkinFx('spawn',a);
      }
      continue;
   }
   if(a===p)continue;
   tickBotAbility(a);
   if(a.stun>0)continue;
   if(window.roomControlledBot?.(a)){window.stepRoomBot(a);continue;}
   const rivals=A.actors.filter(b=>!b.out && (b!==p || !p.hiddenTicks || dist(a,p)<65 || A.carrier===p) && b.team!==a.team && inPlane(b)===inPlane(a));
   rivals.push(...hostileSummons(a));
   const safe=A.safes[1-a.team];if(safe && (!realm || !inPlane(a)))rivals.push(safe);
   const priority=b=>dist(a,b)-(mode==='gems'?Math.min(5,b.gems||0)*18:0)
       -(b===A.carrier?70:0)-(b.hp<b.maxHp*.25?28:0);
   rivals.sort((b,d)=>priority(b)-priority(d));const target=rivals[0];if(!target)continue;
   const weapon=botWeapon(a);
   let goal=target,stop=weapon.preferred;
   if(!realm || !inPlane(a)){
     if(mode==='zone'){goal={x:c.x+(Math.floor(a.slot/2)-1)*38,y:c.y+(a.team?18:-18)};stop=18;}
     if(mode==='gems'){goal=gemBotGoal(a,target,c);stop=5;}
     if(mode==='ball'){goal=ballBotGoal(a,A,chasers,guards);
         stop=A.carrier===a||!A.carrier?10:chasers.get(a.team)===a?Math.min(55,weapon.preferred*.3):14;}
     if(mode==='heist' && safe){goal=safe;stop=95;}
     if((mode==='solo'||mode==='duo') && dist(a,c)>safeRadius()-20){goal=c;stop=5;}
   }
   if(mode!=='ball'&&goal===target){
     const cover=botCoverPlan(a,target,weapon,a.cool,A.age);
     if(cover){goal=cover;stop=7;}
   }
   const d=dist(a,goal);
   const speed=BRAWLERS[a.fighter].speed*.65*botDifficulty().pace*(a.slow>0?.5:1);
   const defending=mode==='ball'&&A.carrier?.team!==a.team&&(chasers.get(a.team)===a||guards.get(a.team)===a);
   if((defending||A.carrier===a||!botDodge(a,speed))&&d>stop){
     const dx=(goal.x-a.x)/d*speed,dy=(goal.y-a.y)/d*speed;
     const retreat=mode!=='ball'&&a.hp<a.maxHp*.25 && goal===target;
     const heading=Math.atan2(dy,dx)+(retreat?Math.PI:0);
     tlbsBotMove(a,retreat?{x:a.x+Math.cos(heading)*120,y:a.y+Math.sin(heading)*120}:goal,speed);
   }
   if(A.carrier===a){
     const destination=ballBotKick(a,A,rivals.filter(r=>A.actors.includes(r)));
     if(destination)kickBall(a,Math.atan2(destination.y-a.y,destination.x-a.x));
     continue;
   }
   a.cool-=a.team===p.team&&meepleRuleAt(a)?.fastReload?1.2:1;
   if(botTryAbility(a,target,'teamShot',a.cool)){a.cool=55;continue;}
   if(a.cool<=0&&dist(a,target)<weapon.range&&visibleTo(a,target)){
     a.cool=botFire(a,target,'teamShot');
   }
 }
 if(match.finished)return;
 const live=A.actors.filter(a=>!a.out),field=live.filter(a=>!realm || !inPlane(a));
 if(mode==='knockout'||mode==='solo'||mode==='duo'){
   if(mode!=='knockout' && A.age%30===0)for(const a of live)if(dist(a,c)>safeRadius())objectiveHit(a,350);
   const teams=new Set(A.actors.filter(a=>!a.out).map(a=>a.team));
   if(mode==='knockout' && teams.size<=1){const winner=teams.has(0)?0:1;if(++A.score[winner]===2)finishMatch(winner===0);else resetField();}
   if(mode!=='knockout' && (!teams.has(0)||teams.size===1))finishMatch(teams.has(0));return;
 }
 if(mode==='zone'){
   const teams=new Set(field.filter(a=>dist(a,c)<75).map(a=>a.team));
   if(teams.size===1){const [team]=teams;if(++A.score[team]>=1800)finishMatch(team===0);}
 } else if(mode==='gems'){
   if(A.age%120===1)A.drops.push({x:c.x+35*Math.sin(A.age),y:c.y});
   A.drops=A.drops.filter(g=>{const a=field.find(a=>dist(a,g)<27);if(a)a.gems++;return !a;});
   A.score=[0,1].map(team=>live.filter(a=>a.team===team).reduce((n,a)=>n+a.gems,0));
   const leader=A.score[0]===A.score[1]?-1:Number(A.score[1]>A.score[0]);
   if(leader!==A.leader || A.score[leader]<10)A.hold=0;
   A.leader=leader;if(A.score[leader]>=10 && ++A.hold>=900)finishMatch(leader===0);
 } else if(mode==='ball'){
   const b=A.ball;
   if(A.carrier){b.x=A.carrier.x;b.y=A.carrier.y;}
   else {if(insideCover(b.x+b.vx,b.y,7))b.vx*=-.65;
      if(insideCover(b.x,b.y+b.vy,7))b.vy*=-.65;
      b.x+=b.vx;b.y+=b.vy;b.vx*=.98;b.vy*=.98;if(b.lock)b.lock--;
      A.carrier=field.find(a=>(!b.lock||a!==b.kicker)&&dist(a,b)<22);
      if(A.carrier)b.kicker=null;}
   if(Math.abs(b.x-c.x)<65 && (b.y<=24 || b.y>=tlbsWorld.height-24)){
      const team=Number(b.y>c.y);if(++A.score[team]===2)finishMatch(team===0);else resetField();
   }else {b.x=Math.max(10,Math.min(tlbsWorld.width-10,b.x));b.y=Math.max(10,Math.min(tlbsWorld.height-10,b.y));}
 }
}
function inFanBetween(actor,target,angle){
 const dx=target.x-actor.x,dy=target.y-actor.y;
 return dx*Math.cos(angle)+dy*Math.sin(angle)>dist(actor,target)*.8;
}
function safeRadius(){return Math.max(52,Math.hypot(tlbsWorld.width,tlbsWorld.height)/2-arena.age*.10);}
function drawObjective(){
 if(!arena || realm)return;
 const A=arena,cx=tlbsWorld.width/2,cy=tlbsWorld.height/2;
 ctx.save();ctx.font='bold 14px sans-serif';ctx.textAlign='center';
 let score=A.score.join(' : ');
 if(match.mode==='ball'){
 }else if(match.mode==='zone'||match.mode==='solo'||match.mode==='duo'){
    ctx.strokeStyle='#f0eb94';ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,match.mode==='zone'?75:safeRadius(),0,7);ctx.stroke();
    score=match.mode==='zone'?A.score.map(n=>Math.floor(n/18)+'%').join(' : '):'В живых: '+A.actors.filter(a=>!a.out).length;
 }else if(match.mode==='gems'){
    drawGemMine();ctx.restore();return;
 }else if(match.mode==='heist'){
    for(const s of A.safes){ctx.fillStyle=s.team?'#e6757e':'#76cff1';ctx.fillRect(s.x-20,s.y-15,40,30);}
    score=A.safes.map(s=>Math.ceil(100*s.hp/s.maxHp)+'%').join(' : ');
 }
 ctx.fillStyle='white';ctx.fillText((objectives[match.mode]?.[0]||'Гонка вооружений')+' · '+score,cx,95);ctx.restore();
}
