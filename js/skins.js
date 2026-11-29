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
const signatureShapes=[
 'M-1 .55L-.83-.6-.4-.97.4-.97.83-.6 1 .55.44 .92-.44 .92Z',
 'M-1 .06L-.8-.72-.2-.94.78-.73 1 .1.61 .83-.63 .83Z',
 'M-1 .38L-.92-.05-.68-.62-.76-1-.12-.73.62-.87.89-.32 1 .43.39 .92-.49 .88Z',
 'M-1 .68L-.85-.5-.46-.83 0-1 .46-.83.85-.5 1 .68.46 .88-.46 .88Z',
 'M-1 .36L-.7-.4-.4-.92 0-.72.4-.92.7-.4 1 .36.6 .92-.6 .92Z',
 'M-1 .04L-.65-.72 0-1 .65-.72 1 .04.65 .75 0 .98-.65 .75Z',
 'M-1 .52L-.94-.45-.55-.66-.36-.94.4-.94.58-.66.94-.45 1 .52.54 .9-.54 .9Z',
 'M-1 .2Q-.97-.71-.4-.89Q0-1.25.4-.89Q.97-.71 1 .2L.7 .8.24 .94-.24 .94-.7 .8Z'
].map(d=>new Path2D(d));
const signatureGear=[
 'M-.65-.36H.65M-.51-.15H.51M-.19 .53H.19',
 'M-.58-.46L-.28 .5 .06-.22 .57 .55M-.64 .63H.68',
 'M-.55-.35L0-.61.55-.35.35 .5 0 .64-.35 .5Z M-.16 .13h.32',
 'M-.62 .23Q0-.89 .62 .23M-.56 .29H.56M-.28 .54H.28',
 'M-.54-.34h.4v.34h-.4zM.14-.34h.4v.34h-.4zM-.1 .39h.2',
 'M0-.57L.49-.09 0 .49-.49-.09Z M-.15-.09H.15',
 'M-.57 .53L0-.55.57 .53M-.37 .18h.74',
 'M-.62-.38H.28L.57-.09.28 .20H-.62Z M-.39 .43H.34'
].map(d=>new Path2D(d));
const signatureFighters=Object.keys(signatureSkinNames);
const signatureDesigns=Object.fromEntries(signatureFighters.map((fighter,i)=>[
 fighter,{shell:signatureShapes[i%8],gear:signatureGear[Math.floor(i/8)],badge:(i%5)-2}
]));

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

function drawFighterBody(brush,x,y,radius,fighter,skin){
    const appearance=fighterAppearance(fighter,skin);
    brush.save();brush.translate(x,y);
    brush.fillStyle=appearance.fill;brush.strokeStyle=appearance.trim;brush.lineWidth=3;
    if(appearance.signature){
        const {shell,gear,badge}=appearance.signature;
        brush.scale(radius,radius);
        brush.lineWidth=.105;brush.fill(shell);brush.stroke(shell);
        brush.strokeStyle=BRAWLERS[fighter].color;
        brush.lineCap='round';brush.lineWidth=.16;brush.stroke(gear);
        brush.fillStyle=appearance.trim;
        brush.beginPath();brush.arc(badge*.23,-.72,.07,0,Math.PI*2);brush.fill();
        brush.restore();return;
    }
    brush.beginPath();brush.arc(0,0,radius,0,Math.PI*2);brush.fill();brush.stroke();
    if(appearance.mark){
        brush.strokeStyle=BRAWLERS[fighter].color;brush.lineWidth=Math.max(2,radius*.17);
        brush.beginPath();
        if(appearance.mark==='bolt'){
            brush.moveTo(radius*.35,-radius*.65);brush.lineTo(-radius*.35,0);
            brush.lineTo(radius*.28,0);brush.lineTo(-radius*.25,radius*.62);
        }else{
            brush.moveTo(-radius*.62,radius*.50);brush.lineTo(radius*.50,-radius*.62);
            brush.moveTo(-radius*.24,radius*.65);brush.lineTo(radius*.66,-radius*.25);
        }
        brush.stroke();
    }
    brush.restore();
}

function syncSkinMenu(fighter){
    const selector=document.getElementById('skin-choice');
    if(!selector.options.length)fighterSkins.forEach((skin,i)=>selector.add(new Option(skin.name,String(i))));
    selector.options[2].textContent=signatureSkinNames[fighter]||fighterSkins[2].name;
    selector.value=String(selectedFighterSkin(fighter));
    const preview=document.getElementById('char-preview');
    const appearance=fighterAppearance(fighter);
    preview.dataset.skin=selector.value;
    const previewCanvas=document.getElementById('skin-preview');
    previewCanvas.hidden=selector.value!=='2';
    document.getElementById('crest').hidden=!previewCanvas.hidden;
    if(!previewCanvas.hidden){
        const brush=previewCanvas.getContext('2d');
        brush.clearRect(0,0,96,96);
        drawFighterBody(brush,48,48,38,fighter,2);
    }
    preview.style.setProperty('--accent',appearance.fill);
    preview.style.setProperty('--skin-trim',appearance.trim);
    preview.style.setProperty('--skin-emblem',BRAWLERS[fighter].color);
}
