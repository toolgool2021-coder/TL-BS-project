const fighterSkins = [
    {name:'Классика', fill:null, trim:'#ffffff', mark:null},
    {name:'Неон', fill:'#242342', trim:'#79efff', mark:'bolt'},
    {name:'Авторский', fill:'#252932', trim:'#f6c269', mark:'signature'}
];
const signatureSkinNames={
 Shelly:'Следопыт',Colt:'Шериф заката',El_Primo:'Чемпион арены',Barley:'Стеклодув',
 Brock:'Орбитальный пилот',Dynamike:'Шахтёр',Mortis:'Ночной дирижёр',Stu:'Турбокаскадёр',
 Darryl:'Бочонок-броненосец',Nani:'Смотритель орбиты',Max:'Курьер света',Crow:'Ворон-скаут',
 Tara:'Архивариус карт',Gene:'Хранитель фонаря',Bibi:'Капитан двора',Bull:'Ледокол',
 Jessie:'Мастер антенн',Bo:'Лесной дозор',Tick:'Навигационная мина',Rosa:'Садовник джунглей',
 Rico:'Кристальный автомат',Frank:'Каменный звонарь',Poco:'Маэстро масок',Nita:'Дух медведя',
 Piper:'Лунный парашют',Pam:'Ремонтная бригада',Leon:'Листовой лазутчик',Spike:'Колючий геод',
 Sandy:'Проводник сна',Edgar:'Шарф-комета',Colette:'Полевой каталог',Emz:'Ночной эфир',
 Bea:'Королева сот',Gale:'Полярный техник',Surge:'Ретро-терминал',Fang:'Мастер шага',
 Buzz:'Патруль рифа',Chester:'Шут звонков',Cordelius:'Грибной дозор',Kit:'Космокот',
 Griff:'Кассир звёзд',Bonnie:'Пушечный пилот',Kestrel:'Перехватчик',Basalt:'Вулканический страж',
 Lumen:'Маячник',Vortex:'Штормовой навигатор',Ember:'Кузнец углей',Meridian:'Картограф разломов',
 Meeple:'Гроссмейстер',Sam:'Кузнец рукавиц',Pearl:'Чайная печь',Byron:'Лекарь тумана',Rytma:'Розовый резонанс',Inertia:'Разогретый ротор'
};
// Each fighter combines a body, headpiece and carried item.
const fighterModels={
 Shelly:['hood','shotgun',1],Colt:['hat','twins',.89],El_Primo:['mask','gloves',1.22],
 Barley:['cylinder','bottle',.95],Brock:['visor','launcher',.89],Dynamike:['helmet','sticks',1.02],
 Mortis:['hat','spade',.91],Stu:['visor','wheel',1],Darryl:['barrel','twins',1.17],
 Nani:['lens','orbs',1],Max:['helmet','blaster',.84],Crow:['beak','blades',.81],
 Tara:['hood','cards',.96],Gene:['crown','lamp',.98],Bibi:['cap','bat',1.02],
 Bull:['mohawk','shotgun',1.24],Jessie:['cap','blaster',.9],Bo:['horns','bow',1.12],
 Tick:['lens','mines',1.03],Rosa:['petals','gloves',1.18],Rico:['cylinder','blaster',.98],
 Frank:['helmet','hammer',1.27],Poco:['hat','lute',.92],Nita:['ears','claws',.97],
 Piper:['hat','umbrella',.91],Pam:['helmet','launcher',1.24],Leon:['hood','blades',.85],
 Spike:['petals','orbs',1.05],Sandy:['hood','wrap',.93],Edgar:['mohawk','wrap',.86],
 Colette:['visor','book',.92],Emz:['mohawk','bottle',.94],Bea:['hood','stinger',.85],
 Gale:['helmet','bottle',1.14],Surge:['crown','launcher',1.1],Fang:['cap','kicks',.97],
 Buzz:['lens','hook',1.13],Chester:['horns','bells',.98],Cordelius:['petals','spore',1.02],
 Kit:['ears','claws',.78],Griff:['cylinder','cards',1.11],Bonnie:['helmet','cannon',1.13],
 Kestrel:['beak','twins',.87],Basalt:['horns','hammer',1.19],Lumen:['crown','lamp',.91],
 Vortex:['visor','orbs',.94],Ember:['mohawk','spore',.94],Meridian:['mask','staff',.89],
 Meeple:['cylinder','dice',.97],Sam:['cap','gauntlets',1.16],Pearl:['barrel','cannon',1.21],
 Byron:['hat','staff',.86],Rytma:['horns','bells',.92],Inertia:['visor','wheel',1.2]
};
const signatureDesigns=Object.fromEntries(Object.entries(fighterModels).map(([id,[head,gear,build]])=>[
    id,{head,gear,build}
]));
const signatureOutfits={
    Crow:['beak','feathers'],Kestrel:['visor','feathers'],Basalt:['crystal','hammer'],
    Lumen:['lens','lantern'],Vortex:['horns','orbs'],Ember:['crystal','tongs'],
    Meridian:['crown','staff'],Meeple:['rook','dice'],Sam:['helmet','gauntlets'],
    Pearl:['chimney','cannon'],Byron:['hood','lantern'],Rytma:['petals','maces'],
    Inertia:['fin','wheel']
};
const selectedSkins = Object.create(null);

