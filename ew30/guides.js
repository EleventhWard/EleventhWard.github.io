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
