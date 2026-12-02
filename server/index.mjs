import {createServer} from 'node:http';
import {randomBytes} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {createArena,stepMs} from './arena.mjs';

const rooms=new Map();
const clients=new Map();
const assets=new Map(await Promise.all([
 ['/server/', 'play.html','text/html'],
 ['/server/client.mjs','client.mjs','text/javascript'],
 ['/server/arena.mjs','arena.mjs','text/javascript']
].map(async ([url,file,type])=>[url,{type,body:await readFile(new URL(file,import.meta.url))}])));
const json=(res,status,value)=>res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify(value));
async function body(req){
 let data='';
 for await(const chunk of req){
   data+=chunk;
   if(data.length>512)throw Error('Request too large');
 }
 return JSON.parse(data);
}
const server=createServer(async(req,res)=>{
 try{
   const path=new URL(req.url,'http://localhost').pathname;
   if(req.method==='GET'&&assets.has(path)){
     const {type,body}=assets.get(path);
     return res.writeHead(200,{'Content-Type':type+'; charset=utf-8'}).end(body);
   }
   if(req.method==='POST'&&path==='/pvp/join'){
     const data=await body(req);
     if(clients.size>=120)return json(res,503,{error:'Сервер заполнен'});
     const code=typeof data.code==='string'?data.code.trim().toUpperCase():'';
     let roomCode=code;
     if(!code){do{roomCode=randomBytes(4).toString('hex').toUpperCase();}while(rooms.has(roomCode));}
     if(code&&!rooms.has(code))return json(res,404,{error:'Комната не найдена'});
     const room=rooms.get(roomCode)||{arena:createArena(),players:new Set()};
     const session=randomBytes(24).toString('hex');
     const actor=room.arena.join(randomBytes(8).toString('hex'),String(data.name||'Игрок').slice(0,24),Date.now());
     if(!actor)return json(res,409,{error:'Комната заполнена'});
     rooms.set(roomCode,room);
     const client={room,roomCode,actor,last:Date.now(),lastInput:0,stream:null};
     clients.set(session,client);room.players.add(client);
     return json(res,200,{session,id:actor.id,code:roomCode});
   }
   const session=String(req.headers.authorization||'').slice(7);
   const client=clients.get(session);
   if(!client)return json(res,401,{error:'Сеанс завершён'});
   if(req.method==='POST'&&path==='/pvp/input'){
     const msg=await body(req),time=Date.now();
     if(time-client.lastInput<22)return json(res,429,{error:'Слишком частый ввод'});
     client.lastInput=time;client.last=time;
     return json(res,200,{accepted:client.room.arena.input(client.actor,msg,time)});
   }
   if(req.method==='GET'&&path==='/pvp/state'){
     client.stream?.end();
     res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache','X-Accel-Buffering':'no'});
     res.flushHeaders();client.stream=res;
     res.on('close',()=>{if(client.stream===res)client.stream=null;});
     return;
   }
   json(res,404,{error:'Маршрут не найден'});
 }catch{if(!res.headersSent)json(res,400,{error:'Некорректный запрос'});else res.end();}
});
let frame=0;
setInterval(()=>{
 const now=Date.now();
 for(const [id,client] of clients){
   if(now-client.last<15000)continue;
   client.stream?.end();client.room.arena.remove(client.actor);client.room.players.delete(client);
   clients.delete(id);if(!client.room.players.size)rooms.delete(client.roomCode);
 }
 for(const room of rooms.values()){
   room.arena.update(now);
   if(frame%3!==0)continue;
   const event='data: '+JSON.stringify(room.arena.snapshot(now))+'\n\n';
   for(const player of room.players){
     if(player.stream&&!player.stream.writableNeedDrain)player.stream.write(event);
   }
 }
 frame++;
},stepMs);
server.listen(Number(process.env.PORT)||8080,()=>console.log('TL BS PvP',server.address().port));