function selectedFighterSkin(fighter){
    if(!Object.hasOwn(selectedSkins,fighter)){
        let saved=0;
        try{saved=Number(localStorage.getItem('tlbs.skin.'+fighter));}catch{}
        selectedSkins[fighter]=fighterSkins[saved]?saved:0;
    }
    return selectedSkins[fighter];
}

function fighterAppearance(fighter,skin=selectedFighterSkin(fighter)){
    const style=fighterSkins[skin]||fighterSkins[0];
    return {fill:style.fill||BRAWLERS[fighter]?.color||'#d7e1ef',trim:style.trim,mark:style.mark,signature:style.mark==='signature'?signatureDesigns[fighter]:null};
}

function paintEllipse(brush,x,y,rx,ry,color,outline){
    brush.beginPath();brush.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    brush.fillStyle=color;brush.fill();
    if(outline){brush.strokeStyle=outline;brush.stroke();}
}

function paintPlate(brush,x,y,w,h,r,color,outline){
    const corner=Math.min(r,w/2,h/2);
    brush.beginPath();brush.moveTo(x+corner,y);
    brush.arcTo(x+w,y,x+w,y+h,corner);
    brush.arcTo(x+w,y+h,x,y+h,corner);
    brush.arcTo(x,y+h,x,y,corner);
    brush.arcTo(x,y,x+w,y,corner);brush.closePath();
    brush.fillStyle=color;brush.fill();
    if(outline){brush.strokeStyle=outline;brush.stroke();}
}

function paintWedge(brush,points,color,outline){
    brush.beginPath();brush.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2)brush.lineTo(points[i],points[i+1]);
    brush.closePath();brush.fillStyle=color;brush.fill();
    if(outline){brush.strokeStyle=outline;brush.stroke();}
}

function shade(brush,top,bottom,y1,y2){
    const finish=brush.createLinearGradient(0,y1,0,y2);
    finish.addColorStop(0,top);finish.addColorStop(1,bottom);
    return finish;
}

