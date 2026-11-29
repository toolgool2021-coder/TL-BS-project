const arenaLoadouts={
 Rytma:[['Свести метки','Тяжёлый ритм'],['Отдача','Длинное эхо'],
  ['Передвигает оставленные метки ближе к Ритме.','Следующее возвращение меток наносит больше урона.'],
  ['Возвращённая метка лечит при попадании.','Последний удар ульты замедляет дольше.']],
 Inertia:[['Разгон с места','Аварийный тормоз'],['Лёгкий корпус','Длинный след'],
  ['Добавляет 40 единиц разгона.','Сбрасывает разгон и даёт короткий щит.'],
  ['Быстрее набирает скорость.','Ульта оставляет след дольше.']],
 Kestrel:[['Боковой манёвр','Отложенный залп'],['Лёгкие импульсы','Четвёртая волна'],
  ['Делает рывок на 95 единиц в направлении прицела.','Следующая атака получает третий импульс.'],
  ['Обычные снаряды летят на 18% быстрее.','Ульта выпускает дополнительную волну.']],
 Basalt:[['Каменная броня','Сейсмический толчок'],['Длинная броня','Тяжёлые осколки'],
  ['Даёт щит на полторы секунды.','Создаёт ударную волну вблизи.'],
  ['Щит ульты действует на секунду дольше.','Обычная атака сильнее замедляет вблизи.']],
 Lumen:[['Фонарь поддержки','Луч восстановления'],['Дальнее сияние','Подзарядка'],
  ['Сразу лечит себя и союзников рядом на 660.','Следующее попадание лечит Люмена дополнительно на 350.'],
  ['Маяк ульты охватывает больший радиус.','Попадание лечит на 320 вместо 220.']],
 Vortex:[['Обратный поток','Тяжёлое поле'],['Широкая воронка','Сжатие'],
  ['Отталкивает ближайших противников.','Следующий выстрел замедляет задетых врагов.'],
  ['Ульта охватывает более широкую область.','Воронка притягивает цели сильнее.']],
 Ember:[['Запас искр','Огненная завеса'],['Долгое пламя','Вторичное горение'],
  ['Следующая атака оставляет горящий след при попадании.','Ставит небольшую горящую зону рядом с собой.'],
  ['Ульта горит на секунду дольше.','Обычный снаряд сильнее обжигает соседнюю цель.']],
 Meridian:[['Быстрая фокусировка','Резерв мощности'],['Широкий разлом','Быстрый импульс'],
  ['Восстанавливает один заряд атаки.','Следующий луч наносит дополнительно 360 урона.'],
  ['Ульта поражает более широкую область.','Ульта срабатывает на 10 кадров раньше.']],
 Meeple:[['Стены на поле','Задержка хода'],['Сквозной удар','Ускоренный ход'],
  ['Заряжает следующую атаку. Бросок через укрытие создаёт квадрат стен на три секунды.','На короткое время оглушает ближайших врагов. При низком здоровье эффект дольше.'],
  ['Выстрелы, прошедшие сквозь стену в поле, наносят на 25% больше урона.','В поле ульты союзники перезаряжаются на 20% быстрее.']],
 Sam:[['Разминка','Поднять перчатки'],['Обратный удар','Тяжёлая рукавица'],
  ['Ускоряет Сэма на две секунды.','Возвращает рукавицу раньше и восстанавливает 500 здоровья.'],
  ['Возвращающаяся рукавица наносит больше урона.','Попадания рукавицей замедляют цель.']],
 Pearl:[['Теплозащита','Залп из печи'],['Горячий разлёт','Тепловая волна'],
  ['Даёт щит на полторы секунды.','Следующая атака выпускает семь снарядов.'],
  ['Вторая волна ульты имеет больший радиус.','Волны ульты наносят больше урона.']],
 Byron:[['Карманное лекарство','Двойная доза'],['Медицина в пути','Большая колба'],
  ['Лечит Байрона и союзников рядом на 560.','Следующий выстрел сильнее лечит союзника или ранит врага.'],
  ['Обычные выстрелы лечат союзников на 950.','Ульта лечит и ранит в большем радиусе.']]
};

function arenaPassive(fighter,choice){
 return current===fighter&&p.passiveChoice===String(choice);
}

