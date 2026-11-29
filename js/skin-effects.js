const skinMotifs={
    dice:[0,'Игральные кости'],cards:[0,'Карты'],book:[0,'Страницы'],
    wheel:[1,'Искры шин'],blaster:[1,'Электрические разряды'],twins:[1,'Двойные вспышки'],
    blades:[2,'Цветные лезвия'],claws:[2,'Следы когтей'],feathers:[2,'Перья'],
    bottle:[3,'Брызги'],spore:[3,'Споры'],orbs:[3,'Сгустки энергии'],lamp:[3,'Огоньки'],lantern:[3,'Огоньки'],
    lute:[4,'Ноты'],bells:[4,'Звуковые волны'],maces:[4,'Звуковые волны'],
    gauntlets:[5,'Осколки металла'],hammer:[5,'Каменные осколки'],cannon:[5,'Угольки']
};
const fallbackSkinMotifs=[
    [0,'Грани'],[1,'Искры'],[2,'Дуги'],[3,'Капли'],[4,'Волны'],[5,'Осколки']
];
const skinFxDuration={trail:20,attack:16,super:27,impact:24,spawn:40,death:36,gadget:34};
const skinFx=[];
let skinFxTick=0;
const skinFxProfiles=new Map();

function skinFxProfile(fighter,skin){
    const key=fighter+':'+skin;
    if(skinFxProfiles.has(key))return skinFxProfiles.get(key);
    const gear=(skin===2&&signatureOutfits[fighter]?.[1])||signatureDesigns[fighter]?.gear||'';
    const index=[...gear].reduce((sum,letter)=>sum+letter.charCodeAt(0),0)%fallbackSkinMotifs.length;
    const [motif,name]=skinMotifs[gear]||fallbackSkinMotifs[index];
    const profile={motif,name,primary:BRAWLERS[fighter]?.color||'#ffffff',light:fighterAppearance(fighter,skin).trim};
    skinFxProfiles.set(key,profile);
    return profile;
}

function fighterFxStyle(actor){
    const fighter=actor===p?current:actor.fighter;
    if(!Object.hasOwn(BRAWLERS,fighter))return null;
    return {fighter,skin:actor===p?selectedFighterSkin(fighter):0};
}

function emitSkinFx(kind,actor,angle=actor.facing??0,position=actor,style=fighterFxStyle(actor)){
    if(!style||!inPlane(actor)||!Number.isFinite(position.x+position.y+angle))return;
    if(actor.hiddenTicks&&kind==='trail')return;
    const event={...style,kind,x:position.x,y:position.y,angle,age:0,actor,plane:realm};
    skinFx.push(event);
    if(skinFx.length>128)skinFx.shift();
}

function canDrawSkinFx(event){
    return event.plane===realm && (event.kind!=='trail'||!event.actor.hiddenTicks);
}

function advanceSkinFx(){
    skinFxTick++;
    for(let i=skinFx.length-1;i>=0;i--){
        const event=skinFx[i];
        if(++event.age>=skinFxDuration[event.kind])skinFx.splice(i,1);
    }
}

function resetSkinFx(){
    skinFx.length=0;skinFxTick=0;
}

function drawSkinGlyph(g,motif,size){
    g.beginPath();
    switch(motif){
        case 0:
            g.rect(-size*.56,-size*.56,size*1.12,size*1.12);
            g.moveTo(-size*.27,-size*.23);g.lineTo(size*.27,size*.23);break;
        case 1:
            g.moveTo(-size,0);g.lineTo(-size*.2,-size*.5);g.lineTo(0,0);g.lineTo(size*.25,-size*.2);g.lineTo(size,0);break;
        case 2:
            g.moveTo(-size,size*.4);g.quadraticCurveTo(-size*.2,-size*.9,size,-size*.3);break;
        case 3:
            g.moveTo(size,0);g.quadraticCurveTo(-size,-size,-size*.5,0);g.quadraticCurveTo(-size,size,size,0);break;
        case 4:
            g.arc(0,0,size,-.85,.85);g.moveTo(size*.44,-size*.5);g.arc(0,0,size*.65,-.85,.85);break;
        case 5:
            g.moveTo(-size,size*.4);g.lineTo(-size*.5,-size*.7);g.lineTo(size,-size*.26);g.lineTo(size*.25,size*.68);g.closePath();break;
    }
}

