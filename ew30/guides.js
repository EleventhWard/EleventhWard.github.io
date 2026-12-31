(()=>{
const $=s=>document.querySelector(s),studio=$('#approach'),grid=$('#approach .grid'),title=$('#approach h3');
const btn=document.createElement('button'),layer=document.createElement('div'),exit=document.createElement('button');
btn.id='gridTrigger';title.replaceChildren(btn);
layer.id='guides';layer.setAttribute('aria-hidden','true');exit.id='gridExit';exit.hidden=true;
document.body.append(layer,exit);
let pinned=false,over=false,focused=false,blocked=false,raf;
function measure(){
 raf=0;
 if(!layer.classList.contains('show'))return;
 const rect=grid.getBoundingClientRect(),style=getComputedStyle(grid),gap=parseFloat(style.columnGap)||0,widths=style.gridTemplateColumns.split(' ').map(parseFloat);
 let x=rect.left,html='',round=Math.round;
 widths.forEach((w,i)=>{
 html+='<div class="strip" style="left:'+x+'px;width:'+w+'px"><span>'+String(i+1).padStart(2,'0')+'</span></div>';x+=w+gap
 });
 const de=document.documentElement.lang==='de';
 const detail=widths.length+' × '+round(widths[0])+' PX  /  '+(de?'ABSTAND ':'GUTTER ')+round(gap)+' PX';
 html+='<div class="measure" style="left:'+rect.left+'px;width:'+rect.width+'px"><span>'+detail+'</span></div>';
 if(rect.left>73)html+='<div class="measure margin" style="width:'+rect.left+'px"><span>'+round(rect.left)+' PX</span></div>';
 const lines=[studio,grid,$('#contact'),$('#contact .grid'),$('.way'),$('#heading30')];
 for(const el of lines){
 const y=el.getBoundingClientRect().top;
 if(y<74||y>innerHeight)continue;
 html+='<div class="datum" style="top:'+y+'px;left:'+rect.left+'px;width:'+rect.width+'px"></div>';
 }
 layer.innerHTML=html;
}
function schedule(){if(!raf&&layer.classList.contains('show'))raf=requestAnimationFrame(measure)}
function sync(){
 const active=!studio.hidden&&!blocked&&(pinned||over||focused),de=document.documentElement.lang==='de';
 const desc=title.nextElementSibling;desc.textContent=de?'Zwölf Spalten verbinden die Überschrift mit den Texten und Kontaktdaten darunter. Blende das Raster ein und folge den Linien.':'Twelve columns connect the headline, the text and the contact details below. Reveal the grid and follow the left edge of this paragraph down the page.';
 btn.textContent=de?'Alles beginnt mit einem Raster.':'Everything begins with a grid.';
 btn.dataset.hint=pinned?(de?'Ausblenden':'Hide grid'):(de?'Raster zeigen':'Show grid');
 btn.setAttribute('aria-pressed',String(pinned));btn.setAttribute('aria-label',btn.textContent+' '+btn.dataset.hint);
 exit.hidden=!pinned;exit.textContent=de?'Raster schließen ×':'Close grid ×';
 layer.classList.toggle('show',active);schedule()
}
function dismiss(){pinned=false;blocked=true;sync()}
btn.onpointerenter=e=>{if(e.pointerType==='mouse'){blocked=false;over=true;sync()}};
btn.onpointerleave=()=>{over=false;sync()};
btn.onfocus=()=>{focused=btn.matches(':focus-visible');blocked=false;sync()};
btn.onblur=()=>{focused=false;sync()};
btn.onclick=()=>{if(pinned)return dismiss();blocked=false;pinned=true;sync()};
exit.onclick=dismiss;
addEventListener('keydown',e=>{if(e.key==='Escape')dismiss()});
addEventListener('ew-layout',()=>{over=focused=false;dismiss()});
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
new ResizeObserver(schedule).observe(grid);
new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
sync()
})();


