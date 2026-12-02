import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';

const read = file => readFileSync(new URL('../js/' + file, import.meta.url), 'utf8')
  .replace(/^import .*;$/gm, '').replace(/^export /gm, '');
const scope = {assert, window:{}, performance:{now:()=>0}};
await runInNewContext(read('online.js') + `
(async()=>{
  let time=0;
  const writes=[];
  performance.now=()=>time;
  session={last:0,x:0,y:0,member:{},sdk:{update:async(_,data)=>writes.push(data),serverTimestamp:()=>time}};
  time=110;publishPosition(.2,.3);
  time=230;publishPosition(.2,.3);
  time=250;publishPosition(.4,.5);
  time=260;publishPosition(.6,.7);
  time=3400;publishPosition(.4,.5);
  assert.equal(writes.length,3);
  assert.equal(writes[1].x,.4);
  assert.equal(writes[2].updatedAt,3400);
})();
`,scope);

const deadlines=new Map();let joinTimer=0;
await runInNewContext(read('online.js') + `
(async()=>{
 const listeners={};
 const writes=[];
 let registrations=0;
 const sdk={
  ref:(_,path)=>path,child:(path,id)=>path+'/'+id,
  onDisconnect:()=>({remove:async()=>{registrations++;},cancel:async()=>{}}),
  onValue:(ref,cb)=>{listeners[ref]=cb;return ()=>{delete listeners[ref];};},
  set:async(_,data)=>writes.push(['set',data]),
  update:async(_,data)=>writes.push(['update',data]),
  remove:async()=>{},serverTimestamp:()=>123
 };
 globalThis.connect=async()=>({sdk,uid:'player',db:{}});
 const states=[];
 const joining=joinRoom('ABC123','Player',()=>{},state=>states.push(state));
 for(let i=0;i<8;i++)await Promise.resolve();
 const connection=connected=>listeners['.info/connected']({val:()=>connected});
 connection(true);
 await joining;
 await setReady(true);
 await writeMatchField('matchState',{frame:3});
 await writeMatchField('matchInput',{seq:6});
 connection(false);
 const before=writes.length;
 await writeMatchField('matchInput',{seq:7});
 await writeMatchField('matchState',{frame:4});
 assert.equal(writes.length,before);
 connection(true);
 for(let i=0;i<12;i++)await Promise.resolve();
 const restored=writes.at(-1)[1];
 assert.equal(restored.ready,true);
 assert.equal(JSON.parse(restored.matchState).frame,4);
 assert.equal(restored.matchInput,undefined);
 assert.equal(registrations,2);
 assert.deepEqual(states,[true,false,true]);
 await leaveRoom();
 assert.equal(Object.keys(listeners).length,0);
 const stalled=joinRoom('ABC123','Player',()=>{});
 const rejection=assert.rejects(stalled,/Сервер комнаты не ответил/);
 for(let i=0;i<8;i++)await Promise.resolve();
 assert.equal(deadlines.size,1);
 for(const run of deadlines.values())run();
 await rejection;
 assert.equal(deadlines.size,0);
 assert.equal(Object.keys(listeners).length,0);
})();
`,{assert,performance:{now:()=>0},deadlines,setTimeout:fn=>{deadlines.set(++joinTimer,fn);return joinTimer;},clearTimeout:id=>deadlines.delete(id)});