function drawSkinFx(g,event,scale=1,quality=1){
    const {kind,fighter,skin,angle}=event;
    const age=event.age/skinFxDuration[kind];
    if(!(age>=0&&age<1))return;
    const {motif,primary,light}=skinFxProfile(fighter,skin);
    const direction=kind==='attack'||kind==='super';
    const trail=kind==='trail';
    const gadget=kind==='gadget';
    const count=trail?2:quality===0?3:kind==='super'||kind==='spawn'||kind==='death'?8:5;
    g.save();g.translate(event.x,event.y);g.scale(scale,scale);
    g.globalAlpha=(1-age)*(skin===0?.65:.93);
    g.lineWidth=skin===1?2.4:1.55;g.lineCap='round';
    if(gadget){
        g.strokeStyle=light;
        const radius=21+age*25;
        for(let side=0;side<6;side++){
            g.beginPath();g.arc(0,0,radius,side*Math.PI/3-age,side*Math.PI/3+.58-age);g.stroke();
        }
    }
    for(let i=0;i<count;i++){
        const a=direction?angle+(i/(count-1)-.5)*(kind==='super'?1.7:.8):trail?angle+Math.PI+(i-.5)*.8:angle+i*Math.PI*2/count;
        const d=trail?12+age*14:kind==='spawn'?38-26*age:direction?23+age*26:6+age*42;
        const lift=kind==='spawn'?-(1-age)*21:kind==='death'?-age*22:0;
        g.save();g.translate(Math.cos(a)*d,Math.sin(a)*d+lift);
        g.rotate(a+(skin===2?age*1.7:0));
        g.strokeStyle=i%2?primary:light;g.fillStyle=primary;
        drawSkinGlyph(g,skin===1?(motif+1)%6:motif,(trail?3:5.5)*(1-age*.45));
        if(skin===2&&motif!==1&&motif!==4)g.fill();
        g.stroke();g.restore();
    }
    g.restore();
}

function drawSkinProjectile(g,x,y,angle,fighter,skin,scale=1){
    if(!Object.hasOwn(BRAWLERS,fighter)||!Number.isFinite(angle))return;
    const {motif,primary,light}=skinFxProfile(fighter,skin);
    g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale);
    g.lineWidth=skin===1?2.4:1.6;g.strokeStyle=light;g.fillStyle=primary;
    for(let i=0;i<(skin===0?1:2);i++){
        g.translate(-9-i*4,0);g.globalAlpha=.7-i*.27;
        drawSkinGlyph(g,skin===1?(motif+1)%6:motif,4-i*.7);
        if(skin===2&&motif!==1&&motif!==4)g.fill();
        g.stroke();
    }
    g.restore();
}

function drawFireZone(g,zone,quality){
    const {x,y,r,life}=zone;
    const theme=zone.fxStyle&&skinFxProfile(zone.fxStyle.fighter,zone.fxStyle.skin);
    g.save();g.translate(x,y);
    g.fillStyle='#61262dd9';g.strokeStyle='#ffad60';g.lineWidth=2.5;
    g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fill();g.stroke();
    const count=quality===0?5:9;
    for(let i=0;i<count;i++){
        const angle=i*2.39996, distance=r*.72*Math.sqrt(i/count);
        const height=8+5*(1+Math.sin(i*1.9-life*.22));
        const px=Math.cos(angle)*distance,py=Math.sin(angle)*distance;
        g.fillStyle=i%2===0?'#ffd285':theme?.light||'#ff814e';
        g.beginPath();g.moveTo(px-5,py);
        g.quadraticCurveTo(px-7,py-height*.45,px+2,py-height);
        g.quadraticCurveTo(px+1,py-height*.5,px+6,py-3);
        g.quadraticCurveTo(px+7,py+6,px-5,py);g.fill();
    }
    g.restore();
}