function meepleWallCenter(point){
 const edge=72;
 return {
    x:Math.max(edge,Math.min(tlbsWorld.width-edge,point.x)),
    y:Math.max(edge,Math.min(tlbsWorld.height-edge,point.y))
 };
}
function meepleWallPlan(point){
 const {x,y}=meepleWallCenter(point);
 return [
    {x:x-72,y:y-72,w:144,h:18},
    {x:x-72,y:y+54,w:144,h:18},
    {x:x-72,y:y-54,w:18,h:108},
    {x:x+54,y:y-54,w:18,h:108}
 ].map(wall=>({...wall,temporary:180}));
}
function temporaryMeepleWalls(point){
 const walls=arena?.walls||tlbsMapWalls;
 const actors=arena?.actors||[p,...combatTargets()];
 const valid=meepleWallPlan(point).filter(w=>w.x>=0&&w.y>=0&&w.x+w.w<=tlbsWorld.width&&w.y+w.h<=tlbsWorld.height
   &&!walls.some(a=>w.x<a.x+a.w&&w.x+w.w>a.x&&w.y<a.y+a.h&&w.y+w.h>a.y)
   &&!actors.some(a=>!a.out&&a.x>w.x-20&&a.x<w.x+w.w+20&&a.y>w.y-20&&a.y<w.y+w.h+20)
   &&(!arena?.ball||!(arena.ball.x>w.x-8&&arena.ball.x<w.x+w.w+8&&arena.ball.y>w.y-8&&arena.ball.y<w.y+w.h+8)));
 walls.push(...valid);
 return valid.length>0;
}

function tickTemporaryWalls(clear=false){
 const walls=arena?.walls||tlbsMapWalls;
 for(let i=walls.length-1;i>=0;i--)if(walls[i].temporary&&(clear||--walls[i].temporary===0))walls.splice(i,1);
}

function arenaGadget(second,angle){
 const armed=()=>{if(p.arenaGadgetArmed)return false;p.arenaGadgetArmed=true;return true;};
 const heal=amount=>{
    const allies=playerAllies().filter(a=>dist(p,a)<=130&&a.hp<a.maxHp);
    for(const a of allies)a.hp=Math.min(a.maxHp,a.hp+amount);
    return allies.length>0;
 };
 const shield=()=>{p.shield=Math.max(p.shield,90);return true;};
 switch(current){
    case 'Rytma':
      if(second)return armed();
      if(!p.rytmaMarks.length)return false;
      p.rytmaMarks=p.rytmaMarks.map(mark=>({x:(mark.x+p.x)/2,y:(mark.y+p.y)/2}));
      return true;
    case 'Inertia':
      if(second){p.inertiaMeter=0;return shield();}
      if(p.inertiaMeter>=100)return false;
      p.inertiaMeter=Math.min(100,p.inertiaMeter+40);return true;
    case 'Kestrel':
      if(second)return armed();
      for(let i=0;i<19;i++)moveOnPitch(p,Math.cos(angle)*5,Math.sin(angle)*5);
      p.x=Math.max(22,Math.min(tlbsWorld.width-22,p.x));p.y=Math.max(22,Math.min(tlbsWorld.height-22,p.y));
      return true;
    case 'Basalt':
      if(!second)return shield();
      zones.push({x:p.x,y:p.y,type:'originalPulse',r:100,life:8,damage:750,slow:60});
      return true;
    case 'Lumen': return second?armed():heal(660);
    case 'Vortex':
      if(second)return armed();
      for(const t of combatTargets()){
         if(t.safe||t.spawnShield||t.altitude||dist(p,t)>125||!visibleTo(p,t))continue;
         const a=angleTo(t);for(let i=0;i<6;i++)moveOnPitch(t,Math.cos(a)*8,Math.sin(a)*8);
         t.x=Math.max(22,Math.min(tlbsWorld.width-22,t.x));t.y=Math.max(22,Math.min(tlbsWorld.height-22,t.y));
      }
      return true;
    case 'Ember':
      if(!second)return armed();
      zones.push({...destination(angle,70),type:'fire',r:70,life:90,damage:290,isUlt:true});
      return true;
    case 'Meridian':
      if(second)return armed();
      if(ammo>=BRAWLERS.Meridian.maxAmmo)return false;
      ammo=Math.min(BRAWLERS.Meridian.maxAmmo,ammo+1);return true;
    case 'Meeple':
      if(second){
         const targets=combatTargets().filter(t=>!t.safe&&!t.spawnShield&&!t.altitude&&dist(t,p)<=110&&visibleTo(p,t));
         if(!targets.length)return false;
         const stun=Math.round(24+40*(1-p.hp/p.maxHp));
         for(const t of targets)t.stun=Math.max(t.stun||0,stun);
         return true;
      }
      if(p.meepleWallArmed)return false;
      p.meepleWallArmed=true;
      return true;
    case 'Sam':
      if(second){
         if(!p.samGloves)return false;
         summonSamRecall();
         p.hp=Math.min(p.maxHp,p.hp+500);
      }else{p.speedMult=Math.max(1.35,p.speedMult);p.boostTimer=Math.max(120,p.boostTimer);}
      return true;
    case 'Pearl':return second?armed():shield();
    case 'Byron':return second?armed():heal(560);
 }
 return false;
}