function drawHeadpiece(brush,head,accent,trim){
    const ink='#172433';
    const armor=shade(brush,trim,accent,-.88,.24);
    switch(head){
        case 'rook':
            paintPlate(brush,-.49,-.63,.98,.61,.09,armor,ink);
            for(const x of [-.35,0,.35])paintPlate(brush,x-.11,-.86,.22,.26,.035,armor,ink);
            break;
        case 'chimney':
            paintPlate(brush,-.52,-.65,1.04,.68,.21,armor,ink);
            paintPlate(brush,.14,-.96,.27,.44,.05,ink);
            paintPlate(brush,.1,-.98,.37,.13,.055,trim,ink);
            break;
        case 'fin':
            paintWedge(brush,[-.57,-.34,-.39,-.67,0,-.83,.39,-.67,.57,-.34,.31,.02,-.31,.02],armor,ink);
            paintWedge(brush,[-.13,-.49,.04,-1.01,.22,-.5],trim,ink);
            break;
        case 'crystal':
            paintWedge(brush,[-.53,-.36,-.45,-.83,-.13,-.59,.08,-.91,.43,-.73,.55,-.33,0,.05],armor,ink);
            paintWedge(brush,[.08,-.91,.22,-.57,0,-.26],trim);
            break;
        case 'ears':
            for(const x of [-1,1])paintWedge(brush,[x*.19,-.41,x*.49,-.86,x*.58,-.26],armor,ink);
            break;
        case 'horns':
            for(const x of [-1,1])paintWedge(brush,[x*.24,-.5,x*.62,-.76,x*.57,-.34,x*.35,-.26],armor,ink);
            break;
        case 'hat':
            paintEllipse(brush,0,-.29,.68,.31,ink);
            paintPlate(brush,-.37,-.79,.74,.56,.16,armor,ink);
            paintPlate(brush,-.39,-.36,.78,.11,.04,trim);
            break;
        case 'cap':
            paintPlate(brush,-.42,-.72,.84,.42,.18,armor,ink);
            paintEllipse(brush,0,.04,.49,.13,trim,ink);
            break;
        case 'crown':
            paintWedge(brush,[-.51,-.35,-.47,-.74,-.19,-.55,0,-.83,.21,-.55,.47,-.74,.51,-.35],armor,ink);
            break;
        case 'mohawk':
            paintWedge(brush,[-.38,-.49,-.32,-.7,-.14,-.82,.09,-.66,.35,-.71,.47,-.42],armor,ink);
            break;
        case 'petals':
            for(let i=0;i<7;i++){
                const a=i*Math.PI*2/7;
                paintEllipse(brush,Math.cos(a)*.43,-.27+Math.sin(a)*.43,.19,.19,armor,ink);
            }
            break;
        default:
            paintPlate(brush,-.47,-.72,.94,.73,.23,armor,ink);
            if(head==='cylinder'||head==='barrel')paintPlate(brush,-.52,-.56,1.04,.11,.05,trim,ink);
            if(head==='hood')paintWedge(brush,[-.46,-.5,0,-.85,.46,-.5],armor,ink);
    }
    if(head==='beak'){
        paintWedge(brush,[-.24,-.06,.24,-.06,.16,.13,0,.32,-.16,.13],trim,ink);
        paintPlate(brush,-.3,-.22,.6,.14,.06,ink);
        return;
    }
    if(head==='lens'){
        paintEllipse(brush,0,-.08,.3,.25,ink);
        paintEllipse(brush,0,-.095,.18,.15,trim);
        paintEllipse(brush,-.045,-.145,.05,.042,'#fff');
        return;
    }
    const covered=['visor','mask','helmet','barrel','cylinder','rook','chimney','fin','crystal'].includes(head);
    paintPlate(brush,-.34,-.24,.68,.38,.14,covered?ink:'#e1ab84',ink);
    for(const x of [-.14,.14])paintEllipse(brush,x,-.1,.057,.075,covered?trim:ink);
    if(!covered)paintPlate(brush,-.095,.045,.19,.038,.02,'#794939');
}