/* 11W / Type in Motion — native family specimens */
;(()=>{
'use strict';
const root=document.documentElement, $=(s,p=document)=>p.querySelector(s);
if($('#ewProof'))return;
const de=()=>root.lang==='de',say=(en,du)=>de()?du:en;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const faces=['BER11N','Sustain','MUN11CH','REGA11'];
const cuts=[[300,700],[400],[300,600,700],[500,900]];
const labels={300:'Light',400:'Regular',500:'Medium',600:'Semibold',700:'Bold',900:'Black'};
const styles=document.createElement('style');
styles.textContent=`
/* 11W desktop cursor. The arrow tip is the click point. */
@media (hover:hover) and (pointer:fine) and (forced-colors:none){
 html{--ew-arrow:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2226%22%20height%3D%2226%22%20viewBox%3D%220%200%2026%2026%22%3E%3Ccircle%20cx%3D%2213%22%20cy%3D%2213%22%20r%3D%2212%22%20fill%3D%22black%22%20stroke%3D%22white%22%20stroke-opacity%3D%22.62%22/%3E%3Cpath%20d%3D%22M4%2013H21M13%205L21%2013L13%2021%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%222%22/%3E%3C/svg%3E") 21 13}
 html[data-theme=dark]{--ew-arrow:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2226%22%20height%3D%2226%22%20viewBox%3D%220%200%2026%2026%22%3E%3Ccircle%20cx%3D%2213%22%20cy%3D%2213%22%20r%3D%2212%22%20fill%3D%22white%22%20stroke%3D%22black%22%20stroke-opacity%3D%22.62%22/%3E%3Cpath%20d%3D%22M4%2013H21M13%205L21%2013L13%2021%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%222%22/%3E%3C/svg%3E") 21 13}
 html,body,body *{cursor:var(--ew-arrow),auto!important}
 html body :is(a[href],button,summary,select,label[for],[role=button]){cursor:var(--ew-arrow),pointer!important}
 html body :is(textarea,input:not([type=range],[type=button],[type=submit],[type=checkbox],[type=radio],[type=color],[type=file]),[contenteditable]:not([contenteditable=false]),[contenteditable=true] *){cursor:text!important}
 html body :is(input[type=range],.cmp-stage,.cmp-stage *,.pj-split){cursor:ew-resize!important}
 html body :is(:disabled,:disabled *,[aria-disabled=true]){cursor:not-allowed!important}
 html body :is(video,audio,iframe){cursor:auto!important}
}

body:has(#ewProof[open]){overflow:hidden}
.ewProofLink{background:transparent;border:0;padding:0;cursor:pointer;display:inline-flex;align-items:center;gap:9px;min-height:44px;color:var(--accent,#0016ef);font:12px var(--mono,monospace);text-transform:uppercase;letter-spacing:.04em}
.ewProofLink:before{content:"";width:12px;height:12px;background:currentColor;clip-path:polygon(0 0,100% 50%,0 100%)}
.ewProofLink:hover{text-decoration:underline;text-underline-offset:4px}
.tt-shell-head:has(.ewProofLink){flex-wrap:wrap;row-gap:2px}
#ewProof{--paper:#f6f5ef;--ink:#0d0d0e;--blue:#081be6;--pad:clamp(14px,2vw,40px);position:fixed;inset:0;background:var(--paper);color:var(--ink);font:600 16px/1.1 MUN11CH,Arial,sans-serif;max-width:none;max-height:none;width:100%;height:100dvh;overflow:auto;overscroll-behavior:contain;margin:0;padding:0;border:0}
[data-theme=dark] #ewProof{--paper:#111113;--ink:#faf9f3}
#ewProof[open]{display:flex;flex-direction:column}
#ewProof::backdrop{background:#111}
#ewProof *{box-sizing:border-box}
#ewProof [hidden]{display:none!important}
#ewProof :is(button,select,input){font:inherit;color:inherit;cursor:pointer;min-width:0;min-height:44px;background:transparent;border-radius:0;margin:0;padding:0;border:none}
#ewProof :is(button,select,input):focus-visible{outline:2px solid currentColor;outline-offset:-2px}
#ewProof button:not(.eBand,.eShow):hover{text-decoration:underline;text-underline-offset:5px}
#ewProof .eTop,#ewProof .eBottom,#ewProof .eTools{display:flex;align-items:center;gap:clamp(12px,2vw,35px);padding:8px var(--pad);flex-wrap:wrap}
#ewProof .eTop{border-bottom:1px solid}
#ewProof .eLogo{font:700 clamp(23px,2.2vw,46px)/1 'NHG Display',Arial;letter-spacing:-.05em;margin-right:auto}
#ewProof .eLogo i{color:var(--accent);font-style:normal}
#ewProof small,#ewProof .eHelp,#ewProof .eMark,#ewProof .eTip{font:12px/1.3 var(--mono,monospace);letter-spacing:.045em;text-transform:uppercase}
#ewProof .eWall{flex:1;display:grid;grid-template-rows:repeat(4,minmax(106px,1fr));min-height:424px}
#ewProof .eBand{background:var(--bg);color:var(--fg);position:relative;display:block;width:100%;overflow:hidden;container-type:size;isolation:isolate;touch-action:pan-y;user-select:none;text-align:left}
#ewProof .eBand:nth-child(1){--bg:#0b20ed;--fg:#faf9f3}
#ewProof .eBand:nth-child(2){--bg:#d6d8e1;--fg:#101010}
#ewProof .eBand:nth-child(3){--bg:#101011;--fg:#f6f5ef}
#ewProof .eBand:nth-child(4){--bg:#f5f4ed;--fg:#061dec}
#ewProof.pop .eBand:nth-child(1){--bg:#ff5834;--fg:#130e12}
#ewProof.pop .eBand:nth-child(2){--bg:#ffcce6;--fg:#18101d}
#ewProof.pop .eBand:nth-child(3){--bg:#a18aff;--fg:#101010}
#ewProof.pop .eBand:nth-child(4){--bg:#ffdb32;--fg:#101010}
#ewProof .eBand:before,#ewProof .eSpec:before{content:'';position:absolute;inset:0;background:radial-gradient(currentColor .8px,transparent 1px) center/18px 18px;opacity:.28;pointer-events:none;z-index:-1}
#ewProof .eLane{position:absolute;inset:0 clamp(38px,4vw,84px);border-inline:1px solid;overflow:hidden;display:flex;align-items:center}
#ewProof .eRun{display:flex;white-space:nowrap;align-items:center;line-height:1;font-family:var(--face);font-size:min(111cqh,37cqw);font-weight:var(--weight);letter-spacing:var(--space,-.055em);width:max-content;will-change:transform}
#ewProof .eRun span{display:block;padding-inline:.14em;flex:none}
#ewProof .eMark,#ewProof .eArrow{position:absolute;top:0;height:100%;display:grid;place-items:center;width:clamp(38px,4vw,84px);left:0}
#ewProof .eArrow{left:auto;right:0}
#ewProof .eArrow svg{width:20px}
#ewProof .eBand:is(:hover,:focus-visible) .eArrow{background:var(--fg);color:var(--bg)}
#ewProof .eBottom{border-top:1px solid}
#ewProof .eHelp{margin-right:auto}
#ewProof .eBottom button[aria-pressed=true]{text-decoration:underline;text-underline-offset:5px}
#ewProof .eSpec{flex:1;min-height:300px;display:flex;position:relative;isolation:isolate;background:#0b20ed;color:#fffdf6;overflow:hidden;container-type:size}
#ewProof.pop .eSpec{background:var(--tone);color:#111}
#ewProof .eShow{width:100%;display:grid;place-items:center;touch-action:pan-y;user-select:none;padding:20px}
#ewProof .eWords{display:block;width:max-content;white-space:pre;letter-spacing:var(--space,-.05em);font-family:var(--face);font-weight:var(--weight);line-height:1;text-align:center}
#ewProof .eTip{position:absolute;left:0;top:0;pointer-events:none;background:#111;color:white;display:block;padding:10px 13px}
#ewProof .eTools{border-top:1px solid;gap:8px 22px}
#ewProof .eTools select option{background:var(--paper);color:var(--ink)}
#ewProof .eWrite{min-width:0;flex:1 1 180px;display:flex;align-items:center;gap:12px}
#ewProof .eWrite input{width:100%;border-bottom:1px solid;cursor:text}
#ewProof .eCuts{display:flex;gap:4px}
#ewProof .eCuts button{padding-inline:12px;font-size:14px}
#ewProof .eCuts [aria-pressed=true]{background:var(--ink);color:var(--paper);outline-offset:-5px}

#ewProof{--dots:radial-gradient(color-mix(in srgb,currentColor 24%,transparent) .8px,transparent 1px) center/18px 18px}
#ewProof .eTop,#ewProof .eTools,#ewProof .eBottom{border:0}
#ewProof .eLogo i{color:inherit;opacity:.72}
#ewProof.single{--paper:#0b20ed;--ink:#fffdf6;background:var(--dots),var(--paper)}
#ewProof.single.pop{--paper:var(--tone);--ink:#111}
#ewProof.single .eSpec{background:transparent;color:inherit}
#ewProof.single .eSpec:before{display:none}
#ewProof.single .eShow:focus-visible{outline:2px dashed currentColor;outline-offset:-5px}
#ewProof.single .eShow:focus:not(:focus-visible){outline:none}
#ewProof .eWrite input::placeholder{color:currentColor;opacity:.85}
#ewProof .eWrite input{border-color:color-mix(in srgb,currentColor 48%,transparent)}
#ewProof:not(.single) .eTop{background:var(--dots),#0b20ed;color:#faf9f3}
#ewProof:not(.single) .eBottom{background:var(--dots),#f5f4ed;color:#061dec}
#ewProof.pop:not(.single) .eTop{background-color:#ff5834;color:#130e12}
#ewProof.pop:not(.single) .eBottom{background-color:#ffdb32;color:#101010}
@media(max-width:680px){
 #ewProof .eTop,#ewProof .eBottom,#ewProof .eTools{padding-block:4px;gap:0 14px;font-size:14px}
 #ewProof .eLogo{font-size:20px}
 #ewProof .eTop small{display:none}
 #ewProof .eHelp{flex-basis:100%;font-size:10px;padding-top:7px}
 #ewProof .eBottom{justify-content:space-between}
 #ewProof .eWrite{flex-basis:100%}
 #ewProof .eCuts button{padding-inline:7px;font-size:13px}
 #ewProof .eTools{justify-content:space-between}
 #ewProof .eWrite input{font-size:16px}
 #ewProof .eShow{padding:8px}
}
`;
styles.textContent+=`
#ewProof.single :is(.eTop,.eBottom,.eTools,.eFoot){background:none;border:0;box-shadow:none;color:inherit}
#ewProof.single .eFoot{display:flex;align-items:center;flex-wrap:wrap;padding:8px var(--pad);gap:0 clamp(16px,2vw,34px)}
#ewProof.single :is(.eTools,.eBottom){display:contents}
#ewProof.single .eWrite{flex:1 1 150px}
#ewProof.single .eWrite input{max-width:24ch;border:0}
#ewProof.single .eWrite input::placeholder{opacity:1;text-decoration:underline;text-underline-offset:5px}
#ewProof.single .eHelp{font-size:11px;letter-spacing:.025em}
#ewProof.single .eCuts [aria-pressed=true]{color:inherit;background:none;text-decoration:underline;text-underline-offset:6px}
#ewProof.single .eTop{padding-top:12px}
#ewProof.single .eShow{position:relative}
#ewProof .eGhost{position:absolute;inset:0;margin:auto;height:max-content;pointer-events:none}
#ewProof.single .eWords{line-height:1.075}
@media(max-width:1190px){
 #ewProof.single .eHelp{order:1;flex-basis:100%;text-align:center;padding:4px 0}
}
@media(max-width:800px){
 #ewProof.single .eFoot{gap:0 12px;justify-content:space-between}
 #ewProof.single .eWrite{flex-basis:100%}
 #ewProof.single .eWrite input{max-width:none}
 #ewProof.single .eHelp{font-size:10px}
}
@media(max-width:540px){
 #ewProof.single .eCuts{margin-left:auto}
 #ewProof.single .eHelp{order:0;text-align:left}
}
`;
document.head.append(styles);
const d=document.createElement('dialog');d.id='ewProof';d.setAttribute('aria-labelledby','ewProofTitle');
d.innerHTML=`<div class="eTop"><div class="eLogo" id="ewProofTitle">11W<i> / </i>Type in Motion</div><small>04 / 08</small><button class="eBack" hidden></button><button class="eClose" autofocus></button></div>
<div class="eWall"></div>
<div class="eSpec" hidden><button type="button" class="eShow"><span class="eWords"></span></button><span class="eTip" hidden></span></div>
<div class="eFoot"><div class="eTools" hidden><label class="eWrite"><small>Text</small><input maxlength="60" autocomplete="off" spellcheck="false"></label><select></select><div class="eCuts"></div></div>
<div class="eBottom"><span class="eHelp"></span><button class="eColour"></button><button class="eAction"></button></div></div>`;
document.body.append(d);
const el=s=>$(s,d),wall=el('.eWall'),spec=el('.eSpec'),tools=el('.eTools'),field=el('input'),family=el('select'),word=el('.eWords'),tip=el('.eTip'),action=el('.eAction'),back=el('.eBack'),colour=el('.eColour');
let current=-1,playing=false,frame=0,last=0,example=0,weight,down=null;
const alphabet='AaBbCcDdEeFfGg\nHhIiJjKkLlMm\nNnOoPpQqRrSsTt\nUuVvWwXxYyZz';
const samples=[alphabet,'Eleventh\nWard.','One One\nWard','0123456789\n!?#&%+','North of\nScotland','Aa'];
const buttons=faces.map((name,i)=>{
 family.add(new Option(name,name));
 const b=document.createElement('button');b.className='eBand';b.style.setProperty('--face',name);b.style.setProperty('--weight',cuts[i].at(-1));if(i===1)b.style.setProperty('--space','-.08em');
 b.innerHTML='<span class="eMark">0'+(i+1)+'</span><span class="eLane" aria-hidden="true"><span class="eRun"></span></span><span class="eArrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 20 20 4M4 4h16v16"/></svg></span>';
 const run=$('.eRun',b),lane=$('.eLane',b);
 const row={b,run,lane,offset:0,width:0,dir:i%2?1:-1,rate:1,goal:1,phase:[0,.23,.1,.3][i]};
 for(let j=0;j<2;j++){const span=document.createElement('span');span.textContent=name;run.append(span)}
 b.onpointermove=e=>{if(e.pointerType==='mouse')row.goal=(e.clientX/innerWidth-.5)*5};
 b.onpointerleave=()=>row.goal=1;
 b.onclick=()=>inspect(i);
 wall.append(b);return row;
});
function measure(){
 if(!d.open)return;
 if(current>=0){fit();return}
 for(const r of buttons){
  r.run.style.fontSize="";
  if(!playing){const size=parseFloat(getComputedStyle(r.run).fontSize);r.run.style.fontSize=Math.min(size,size*r.lane.clientWidth/r.run.firstChild.getBoundingClientRect().width)+"px";r.phase=0}
  const width=r.run.firstChild.getBoundingClientRect().width;if(!width)continue;
  r.width=width;
  const n=Math.ceil(r.lane.clientWidth/width)+2;
  while(r.run.children.length<n)r.run.append(r.run.firstChild.cloneNode(true));
  r.run.style.transform='translate3d('+(-r.phase*r.width)+'px,0,0)';
 }
}
function advance(t){
 const dt=last?Math.min(60,t-last)/1000:0;last=t;
 for(const r of buttons){
  r.rate+=(r.goal-r.rate)*(1-Math.exp(-dt*7));
  r.phase=(1+r.phase-dt*r.dir*r.rate*.072)%1;
  r.run.style.transform='translate3d('+(-r.phase*r.width)+'px,0,0)';
 }
 frame=requestAnimationFrame(advance);
}
function sync(){
 cancelAnimationFrame(frame);last=0;
 if(d.open&&playing&&current<0&&!document.hidden)frame=requestAnimationFrame(advance);
 action.textContent=current>=0?say('Next sample','Weiter'):playing?say('Pause','Pause'):say('Play','Start');
 el('.eHelp').textContent=current<0?say('Select a typeface to explore it','Schrift auswählen'):cuts[current].length===1?say('Tap for the next sample','Tippen für die nächste Probe'):say('Move to change weight · Tap for next sample','Bewegen für Schnitt · Tippen für nächste Probe');
}
function showWall(focus){
 d.classList.remove('single');const prev=current;current=-1;wall.hidden=false;spec.hidden=tools.hidden=back.hidden=true;
 el('.eTop small').textContent=say('04 families / 08 styles','04 Familien / 08 Schnitte');
 measure();sync();if(focus)buttons[Math.max(0,prev)].b.focus({preventScroll:true});
}
function fit(){
 if(!d.open||current<0)return;
 
 const custom=field.value.trim();
 let value=custom||samples[example];
 if(custom){
  const chars=Array.from(custom),size=Math.max(7,Math.ceil(Math.sqrt(chars.length*spec.clientWidth/Math.max(1,spec.clientHeight)*1.65)));
  if(chars.length>size+3){
   const lines=[];while(chars.length>0){let end=chars.length<=size?chars.length:chars.slice(0,size+1).lastIndexOf(' ');if(end<size*.48)end=size;lines.push(chars.splice(0,end).join('').trim())}
   value=lines.join('\n');
  }
 }else if(!example&&spec.clientWidth<560)value=alphabet.replaceAll('\n','').match(/.{1,8}/g).join('\n');
 if(word.textContent!==value){ghost?.remove();word.textContent=value;}
 word.style.fontSize='100px';
 const w=word.offsetWidth,h=word.offsetHeight;
 word.style.fontSize=Math.max(8,Math.floor(100*Math.min(spec.clientWidth*.91/Math.max(1,w),spec.clientHeight*.84/Math.max(1,h))))+'px';
 el('.eShow').setAttribute('aria-label',value.replaceAll('\n',' ')+say('. Next sample','. Nächste Probe'));
}

// Static typefaces: align the two specimens at their centre, then exchange them.
let ghost;
function snapshot(){
 if(reduce.matches||!word.textContent)return null;
 const copy=word.cloneNode(true);
 copy.classList.add('eGhost');copy.setAttribute('aria-hidden','true');
 return copy;
}
function exchange(old,changingFamily){
 if(!old)return;
 ghost?.remove();ghost=old;word.after(old);
 const ratio=Math.min(1.12,Math.max(.88,old.offsetWidth/Math.max(1,word.offsetWidth)));
 const timing={duration:changingFamily?365:205,easing:'cubic-bezier(.32,0,.19,1)'};
 const exit=old.animate([{opacity:1,transform:'none'},{opacity:0,transform:changingFamily?'translateY(-3%)':'scaleX('+1/ratio+')'}],timing);
 exit.onfinish=exit.oncancel=()=>old.remove();
 word.animate([{opacity:0,transform:changingFamily?'translateY(3%)':'scaleX('+ratio+')'},{opacity:1,transform:'none'}],timing);
}
function setWeight(v,initial=false){
 if(!initial&&weight===v)return;
 const before=initial?null:snapshot();

 weight=v;word.style.setProperty('--weight',v);
 Array.from(el('.eCuts').children).forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===labels[v])));
 el('.eTop small').textContent=faces[current]+' / '+labels[v];
 fit();exchange(before,false);
}
function inspect(i,custom=''){
 const fromWall=current<0,before=fromWall?null:snapshot();current=i;if(fromWall)example=0;field.value=custom;family.selectedIndex=i;
 wall.hidden=true;spec.hidden=tools.hidden=back.hidden=false;tip.hidden=true;
 d.classList.add('single');d.style.setProperty('--tone',['#ff5834','#ffcce6','#a18aff','#ffdb32'][i]);
 word.style.setProperty('--face',faces[i]);word.style.setProperty('--space',i===1?'-.08em':'-.045em');
 el('.eCuts').replaceChildren();
 cuts[i].forEach(v=>{const b=document.createElement('button');b.textContent=labels[v];b.onclick=()=>setWeight(v);el('.eCuts').append(b)});
 setWeight(cuts[i].at(-1),true);exchange(before,true);sync();
 if(fromWall&&document.activeElement.matches(':focus-visible'))el('.eShow').focus({preventScroll:true});
 document.fonts.ready.then(measure);
}
function next(){
 field.value='';example=(example+1)%samples.length;fit();
 if(!reduce.matches)word.animate([{opacity:0,transform:'translateY(8%)'},{opacity:1,transform:'none'}],{duration:280,easing:'cubic-bezier(.2,.8,.2,1)'});
}
function scrub(e){
 const rect=spec.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
 const list=cuts[current],v=list[Math.max(0,Math.min(list.length-1,Math.floor(x/rect.width*list.length)))];
 if(v!==weight)setWeight(v);
 if(e.pointerType==='mouse'){
  tip.hidden=false;tip.textContent=labels[v]+say(' / Click',' / Klick');
  tip.style.transform='translate('+Math.min(rect.width-tip.offsetWidth-5,Math.max(0,x+14))+'px,'+Math.min(rect.height-tip.offsetHeight-5,Math.max(0,y+14))+'px)';
 }
}
const stage=el('.eShow');
stage.onpointerdown=e=>{down=e.clientX;stage.setPointerCapture(e.pointerId);scrub(e)};
stage.onpointermove=scrub;
stage.onpointerleave=()=>tip.hidden=true;
stage.onpointercancel=()=>down=null;
stage.onclick=e=>{if(!e.detail||down===null||Math.abs(e.clientX-down)<8)next();down=null};
field.oninput=fit;family.onchange=()=>inspect(family.selectedIndex,field.value);
back.onclick=()=>showWall(true);
colour.onclick=()=>colour.setAttribute('aria-pressed',String(d.classList.toggle('pop')));
action.onclick=()=>{if(current>=0)next();else{playing=!playing;measure();sync()}};
el('.eClose').onclick=()=>d.close();
d.onclose=()=>{playing=false;sync()};
d.onkeydown=e=>{
 if(e.target===field||e.target===family)return;
 if(current>=0&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();const list=cuts[current];setWeight(list[(list.indexOf(weight)+(e.key==='ArrowLeft'?-1:1)+list.length)%list.length]);
 }
};
document.addEventListener('visibilitychange',sync);
document.fonts.addEventListener("loadingdone",measure);
addEventListener('resize',measure);
new ResizeObserver(measure).observe(wall);
new ResizeObserver(()=>{if(current>=0)fit()}).observe(spec);
reduce.addEventListener('change',()=>{if(reduce.matches){playing=false;measure();sync()}});
addEventListener('popstate',()=>{if(d.open)d.close()});
function open(i=-1,value=''){
 faces.forEach((face,i)=>cuts[i].forEach(w=>document.fonts.load(w+' 100px '+face).catch(()=>{})));
 if(d.open)return;
 playing=!reduce.matches;
 el('.eClose').textContent=say('Close ×','Schließen ×');back.textContent=say('All fonts','Alle Schriften');
 colour.textContent=say('Colour','Farbe');colour.setAttribute('aria-pressed',String(d.classList.contains('pop')));
 family.setAttribute('aria-label',say('Typeface','Schrift'));
 field.placeholder=say('Type your own…','Eigener Text…');
 buttons.forEach((r,j)=>{r.b.setAttribute('aria-label',say('Explore ','Entdecken ')+faces[j]);r.rate=r.goal=1});
 d.showModal();showWall(false);if(i>=0)inspect(i,value);
 document.fonts.ready.then(measure);
}
function link(host,fn){
 if(!host)return;
 const b=document.createElement('button');b.type='button';b.className='ewProofLink';b.onclick=fn;b.setAttribute('aria-haspopup','dialog');
 const update=()=>b.textContent=say('Type in Motion','Schrift in Bewegung');
 update();new MutationObserver(update).observe(root,{attributes:true,attributeFilter:['lang']});host.append(b);
}
if(root.hasAttribute('data-proof')){link(document.body,()=>open());open();return}
link($('.labControl'),()=>open());
link($('.tt-shell-head'),()=>open(Math.max(0,faces.indexOf($('#tf [aria-pressed=true]')?.textContent)),$('#t').value.slice(0,60)));
document.querySelectorAll('.fc-card').forEach(card=>link($('.fc-card-info',card),()=>open(faces.indexOf(card.dataset.typeface))));
})();