const modal={open:false,showModal(){this.open=true;},close(){this.open=false;}};
const elements={'#guest-game':modal,'#guest-canvas':{},'#room-dialog':{...modal},'#guest-leave':{}};
const timers=new Map();let timerId=0;
const context={
  setTimeout:callback=>{timers.set(++timerId,callback);return timerId;},clearTimeout:id=>timers.delete(id),timers,
  assert, document:{querySelector:id=>elements[id]},
  window:{}, performance:{now:()=>100},
  requestAnimationFrame:()=>1,cancelAnimationFrame:()=>{},
  skinFxDuration:{attack:16}, BRAWLERS:{Shelly:{speed:4}}, tlbsWorld:{width:2400,height:1800},
  arena:{age:100}, bullets:[], moveOnPitch(a,x,y){a.x+=x;a.y+=y;}, kickBall:()=>false,
  spawnBullet(){context.bullets.push({});}, writeMatchField:async()=>{}
};
runInNewContext(read('room-match.js') + `
const snapshot=frame=>JSON.stringify({id:'m',opponent:'guest',mode:'ball',aspect:1.33,frame,
 actors:Array.from({length:6},()=>({x:.5,y:.5,fighter:'Shelly'})),shots:[],walls:[],score:[0,0],ball:{x:0,y:0}});
updateSharedGame({host:{matchState:snapshot(2)}},'guest');
updateSharedGame({host:{matchState:snapshot(1)}},'guest');
assert.equal(latest.frame,2);
updateSharedGame({host:{matchState:snapshot(3)}},'guest');
assert.equal(previous.frame,2);
assert.equal(latest.frame,3);
const cosmetic={x:.5,y:.5,fighter:'Shelly',skin:2,angle:0,kind:'attack',age:2};
assert.equal(validFrame({...JSON.parse(snapshot(4)),skinFx:[cosmetic]}),true);
assert.equal(validFrame({...JSON.parse(snapshot(4)),skinFx:[{...cosmetic,kind:'unknown'}]}),false);
assert.equal(validFrame({...JSON.parse(snapshot(4)),skinFx:[{...cosmetic,age:16}]}),false);
assert.equal(validFrame({...JSON.parse(snapshot(4)),skinFx:Array(25).fill(cosmetic)}),false);
updateSharedGame({},'guest');
assert.equal(latest.frame,3);
updateSharedGame({host:{matchState:snapshot(4)}},'guest');
assert.equal(latest.frame,4);
assert.equal(timers.size,0);
updateSharedGame({},'guest');
for(const [id,callback] of timers){timers.delete(id);callback();}
assert.equal(latest,null);
host={id:'m',opponent:'guest'};
const bot={fighter:'Shelly',x:0,y:0};
const packet=(seq,angle)=>({guest:{matchInput:JSON.stringify({id:'m',x:.5,y:.5,seq,angle})}});
updateSharedGame(packet(1,.5),'host');
updateSharedGame(packet(1,null),'host');
window.stepRoomBot(bot);
assert.equal(bullets.length,3);
arena.age+=40;
updateSharedGame(packet(1,.5),'host');
window.stepRoomBot(bot);
assert.equal(bullets.length,3);
updateSharedGame(packet(2,.7),'host');
window.stepRoomBot(bot);
assert.equal(bullets.length,6);
host={id:'m',mode:'arms',ids:['host','guest','late'],startAt:Date.now()+3000};
const pvpFrame={...JSON.parse(snapshot(5)),mode:'arms',ids:host.ids,actors:JSON.parse(snapshot(5)).actors.slice(0,3)};
assert.equal(validFrame(pvpFrame),true);
assert.equal(validFrame({...pvpFrame,actors:pvpFrame.actors.slice(0,2)}),false);
assert.ok(window.roomCountdown()>0);
assert.equal(window.humanRoomSize(),3);
assert.equal(readLoadout({matchInput:JSON.stringify({loadout:{fighter:'Shelly',skin:2}})}).skin,2);
assert.equal(readLoadout({matchInput:JSON.stringify({loadout:{fighter:'Shelly',skin:4}})}),null);
probe=6;probeAt=70;
updateSharedGame({guest:{matchInput:JSON.stringify({id:'m',x:.2,y:.2,seq:0,stamp:3,probe:6,pin:'💎'})}},'host');
assert.equal(window.roomLatency(),30);
assert.equal(window.roomActorPin(1).type,'💎');

bot.slot=1;
const late={fighter:'Shelly',x:0,y:0,slot:2};
const inputs={guest:{matchInput:JSON.stringify({id:'m',x:.2,y:.2,seq:1,angle:.5})},
 late:{matchInput:JSON.stringify({id:'m',x:.7,y:.7,seq:1,angle:1})}};
updateSharedGame(inputs,'host');
arena.age+=40;
window.stepRoomBot(bot);
window.stepRoomBot(late);
assert.equal(bullets.length,12);
window.stepRoomBot(late);
assert.equal(bullets.length,12);
const beforeMove=late.x;
commands.set('late',{id:'m',x:0,y:0,dx:4,dy:0,received:100,seq:1,angle:null});
window.stepRoomBot(late);
assert.equal(late.x,beforeMove+4);
commands.get('late').received=-500;
window.stepRoomBot(late);
assert.equal(late.x,beforeMove+4);
latest={...pvpFrame,startAt:0};guest='m';guestUid='late';spectator.open=true;
guestSticks.set('move',{dx:30,dy:0});
const local={x:.5,y:.5,fighter:'Shelly'};
const world={aspect:1,worldWidth:1200,walls:[]};
predictGuest(local,world,0);
assert.ok(predictGuest(local,world,1/60).x>.5,'Local movement must render before the next snapshot');

`,context);
console.log('PASS: position throttling, snapshot ordering, and guest shot deduplication and room reconnection with mocked transport');