function drawGear(brush,gear,accent,trim){
    const ink='#172433', metal=shade(brush,trim,accent,-.2,.8);
    switch(gear){
        case 'feathers':
            for(const side of [-1,1]){
                paintWedge(brush,[side*.38,.06,side*.92,-.28,side*.84,.19,side*.71,.51,side*.53,.72],metal,ink);
                paintWedge(brush,[side*.68,.14,side*.87,-.17,side*.74,.28],trim);
            }
            return;
        case 'maces':
            for(const side of [-1,1]){
                const x=side*.66;
                paintPlate(brush,x-.07,.17,.14,.48,.04,ink);
                paintWedge(brush,[x-.23,.59,x-.13,.4,x+.17,.43,x+.24,.64,x+.04,.84,x-.17,.77],metal,ink);
            }
            return;
        case 'twins': case 'blades': case 'gloves': case 'gauntlets': case 'claws':
            for(const side of [-1,1]){
                const x=side*.64;
                if(gear==='blades'||gear==='claws'){
                    paintWedge(brush,[x-.12,.34,x+.12,.34,x,.87],metal,ink);
                }else if(gear==='twins'){
                    paintPlate(brush,x-.1,.25,.2,.61,.05,metal,ink);
                    paintPlate(brush,x-.06,.65,.12,.12,.03,ink);
                }else{
                    paintPlate(brush,x-.18,.28,.36,.4,.13,metal,ink);
                    paintPlate(brush,x-.12,.53,.24,.08,.035,trim,ink);
                }
            }
            return;
        case 'wheel':
            paintPlate(brush,-.43,.4,.86,.37,.12,ink,trim);
            for(const x of [-.25,0,.25])paintPlate(brush,x-.035,.45,.07,.23,.025,accent);
            return;
        case 'orbs': case 'mines': case 'bells':
            for(const x of [-.64,.64]){
                paintEllipse(brush,x,.38,.18,.19,metal,ink);
                paintEllipse(brush,x-.045,.33,.047,.042,trim);
            }
            return;
        case 'bow': case 'umbrella':
            brush.save();brush.translate(.61,.43);
            brush.strokeStyle=trim;brush.lineWidth=.075;brush.beginPath();
            brush.ellipse(0,0,.21,.38,-.35,-1.55,1.72);brush.stroke();
            brush.beginPath();brush.moveTo(-.12,-.36);brush.lineTo(.12,.36);brush.stroke();
            brush.restore();return;
        case 'dice':
            brush.save();brush.translate(.66,.45);brush.rotate(-.35);
            paintPlate(brush,-.19,-.19,.38,.38,.047,metal,ink);
            for(const [x,y] of [[-.1,-.1],[0,0],[.1,.1]])paintEllipse(brush,x,y,.025,.025,ink);
            brush.restore();return;
        case 'cards': case 'book':
            brush.save();brush.translate(.65,.43);brush.rotate(-.34);
            paintPlate(brush,-.15,-.23,.3,.46,.055,metal,ink);
            paintPlate(brush,-.085,-.1,.17,.2,.04,trim,ink);
            brush.restore();return;
    }
    brush.save();brush.translate(.65,.37);brush.rotate(-.22);
    paintPlate(brush,-.095,-.21,.19,.64,.05,metal,ink);
    if(['launcher','cannon','shotgun','blaster','stinger'].includes(gear)){
        paintPlate(brush,-.15,.02,.30,.46,.07,metal,ink);
        paintPlate(brush,-.09,.32,.18,.11,.025,ink);
        paintPlate(brush,-.12,.095,.24,.055,.02,trim);
    }else if(gear==='lantern'){
        paintPlate(brush,-.18,.01,.36,.28,.07,trim,ink);
        paintPlate(brush,-.025,.025,.05,.25,.02,ink);
    }else if(gear==='tongs'){
        paintWedge(brush,[-.08,.26,-.24,.51,-.11,.72,0,.49,.12,.72,.24,.51,.09,.26],metal,ink);
    }else if(['bottle','lamp','spore','lute'].includes(gear)){
        paintEllipse(brush,0,.2,.2,.23,metal,ink);
        paintEllipse(brush,-.04,.11,.05,.045,trim);
    }else if(gear==='hammer'||gear==='spade'){
        paintPlate(brush,-.22,.24,.44,.26,.065,metal,ink);
    }else{
        paintWedge(brush,[-.13,.28,0,.57,.14,.28],metal,ink);
    }
    brush.restore();
}

