export const field={width:1000,height:600,radius:18,walls:[{x:450,y:120,w:100,h:115},{x:450,y:365,w:100,h:115}]};
export const stepMs=1000/60;
const rewindLimit=150;
const maxHp=4500;
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));

function circleEntry(x,y,dx,dy,target){
 const a=target.x-x,b=target.y-y;
 const along=a*dx+b*dy;
 const square=field.radius**2-(a*a+b*b-along*along);
 if(square<0||along+Math.sqrt(square)<0)return Infinity;
 return Math.max(0,along-Math.sqrt(square));
}
function wallEntry(x,y,dx,dy,wall){
 let lo=0,hi=Infinity;
 for(const [pos,dir,min,max] of [[x,dx,wall.x,wall.x+wall.w],[y,dy,wall.y,wall.y+wall.h]]){
   if(Math.abs(dir)<1e-9){if(pos<min||pos>max)return Infinity;continue;}
   const a=(min-pos)/dir,b=(max-pos)/dir;
   lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b));
 }
 return lo<=hi?lo:Infinity;
}
export function move(actor,x,y){
 const {width,height,radius,walls}=field;
 const blocked=(x,y)=>walls.some(w=>x>w.x-radius&&x<w.x+w.w+radius&&y>w.y-radius&&y<w.y+w.h+radius);
 const nx=clamp(actor.x+x,radius,width-radius),ny=clamp(actor.y+y,radius,height-radius);
 if(!blocked(nx,actor.y))actor.x=nx;
 if(!blocked(actor.x,ny))actor.y=ny;
}

export function createArena(){
 const actors=[];
 let tick=0;
 const history=[];
 function spawn(actor,time){
   Object.assign(actor,{x:actor.slot%2?865:135,y:300,hp:maxHp,charge:0,shield:time+650,respawn:0,life:actor.life+1});
 }
 function join(id,name,time){
   const slot=actors.findIndex(a=>!a);
   if(slot<0&&actors.length>=2)return null;
   const actor={id,name,slot:slot<0?actors.length:slot,seq:0,kills:0,input:null,life:0,nextFire:0,gadgets:3,gadgetAt:0};
   spawn(actor,time);actors[actor.slot]=actor;return actor;
 }
 function input(actor,msg,time){
   if(!Number.isSafeInteger(msg.seq)||msg.seq<=actor.seq||![msg.x,msg.y].every(Number.isFinite))return false;
   const length=Math.max(1,Math.hypot(msg.x,msg.y));
   actor.seq=msg.seq;
   actor.input={x:msg.x/length,y:msg.y/length,time};
   if(actors.filter(Boolean).length<2||!actor.hp)return true;
   if(msg.action==='gadget'&&actor.gadgets>0&&time>=actor.gadgetAt){
     actor.gadgets--;actor.gadgetAt=time+4500;actor.shield=Math.max(actor.shield,time+1200);
   }
   if(!['shot','super'].includes(msg.action)||!Number.isFinite(msg.angle)||time<actor.nextFire)return true;
   const superShot=msg.action==='super';
   if(superShot&&actor.charge<100)return true;
   if(superShot)actor.charge=0;
   actor.nextFire=time+420;
   const range=superShot?600:440,dx=Math.cos(msg.angle),dy=Math.sin(msg.angle);
   const observed=Number.isFinite(msg.seen)?clamp(msg.seen,time-rewindLimit,time):time;
   const past=history.findLast(frame=>frame.time<=observed);
   let nearest=Math.min(range,...field.walls.map(w=>wallEntry(actor.x,actor.y,dx,dy,w)));
   let victim;
   for(const target of actors){
     if(!target||target===actor||!target.hp||target.shield>time)continue;
     const snapshot=past?.actors[target.slot];
     if(past&&(!snapshot?.hp||snapshot.life!==target.life||snapshot.id!==target.id))continue;
     const entry=circleEntry(actor.x,actor.y,dx,dy,snapshot||target);
     if(entry<nearest){nearest=entry;victim=target;}
   }
   actor.shot={x:actor.x,y:actor.y,toX:actor.x+dx*nearest,toY:actor.y+dy*nearest,time};
   if(victim){
     victim.hp=Math.max(0,victim.hp-(superShot?1800:900));
     if(!superShot)actor.charge=Math.min(100,actor.charge+25);
     if(!victim.hp){victim.respawn=time+1800;actor.kills++;}
   }
   return true;
 }
 function update(time){
   tick++;
   for(const a of actors){
     if(!a)continue;
     if(!a.hp&&a.respawn<=time)spawn(a,time);
     if(a.hp&&a.input&&time-a.input.time<300)move(a,a.input.x*4,a.input.y*4);
   }
   history.push({time,actors:actors.map(a=>a&&({id:a.id,life:a.life,x:a.x,y:a.y,hp:a.hp}))});
   while(history.length&&history[0].time<time-rewindLimit-stepMs)history.shift();
 }
 return {join,input,update,remove:a=>{actors[a.slot]=null;},snapshot:time=>({
   tick,time,actors:actors.filter(Boolean).map(({id,name,x,y,hp,charge,gadgets,gadgetAt,shield,seq,kills,shot,life})=>
     ({id,name,x,y,hp,charge,gadgets,gadgetAt,shield,seq,kills,shot,life}))
 })};
}
