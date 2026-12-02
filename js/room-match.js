import {writeMatchField} from './online.js?v=20261202-release36';
const spectator=document.querySelector('#guest-game'), surface=document.querySelector('#guest-canvas');
let host=null, guest=null, latest=null, lastSent=0, command=null;
let guestSequence=0, hostSequence=0, frameSequence=0;
const sharedModes=new Set(['ball','knockout','zone','gems','heist','solo','duo','arms']);
const commands=new Map(), sequences=new Map();
let guestUid=null, declined=null;
let previous=null, receivedAt=0, paintFrame=0;
const snapshotInterval=65;
const reconnectGrace=12000;
let hostingStarted=false, guestAimOrigin=null;
let guestLatency=null, hostLatency=null, previousAck=null;
let probe=0, probeAt=-Infinity, pendingPin=null;
const allowedPins=['👎','💎','🤬','🤡','☠️'];
const roomPins=new Map();
window.roomActorPin=slot=>{const pin=roomPins.get(host?.ids?.[slot]);return pin&&performance.now()<pin.until?{type:pin.type,scale:1,timer:60}:null;};
const samples=new Map(), loadouts=new Map();
function readLoadout(member){
 const pick=decode(member?.matchInput)?.loadout;
 return pick&&Object.hasOwn(BRAWLERS,pick.fighter)&&Number.isInteger(pick.skin)&&pick.skin>=0&&pick.skin<=2?pick:null;
}
window.roomLoadout=slot=>loadouts.get(host?.ids?.[slot]);
window.roomLatency=()=>host?hostLatency:null;
const guestKeys=new Set(), guestSticks=new Map();
let prediction=null, lastPaint=0, lastInput=-Infinity, lastMovement='', pendingShot=null, inputTimer=0;
const inputInterval=50;
function movementVector(x,y){
 const length=Math.max(1,Math.hypot(x,y));
 return {x:x/length,y:y/length};
}
function guestMovement(){
 const stick=guestSticks.get('move');
 if(stick)return movementVector(stick.dx*.035,stick.dy*.035);
 return movementVector(Number(guestKeys.has(bindings.right))-Number(guestKeys.has(bindings.left)),
   Number(guestKeys.has(bindings.down))-Number(guestKeys.has(bindings.up)));
}
function localActor(){return latest?.actors[latest.ids?.indexOf(guestUid)??1];}
function guestActive(){return spectator.open&&guest&&!missingHost&&!latest?.result&&!(latest?.startAt>Date.now())&&!localActor()?.out;}
function flushGuestInput(){
 if(!guestActive()||!localActor())return;
 const now=performance.now(), vector=guestMovement();
 const dx=Number(vector.x.toFixed(2)),dy=Number(vector.y.toFixed(2)),key=dx+','+dy;
 if(pendingShot===null&&!pendingPin&&key===lastMovement&&now-lastInput<(dx||dy?150:1000))return;
 if(now-lastInput<inputInterval){
   if(!inputTimer)inputTimer=setTimeout(()=>{inputTimer=0;flushGuestInput();},inputInterval-(now-lastInput));
   return;
 }
 lastInput=now;lastMovement=key;
 const actor=localActor();
 const stamp=Math.round(now);
 samples.set(stamp,now);if(samples.size>40)samples.delete(samples.keys().next().value);
 send('matchInput',{id:guest,stamp,probe:latest.probe,pin:pendingPin,x:actor.x,y:actor.y,dx,dy,seq:pendingShot===null?guestSequence:++guestSequence,angle:pendingShot});
 pendingShot=null;pendingPin=null;
}
function resetGuestInput(){
 guestKeys.clear();guestSticks.clear();pendingShot=null;pendingPin=null;
 clearTimeout(inputTimer);inputTimer=0;lastMovement='';lastInput=-Infinity;
 flushGuestInput();
}
function predictGuest(actor,state,dt){
 if(!actor||actor.out){prediction=null;return actor;}
 const worldWidth=state.worldWidth||1200, worldHeight=worldWidth/state.aspect;
 if(!prediction||Math.hypot(prediction.x-actor.x,prediction.y-actor.y)>.12){
   prediction={x:actor.x,y:actor.y};return prediction;
 }
 const v=guestActive()&&!actor.stun?guestMovement():{x:0,y:0};
 const speed=BRAWLERS[actor.fighter].speed*(actor.slow?.5:1)*dt*60;
 const blend=1-Math.exp(-dt*(v.x||v.y?5:13));
 const blocked=(x,y)=>state.walls.some(r=>x>r.x-16/worldWidth&&x<r.x+r.w+16/worldWidth&&y>r.y-16/worldHeight&&y<r.y+r.h+16/worldHeight);
 const x=prediction.x+(actor.x-prediction.x)*blend+v.x*speed/worldWidth;
 const y=prediction.y+(actor.y-prediction.y)*blend+v.y*speed/worldHeight;
 if(!blocked(x,prediction.y))prediction.x=Math.max(.01,Math.min(.99,x));
 if(!blocked(prediction.x,y))prediction.y=Math.max(.01,Math.min(.99,y));
 if(Math.hypot(prediction.x-actor.x,prediction.y-actor.y)>.045){
   prediction.x=actor.x+(prediction.x-actor.x)*.85;prediction.y=actor.y+(prediction.y-actor.y)*.85;
 }
 return prediction;
}
let missingHost=0;
function clearReconnectTimers(){
 clearTimeout(missingHost);missingHost=0;
}
function stopGuestPaint(){
 cancelAnimationFrame(paintFrame);paintFrame=0;previous=null;prediction=null;lastPaint=0;resetGuestInput();
}
function decode(raw){try{return JSON.parse(raw)}catch{return null}}
function validFrame(s){
 const point=a=>a && Number.isFinite(a.x) && Number.isFinite(a.y);
 return s && sharedModes.has(s.mode) && typeof s.id==='string' && Number.isFinite(s.aspect)
   && Array.isArray(s.actors) && s.actors.length>=2 && s.actors.length<=6 && (s.ids===undefined||(Array.isArray(s.ids)&&s.ids.length===s.actors.length&&s.ids.every(id=>typeof id==='string'))) && s.actors.every(a=>point(a) && Object.hasOwn(BRAWLERS,a.fighter))
   && Array.isArray(s.shots) && s.shots.length<=30 && s.shots.every(point)
   && (s.skinFx===undefined || (Array.isArray(s.skinFx) && s.skinFx.length<=24 && s.skinFx.every(f=>
        point(f) && Object.hasOwn(skinFxDuration,f.kind) && Object.hasOwn(BRAWLERS,f.fighter)
        && Number.isInteger(f.skin) && f.skin>=0 && f.skin<=2 && Number.isFinite(f.angle)
        && Number.isInteger(f.age) && f.age>=0 && f.age<skinFxDuration[f.kind])))
   && Array.isArray(s.walls) && s.walls.length<=64 && s.walls.every(r=>point(r) && Number.isFinite(r.w) && Number.isFinite(r.h))
   && Array.isArray(s.score) && s.score.length===2 && s.score.every(Number.isFinite) && point(s.ball);
}
function send(key,data){return writeMatchField(key,data).catch(e=>{document.querySelector('#room-status').textContent=e.message;});}
export async function hostGame(mode,uid,players,localSelection){
 if(host||!sharedModes.has(mode))return;
 const ready=Object.keys(players).filter(id=>id!==uid&&players[id].ready).slice(0,5);
 if(!ready.length)throw Error('Нужен хотя бы один участник со статусом «Готов»');
 const id=crypto.randomUUID();
 host={id,mode,ids:[uid,...ready],startAt:Date.now()+3000};
 commands.clear();sequences.clear();loadouts.clear();roomPins.clear();frameSequence=0;lastSent=-Infinity;
 probe=0;probeAt=-Infinity;hostLatency=null;
 for(const member of host.ids){
   const loadout=readLoadout(players[member]);
   if(loadout)loadouts.set(member,loadout);
 }
 const selection=localSelection||loadouts.get(uid);
 if(selection)loadouts.set(uid,selection);
 try{await writeMatchField('matchState',{...host,waiting:true});}
 catch(error){host=null;throw error;}
 if(selection)current=selection.fighter;
 document.querySelector('#mode').value=mode;
 host.startAt=Date.now()+3000;
 document.querySelector('#room-dialog').close();changeScreen('game');
 hostingStarted=true;window.shareMatch();
}
window.roomCountdown=()=>host?Math.max(0,host.startAt-Date.now()):0;
window.humanRoomSize=()=>host?.ids?.length||0;
window.roomHumanId=slot=>host?.ids?.[slot];
export function updateSharedGame(players,uid){
 if(!uid)return;
 if(host?.ids){
   for(const id of Object.keys(players)){
     if(players[id].ready&&!host.ids.includes(id)&&host.ids.length<6&&hostingStarted&&arena&&!match.finished){
       const loadout=readLoadout(players[id]);if(loadout)loadouts.set(id,loadout);
       host.ids.push(id);addHumanRoomActor();
     }
   }
   for(const id of host.ids.slice(1)){
     const next=decode(players[id]?.matchInput);
     if(!players[id])commands.delete(id);
     if(next?.id===host.id&&Number.isFinite(next.x)&&Number.isFinite(next.y)){
       if(probe&&next.probe===probe&&performance.now()-probeAt<3000){
         const latency=Math.round(performance.now()-probeAt);
         hostLatency=hostLatency===null?latency:Math.min(hostLatency,latency);
       }
       const prev=commands.get(id);
       if(!prev||next.seq>=prev.seq){
         if(prev?.dx!==next.dx||prev?.dy!==next.dy||prev?.seq!==next.seq||prev?.stamp!==next.stamp){
           commands.set(id,{...next,received:performance.now()});
           if(allowedPins.includes(next.pin))roomPins.set(id,{type:next.pin,until:performance.now()+2400});
         }
       }
     }
   }
 }else if(host){
   const next=decode(players[host.opponent]?.matchInput);
   if(next?.id===host.id&&Number.isFinite(next.x)&&Number.isFinite(next.y)&&
      (!command||next.seq>command.seq||(next.seq===command.seq&&command.seq<=hostSequence)))command=next;
 }
 const source=Object.values(players).map(v=>decode(v.matchState)).find(s=>s?.id!==declined&&(s?.ids?.slice(1).includes(uid)||s?.opponent===uid)&&validFrame(s));
 guestUid=uid;
 if(!source){
   if(guest&&!missingHost)missingHost=setTimeout(()=>{
     missingHost=0;spectator.close();guest=null;latest=null;stopGuestPaint();
     document.querySelector('#room-dialog').showModal();
   },reconnectGrace);
   return;
 }
 clearTimeout(missingHost);missingHost=0;
 if(guest!==source.id){
   document.querySelector('#room-dialog').close();
   if(!spectator.open)spectator.showModal();
   guestSequence=0;latest=null;guestLatency=null;previousAck=null;samples.clear();stopGuestPaint();
 }
 if(latest&&Number.isFinite(source.frame)&&source.frame<=latest.frame)return;
 guest=source.id;
 const ack=source.acks?.[source.ids?.indexOf(uid)-1];
 if(ack!==previousAck&&samples.has(ack)){
   previousAck=ack;
   const latency=performance.now()-samples.get(ack);
   if(latency>=0&&latency<5000)guestLatency=Math.round(guestLatency===null?latency:guestLatency*.7+latency*.3);
 }
 previous=latest;latest=source;receivedAt=performance.now();
 if(!paintFrame)paintFrame=requestAnimationFrame(animateGuest);
}
window.roomControlledBot=a=>Boolean(host && a.slot>0);
window.stepRoomBot=a=>{
 const id=host?.ids?.[a.slot];
 const input=id?commands.get(id):command;
 if(!input || input.id!==host?.id)return;
 const x=Math.max(0,Math.min(1,input.x))*tlbsWorld.width,y=Math.max(0,Math.min(1,input.y))*tlbsWorld.height;
 const dx=x-a.x,dy=y-a.y,d=Math.hypot(dx,dy),step=Math.min(d,BRAWLERS[a.fighter].speed);
 if(Number.isFinite(input.dx)&&Number.isFinite(input.dy)){
   if(performance.now()-input.received<450){
     const v=movementVector(input.dx,input.dy);
     const speed=BRAWLERS[a.fighter].speed*(a.slow>0?.5:1);
     moveOnPitch(a,v.x*speed,v.y*speed);
   }
 }else if(d>2)moveOnPitch(a,dx/d*step,dy/d*step);
 if(Number.isSafeInteger(input.seq)&&input.seq>(id?(sequences.get(id)||0):hostSequence) && Number.isFinite(input.angle)){
   if(id)sequences.set(id,input.seq);else hostSequence=input.seq;
   if(!kickBall(a,input.angle) && arena.age>=(a.nextShot||0)){
     a.nextShot=arena.age+32;
     for(const off of [-.2,0,.2]){
       spawnBullet(input.angle+off,12,35,false,5,'teamShot',a);bullets.at(-1).owner=a;
     }
   }
 }
};
window.shareMatch=(result=null)=>{
 if(!host || !arena || (!result && performance.now()-lastSent<snapshotInterval))return;
 lastSent=performance.now();
 if(lastSent-probeAt>=2200){probe++;probeAt=lastSent;hostLatency=null;}
 const point=a=>({x:a.x/tlbsWorld.width,y:a.y/tlbsWorld.height});
 const effects=realm?[]:skinFx.filter(f=>canDrawSkinFx(f)&&
   (!f.actor.hiddenTicks||visibleTo(arena.actors[1],f.actor))).slice(-24)
   .map(({kind,fighter,skin,angle,age,x,y})=>({kind,fighter,skin,angle:+angle.toFixed(3),age,x:+(x/tlbsWorld.width).toFixed(4),y:+(y/tlbsWorld.height).toFixed(4)}));
 const actors=arena.actors.map(a=>({...point(a),hp:a.hp,maxHp:a.maxHp,slow:a.slow>0,stun:a.stun>0,out:a.out || (a===p && !visibleTo(arena.actors[1],p) && p.hiddenTicks>0),fighter:a.fighter,team:a.team,kills:a.roomKills||0,facing:a.facing??-Math.PI/2,phase:a.phase||0,walk:a.walk||0,skin:window.roomLoadout(a.slot)?.skin??(a===p?selectedFighterSkin(current):0),pin:a===p&&activePin.timer>0?activePin.type:window.roomActorPin(a.slot)?.type}));
 const snapshot={...host,probe,acks:host.ids?.slice(1).map(id=>commands.get(id)?.stamp??null),frame:++frameSequence,actors,standings:host.mode==='arms'?window.roomStandings?.():undefined,score:arena.score,ball:point(arena.ball),carrier:arena.carrier?.slot??-1,
   drops:arena.drops.slice(0,24).map(point),
   safes:arena.safes.map(a=>({...point(a),team:a.team,hp:a.hp,maxHp:a.maxHp})),
   zoneRadius:match.mode==='zone'?75:match.mode==='solo'||match.mode==='duo'?safeRadius():0,
   walls:arena.walls.map(w=>({...point(w),w:w.w/tlbsWorld.width,h:w.h/tlbsWorld.height})),
   units:zones.filter(z=>Object.hasOwn(summonStats,z.type)).map(z=>({...point(z),type:z.type,hp:z.hp,age:z.age,angle:z.angle||0,r:z.r/tlbsWorld.width})),
   shots:bullets.slice(-30).map(b=>({...point(b),...(b.fxStyle?{...b.fxStyle,angle:Math.atan2(b.vy,b.vx)}:{})})),
   aspect:tlbsWorld.width/tlbsWorld.height,worldWidth:tlbsWorld.width,result,skinFx:effects};
 // Leave room under the existing Realtime Database limit for busy matches.
 while(JSON.stringify(snapshot).length>11600){
   const removable=[effects,snapshot.shots,snapshot.drops,snapshot.units].find(list=>list.length);
   if(!removable)break;
   removable.shift();
 }
 send('matchState',snapshot);
};
window.closeSharedHost=()=>{clearReconnectTimers();if(host){hostingStarted=false;host=null;command=null;send('matchState',null);}};
function animateGuest(now){
 paintFrame=0;
 if(!latest||!spectator.open)return;
 const progress=previous?Math.min(1,Math.max(0,(now-receivedAt)/snapshotInterval)):1;
 const dt=lastPaint?Math.min(.04,(now-lastPaint)/1000):0;
 lastPaint=now;
 flushGuestInput();
 paintGuest(progress,dt);
 paintFrame=requestAnimationFrame(animateGuest);
}
function paintGuest(progress,dt){
 const s=latest;if(!s)return;
 const mySlot=s.ids?.indexOf(guestUid)??1;
 const css=surface.getBoundingClientRect();
 const width=Math.max(320,Math.round(css.width)||800), height=Math.max(200,Math.round(css.height)||450);
 if(surface.width!==width)surface.width=width;
 if(surface.height!==height)surface.height=height;
 const g=surface.getContext('2d'),me=s.actors[mySlot];
 const w=Math.max(width*1.5,height*s.aspect),h=w/Math.max(.35,Math.min(3,s.aspect));
 const local=predictGuest(me,s,dt);
 const follow=key=>local?.[key]??.5;
 const left=Math.max(0,Math.min(w-width,follow('x')*w-width/2));
 const top=Math.max(0,Math.min(h-height,follow('y')*h-height/2));
 guestAimOrigin={x:css.left+(follow('x')*w-left)*css.width/width,y:css.top+(follow('y')*h-top)*css.height/height};

 g.fillStyle='#2b7545';g.fillRect(0,0,width,height);
 g.save();g.translate(-left,-top);
 if(s.mode==='ball'){g.fillStyle='#f0bc73';g.fillRect(w*.41,0,w*.18,9);g.fillRect(w*.41,h-9,w*.18,9);}
 if(Number.isFinite(s.zoneRadius)&&s.zoneRadius>0&&s.worldWidth>0){
   g.strokeStyle='#ffe799';g.lineWidth=2;g.beginPath();g.arc(w/2,h/2,s.zoneRadius*w/s.worldWidth,0,Math.PI*2);g.stroke();
 }
 if(Array.isArray(s.drops))for(const dot of s.drops.slice(0,24)){
   if(!Number.isFinite(dot?.x+dot?.y))continue;
   g.save();g.translate(dot.x*w,dot.y*h);g.rotate(Math.PI/4);g.fillStyle='#df9bff';g.fillRect(-4,-4,8,8);g.restore();
 }
 if(Array.isArray(s.safes))for(const safe of s.safes.slice(0,2)){
   if(!Number.isFinite(safe?.x+safe?.y+safe?.hp)||!(safe.maxHp>0))continue;
   const x=safe.x*w,y=safe.y*h;
   g.fillStyle=safe.team?'#e6757e':'#76cff1';g.fillRect(x-16,y-12,32,24);
   g.fillStyle='#8dfaab';g.fillRect(x-16,y-18,32*Math.max(0,Math.min(1,safe.hp/safe.maxHp)),4);
 }
 for(const r of s.walls){g.fillStyle='#aa9477';g.fillRect(r.x*w,r.y*h,r.w*w,r.h*h);}
 if(Array.isArray(s.units))for(const u of s.units.slice(0,4)){
   if(Object.hasOwn(summonStats,u.type) && [u.x,u.y,u.hp,u.age,u.angle,u.r].every(Number.isFinite)){
     drawSummon({...u,x:u.x*w,y:u.y*h,r:Math.max(0,Math.min(w,u.r*w)),maxHp:summonStats[u.type].hp},g);
   }
 }
 const cosmeticScale=Math.max(.35,Math.min(1,w/(Number.isFinite(s.worldWidth)&&s.worldWidth>0?s.worldWidth:1200)));
 const effectTime=progress*snapshotInterval*60/1000;
 for(const f of s.skinFx||[]){
   drawSkinFx(g,{...f,x:f.x*w,y:f.y*h,age:f.age+effectTime},cosmeticScale,0);
 }
 g.textAlign='center';g.font='16px sans-serif';
 s.actors.forEach((a,i)=>{
   if(a.out)return;
   const old=previous?.actors[i];
   const interpolate=old&&!old.out&&Math.hypot(a.x-old.x,a.y-old.y)<.16;
   const x=(i===mySlot&&local?local.x:interpolate?old.x+(a.x-old.x)*progress:a.x)*w;
   const y=(i===mySlot&&local?local.y:interpolate?old.y+(a.y-old.y)*progress:a.y)*h;
   const facing=Number.isFinite(a.facing)?a.facing:-Math.PI/2;
   const pose={
     facing:interpolate&&Number.isFinite(old.facing)?facingAngle(old.facing,facing,progress):facing,
     phase:Number.isFinite(a.phase)?a.phase:0,
     walk:Number.isFinite(a.walk)?Math.max(0,Math.min(1,a.walk)):0
   };
   g.strokeStyle=a.team?'#fc8d85':'#62cef5';g.lineWidth=2;
   g.beginPath();g.ellipse(x,y+8,16,9,0,0,Math.PI*2);g.stroke();
   drawFighterBody(g,x,y,15,a.fighter,a.skin,pose);
   g.fillStyle='white';g.fillText((i===mySlot?'Ты · ':'')+fighterNames[a.fighter],x,y-22);
   if(Number.isFinite(a.hp)&&a.maxHp>0){
     g.fillStyle='#263840';g.fillRect(x-19,y-19,38,4);
     g.fillStyle='#8be49b';g.fillRect(x-19,y-19,38*Math.max(0,Math.min(1,a.hp/a.maxHp)),4);
   }
   if(!a.out&&allowedPins.includes(a.pin)){
     g.fillStyle='#fff';g.beginPath();g.arc(x,y-43,13,0,Math.PI*2);g.fill();g.fillText(a.pin,x,y-37);
   }
   if(a.stun||a.slow){g.fillStyle='#ffe38b';g.fillText(a.stun?'Оглушён':'Замедлен',x,y+30);}
 });
 g.fillStyle='#fee8a1';
 for(const b of s.shots){
   if(Number.isInteger(b.skin)&&b.skin>=0&&b.skin<=2)drawSkinProjectile(g,b.x*w,b.y*h,b.angle,b.fighter,b.skin,cosmeticScale);
   g.beginPath();g.arc(b.x*w,b.y*h,4,0,7);g.fill();
 }
 if(s.mode==='ball'){const a=s.actors[s.carrier]||s.ball;g.fillStyle='white';g.beginPath();g.arc(a.x*w+8,a.y*h,8,0,7);g.fill();}
 g.restore();
 for(const [name,button] of Object.entries(guestButtons)){
   if(!button)continue;
   const pos=controlHome(name,css.width,css.height,'touch'),size=56*controlSize(name,'touch');
   const stick=guestSticks.get(name);
   button.style.left=pos.x+'px';button.style.top=pos.y+'px';
   button.style.width=button.style.height=size+'px';
   button.style.setProperty('--stick-x',(stick?Math.max(-18,Math.min(18,stick.dx)):0)+'px');
   button.style.setProperty('--stick-y',(stick?Math.max(-18,Math.min(18,stick.dy)):0)+'px');
 }
 const latencyLabel=document.querySelector('#guest-latency');
 if(latencyLabel)latencyLabel.textContent=guestLatency===null?'Отклик · …':'Отклик · '+guestLatency+' мс';
 const remaining=s.startAt-Date.now();
 document.querySelector('#guest-score').textContent=s.result || (remaining>0?'Старт через '+Math.ceil(remaining/1000):
   (objectives[s.mode]?.[0]||'Гонка вооружений')+' · '+(mySlot%2?s.score.slice().reverse():s.score).join(' : '));
 const leaders=document.querySelector('#guest-leaders');
 leaders.hidden=s.mode!=='arms';
 if(!leaders.hidden){
   const rows=Array.isArray(s.standings)?s.standings.slice(0,6):[];
   leaders.replaceChildren(...rows.map(row=>Object.assign(document.createElement('li'),{textContent:String(row).slice(0,64)})));
 }
}
const guestButtons=Object.fromEntries(['move','attack'].map(name=>[name,document.querySelector('#guest-'+name)]));
function shotAt(angle){
 if(!guestActive())return;
 pendingShot=angle;
 flushGuestInput();
}
for(const [name,button] of Object.entries(guestButtons)){
 if(!button)continue;
 button.onpointerdown=e=>{
   if(!guestActive()||guestSticks.has(name))return;
   e.preventDefault();button.setPointerCapture(e.pointerId);
   guestSticks.set(name,{id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0});
 };
 button.onpointermove=e=>{
   const stick=guestSticks.get(name);
   if(stick?.id!==e.pointerId)return;
   stick.dx=e.clientX-stick.x;stick.dy=e.clientY-stick.y;
   flushGuestInput();
 };
 const release=e=>{
   const stick=guestSticks.get(name);
   if(stick?.id!==e.pointerId)return;
   guestSticks.delete(name);
   if(name==='attack'&&e.type==='pointerup'){
     const dx=e.clientX-stick.x,dy=e.clientY-stick.y;
     shotAt(Math.hypot(dx,dy)>6?Math.atan2(dy,dx):localActor()?.facing??-Math.PI/2);
   }
   flushGuestInput();
 };
 for(const event of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(event,release);
}
surface.onpointerdown=e=>{
 if(!guestActive()||e.pointerType!=='mouse'||e.button!==0)return;
 if(guestAimOrigin)shotAt(Math.atan2(e.clientY-guestAimOrigin.y,e.clientX-guestAimOrigin.x));
};
if(typeof window.addEventListener==='function'){
 window.addEventListener('keydown',e=>{
   if(!spectator.open||![bindings.up,bindings.down,bindings.left,bindings.right].includes(e.code))return;
   e.preventDefault();guestKeys.add(e.code);flushGuestInput();
 });
 window.addEventListener('keyup',e=>{if(guestKeys.delete(e.code))flushGuestInput();});
 window.addEventListener('blur',resetGuestInput);
}
document.querySelector('#guest-leave').onclick=()=>{clearReconnectTimers();declined=guest;spectator.close();guest=null;latest=null;stopGuestPaint();document.querySelector('#room-leave').click();};
spectator.oncancel=e=>{e.preventDefault();document.querySelector('#guest-leave').click();};

const guestPinSelect=document.querySelector('#guest-pin');
if(guestPinSelect)guestPinSelect.onchange=()=>{
 const pin=guestPinSelect.value;guestPinSelect.value='';
 if(guestActive()&&allowedPins.includes(pin)){pendingPin=pin;flushGuestInput();}
};
