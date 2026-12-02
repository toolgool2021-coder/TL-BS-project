(() => {
  const report = document.createElement('pre');
  report.id = 'arena-report';
  document.body.append(report);
  try {
    function check(value, message) {
      if (!value) throw Error(message);
    }
    const errors = [];
    console.error = (...args) => errors.push(args.join(' '));
    for (const sound of Object.values(sounds)) sound.play = () => {};
    const timers = new Map();
    let now = 0, serial = 0;
    window.setTimeout = (action, delay) => {
      timers.set(++serial, {action, at: now + delay});
      return serial;
    };
    window.clearTimeout = id => timers.delete(id);
    let raf = null;
    window.requestAnimationFrame = callback => { raf = callback; return 1; };
    window.cancelAnimationFrame = () => { raf = null; };
    const modeSelect = document.querySelector('#mode');
    function begin(fighter, mode = 'training') {
      current = fighter;
      modeSelect.value = mode;
      syncLobby();
      initGame();
      p.x = p.y = 500;
      enemy.x = 645;
      enemy.y = 500;
      tlbsMapWalls.length = 0;
      touchControls = true;
      tlbsFollowCamera(true);
    }
    function frames(count) {
      for (let i = 0; i < count; i++) {
        now += 17;
        for (const [id, timer] of timers) if (timer.at <= now) {
          timers.delete(id);
          timer.action();
        }
        check(raf, 'Animation loop stopped');
        raf(now);
        check(!errors.length, errors.join('\n'));
        check(ctx.getTransform().isIdentity, 'Frame leaked its transform');
        check(Number.isFinite(p.x + p.y), 'Invalid player coordinates');
      }
    }
    for (const fighter of Object.keys(BRAWLERS)) {
      begin(fighter);
      Object.assign(joyR, {active:true,x:40,y:60,cx:82,cy:60});
      frames(2);
      const before = ammo;
      attack(0, false, 42);
      check(fighter==='Inertia'?ammo===before:ammo<before,fighter+' attack ammo behavior failed');
      joyR.active = false;
      frames(65);

      begin(fighter);
      ultCharge = 100;
      Object.assign(joyU, {active:true,x:40,y:60,cx:82,cy:60});
      pressedKeys.add(bindings.super);
      frames(2);
      check(isUltReady, fighter + ' did not become ready');
      attack(0, true, 42);
      check(ultCharge === 0 && superFx?.fighter === fighter, fighter + ' super did not activate');
      joyU.active = false;
      frames(95);
      if (fighter === 'Bonnie') {
        check(p.bonnieOnFoot && !p.isFlying && p.altitude === 0, 'Bonnie did not land in her second form');
        ultCharge = 100;
        updateUI();
        attack(0, true);
        check(!p.bonnieOnFoot, 'Bonnie did not return to her cannon');
      }
    }

    begin('Bo');
    enemy.x = 700;
    // Destructible cover sits near the mine, off the path of the throw.
    tlbsMapWalls.push({x:730,y:520,w:20,h:20});
    const boHealth = enemy.hp;
    useUltimate(0);
    frames(100);
    check(enemy.hp < boHealth && !tlbsMapWalls.length, 'Bo mines failed to hit and break cover');

    begin('Griff');
    const griffHealth = enemy.hp;
    useUltimate(0);
    frames(84);
    check(enemy.hp <= griffHealth - 1320, 'Griff notes failed to hit on both legs');
    check(!bullets.some(b => b.special === 'griffNote') && ultCharge === 0, 'Griff notes leaked or charged his super');
    const landingX = p.x + 180;
    tlbsUseGadget(0);
    frames(26);
    check(zones.some(z => z.type === 'griffPiggy' && z.x === landingX), 'Griff gadget missed its landing point');
    const preBlast = enemy.hp;
    frames(125);
    check(enemy.hp === preBlast - 1000, 'Griff gadget did not detonate once');

    begin('Crow');
    const untouched = trainingTargets[0];
    Object.assign(untouched,{x:enemy.x,y:enemy.y+100});
    attack(0,false);
    frames(13);
    check(tlbsCrowPoison.has(enemy) && !tlbsCrowPoison.has(untouched), 'Poison did not track the hit target');
    p.gadgetChoice = '1';
    tlbsUseGadget();
    check(enemy.slow === 210 && !untouched.slow, 'Crow slowed an unpoisoned target');
    check(p.gadgetUses === 2 && p.gadgetCooldown === 300, 'Gadget counters did not update');
    frames(210);
    check(!enemy.slow && !tlbsCrowPoison.has(enemy), 'Crow effects did not expire');

    for (let variant = 0; variant < 5; variant++) {
      begin('Chester');
      p.jackpot = variant;
      const health = p.hp -= 2400;
      const foeHealth = enemy.hp;
      if (variant === 3) enemy.x = p.x + 70;
      useUltimate(0);
      frames(100);
      check(variant === 4 ? p.hp > health : enemy.hp < foeHealth, 'Chester super failed: ' + variant);
    }

    for(const fighter of ['Dynamike','Chester','Griff','Crow']) {
      for(const choice of ['0','1']) {
        begin(fighter);
        p.gadgetChoice=choice;
        p.jackpot=0;
        ultCharge=100;
        tlbsUseGadget(0);
        check(p.gadgetUses===2 && p.gadgetCooldown===300, fighter + ' gadget did not activate: ' + choice);
        tlbsUseGadget(0);
        check(p.gadgetUses===2, fighter + ' gadget activated during cooldown');
      }
    }

    begin('Piper');
    const piperHealth=enemy.hp;
    tlbsUseGadget();
    check(enemy.hp===piperHealth-420 && enemy.x>645 && enemy.slow>0, 'Piper repellent failed');
    begin('Piper');
    p.gadgetChoice='1';
    p.passiveChoice='1';
    tlbsUseGadget();
    enemy.y=550;
    attack(0,false);
    check(bullets.at(-1).guide && !p.piperGuide, 'Piper guidance was not spent on the shot');
    const ammoAfterShot=ammo;
    frames(14);
    check(enemy.hp<enemy.maxHp && ammo>ammoAfterShot+.4, 'Piper guided hit did not restore ammo');

    begin('Frank');
    p.stun=90;
    tlbsUseGadget();
    check(!p.stun && p.frankGuard===120, 'Frank guard did not clear the stun');
    begin('Frank');
    p.gadgetChoice='1';
    tlbsUseGadget();
    const frankHealth=enemy.hp;
    attack(0,false);
    frames(18);
    check(enemy.x<645 && enemy.hp===frankHealth-1485 && !p.frankPull, 'Frank hammer did not pull and hit once');

    begin('Chester');
    p.passiveChoice='0';
    p.bells=3;
    attack(0,false);
    check(bullets.length===4 && bullets.every(b=>b.damage===520), 'Chester fourth burst missed its damage bonus');

    begin('Crow');
    p.passiveChoice='0';
    tlbsCrowPoison.set(enemy,{left:180,next:30});
    check(crowIncomingDamage(enemy,800)===640 && crowIncomingDamage(trainingTargets[0],800)===800, 'Crow reduced damage from an unpoisoned opponent');
    p.passiveChoice='1';
    enemy.hp=10000;
    hitEnemy(400,false,enemy);
    check(enemy.hp===9500, 'Crow low health bonus did not apply');

    begin('Bea');
    attack(0,false);
    frames(14);
    check(p.beeCharge, 'Bea failed to charge after a hit');
    ammo=1;
    attack(Math.PI,false);
    check(bullets.at(-1).charged && !p.beeCharge, 'Bea did not spend her charge when firing');
    frames(42);
    check(!p.beeCharge, 'Bea regained her charge after missing');

    begin('Fang');
    check(combatShape(true).range===355,'Fang aim did not show his extended range');
    enemy.x=p.x+355;
    trainingTargets=Array.from({length:4},(_,i)=>({x:enemy.x+105*(i+1),y:500,hp:30000,maxHp:30000}));
    useUltimate(0);
    frames(100);
    const fangTargets=[enemy,...trainingTargets];
    check(fangTargets.slice(0,4).every(t=>t.hp===28400) && fangTargets[4].hp===30000,
      'Fang did not hit exactly four different opponents once');

    const difficultySelect=document.querySelector('#bot-difficulty');
    difficultySelect.value='easy';
    begin('Colt','skirmish');
    enemy.x=600;
    spawnBullet(0,12,40,false);
    check(!botDodge(enemy,3), 'Easy bot dodged a shot');
    difficultySelect.value='hard';
    begin('Colt','skirmish');
    enemy.x=600;
    spawnBullet(0,12,40,false);
    const beforeDodge=enemy.y;
    check(botDodge(enemy,3) && enemy.y!==beforeDodge, 'Hard bot did not sidestep an incoming shot');
    bullets.length=0;
    enemy.fighter='Brock';
    botFire(enemy,p,'hostile');
    check(bullets[0].blast===55 && bullets[0].owner===enemy, 'Brock bot did not launch its rocket');
    const rocket=bullets[0];
    Object.assign(rocket,{x:p.x,y:p.y});
    const beforeRocket=p.hp;
    botRocketImpact(rocket);
    check(p.hp===beforeRocket-820, 'Bot rocket did not apply its blast damage');
    bullets.length=0;
    const mover={x:500,y:500};
    tlbsMapWalls.push({x:530,y:450,w:50,h:115});
    for(let i=0;i<120;i++)tlbsBotMove(mover,{x:650,y:500},3);
    check(mover.x>625&&!insideCover(mover.x,mover.y,16), 'Bot failed to route around cover at '+mover.x+','+mover.y);
    difficultySelect.value='normal';

    begin('Colt','skirmish');
    enemy.fighter='Shelly';
    for(let i=0;i<12;i++)botDealDamage({owner:enemy,botLife:enemy.botLife,damage:260},p,800);
    check(enemy.botCharge===100,'Bot did not earn its super through hits');
    check(botTryAbility(enemy,p,'hostile',0),'Bot did not use its charged super');
    check(bullets.length===5 && bullets.every(b=>b.isUlt),'Shelly bot super did not fire its spread');
    botDealDamage(bullets[0],p,800);
    check(enemy.botCharge===0&&p.slow===90,'Super recharged itself or failed to slow');
    enemy.hp=Math.floor(enemy.maxHp*.35);
    botTryAbility(enemy,p,'hostile',1);
    check(enemy.botShield===100&&enemy.botGadgetUses===1,'Bot did not use its defensive gadget');
    botTryAbility(enemy,p,'hostile',1);
    check(enemy.botGadgetUses===1,'Bot ignored gadget cooldown');
    const previousLife=enemy.botLife;
    hitEnemy(enemy.hp*3,false,enemy);
    check(enemy.botLife!==previousLife&&enemy.botCharge===0&&enemy.botShield===0&&enemy.botGadgetUses===1,
      'Bot respawn leaked an effect or refilled gadget charges');
    botDealDamage({owner:enemy,botLife:previousLife,damage:260},p,800);
    check(enemy.botCharge===0,'A projectile from a previous life charged the bot');
    begin('Colt','zone');
    const protectedBot=arena.actors[1];
    protectedBot.spawnShield=20;
    botDealDamage({owner:arena.actors[2],damage:560},protectedBot,550);
    check(protectedBot.hp===protectedBot.maxHp&&arena.actors[2].botCharge===0,'Blocked hit charged a bot');

    begin('Bea');
    enemy.x=p.x+80;
    tlbsUseGadget();
    frames(4);
    check(enemy.slow>0&&p.gadgetUses===2,'Bea field did not slow its target');
    begin('Bea');
    p.gadgetChoice='1';
    p.passiveChoice='0';
    tlbsUseGadget();
    attack(0,false);
    check(bullets.at(-1).charged&&bullets.at(-1).vx===20,'Bea charged shot did not accelerate');
    begin('Bea');
    p.passiveChoice='1';
    useUltimate(0);
    frames(20);
    check(enemy.slow>0,'Bea super did not slow with its star power');

    begin('Bonnie');
    p.passiveChoice='0';
    tlbsUseGadget();
    check(p.bonnieReload===180&&combatShape(true).range===480,'Bonnie cannon settings failed');
    begin('Bonnie');
    p.passiveChoice='1';
    p.gadgetChoice='1';
    tlbsUseGadget();
    check(p.gadgetUses===3,'Bonnie used the push from her cannon');
    p.bonnieOnFoot=true;
    enemy.x=p.x+50;
    tlbsUseGadget();
    check(enemy.x===p.x+105&&p.gadgetUses===2,'Bonnie push did not move the opponent');
    const bonnieHealth=p.hp-=500;
    attack(0,false);
    frames(12);
    check(p.hp>bonnieHealth,'Bonnie foot shot did not repair health');

    begin('Surge');
    p.surgeLevel=2;
    p.passiveChoice='0';
    tlbsUseGadget();
    check(surgeAttackLevel()===3&&p.surgeLevel===2,'Surge temporary level became permanent');
    tlbsMapWalls.push({x:p.x+60,y:p.y-40,w:20,h:80});
    attack(0,false);
    frames(7);
    check(bullets.some(b=>b.special==='surgeShard'),'Surge did not split at a wall');
    begin('Surge','zone');
    p.gadgetChoice='1';
    const surgeAmmo=ammo;
    tlbsUseGadget();
    const surgeHealth=p.hp;
    objectiveHit(p,1000);
    check(ammo===surgeAmmo-1&&p.hp===surgeHealth-300,'Surge shield or ammo cost failed in team play');
    p.passiveChoice='1';
    p.surgeLevel=4;
    attack(0,false);
    splitSurge(bullets.at(-1),enemy);
    check(bullets.filter(b=>b.special==='surgeShard'&&b.life===21).length===6,'Surge extended shards failed');

    begin('Fang');
    enemy.x=p.x+60;
    p.passiveChoice='1';
    p.hp-=500;
    const fangHealth=p.hp;
    tlbsUseGadget();
    attack(0,false);
    check(enemy.stun===60&&!p.fangStun&&p.hp===fangHealth+180,'Fang close hit failed to stun and heal');
    begin('Fang');
    p.gadgetChoice='1';
    tlbsUseGadget();
    check(p.shield===75,'Fang did not gain his shield');
    p.passiveChoice='0';
    enemy.x=p.x+355;
    trainingTargets=[{x:enemy.x+195,y:p.y,hp:30000,maxHp:30000}];
    useUltimate(0);
    frames(50);
    check(trainingTargets[0].hp===28400,'Fang extended chain missed the second target');

    begin('Kit');
    tlbsUseGadget();
    check(p.hiddenTicks===120,'Kit did not hide');
    attack(0,false);
    check(p.hiddenTicks===0,'Kit attack did not reveal him');
    begin('Kit','zone');
    const partner=arena.actors[2];
    partner.hp-=2200;
    p.attachment={ally:true,target:partner,left:31};
    p.gadgetChoice='1';
    p.passiveChoice='0';
    const partnerHealth=partner.hp;
    tlbsUseGadget();
    advanceAttachment();
    check(partner.hp===partnerHealth+1425,'Kit gadget and healing passive failed');
    begin('Kit');
    p.passiveChoice='1';
    p.x=enemy.x;
    const kitTargetHealth=enemy.hp;
    landRosterMove({fighter:'Kit',radius:52});
    check(p.attachment?.target===enemy&&enemy.hp===kitTargetHealth-1250,'Kit landing damage failed');

    begin('Gale');
    enemy.x=p.x+60;
    tlbsUseGadget();
    check(enemy.x>p.x+100,'Gale pulse did not push an opponent');
    begin('Gale');
    p.gadgetChoice='1';
    tlbsUseGadget();
    attack(0,false);
    frames(16);
    check(enemy.slow>0&&!p.galeFrost,'Gale frost did not apply or consume');
    begin('Gale');
    p.passiveChoice='0';
    tlbsMapWalls.push({x:enemy.x+26,y:enemy.y-30,w:20,h:60});
    useUltimate(0);
    frames(22);
    check(enemy.stun>0,'Gale did not stun a target against cover');
    p.passiveChoice='1';
    check(combatShape(true).width===88,'Gale wide super did not update the aim preview');

    begin('Bo');
    p.passiveChoice='1';
    useUltimate(0);
    frames(32);
    check(zones.filter(z=>z.type==='boMine'&&z.r===75).length===3,'Bo trap radius did not match its preview');
    tlbsUseGadget();
    frames(8);
    check(!zones.some(z=>z.type==='boMine'),'Bo remote trigger did not detonate the traps');
    begin('Bo');
    p.gadgetChoice='1';
    p.passiveChoice='0';
    useUltimate(Math.PI);
    frames(32);
    check(zones.some(z=>z.type==='boMine'&&z.arm>0&&z.arm<=15),'Bo quick traps failed');
    tlbsUseGadget();
    attack(0,false);
    frames(24);
    check(enemy.slow>0&&!p.boBind,'Bo binding volley did not slow the target');

    begin('Tick');
    tlbsUseGadget();
    check(p.shield===90,'Tick shield did not activate');
    begin('Tick');
    p.gadgetChoice='1';
    p.passiveChoice='0';
    tlbsUseGadget();
    attack(Math.PI,false,42);
    check(throws.length===5&&!p.tickSpread,'Tick expanded spread failed');
    frames(33);
    check(zones.filter(z=>z.type==='mine'&&z.life>190).length===5,'Tick extended lifetime failed');
    p.passiveChoice='1';
    useUltimate(0);
    check(zones.some(z=>z.type==='head'&&z.hp===3200&&z.maxHp===3200),'Tick upgraded summon health failed');

    begin('Barley');
    p.hp-=1000;
    const barleyHealth=p.hp;
    tlbsUseGadget();
    frames(3);
    check(p.hp===barleyHealth+180,'Barley aid field did not heal');
    begin('Barley');
    enemy.x=p.x+200;
    p.gadgetChoice='1';
    p.passiveChoice='0';
    tlbsUseGadget();
    attack(0,false,42);
    frames(33);
    check(enemy.slow>0&&enemy.hp===enemy.maxHp-500,'Barley sticky damage field failed');
    begin('Barley');
    p.passiveChoice='1';
    p.hp-=1000;
    const beforeThrow=p.hp;
    attack(Math.PI,false,42);
    frames(33);
    check(p.hp===beforeThrow+200,'Barley recovery on landing failed');

    begin('Jessie');
    p.passiveChoice='1';
    useUltimate(0);
    const turret=zones.find(z=>z.type==='turret');
    check(turret.maxHp===5200,'Jessie turret health bonus failed');
    strikeSummon(turret,1500);
    tlbsUseGadget();
    check(turret.hp===4800,'Jessie did not repair the turret');
    begin('Jessie');
    p.passiveChoice='0';
    p.gadgetChoice='1';
    useUltimate(0);
    tlbsUseGadget();
    const rapidTurret=zones.find(z=>z.type==='turret');
    frames(18);
    check(rapidTurret.overclock>0&&rapidTurret.pulseAge<8,'Jessie turret did not accelerate');
    attack(0,false);
    check(bullets.at(-1).longBounce,'Jessie bounce bonus did not reach the projectile');

    begin('Nita');
    p.passiveChoice='0';
    summon('bear',{x:enemy.x,y:enemy.y});
    const bear=zones.find(z=>z.type==='bear');
    tlbsUseGadget();
    check(enemy.stun===60&&bear.fastClaws,'Nita stomp or fast claw bonus failed');
    frames(29);
    check(enemy.hp===enemy.maxHp-700,'Nita bear did not attack ahead of its usual interval');
    begin('Nita');
    p.passiveChoice='1';
    p.gadgetChoice='1';
    summon('bear',{x:enemy.x,y:enemy.y});
    const guarded=zones.find(z=>z.type==='bear');
    tlbsUseGadget();
    strikeSummon(guarded,1000);
    check(guarded.hp===5500,'Nita bear shield did not reduce damage');
    p.hp-=900;
    const nitaHealth=p.hp;
    frames(42);
    check(p.hp===nitaHealth+160,'Nita did not recover health from the bear hit');

    begin('Pam');
    p.passiveChoice='0';
    summon('station',{x:p.x,y:p.y});
    p.hp-=1200;
    const pamHealth=p.hp;
    tlbsUseGadget();
    check(p.hp===pamHealth+720&&zones[0].r===122,'Pam radius or instant healing failed');
    begin('Pam');
    p.passiveChoice='1';
    p.gadgetChoice='1';
    summon('station',{x:p.x,y:p.y});
    p.hp-=1400;
    const beforePulse=p.hp;
    tlbsUseGadget();
    frames(24);
    check(p.hp===beforePulse+780,'Pam boosted pulse failed to heal on time');

    begin('Max');
    const maxBase=playerMoveSpeed();
    tlbsUseGadget();
    check(playerMoveSpeed()>maxBase&&p.boostTimer===120,'Max sprint did not increase speed');
    begin('Max');
    p.gadgetChoice='1';
    tlbsUseGadget();
    check(p.gadgetUses===3,'Max wasted a recharge gadget at full ammo');
    ammo=1;
    tlbsUseGadget();
    check(ammo===2&&p.gadgetUses===2,'Max did not restore one ammo');
    p.passiveChoice='1';
    useUltimate(0);
    check(p.boostTimer===300,'Max extended boost did not apply');
    begin('Max');
    p.passiveChoice='0';
    ammo=0;
    frames(15);
    const standingAmmo=ammo;
    ammo=0;
    pressedKeys.add(bindings.right);
    frames(15);
    check(ammo>standingAmmo,'Max did not reload faster while running');

    begin('Rosa');
    p.hp-=1000;
    const rosaHealth=p.hp;
    tlbsMapWalls.push({x:p.x-50,y:p.y-20,w:20,h:40});
    tlbsUseGadget();
    check(p.hp===rosaHealth+750,'Rosa cover healing failed');
    p.passiveChoice='0';
    useUltimate(0);
    check(p.shield===240,'Rosa extended shield failed');
    begin('Rosa');
    enemy.x=p.x+48;
    p.gadgetChoice='1';
    p.passiveChoice='1';
    tlbsUseGadget();
    check(enemy.slow===90,'Rosa roots did not slow the nearby target');
    useUltimate(0);
    attack(0,false);
    frames(12);
    check(enemy.hp<=enemy.maxHp-520,'Rosa shielded punch did not apply extra damage');

    begin('Leon');
    p.passiveChoice='0';
    const leonSpeed=playerMoveSpeed();
    tlbsUseGadget();
    check(p.hiddenTicks===60&&playerMoveSpeed()===leonSpeed*1.25,'Leon stealth speed failed');
    attack(0,false);
    check(!p.hiddenTicks,'Leon remained cloaked on attack');
    begin('Leon');
    p.passiveChoice='1';
    p.gadgetChoice='1';
    tlbsUseGadget();
    attack(BRAWLERS.Leon.shot.spread,false);
    frames(15);
    check(enemy.slow>0&&!p.leonSnare,'Leon first projectile did not apply the snare');
    p.hp-=1000;
    const leonHealth=p.hp;
    useUltimate(0);
    frames(32);
    check(p.hp===leonHealth+150,'Leon did not heal under his cloak');

    begin('Poco','zone');
    const pocoAlly=arena.actors[2];
    Object.assign(pocoAlly,{x:p.x+85,y:p.y,hp:pocoAlly.maxHp-1800});
    const allyHealth=pocoAlly.hp;
    p.passiveChoice='0';
    tlbsUseGadget();
    attack(0,false);
    frames(11);
    check(pocoAlly.hp===allyHealth+740,'Poco field and healing wave failed');
    begin('Poco');
    p.gadgetChoice='1';
    p.stun=75;p.slow=100;
    tlbsUseGadget();
    check(!p.stun&&!p.slow&&p.gadgetUses===2,'Poco cleanse failed');
    p.passiveChoice='1';
    useUltimate(0);
    check(enemy.hp===enemy.maxHp-750,'Poco super did not damage the enemy');

    begin('Sandy');
    p.passiveChoice='0';
    useUltimate(0);
    frames(3);
    check(enemy.hp===enemy.maxHp-360,'Sandy storm did not damage the enemy');
    p.x=zones[0].x;
    p.hp-=1500;
    const sandyHealth=p.hp;
    tlbsUseGadget();
    check(p.hp===sandyHealth+900,'Sandy storm recovery failed');
    begin('Sandy');
    p.passiveChoice='1';
    p.gadgetChoice='1';
    useUltimate(0);
    check(zones[0].r===175&&combatShape(true).radius===175,'Sandy storm and preview disagree');
    tlbsUseGadget();
    attack(0,false);
    frames(14);
    check(enemy.slow>0&&!p.sandySlow,'Sandy wave failed to slow');

    begin('Emz');
    enemy.x=p.x+65;
    tlbsUseGadget();
    check(enemy.x>p.x+100,'Emz repel failed');
    p.passiveChoice='0';
    p.hp-=900;
    const emzHealth=p.hp;
    useUltimate(0);
    frames(4);
    check(p.hp===emzHealth+120,'Emz aura failed to restore health');
    begin('Emz');
    p.passiveChoice='1';
    enemy.x=p.x+84;
    useUltimate(0);
    frames(4);
    check(enemy.slow>0,'Emz aura failed to slow');
    enemy.x=p.x+180;
    p.gadgetChoice='1';
    tlbsUseGadget();
    const emzTargetHealth=enemy.hp;
    attack(0,false);
    frames(24);
    check(enemy.hp<=emzTargetHealth-580&&!p.emzDense,'Emz dense shot did not deal bonus damage');

    begin('Edgar');
    ultCharge=80;
    tlbsUseGadget();
    check(ultCharge===100&&p.gadgetUses===2,'Edgar charge gadget failed');
    p.passiveChoice='1';
    enemy.x=p.x+260;
    useUltimate(0);
    frames(28);
    check(enemy.hp===enemy.maxHp-2000,'Edgar strengthened landing failed');
    begin('Edgar');
    p.gadgetChoice='1';
    p.passiveChoice='0';
    tlbsUseGadget();
    check(p.shield===90,'Edgar shield gadget failed');
    p.hp-=1200;
    const edgarHealth=p.hp;
    enemy.x=p.x+40;
    attack(0,false);
    frames(15);
    check(p.hp>=edgarHealth+240,'Edgar enhanced healing failed');

    begin('El_Primo');
    p.passiveChoice='0';
    tlbsUseGadget();
    enemy.x=p.x+50;
    attack(0,false);
    frames(14);
    check(enemy.slow>0&&!p.primoSnare,'Primo slowing combo failed');
    enemy.x=p.x+380;
    useUltimate(0);
    check(p.motion.radius===145,'Primo Super and aim radius disagree');
    const primoTargetHp=enemy.hp;
    frames(33);
    check(enemy.hp===primoTargetHp-1800,'Primo expanded landing missed');
    begin('El_Primo');
    p.gadgetChoice='1';
    p.passiveChoice='1';
    p.hp-=1300;
    const primoHealth=p.hp;
    tlbsUseGadget();
    check(p.boostTimer===120&&p.speedMult===1.3,'Primo movement boost failed');
    useUltimate(Math.PI);
    frames(33);
    check(p.hp===primoHealth+650,'Primo landing did not heal');

    begin('Bull');
    p.passiveChoice='0';
    p.hp=Math.floor(p.maxHp*.35);
    ammo=0;
    frames(10);
    const woundedAmmo=ammo;
    p.hp=p.maxHp;
    ammo=0;
    frames(9);
    check(woundedAmmo>ammo,'Bull wound reload did not accelerate');
    p.hp-=1500;
    const bullHealth=p.hp;
    tlbsUseGadget();
    check(p.hp===bullHealth+850,'Bull healing gadget failed');
    begin('Bull');
    p.passiveChoice='1';
    p.gadgetChoice='1';
    tlbsUseGadget();
    check(p.gadgetUses===3,'Bull spent brake without a dash');
    useUltimate(0);
    check(p.shield===32,'Bull dash shield failed');
    enemy.x=p.x+75;
    tlbsUseGadget();
    check(!p.motion&&!p.isFlying&&enemy.slow===100,'Bull brake did not stop and slow');

    begin('Shelly');
    p.passiveChoice='1';
    enemy.x=p.x+80;
    tlbsUseGadget();
    check(combatShape(false).spread===.1,'Shelly focused preview did not narrow');
    attack(0,false);
    check(bullets.length===3&&bullets.every(b=>b.life===46)&&!p.shellyFocus,'Shelly focused shot failed');
    frames(9);
    check(enemy.hp===enemy.maxHp-1500,'Shelly close pellets did not deal bonus damage');
    begin('Shelly');
    p.passiveChoice='0';
    p.gadgetChoice='1';
    tlbsUseGadget();
    check(p.shield===60,'Shelly shield did not activate');
    useUltimate(0);
    frames(12);
    check(enemy.slow>0,'Shelly super did not slow the victim');

    begin('Colt');
    ammo=1;
    tlbsUseGadget();
    check(ammo===2,'Colt did not recover an ammo charge');
    begin('Colt');
    p.passiveChoice='0';
    p.gadgetChoice='1';
    tlbsUseGadget();
    check(combatShape(false).count===7,'Colt extended burst preview failed');
    attack(Math.PI,false);
    frames(24);
    check(bullets.length===7&&!p.coltExtra,'Colt fast extended burst failed');
    begin('Colt');
    p.passiveChoice='1';
    attack(Math.PI,false);
    frames(3);
    check(bullets.length===1&&bullets[0].life>45,'Colt long range shot failed');

    begin('Brock');
    p.passiveChoice='0';
    tlbsUseGadget();
    attack(0,false);
    check(bullets[0].vx===15&&!p.brockHeavy,'Brock fast heavy rocket failed');
    frames(12);
    check(enemy.hp===enemy.maxHp-760,'Brock heavy rocket did not deal its stated damage');
    begin('Brock');
    p.passiveChoice='1';
    p.gadgetChoice='1';
    tlbsUseGadget();
    check(p.speedMult===1.3&&p.boostTimer===120,'Brock retreat boost failed');
    useUltimate(0);
    frames(34);
    check(zones.some(z=>z.r===104)&&combatShape(true).radius===104,'Brock widened blast did not match preview');

    begin('Darryl');
    p.passiveChoice='0';
    tlbsUseGadget();
    check(bullets.length===8&&bullets.every(b=>b.damage===300),'Darryl radial fire failed');
    useUltimate(0);
    check(p.shield===28,'Darryl roll shield failed');
    begin('Darryl');
    p.gadgetChoice='1';p.passiveChoice='1';
    tlbsUseGadget();
    check(p.rapidLoad===180,'Darryl rapid reload did not start');
    useUltimate(0);
    frames(35);
    check(enemy.hp===enemy.maxHp-1400,'Darryl upgraded roll did not hit once');

    begin('Mortis','skirmish');
    p.passiveChoice='0';
    tlbsUseGadget();
    enemy.x=p.x+185;enemy.hp=100;
    p.hp-=1600;
    const mortisHealth=p.hp;
    check(combatShape(false).range===175,'Mortis aim did not show the extended lunge');
    attack(0,false);
    frames(16);
    check(!p.mortisReach&&p.hp===mortisHealth+700,'Mortis dash or elimination healing failed');
    begin('Mortis');
    p.gadgetChoice='1';p.passiveChoice='1';
    tlbsUseGadget();
    check(p.rapidLoad===180,'Mortis reload gadget failed');
    p.hp-=1800;
    const batsHealth=p.hp;
    useUltimate(0);
    frames(16);
    check(p.hp>=batsHealth+1500,'Mortis upgraded bats did not heal enough');

    begin('Stu');
    p.passiveChoice='0';
    ultCharge=30;
    tlbsUseGadget();
    check(ultCharge===65,'Stu charge boost failed');
    const stuX=p.x;
    useUltimate(0);
    frames(15);
    check(p.x===stuX+255,'Stu did not travel its preview range');
    begin('Stu');
    p.gadgetChoice='1';p.passiveChoice='1';
    tlbsUseGadget();
    check(p.shield===60,'Stu shield failed');
    p.hp-=1100;
    const stuHealth=p.hp;
    useUltimate(0);
    frames(16);
    check(p.hp===stuHealth+500,'Stu did not heal at the end of the dash');

    begin('Bibi');
    p.passiveChoice='0';
    const fullSpeed=playerMoveSpeed();
    ammo--;
    check(fullSpeed>playerMoveSpeed(),'Bibi full ammo speed failed');
    p.hp-=1300;
    const bibiHealth=p.hp;
    tlbsUseGadget();
    check(p.hp===bibiHealth+750,'Bibi heal failed');
    begin('Bibi');
    p.passiveChoice='1';p.gadgetChoice='1';
    tlbsUseGadget();
    useUltimate(0);
    check(p.shield===60&&!p.bibiSticky,'Bibi shield or sticky consumption failed');
    frames(16);
    check(enemy.slow>0,'Bibi bubble did not slow');

    begin('Rico');
    tlbsUseGadget();
    check(bullets.length===6&&bullets.every(b=>b.special==='bounce'),'Rico radial projectiles failed');
    begin('Rico');
    p.passiveChoice='0';p.gadgetChoice='1';
    p.hp-=1900;
    const ricoHealth=p.hp;
    tlbsMapWalls.push({x:p.x+50,y:p.y-45,w:45,h:90});
    tlbsUseGadget();
    attack(0,false);
    frames(8);
    const rebound=bullets[0];
    check(rebound?.vx<0&&rebound.damage===140&&p.hp===ricoHealth+600,'Rico cover bounce did not heal and upgrade damage');
    frames(23);
    check(bullets.length===5&&bullets.every(b=>b.vx<0&&b.damage===140),'Rico did not fire five ricocheting projectiles');
    check(p.hp===ricoHealth+600,'Rico healed more than once from one burst');
    begin('Rico');
    p.passiveChoice='1';
    const ricoAmmo=ammo;
    attack(0,false);
    check(ammo===ricoAmmo-1&&combatShape(false).count===5,'Rico burst did not spend exactly one ammo');
    frames(30);
    check(enemy.hp===enemy.maxHp-500&&Math.abs(ultCharge-BRAWLERS.Rico.ultChargeRate)<.001,'Rico burst damage or super charge failed');
    begin('Rico');
    p.passiveChoice='1';
    useUltimate(Math.PI);
    frames(3);
    check(bullets.some(b=>b.life>60)&&combatShape(true).range===15*74,'Rico extended super failed');

    begin('Spike');
    p.passiveChoice='0';
    tlbsUseGadget();
    check(bullets.length===8&&bullets.every(b=>b.isUlt&&b.special==='thorn'),'Spike radial gadget failed');
    bullets.length=0;
    attack(Math.PI,false);
    frames(38);
    check(bullets.filter(b=>b.special==='thorn').length===8,'Spike star power did not increase the split on a miss');
    begin('Spike');
    p.passiveChoice='1';p.gadgetChoice='1';
    tlbsUseGadget();
    check(p.shield===90,'Spike shield failed');
    p.hp-=850;
    const spikeHealth=p.hp;
    useUltimate(0);
    p.x=zones[0].x;
    frames(4);
    check(p.hp===spikeHealth+220,'Spike did not heal inside the super');

    for(const fighter of Object.keys(BRAWLERS)){
      begin(fighter);
      check(document.querySelector('#skin-choice').options.length===3,fighter+' is missing skins');
      check(tlbsLoadouts[fighter]?.every(choices=>choices.length===2)
        && tlbsAbilityDescriptions[fighter]?.every(choices=>choices.length===2), fighter+' is missing a loadout');
      updateUI();
      check(!document.querySelector('#tlbs-gadget').hidden,fighter+' is missing its gadget control');
    }
    begin('Nani');
    p.passiveChoice='1';
    useUltimate(0);
    const droneX=pip.x;
    frames(3);
    check(pip.active&&pip.x>=droneX+18,'Nani faster drone failed');
    tlbsUseGadget();
    check(!pip.active,'Nani did not recall the drone');
    begin('Nani');
    p.gadgetChoice='1';p.passiveChoice='0';
    tlbsUseGadget();
    check(p.shield===90,'Nani shield failed');
    useUltimate(0);
    frames(28);
    check(enemy.hp===enemy.maxHp-3600,'Nani drone damage or single explosion failed');

    begin('Tara');
    p.passiveChoice='0';
    enemy.x=p.x+100;
    tlbsUseGadget();
    useUltimate(0);
    check(enemy.slow===60&&zones[0].r===130,'Tara slow or wide gravity failed');
    begin('Tara');
    p.gadgetChoice='1';p.passiveChoice='1';
    tlbsUseGadget();
    attack(0,false);
    check(bullets.every(b=>b.damage===550)&&!p.taraHeavy,'Tara heavy volley failed');
    bullets.length=0;
    enemy.x=p.x+250;
    useUltimate(0);
    frames(64);
    check(enemy.hp===enemy.maxHp-2600,'Tara gravity damage failed');

    begin('Gene');
    p.passiveChoice='0';
    p.hp-=1600;
    const geneHealth=p.hp;
    tlbsUseGadget();
    useUltimate(0);
    frames(12);
    check(p.hp===geneHealth+1150,'Gene gadget or pull healing failed');
    begin('Gene');
    p.gadgetChoice='1';p.passiveChoice='1';p.stun=65;p.slow=60;
    tlbsUseGadget();
    check(!p.stun&&!p.slow,'Gene cleanse failed');
    attack(Math.PI,false);
    frames(28);
    check(bullets.filter(b=>b.special==='gene_split'&&b.damage===250).length===3,'Gene split damage failed');

    begin('Colette');
    p.passiveChoice='0';
    tlbsUseGadget();
    attack(0,false);
    frames(15);
    check(enemy.hp===21600,'Colette percentage gadget failed');
    enemy.x=p.x+125;
    useUltimate(0);
    frames(42);
    check(enemy.hp===21600-4800-6300,'Colette return damage failed');
    begin('Colette');
    p.gadgetChoice='1';p.passiveChoice='1';
    p.hp-=1300;
    const coletteHealth=p.hp;
    tlbsUseGadget();
    check(p.shield===90,'Colette shield failed');
    useUltimate(0);
    frames(42);
    check(p.hp===coletteHealth+600,'Colette return healing failed');

    begin('Buzz');
    p.passiveChoice='0';
    ultCharge=40;
    tlbsUseGadget();
    check(ultCharge===70&&combatShape(true).range===392,'Buzz charge or hook range failed');
    begin('Buzz');
    p.gadgetChoice='1';p.passiveChoice='1';
    p.hp-=1500;
    const buzzHealth=p.hp;
    tlbsUseGadget();
    useUltimate(0);
    frames(29);
    check(p.hp===buzzHealth+650&&enemy.stun>75,'Buzz hook healing or stun failed');

    begin('Cordelius');
    tlbsUseGadget();
    attack(0,false);
    frames(15);
    check(enemy.slow>0&&!p.cordSlow,'Cordelius slowing spores failed');
    begin('Cordelius');
    p.passiveChoice='1';p.gadgetChoice='1';
    useUltimate(0);
    frames(11);
    check(realm?.left>480,'Cordelius extended realm failed');
    tlbsUseGadget();
    check(!realm,'Cordelius realm exit failed');
    begin('Cordelius');
    p.passiveChoice='0';
    ammo=0;
    frames(12);
    const normalReload=ammo;
    startRealm(enemy);
    ammo=0;
    frames(12);
    check(ammo>normalReload,'Cordelius realm reload failed');

    begin('Colt');
    tlbsCamera={x:0,y:0};
    const originalProjectileRenderer=drawCombatProjectile;
    let projectileDraws=0;
    drawCombatProjectile=projectile=>{projectileDraws++;originalProjectileRenderer(projectile);};
    for(let i=0;i<200;i++)spawnBullet(0,10,60,false,5,'',{x:2100,y:1400});
    spawnBullet(0,10,60,false,5,'',{x:75,y:75});
    drawFrame();
    check(projectileDraws===1,'Rendering did not skip 200 projectiles outside the viewport');
    const outside=bullets[0],outsideX=outside.x;
    tick();
    check(outside.x===outsideX+10&&outside.life===59,'Offscreen projectile stopped simulating');
    tlbsCamera={x:outside.x-25,y:outside.y-25};
    projectileDraws=0;
    drawFrame();
    check(projectileDraws===200,'Previously culled projectiles did not become visible');
    drawCombatProjectile=originalProjectileRenderer;

    updateUI();
    const gadgetObserver=new MutationObserver(()=>{});
    const gadget=document.getElementById('tlbs-gadget');
    gadgetObserver.observe(gadget,{attributes:true,childList:true,subtree:true,characterData:true});
    updateUI();
    check(gadgetObserver.takeRecords().length===0,'Unchanged gadget HUD mutated the DOM');
    p.gadgetUses--;
    updateUI();
    check(gadgetObserver.takeRecords().length>0&&gadget.lastElementChild.textContent==='2','Gadget HUD missed a status change');
    gadgetObserver.disconnect();

    begin('Darryl');
    tlbsMapWalls.push({x:p.x+110,y:p.y-65,w:32,h:130});
    const startRoll=p.x;
    const expectedRoll={x:p.x,y:p.y},heading={x:1,y:0};
    for(let f=1;f<=28;f++)rollStep(expectedRoll,heading,rollFrameDistance(312,f,28));
    useUltimate(0);
    frames(32);
    check(p.x<startRoll&&Math.abs(p.x-expectedRoll.x)<.01&&!insideCover(p.x,p.y,18),'Darryl did not bounce back from the wall');

    begin('Edgar');
    p.passiveChoice='1';
    enemy.x=p.x+180;
    ultCharge=100;updateUI();
    const edgarX=p.x;
    attack(0,true,21);
    frames(26);
    check(p.x===edgarX+180&&enemy.hp===enemy.maxHp-2000,'Edgar half drag did not land and damage at the selected point');
    begin('Piper');
    ultCharge=100;updateUI();
    const piperX=p.x;
    attack(0,true,42);
    frames(43);
    check(p.x===piperX+440,'Piper did not travel the new full range');

    begin('Kestrel');
    const skinSelect=document.querySelector('#skin-choice');
    skinSelect.value='1';skinSelect.dispatchEvent(new Event('change'));
    check(selectedFighterSkin('Kestrel')===1&&fighterAppearance('Kestrel').mark==='bolt','New fighter skin selection failed');
    begin('Shelly');
    check(skinSelect.value==='0','Skin selection leaked across fighters');
    begin('Kestrel');
    check(skinSelect.value==='1'&&localStorage.getItem('tlbs.skin.Kestrel')==='1','Fighter skin was not saved');
    const kestrelHealth=enemy.hp;
    attack(0,false);
    frames(10);
    check(enemy.hp<kestrelHealth,'New fighter projectiles did not deal damage');

    begin('Basalt');
    enemy.x=p.x+80;
    useUltimate(0);
    frames(14);
    check(p.shield>0&&enemy.slow>0&&enemy.hp===enemy.maxHp-1100,'Basalt fortification failed');
    begin('Lumen');
    p.hp-=1000;
    const lumenHealth=p.hp;
    useUltimate(0);
    p.x=zones[0].x;
    frames(3);
    check(p.hp===lumenHealth+320,'Lumen field did not heal');
    begin('Vortex');
    enemy.x=p.x+250;
    useUltimate(0);
    frames(53);
    check(enemy.hp===enemy.maxHp-1850,'Vortex gravity did not resolve');
    begin('Ember');
    enemy.x=p.x+280;
    useUltimate(0);
    frames(4);
    check(enemy.hp===enemy.maxHp-510,'Ember burn field did not damage');
    begin('Meridian');
    enemy.x=p.x+335;
    useUltimate(0);
    frames(24);
    check(enemy.hp===enemy.maxHp-2100,'Meridian pulse did not hit the aim point');
    begin('Kestrel');
    useUltimate(0);
    enemy.y+=250;trainingTargets=[];
    frames(15);
    check(bullets.length===9&&bullets.every(b=>b.isUlt&&b.damage===510),'Kestrel super salvo failed');

    begin('Crow');
    p.gadgetChoice='0';updateUI();
    Object.assign(joyL,{active:true,id:11,x:40,y:40,cx:65,cy:40});
    const gadgetButton=document.querySelector('#tlbs-gadget');
    gadgetButton.setPointerCapture=()=>{};
    gadgetButton.dispatchEvent(new PointerEvent('pointerdown',{pointerId:12,pointerType:'touch',button:0,cancelable:true}));
    check(p.shield>0&&p.gadgetUses===2&&joyL.active,'Second finger failed to use gadget while moving');
    gadgetButton.dispatchEvent(new PointerEvent('pointercancel',{pointerId:12}));
    check(joyL.active,'Gadget cancellation reset the movement finger');

    begin('Meeple');
    useUltimate(0);
    check(zones.length===1&&zones[0].type==='meepleRule','Meeple did not create a projectile field');
    begin('Sam');
    useUltimate(0);
    check(bullets[0].special==='samGlove'&&p.samDisarmed,'Sam did not launch his pickup gauntlet');
    begin('Pearl');
    useUltimate(0);
    check(zones.length===2&&zones[1].r>zones[0].r,'Pearl did not create two expanding pulses');
    begin('Byron');
    p.hp-=2200;
    const beforeTonic=p.hp;
    useUltimate(Math.PI);
    p.x=zones[0].x;p.y=zones[0].y;
    frames(18);
    check(p.hp===beforeTonic+1800,'Byron tonic did not heal at impact');
    canvas.width=640;canvas.height=320;touchControls=true;
    check(arenaZoom()<.5&&arenaView().height>=640,'Mobile arena stayed zoomed in');
    tlbsFollowCamera(true);drawFrame();
    touchControls=false;
    check(arenaZoom()===1,'Desktop zoom changed');

    for(const fighter of Object.keys(originalFighters))for(const choice of ['0','1']){
      begin(fighter);
      p.gadgetChoice=choice;p.hp=p.maxHp-1800;ammo=1;ultCharge=0;
      if(fighter==='Sam'&&choice==='1'){useUltimate(0);frames(28);}
      if(fighter==='Rytma'&&choice==='0')p.rytmaMarks=[{x:p.x+80,y:p.y}];
      if(fighter==='Meeple'&&choice==='1')enemy.x=p.x+80;
      tlbsUseGadget(0);
      check(p.gadgetUses===2,fighter+' gadget '+choice+' could not activate');
    }
    begin('Meeple');
    enemy.x=p.x+160;enemy.y=p.y+48;
    p.passiveChoice='0';
    attack(0,false);
    frames(6);
    check(bullets.some(b=>b.special==='Meeple'&&b.vy>1&&b.meepleGlow>0&&b.meepleTrail.length>1),'Meeple shot did not visibly steer toward the target');
    begin('Meeple');
    tlbsUseGadget(0);
    check(p.meepleWallArmed&&!tlbsMapWalls.some(w=>w.temporary),'Meeple gadget placed walls before firing');
    check(variableAim(false)&&combatShape(false).walls,'Meeple gadget did not switch to the wall landing preview');
    const baseX=p.x;
    attack(0,false,42);
    check(!p.meepleWallArmed&&throws[0]?.tx===baseX+350,'Meeple charged shot did not use the aimed landing point');
    frames(12);
    check(!tlbsMapWalls.some(w=>w.temporary),'Meeple walls appeared before the shot landed');
    frames(21);
    const temporary=tlbsMapWalls.filter(w=>w.temporary);
    check(temporary.length===4&&insideCover(temporary[0].x+5,temporary[0].y+5),'Meeple square walls did not block movement');
    check(!insideCover(baseX+350,p.y),'Meeple square blocked its own interior');
    frames(183);
    check(!tlbsMapWalls.some(w=>w.temporary),'Meeple walls did not expire');
    for(const fighter of Object.keys(BRAWLERS)){
      check(typeof signatureSkinNames[fighter]==='string'&&fighterAppearance(fighter,2).signature,fighter+' has no model skin');
    }
    begin('Meeple');
    const signatureSelector=document.querySelector('#skin-choice');
    signatureSelector.value='2';signatureSelector.dispatchEvent(new Event('change'));
    check(!document.querySelector('#skin-preview').hidden,'Signature skin did not show its rendered model');
    drawFrame();

    for(const [passive,limit] of [['0',12],['1',12]]){
      begin('Meeple');
      p.passiveChoice=passive;
      trainingTargets=[];
      enemy.x=p.x+150;enemy.y=p.y+27;
      attack(0,false);
      const shot=bullets[0];
      for(let i=0;i<35;i++)steerMeepleShot(shot);
      check(Math.abs(Math.atan2(shot.vy,shot.vx))<=limit*Math.PI/180+1e-8,'Meeple exceeded its total turn limit');
      shot.x=p.x;shot.y=p.y;shot.vx=13;shot.vy=0;shot.meepleBudget=limit*Math.PI/180;
      enemy.y=p.y+140;
      steerMeepleShot(shot);
      check(shot.vy===0,'Meeple acquired a target outside its aim cone');
      enemy.x=p.x+130;enemy.y=p.y+20;
      tlbsMapWalls.push({x:p.x+55,y:p.y-35,w:16,h:75});
      steerMeepleShot(shot);
      check(shot.vy===0,'Meeple aimed through cover');
    }

    begin('Shelly');
    const previous={x:500,y:500,altitude:0},after={x:500,y:496,altitude:0};
    const vertical=[.25,.5,.75].map(fraction=>interpolatePlayer(previous,after,fraction).y);
    check(vertical.join(',')==='499,498,497','Vertical movement skipped render positions');
    Object.assign(joyL,{active:true,x:40,y:60,cx:82,cy:60});
    frames(8);
    check(p.x>500&&p.walk>.8&&p.phase>0&&Math.abs(p.facing)<.2,'Skin did not turn and step toward joystick movement');
    const right=p.facing;
    joyL.cx=40;joyL.cy=18;
    frames(1);
    check(p.facing<right&&p.facing>-.95,'Skin snapped instead of following a turn');
    frames(10);
    check(Math.abs(p.facing+Math.PI/2)<.15,'Skin did not face upward after turning');
    joyL.active=false;
    frames(9);
    check(p.walk===0&&Math.abs(p.facing+Math.PI/2)<.15,'Idle pose lost its direction or kept walking');
    check(Math.abs(facingAngle(Math.PI-.05,-Math.PI+.05,.5)-Math.PI)<1e-8,'Facing turned the long way at the angle boundary');
    const skinCanvas=document.createElement('canvas');
    skinCanvas.width=skinCanvas.height=100;
    const skinBrush=skinCanvas.getContext('2d');
    const skinFrame=(fighter,skin,facing)=>{
      skinBrush.clearRect(0,0,100,100);
      drawFighterBody(skinBrush,50,50,32,fighter,skin,{facing});
      check(skinBrush.getTransform().isIdentity,'Skin render leaked its transform');
      return skinCanvas.toDataURL();
    };
    const samRight=skinFrame('Sam',2,0);
    check(samRight!==skinFrame('Sam',2,Math.PI/2),'Skin pixels did not change with facing');
    check(samRight!==skinFrame('Sam',0,0),'Signature skin rendered like the classic skin');
    check(samRight!==skinFrame('Meeple',2,0),'Different fighters rendered the same skin');
    const respawn={x:500,y:300,altitude:0};
    check(interpolatePlayer(previous,respawn,.5)===respawn,'Respawn interpolated across the map');

    begin('Meeple');
    p.passiveChoice='0';
    enemy.x=p.x+295;
    const ruleHp=enemy.hp;
    tlbsMapWalls.push({x:p.x+220,y:p.y-50,w:22,h:100});
    useUltimate(0);
    attack(0,false);
    frames(26);
    check(enemy.hp===ruleHp-1163,'Meeple field did not grant the cover bonus');
    begin('Meeple');
    p.passiveChoice='1';
    const initialAmmo=ammo=0;
    zones.push({x:p.x,y:p.y,type:'meepleRule',r:150,life:300,fastReload:true});
    frames(10);
    check(ammo-initialAmmo>9*16.6/BRAWLERS.Meeple.reload,'Meeple field did not accelerate reload');
    begin('Rytma');
    attack(0,false);attack(.1,false);
    check(p.rytmaMarks.length===2,'Rytma did not place two marks');
    attack(0,false);
    check(!p.rytmaMarks.length&&bullets.filter(b=>b.rytmaRecall).length===2,'Rytma did not recall both marks');
    useUltimate(0);
    check(zones.length===3&&zones[2].r>zones[1].r&&zones[1].r>zones[0].r,'Rytma rings did not expand');
    begin('Inertia');
    Object.assign(enemy,{x:p.x+30,y:p.y});
    p.inertiaMeter=60;p.botVx=4;
    const beforeRam=enemy.hp;
    tickInertia();tickInertia();
    check(enemy.hp<beforeRam&&enemy.hp>beforeRam-600,'Inertia did not ram with a hit cooldown');
    const afterRam=enemy.hp;
    p.botVx=0;
    for(let i=0;i<40;i++)tickInertia();
    check(enemy.hp===afterRam,'Inertia damaged a target while standing still');

    begin('Bull');
    ultCharge=100;updateUI();
    const bullHalfStart=p.x;
    enemy.x=p.x+156;
    attack(0,true,21);
    frames(36);
    check(p.x===bullHalfStart+156&&enemy.slow>0,'Bull variable charge or landing slow failed');

    begin('Sam');
    check(ultCharge===100,'Sam did not spawn with a charged super');
    attack(0,true);
    frames(28);
    check(p.samGloves&&!bullets.some(b=>b.special==='samGlove')&&p.samDisarmed,'Sam gauntlets did not remain on the ground');
    attack(Math.PI,false);
    check(bullets.filter(b=>b.special==='Sam').every(b=>b.damage===335),'Sam damage stayed high without gloves');
    p.x=p.samGloves.x;p.y=p.samGloves.y;
    frames(3);
    check(!p.samDisarmed&&ultCharge===100,'Sam pickup failed');
    begin('Sam');
    useUltimate(0);frames(28);
    summonSamRecall();
    p.y+=90;
    frames(5);
    check(bullets.some(b=>b.special==='samRecall'&&b.vy>0),'Sam returning glove did not follow movement');
    frames(30);
    check(!p.samDisarmed&&ultCharge===100,'Sam did not catch the recalled gloves');

    begin('Byron');
    const byronHp=enemy.hp;
    attack(0,false);
    frames(12);
    check(enemy.hp===byronHp-250&&byronPoison.has(enemy),'Byron failed to apply poison');
    frames(65);
    check(enemy.hp===byronHp-750&&!byronPoison.has(enemy),'Byron poison did not tick twice and expire');

    begin('Rytma');
    attack(0,false);attack(.3,false);updateUI();
    check(document.querySelector('#ammo-status').textContent==='Возврат меток'&&document.querySelector('#ammo-1').parentElement.hidden,'Rytma recall state was not shown');
    ammo=0;
    attack(0,false);
    p.y+=100;frames(5);
    check(bullets.some(b=>b.rytmaRecall&&b.vy>0),'Rytma recall followed the old player position');

    begin('Inertia');
    const beforeInertia=ammo;
    attack(0,false);
    check(ammo===beforeInertia&&!bullets.length&&document.querySelector('#ammo-container').classList.contains('meter'),'Inertia still had a shooting attack');
    enemy.x=p.x+800;
    p.botVx=4;p.botVy=0;
    p.passiveChoice='1';
    const startingSpeed=playerMoveSpeed();
    for(let i=0;i<25;i++)tickInertia();
    check(p.inertiaMeter<25&&playerMoveSpeed()<startingSpeed*1.05,'Inertia accelerated too fast from rest');
    for(let i=0;i<100;i++)tickInertia();
    check(p.inertiaMeter===100,'Inertia did not reach top speed');
    const inertiaTopSpeed=playerMoveSpeed();
    p.botVx=0;p.botVy=-4;
    tickInertia();
    check(p.inertiaMeter===0&&playerMoveSpeed()<inertiaTopSpeed,'Inertia did not lose speed on a sharp turn');

    for(const fighter of ['Barley','Dynamike','Tick']){
      begin(fighter);
      const origin={x:p.x,y:p.y};
      attack(0,false,0);
      check(throws.length&&throws.every(t=>t.tx===origin.x&&t.ty===origin.y),fighter+' could not throw underfoot');
    }
    for(const fighter of ['Brock','Bo','Tara','Meeple','Byron','Lumen','Vortex','Ember','Meridian']){
      begin(fighter);ultCharge=100;updateUI();
      const origin={x:p.x,y:p.y};
      attack(0,true,0);frames(2);
      const landed=[...throws.map(t=>({x:t.tx,y:t.ty})),...zones];
      check(landed.length&&landed.every(t=>Math.abs(t.x-origin.x)<.001&&Math.abs(t.y-origin.y)<.001),fighter+' could not use its targeted super underfoot');
    }

    begin('Meeple');
    const fxCanvas=document.createElement('canvas');
    fxCanvas.width=fxCanvas.height=128;
    const fxBrush=fxCanvas.getContext('2d');
    const emptyFx=fxCanvas.toDataURL();
    for(const fighter of Object.keys(BRAWLERS)){
      const skins=[];
      for(let skin=0;skin<3;skin++){
        fxBrush.clearRect(0,0,128,128);
        drawSkinFx(fxBrush,{fighter,skin,kind:'super',x:64,y:64,age:7,angle:0});
        check(fxBrush.getTransform().isIdentity,fighter+' leaked skin effect transform');
        const pixels=fxCanvas.toDataURL();
        check(pixels!==emptyFx,fighter+' had an invisible skin effect');
        skins.push(pixels);
      }
      check(new Set(skins).size===3,fighter+' skins rendered identical effects');
    }
    check(skinFx.some(f=>f.kind==='spawn'&&f.actor===p),'Initial skin spawn missing');
    selectedSkins.Meeple=2;
    enemy.x=p.x+80;enemy.y=p.y;
    attack(0,false);
    check(skinFx.some(f=>f.kind==='attack'&&f.skin===2),'Selected skin not used for attack');
    check(bullets.some(b=>b.fxStyle?.skin===2),'Projectile lost its skin');
    frames(10);
    check(skinFx.some(f=>f.kind==='impact'&&f.skin===2),'Shot did not emit a skin impact');
    Object.assign(joyL,{active:true,x:40,y:60,cx:82,cy:60});
    frames(10);
    check(skinFx.some(f=>f.kind==='trail'&&canDrawSkinFx(f)),'Movement did not emit a trail');
    p.hiddenTicks=60;
    check(!skinFx.some(f=>f.kind==='trail'&&canDrawSkinFx(f)),'Invisible fighter leaked a trail');
    delete selectedSkins.Meeple;
    begin('Barley','gems');
    spawnBarleyBottle(0,30,'fire');
    frames(32);
    check(skinFx.some(f=>f.kind==='impact'&&f.fighter==='Barley'),'Lob did not emit a landing effect');
    const deathX=p.x;
    objectiveDeath(p);
    check(skinFx.some(f=>f.kind==='death'&&f.actor===p&&f.x===deathX),'Elimination effect lost the death position');
    p.respawn=2;
    frames(3);
    check(!p.out&&skinFx.some(f=>f.kind==='spawn'&&f.actor===p),'Respawn effect missing');
    const expired=skinFx.find(f=>f.kind==='death');
    for(let i=0;i<45;i++)advanceSkinFx();
    check(!skinFx.includes(expired)&&skinFx.length===0,'Effects did not expire');

    begin('Barley');
    spawnBarleyBottle(0,140,'fire');
    frames(32);
    const fire=zones.find(z=>z.type==='fire');
    check(fire&&fire.life>90,'Barley puddle vanished after landing');
    const fireCanvas=document.createElement('canvas');
    fireCanvas.width=fireCanvas.height=140;
    const fireBrush=fireCanvas.getContext('2d');
    drawFireZone(fireBrush,{...fire,x:70,y:70,life:2},0);
    check(fireBrush.getImageData(70,70,1,1).data[3]>0&&fireBrush.getTransform().isIdentity,
        'Fire was invisible near the end of its life or leaked a transform');

    layoutDevice.value='touch';
    saveControlPosition('gadget',.23,.66);
    saveControlPosition('attack',.13,.75);
    check(controlHome('attack',640,320,'touch').x<100,'Touch attack did not move');
    check(Math.abs(controlHome('gadget',640,320,'touch').x-147.2)<.01,'Touch gadget position was lost');
    layoutDevice.value='mouse';
    saveControlPosition('gadget',.73,.50);
    check(controlHome('gadget',640,320,'mouse').x>450&&controlHome('gadget',640,320,'touch').x<160,
        'PC layout overwrote the phone layout');
    const gadgetKey=layoutKeys.querySelector('[data-action="gadget"]');
    gadgetKey.click();
    gadgetKey.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyH',key:'h'}));
    check(bindings.gadget==='KeyH'&&JSON.parse(localStorage.getItem('tlbs.keys')).gadget==='KeyH',
        'PC gadget key did not save');
    document.getElementById('layout-reset').click();
    layoutDevice.value='touch';
    document.getElementById('layout-reset').click();

    begin('Rytma');
    enemy.x=p.x+75;enemy.y=p.y;
    attack(0,false,42);
    frames(7);
    check(enemy.hp===enemy.maxHp-870&&bullets.some(b=>b.special==='Rytma'&&b.x>enemy.x),
        'Rytma projectile did not continue visibly past the opponent');
    frames(7);
    check(enemy.hp===enemy.maxHp-870,'Rytma piercing projectile damaged the same opponent twice');
    layoutDevice.value='touch';layoutTarget.value='gadget';layoutSize.value='1.5';layoutSize.oninput();
    check(controlSize('gadget','touch')===1.5&&controlSize('attack','touch')===1&&controlSize('gadget','mouse')===1,
        'Sizing a single touch button changed other controls or devices');
    document.getElementById('layout-reset').click();

    window.humanRoomSize=()=>2;
    window.roomControlledBot=a=>a!==p;
    window.stepRoomBot=()=>{};
    for(const mode of ['ball','knockout','zone','gems','heist','solo','duo','arms']){
      begin('Colt',mode);
      check(arena.actors.length===2,mode+' inserted bots in PvP');
      const x=enemy.x,y=enemy.y;
      frames(40);
      check(enemy.x===x&&enemy.y===y&&!bullets.length,mode+' ran bot actions for a remote human');
    }
    window.humanRoomSize=()=>3;
    addHumanRoomActor();
    check(arena.actors.length===3&&arena.actors[2].slot===2,'Late join did not add a human slot');
    objectiveHit(enemy,enemy.hp,p);
    arena.actors[2].spawnShield=0;
    objectiveHit(arena.actors[2],arena.actors[2].hp,p);
    check(p.roomKills===2&&current===match.order[1],'PvP arms progression did not advance after two kills');
    delete window.humanRoomSize;delete window.roomControlledBot;delete window.stepRoomBot;

    begin('Colt','ball');
    const carrier=arena.actors[2],receiver=arena.actors[4],blocker=arena.actors[1];
    Object.assign(carrier,{x:500,y:500});
    Object.assign(receiver,{x:625,y:400});
    Object.assign(blocker,{x:500,y:420});
    arena.carrier=carrier;
    check(ballBotKick(carrier,arena,[blocker])===receiver,'Pressured carrier did not choose the open forward pass');
    const chasers=ballChasers(arena),guard=ballGuard(1,arena,chasers);
    check(guard&&guard!==chasers.get(1),'Pressing and guarding were assigned to the same bot');
    const guardGoal=ballBotGoal(guard,arena,chasers,new Map([[1,guard]]));
    check(guardGoal.y===82,'Defender did not cover its goal against the carrier');

    begin('Colt','skirmish');
    match.difficulty='hard';
    Object.assign(p,{x:400,y:500});
    Object.assign(enemy,{x:535,y:515,hp:200,maxHp:5000});
    tlbsMapWalls.push({x:470,y:450,w:25,h:100});
    const hide=botCoverPlan(enemy,p,botWeapon(enemy),70,1);
    check(hide&&!visibleTo(p,hide),'Wounded bot failed to choose a concealed position');
    check(botCoverPlan(enemy,p,botWeapon(enemy),2,2)===null,'Bot stayed in cover after reloading');

    const modes = [...modeSelect.options].map(o => o.value);
    for (const mode of modes) {
      begin('Shelly', mode);
      frames(65);
      check(match.mode === mode && !match.finished, mode + ' failed to start');
      const rivals = arena?.actors.filter(a => a.team !== 0);
      switch(mode) {
        case 'training':
          hitEnemy(enemy.hp, false);
          check(enemy.hp === enemy.maxHp && !match.finished, 'Training target did not reset');
          finishMatch(true);
          break;
        case 'arms':
          ultCharge=77;
          for(let i=0;i<2*Object.keys(BRAWLERS).length;i++)recordElimination();
          check(ultCharge===77,'Arms race lost charge after changing fighters');
          check(match.kills === 2*Object.keys(BRAWLERS).length, 'Arms race ended before all fighters');
          break;
        case 'duel':
          ultCharge = 90;
          recordElimination();
          frames(3);
          check(!match.nextRound && ultCharge === 90, 'Duel lost charge in the next round');
          recordElimination();
          frames(3);
          recordElimination();
          break;
        case 'skirmish': case 'custom':
          for(let i=0;i<(mode==='custom'?match.limit:3);i++)recordElimination();
          break;
        case 'solo': case 'duo':
          for(const rival of rivals)objectiveDeath(rival);
          tickObjective();
          break;
        case 'knockout':
          ultCharge=100;
          for(const rival of rivals)objectiveDeath(rival);
          tickObjective();
          check(ultCharge===100,'Knockout discarded a ready super');
          check(arena.score[0] === 1 && rivals.every(a => !a.out), 'Knockout failed to reset between rounds');
          for(const rival of rivals)objectiveDeath(rival);
          tickObjective();
          break;
        case 'ball': {
          const chasers=ballChasers(arena);
          for(const team of [0,1]){
            const bots=arena.actors.filter(a=>a!==p&&a.team===team);
            check(bots.filter(a=>ballBotGoal(a,arena,chasers)===arena.ball).length===1,'Bots swarmed the ball');
          }
          ultCharge=100;
          for(let i=0;i<2;i++){
            Object.assign(arena.ball,{x:tlbsWorld.width/2,y:20,vx:0,vy:0});
            arena.carrier=null;
            tickObjective();
            check(ultCharge===100,'Brawl Ball discarded a ready super after a goal');
          }
          break;
        }
        case 'zone':
          objectiveDeath(enemy);
          enemy.respawn=1;
          tickObjective();
          check(!enemy.out && enemy.hp===enemy.maxHp, 'Zone opponent did not respawn');
          Object.assign(p,{x:tlbsWorld.width/2,y:tlbsWorld.height/2});
          arena.score[0]=1799;
          tickObjective();
          break;
        case 'gems':
          Object.assign(arena,{leader:0,hold:899});
          p.gems=10;
          tickObjective();
          break;
        case 'heist':
          hitEnemy(arena.safes[1].hp,false,arena.safes[1]);
          break;
        default: throw Error('Missing mode scenario: ' + mode);
      }
      check(!gameActive && match.finished, mode + ' failed to end');
      check(document.querySelector('#result-text').textContent.startsWith('Победа'), mode + ' awarded the wrong winner');
      document.querySelector('#result').close();
      begin('Shelly', mode);
      frames(5);
      check(gameActive && !match.finished, mode + ' failed to restart');
    }
    report.textContent = 'PASS ' + Object.keys(BRAWLERS).length + ' attack and super activation scenarios, ' +
      modes.length + ' mode lifecycle scenarios, Canvas, 108 gadget activations and expanded star power scenarios, five Chester variants, Bo, Griff, Bonnie, Crow, Bea, Fang, Piper and Frank regressions, bot difficulty, dodge, blast, pathfinding, super charge, gadget cooldown and respawn, offscreen rendering and HUD mutations';
  } catch (error) {
    report.textContent = 'FAIL ' + error.stack;
  }
})();
