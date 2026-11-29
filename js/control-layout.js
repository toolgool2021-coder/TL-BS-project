const layoutDialog=document.getElementById('control-layout');
const layoutBoard=document.getElementById('layout-board');
const layoutDevice=document.getElementById('layout-device');
const layoutNames={move:'Ходьба',attack:'Атака',super:'Ульта',gadget:'Гаджет'};
const layoutDefaults={move:[.15,.78],attack:[.73,.81],super:[.91,.62],gadget:[.59,.59]};
let layouts={};
try{layouts=JSON.parse(localStorage.getItem('tlbs.controls.layout'))||{};}catch{}
const layoutClamp=value=>Math.max(.03,Math.min(.97,value));

function controlSize(name,device=touchControls?'touch':'mouse'){
    const value=layouts[device]?.sizes?.[name];
    return Number.isFinite(value)?Math.max(.7,Math.min(1.65,value)):1;
}
function controlHome(name,width=canvas.width,height=canvas.height,device=touchControls?'touch':'mouse'){
    const saved=layouts[device]?.[name];
    const [x,y]=Array.isArray(saved)&&saved.length===2&&saved.every(Number.isFinite)?saved:layoutDefaults[name];
    const bounded=(fraction,length)=>Math.max(Math.min(34*controlSize(name,device),length/2),Math.min(length-Math.min(34*controlSize(name,device),length/2),layoutClamp(fraction)*length));
    return {x:bounded(x,width),y:bounded(y,height)};
}

function applyControlLayout(){
    const item=document.getElementById('tlbs-gadget');
    const {x,y}=controlHome('gadget',innerWidth,innerHeight);
    Object.assign(item.style,{width:56*controlSize('gadget')+'px',height:56*controlSize('gadget')+'px',minWidth:'0',minHeight:'0',left:x+'px',top:y+'px',right:'auto',bottom:'auto',transform:'translate(-50%,-50%)'});
}

function drawLayoutEditor(){
    document.getElementById('layout-keys').hidden=layoutDevice.value!=='mouse';
    for(const button of layoutBoard.children){
        const pos=controlHome(button.dataset.control,layoutBoard.clientWidth,layoutBoard.clientHeight,layoutDevice.value);
        button.style.scale=controlSize(button.dataset.control,layoutDevice.value);
        button.style.left=pos.x+'px';button.style.top=pos.y+'px';
    }
}

function saveControlPosition(name,x,y){
    const device=layoutDevice.value;
    layouts[device]={...layouts[device],[name]:[layoutClamp(x),layoutClamp(y)]};
    try{localStorage.setItem('tlbs.controls.layout',JSON.stringify(layouts));}catch{}
    drawLayoutEditor();
    applyControlLayout();
}

for(const [name,label] of Object.entries(layoutNames)){
    const button=document.createElement('button');
    button.type='button';button.dataset.control=name;button.textContent=label;
    button.addEventListener('pointerdown',e=>{if(e.button===0)button.setPointerCapture(e.pointerId);});
    button.addEventListener('pointermove',e=>{
        if(!button.hasPointerCapture(e.pointerId))return;
        const r=layoutBoard.getBoundingClientRect();
        saveControlPosition(name,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
    });
    button.addEventListener('keydown',e=>{
        const offset={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
        if(!offset)return;
        e.preventDefault();
        const {clientWidth:w,clientHeight:h}=layoutBoard;
        const {x,y}=controlHome(name,w,h,layoutDevice.value);
        saveControlPosition(name,(x+offset[0]*10)/w,(y+offset[1]*10)/h);
    });
    layoutBoard.append(button);
}
const layoutSize=document.getElementById('layout-size');
const layoutTarget=document.getElementById('layout-target');
function syncLayoutSize(){layoutSize.value=controlSize(layoutTarget.value,layoutDevice.value);}
layoutTarget.onchange=syncLayoutSize;
layoutDevice.onchange=()=>{drawLayoutEditor();syncLayoutSize();};
layoutSize.oninput=()=>{
    const device=layoutDevice.value;
    layouts[device]??={};
    layouts[device].sizes={...layouts[device].sizes,[layoutTarget.value]:Number(layoutSize.value)};
    try{localStorage.setItem('tlbs.controls.layout',JSON.stringify(layouts));}catch{}
    drawLayoutEditor();syncLayoutSize();applyControlLayout();
};
document.getElementById('layout-reset').onclick=()=>{
    delete layouts[layoutDevice.value];
    if(layoutDevice.value==='mouse'){
        bindings={...defaultBindings};
        saveBindings();
        drawLayoutKeys();
    }
    try{localStorage.setItem('tlbs.controls.layout',JSON.stringify(layouts));}catch{}
    drawLayoutEditor();syncLayoutSize();applyControlLayout();
};
document.getElementById('layout-open').onclick=()=>{
    layoutDevice.value=touchControls?'touch':'mouse';
    layoutDialog.showModal();drawLayoutEditor();syncLayoutSize();
};
window.addEventListener('resize',()=>{
    applyControlLayout();
    if(layoutDialog.open)drawLayoutEditor();
});

const keyLabels={up:'Вверх',down:'Вниз',left:'Влево',right:'Вправо',super:'Ульта',gadget:'Гаджет',pins:'Пины'};
const layoutKeys=document.getElementById('layout-keys');
function saveBindings(){
    try{localStorage.setItem('tlbs.keys',JSON.stringify(bindings));}catch{}
}
function drawLayoutKeys(){
    for(const button of layoutKeys.children){
        const action=button.dataset.action;
        button.textContent=keyLabels[action]+' · '+bindings[action].replace(/^Key/,'');
        delete button.dataset.waiting;
    }
}
for(const action of Object.keys(keyLabels)){
    const button=document.createElement('button');
    button.type='button';button.className='btn';button.dataset.action=action;
    button.onclick=()=>{
        drawLayoutKeys();button.dataset.waiting='1';button.textContent='Нажми клавишу';
    };
    button.onblur=drawLayoutKeys;
    button.onkeydown=e=>{
        if(!button.dataset.waiting||!e.code||e.code==='Tab'||e.code==='Escape')return;
        e.preventDefault();e.stopPropagation();
        const conflict=Object.keys(bindings).find(key=>key!==action&&bindings[key]===e.code);
        if(conflict)bindings[conflict]=bindings[action];
        bindings[action]=e.code;
        saveBindings();drawLayoutKeys();
    };
    layoutKeys.append(button);
}
drawLayoutKeys();
