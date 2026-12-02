import {field,move} from './arena.mjs';
const form=document.querySelector('form'), canvas=document.querySelector('canvas'), nav=document.querySelector('nav');
const status=document.querySelector('#status'), g=canvas.getContext('2d');
const keys=new Map(), sent=new Map();
const directions={KeyW:[0,-1],KeyA:[-1,0],KeyS:[0,1],KeyD:[1,0]};
let session,id,code,seq=0,state,local,last=0,latency,acked=0,heading=0,action=null;
function vector(){
 let x=0,y=0;
 for(const [dx,dy] of keys.values()){x+=dx;y+=dy;}
 const n=Math.max(1,Math.hypot(x,y));
 return [x/n,y/n];
}
function render(now){
 const dt=last?Math.min(.035,(now-last)/1000):0;last=now;
 if(state){
   const me=state.actors.find(a=>a.id===id);
   if(me){
     if(!local||local.life!==me.life||!me.hp)local={...me};
     else{
       const [x,y]=vector(),blend=1-Math.exp(-dt*11);
       move(local,x*240*dt+(me.x-local.x)*blend,y*240*dt+(me.y-local.y)*blend);
     }
   }
   g.fillStyle='#306447';g.fillRect(0,0,field.width,field.height);
   g.fillStyle='#b69a70';for(const w of field.walls)g.fillRect(w.x,w.y,w.w,w.h);
   for(const a of state.actors){
     if(!a.hp)continue;
     const pos=a.id===id&&local?local:a;
     g.fillStyle=a.id===id?'#81dfff':'#ff948b';
     g.beginPath();g.arc(pos.x,pos.y,field.radius,0,Math.PI*2);g.fill();
     g.fillStyle='white';g.font='16px system-ui';g.textAlign='center';g.fillText(a.name,pos.x,pos.y-30);
     g.fillStyle='#19232d';g.fillRect(pos.x-23,pos.y-25,46,5);
     g.fillStyle='#a1ef9a';g.fillRect(pos.x-23,pos.y-25,46*a.hp/4500,5);
     const shot=a.shot;
     if(shot&&state.time-shot.time<125){
       g.strokeStyle='#fff0ad';g.lineWidth=3;g.beginPath();g.moveTo(shot.x,shot.y);g.lineTo(shot.toX,shot.toY);g.stroke();
     }
   }
   status.textContent='Комната '+code+' · '+(state.actors.length<2?'Ожидание второго игрока':state.actors.map(a=>a.name+' '+a.kills).join(' : '))+
     ' · Отклик '+(latency===undefined?'…':latency+' мс')+(me?' · Ульта '+me.charge+'% · Гаджеты '+me.gadgets:'');
 }
 requestAnimationFrame(render);
}
async function stream(){
 const response=await fetch('/pvp/state',{headers:{Authorization:'Bearer '+session}});
 if(!response.ok)throw Error('Не удалось подключиться к матчу');
 let buffer='';
 for await(const chunk of response.body.pipeThrough(new TextDecoderStream())){
   buffer+=chunk;
   let boundary;
   while((boundary=buffer.indexOf('\n\n'))!==-1){
     const data=buffer.slice(0,boundary);buffer=buffer.slice(boundary+2);
     state=JSON.parse(data.slice(6));
     const ack=state.actors.find(a=>a.id===id)?.seq;
     if(ack>acked&&sent.has(ack)){
       acked=ack;
       const sample=performance.now()-sent.get(ack);
       latency=Math.round(latency===undefined?sample:latency*.75+sample*.25);
       for(const key of sent.keys())if(key<=ack)sent.delete(key);
     }
   }
 }
 throw Error('Связь с сервером потеряна');
}
form.onsubmit=async e=>{
 e.preventDefault();
 const button=form.querySelector('button');button.disabled=true;
 try{
   const res=await fetch('/pvp/join',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(form)))});
   const data=await res.json();
   if(!res.ok)throw Error(data.error);
   ({session,id,code}=data);form.hidden=true;canvas.hidden=nav.hidden=false;
   requestAnimationFrame(render);
   let busy=false;
   const timer=setInterval(async()=>{
     if(busy)return;
     const [x,y]=vector(),packet={seq:++seq,x,y,angle:heading,seen:state?.time,action};
     action=null;busy=true;sent.set(seq,performance.now());
     if(sent.size>64)sent.delete(sent.keys().next().value);
     try{await fetch('/pvp/input',{method:'POST',headers:{Authorization:'Bearer '+session},body:JSON.stringify(packet)});}catch{}
     finally{busy=false;}
   },50);
   stream().catch(error=>{clearInterval(timer);state=null;status.textContent=error.message+' · Обнови страницу';});
 }catch(error){status.textContent=error.message;button.disabled=false;}
};
window.addEventListener('keydown',e=>{
 if(!session)return;
 if(directions[e.code])keys.set(e.code,directions[e.code]);
 if(!e.repeat&&e.code==='Space')action='super';
 if(!e.repeat&&e.code==='KeyG')action='gadget';
});
window.addEventListener('keyup',e=>keys.delete(e.code));
window.addEventListener('blur',()=>keys.clear());
for(const button of nav.querySelectorAll('[data-move]')){
 button.onpointerdown=e=>{button.setPointerCapture(e.pointerId);keys.set(e.pointerId,button.dataset.move.split(',').map(Number));};
 for(const type of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(type,e=>keys.delete(e.pointerId));
}
canvas.onpointerdown=e=>{
 if(!local)return;
 const r=canvas.getBoundingClientRect(),scale=Math.min(r.width/canvas.width,r.height/canvas.height);
 const x=(e.clientX-r.left-(r.width-canvas.width*scale)/2)/scale;
 const y=(e.clientY-r.top-(r.height-canvas.height*scale)/2)/scale;
 heading=Math.atan2(y-local.y,x-local.x);action='shot';
};
document.querySelector('#super').onclick=()=>{action='super';};
document.querySelector('#gadget').onclick=()=>{action='gadget';};