function steerMeepleShot(shot){
 const remaining=shot.meepleBudget;
 if(remaining<=0)return;
 const heading=Math.atan2(shot.vy,shot.vx);
 const difference=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
 let best=null,bestDistance=205;
 for(const target of combatTargets()){
    if(target.safe||target.spawnShield||target.altitude)continue;
    const distance=dist(shot,target);
    if(distance>=bestDistance)continue;
    const angle=Math.atan2(target.y-shot.y,target.x-shot.x);
    if(Math.abs(difference(angle,shot.angle))>shot.meepleCone||!visibleTo(shot,target))continue;
    best=angle;bestDistance=distance;
 }
 if(best===null)return;
 const maxTurn=Math.min(remaining,.055);
 const turn=Math.max(-maxTurn,Math.min(maxTurn,difference(best,heading)));
 const speed=Math.hypot(shot.vx,shot.vy);
 shot.meepleBudget-=Math.abs(turn);
 if(Math.abs(turn)>.002)shot.meepleGlow=8;
 shot.vx=Math.cos(heading+turn)*speed;
 shot.vy=Math.sin(heading+turn)*speed;
}


function meepleRuleAt(point){
 return zones.find(zone=>zone.type==='meepleRule'&&dist(zone,point)<=zone.r);
}

function tickInertia(){
 if(current!=='Inertia'||p.out)return;
 p.inertiaClock++;
 const moving=Math.hypot(p.botVx||0,p.botVy||0)>2;
 if(moving){
    const heading=Math.atan2(p.botVy,p.botVx);
    const previous=p.inertiaHeading;
    const turn=previous==null?0:Math.abs(Math.atan2(Math.sin(heading-previous),Math.cos(heading-previous)));
    p.inertiaHeading=heading;
    p.inertiaMeter=turn>Math.PI/3?0:Math.min(100,p.inertiaMeter+(.65+1.48*p.inertiaMeter/100)*(arenaPassive('Inertia',0)?1.28:1));
 }else{
    p.inertiaMeter=Math.max(0,p.inertiaMeter-7);
    if(!p.inertiaMeter)p.inertiaHeading=null;
 }
 if(p.inertiaSuper>0){
    if(moving&&p.inertiaSuper%12===0){
       zones.push({x:p.x,y:p.y,type:'fire',r:34,life:30,damage:125,isUlt:true});
    }
    p.inertiaSuper--;
 }
 if(!moving||p.inertiaMeter<35)return;
 for(const t of combatTargets()){
    if(t.safe||t.spawnShield||t.altitude||dist(t,p)>43||!visibleTo(p,t))continue;
    if(p.inertiaClock-(p.inertiaHits.get(t)??-100)<34)continue;
    p.inertiaHits.set(t,p.inertiaClock);
    emitSkinFx('impact',p,p.inertiaHeading,t);
    hitEnemy(Math.round(200+p.inertiaMeter*5),!p.inertiaSuper,t);
 }
}

function summonSamRecall(){
 const origin=p.samGloves;
 if(!origin)return;
 spawnBullet(Math.atan2(p.y-origin.y,p.x-origin.x),17,100,true,9,'samRecall',origin);
 Object.assign(bullets.at(-1),{damage:arenaPassive('Sam',0)?1700:1350,samSlow:arenaPassive('Sam',1)});
 p.samGloves=null;
 ultCharge=0;
}

function restoreSamGloves(){
 p.samDisarmed=false;
 p.samGloves=null;
 ultCharge=100;
}

const byronPoison=new Map();
function tickByronPoison(){
 for(const [target,doses] of byronPoison){
    if(target.out){byronPoison.delete(target);continue;}
    for(const dose of doses){
        dose.left--;
        if(--dose.next===0){
            dose.next=30;
            const health=target.hp;
            hitEnemy(dose.damage,false,target);
            if(target.out||target.hp>health)break;
        }
    }
    if(byronPoison.has(target)){
        const active=doses.filter(dose=>dose.left>0);
        if(active.length)byronPoison.set(target,active);else byronPoison.delete(target);
    }
 }
}