function drawFighterBody(brush,x,y,radius,fighter,skin,pose={}){
    const appearance=fighterAppearance(fighter,skin);
    const model=signatureDesigns[fighter]||{head:'helmet',gear:'blaster',build:1};
    const [head,gear]=(skin===2&&signatureOutfits[fighter])||[model.head,model.gear];
    const {build}=model;
    const accent=BRAWLERS[fighter]?.color||'#8ed0ed';
    const trim=appearance.trim;
    const ink='#15212f';
    const gait=Math.sin(pose.phase||0)*(pose.walk||0);
    const bob=Math.abs(gait)*.055;
    brush.save();brush.translate(x,y);
    if(!pose.altitude)paintEllipse(brush,0,3,radius*.93,radius*.66,'#10202955');
    brush.rotate((pose.facing??Math.PI/2)-Math.PI/2);
    brush.scale(radius*build,radius*1.11);brush.lineWidth=.067;
    const suit=shade(brush,skin===1?'#56628e':accent,skin===2?'#262d3b':'#202a39',-.68,.73);
    for(const side of [-1,1]){
        const stride=side*gait*.23;
        paintPlate(brush,side*.25-.17,.42+stride,.34,.43,.13,'#243647',ink);
        paintPlate(brush,side*.25-.13,.64+stride,.26,.08,.035,trim);
    }
    brush.translate(0,-bob);
    if(skin===2){
        const mantle=shade(brush,accent,'#2e344a',-.5,.63);
        for(const side of [-1,1]){
            if(build>=1.08){
                paintWedge(brush,[side*.33,-.26,side*.65,-.34,side*.78,-.02,side*.65,.25,side*.34,.16],mantle,ink);
            }else if(build<.94){
                paintWedge(brush,[side*.4,.19,side*.79,.49,side*.62,-.37,side*.19,-.18],mantle,ink);
            }else{
                paintPlate(brush,side*.53-.15,-.34,.3,.65,.12,mantle,ink);
            }
        }
    }
    paintPlate(brush,-.42,-.18,.84,.84,.21,suit,ink);
    for(const side of [-1,1]){
        paintEllipse(brush,side*.48,.10,.18,.26,suit,ink);
        paintPlate(brush,side*.49-.08,.14,.16,.24,.07,accent,ink);
    }
    paintPlate(brush,-.37,.39,.74,.11,.035,ink);
    if(skin===2){
        paintWedge(brush,[-.44,.22,-.25,-.06,.25,-.06,.44,.22,.28,.39,-.28,.39],accent,ink);
        paintPlate(brush,-.13,.35,.26,.11,.04,trim,ink);
    }else if(skin===1){
        paintPlate(brush,-.23,.16,.46,.1,.04,trim);
    }else{
        paintEllipse(brush,0,.23,.1,.1,trim,ink);
    }
    paintEllipse(brush,0,-.29,.49,.49,suit,ink);
    drawHeadpiece(brush,head,accent,trim);
    drawGear(brush,gear,accent,trim);
    brush.restore();
}

function facingAngle(from,to,amount){
    const delta=Math.atan2(Math.sin(to-from),Math.cos(to-from));
    return from+delta*amount;
}

function animateFighter(actor,from){
    const dx=actor.x-from.x,dy=actor.y-from.y;
    const travel=Math.hypot(dx,dy);
    actor.walk=actor.walk||0;
    actor.phase=actor.phase||0;
    if(travel>.15&&travel<65&&!actor.out){
        const direction=Math.atan2(dy,dx);
        const angle=facingAngle(actor.facing??direction,direction,.34);
        actor.facing=Math.atan2(Math.sin(angle),Math.cos(angle));
        actor.phase+=Math.min(travel,11)*.17;
        actor.walk=Math.min(1,actor.walk+.19);
    }else actor.walk=Math.max(0,actor.walk-.18);
}

function syncSkinMenu(fighter){
    const selector=document.getElementById('skin-choice');
    if(!selector.options.length)fighterSkins.forEach((skin,i)=>selector.add(new Option(skin.name,String(i))));
    selector.options[2].textContent=signatureSkinNames[fighter]||fighterSkins[2].name;
    selector.value=String(selectedFighterSkin(fighter));
    const {name}=skinFxProfile(fighter,Number(selector.value));
    document.getElementById('skin-effects-description').textContent=name+' · '+['лёгкий след','двойной след','рассеивание частиц'][Number(selector.value)];
    const preview=document.getElementById('char-preview');
    const appearance=fighterAppearance(fighter);
    preview.dataset.skin=selector.value;
    const previewCanvas=document.getElementById('skin-preview');
    previewCanvas.hidden=false;
    document.getElementById('crest').hidden=true;
    if(!previewCanvas.hidden){
        const brush=previewCanvas.getContext('2d');
        brush.clearRect(0,0,96,96);
        drawFighterBody(brush,48,49,32,fighter,Number(selector.value),{facing:.95});
    }
    preview.style.setProperty('--accent',appearance.fill);
    preview.style.setProperty('--skin-trim',appearance.trim);
    preview.style.setProperty('--skin-emblem',BRAWLERS[fighter].color);
}
