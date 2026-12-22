(()=>{function tile(kind){
 const c=document.createElement('canvas'),d=c.getContext('2d'),w=c.width=c.height=384;
 let seed=92423;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 if(kind===1){
 for(let y=0;y<w;y+=4)for(let x=0;x<w;x+=4){d.fillStyle='rgba(0,0,0,.58)';d.beginPath();d.arc(x+1+(y%8?2:0),y+2,.83,0,7);d.fill()}
 }else{
 let data=d.createImageData(w,w);
 for(let i=3;i<data.data.length;i+=4)data.data[i]=Math.pow(rand(),3)*(kind?184:108);
 d.putImageData(data,0,0);
 if(!kind){
 for(let j=0;j<6500;j++){
 let x=rand()*w,y=rand()*w,a=rand()*Math.PI,l=1+rand()**3*10;
 d.strokeStyle='rgba(0,0,0,'+(.05+rand()*.28)+')';d.lineWidth=.3+rand()*.7;
 d.beginPath();d.moveTo(x,y);d.quadraticCurveTo(x+Math.cos(a)*l*.5+rand()-.5,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);d.stroke()
 }
 }}
 return 'url('+c.toDataURL()+')'
}
const maps=[0,1,2].map(tile);
const stock={};
function surface(n,flat=false){
 const key=flat?'night'+n:n;
 if(stock[key])return stock[key];
 const c=document.createElement('canvas'),w=c.width=c.height=384,d=c.getContext('2d'),data=d.createImageData(w,w);
 let seed=11;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const wave=x=>Math.cos(2*Math.PI*x/w),line=x=>Math.pow((1+wave(x))/2,9);
 for(let y=0;y<w;y++)for(let x=0;x<w;x++){
 const j=(y*w+x)*4,r=rand(),q=flat?0:wave(x*3+y)+wave(y*4-x)+wave(x*7-y*5)*.4;
 let a=0;
 switch(n){
 case 0:a=.52*line(x*64+6*wave(y*7))+.52*line(y*64+5*wave(x*9))+.18*r;break;
 case 1:a=.44*line(y*48+7*wave(x*6))+.38*line(x*6)**14+.12*r;break;
 case 2:a=.16*r**4;break;
 case 3:a=.5*r**3+.2*wave(y*151)*wave(x*3+y*67)+.2;break;
 case 4:a=r**(10-3.6*q);break;
 case 5:a=r>.74+.09*q?.88:.04;break;
 case 6:a=.58*line((x+y)*32)+.48*line((x-y)*24);break;
 case 7:a=.52*(line(x*65+y*4)+line(x*61-y*3));break;
 case 8:a=Math.hypot(x%16-8,y%16-8)<1.45?.94:0;break;
 case 9:data.data[j+x%3]=255;a=y%4===0?.25:.8;break;
 case 10:a=([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5][x%4+4*(y%4)]<8+3*q)?.68:0;break;
 case 11:a=.85*line(24*y+160*q);break;
 }
 data.data[j+3]=255*a;
 }
 d.putImageData(data,0,0);
 if(n===2||n===3)for(let i=0;i<(n===2?950:2500);i++){
 const x=rand()*w,y=rand()*w,l=n===2?rand()**3*4+.45:rand()*72;
 d.fillStyle='rgba(0,0,0,'+(.12+.72*rand())+')';
 for(const off of [0,-w,w]){d.beginPath();d.ellipse(x+off,y,l,n===2?.68:.32,n===2?i:0,0,7);d.fill()}
 }
 return stock[key]='url('+c.toDataURL()+')';
}
function apply(){
 if(!film)return;
 let intro=!film.hidden;
 let phase=(intro?'Intro':'Page')+'  /  '+(bypass?'Bypassed':'');
 cfg.forEach(([scope,motion,opacity,ppi,speed],i)=>{
  const visible=!bypass&&opacity>0&&(solo?i===index:(scope===3||scope===(intro?1:2)));
  const move=(motion===1||motion===2&&intro);
  let sig=JSON.stringify([visible,move,opacity,ppi,speed,dark,i===3&&intro,0]);
  if(signatures[i]===sig){if(move&&visible&&animations[i]?.playState==='paused')animations[i].play();return}signatures[i]=sig;
  animations[i]?.cancel();const el=layers[i],a=(dark?({1:7,2:1.6,5:4,11:3,16:2}[i]??opacity):opacity)/100,k=96/ppi;
  el.style.display=visible?'block':'none';el.style.opacity=a;
  function animate(node,frames,duration,easing='linear'){if(move)animations[i]=node.animate(frames,{duration:duration/speed,iterations:Infinity,easing})}
  if(i===3){
   const canvas=film.querySelector('canvas'),sheet=doc.querySelector('.sheet');
   canvas.style.filter='';sheet.style.textShadow='';
   if(!visible)return;
   const val=v=>'0 0 '+(k*6)+'px color-mix(in srgb,var(--accent) '+(v*100)+'%,transparent)';
   const key=intro?'filter':'textShadow',node=intro?canvas:sheet;
   const eff=v=>intro?'drop-shadow('+val(v)+')':val(v);
   node.style[key]=eff(a);
   animate(node,[a*.24,a,a*.24].map(v=>({[key]:eff(v)})),2100,'ease-in-out');return;
  }
  if(!visible)return;
  if(i===2){
   const gap=Math.round(6*k)/2;
   el.style.background='repeating-linear-gradient(to bottom,'+(dark?'white':'black')+' 0 '+gap*.32+'px,transparent '+gap*.32+'px '+gap+'px)';
   animate(el,[{transform:'translateY(0)'},{transform:'translateY('+gap*6+'px)'}],1800);
  }else if(i===4){
   el.style.background='radial-gradient(ellipse at center,transparent '+(100-50*Math.sqrt(k))+'%,#000 100%)';
   animate(el,[{opacity:a},{opacity:a*.42},{opacity:a}],3500,'ease-in-out');
  }else{
   el.style.backgroundImage=i>=6?surface(i-6,dark):maps[i===5?1:i===1?2:0];el.style.backgroundSize=384*k+'px';
   el.style.filter=dark?'invert(1)':'none';el.style.mixBlendMode=dark?'screen':'multiply';
   const shifts=i>=6?[[0,0],[6*k,-3*k],[0,0]]:i===5?[[0,0],[0,8*k],[0,0]]:i===0?[[0,0],[5,-4],[0,0]]:[[0,0],[13,-28],[-24,7],[4,23],[18,-13],[-10,-12],[7,11],[0,0]];
   animate(el,shifts.map(([x,y])=>({transform:'translate('+x+'px,'+y+'px)'})),i===5?2400:i===0||i>=6?6000:950,i===1?'steps(7,end)':i!==1?'ease-in-out':'linear')
  }
 })
}

const doc=document,root=doc.documentElement,film=doc.querySelector('#ewFilm'),fx=doc.querySelector('#fx');
const cfg=Array(17).fill([0,0,0,96,1]),animations=[],signatures=[],solo=false;
for(const [i,scope,motion,opacity] of [[1,3,1,23],[2,3,1,6],[3,1,1,68],[4,1,0,100],[5,1,0,12],[11,2,1,16],[16,3,1,15]])cfg[i]=[scope,motion,opacity,96,1];
const surfaceStack=doc.createElement('div');
surfaceStack.id='surfaceStack';
surfaceStack.setAttribute('aria-hidden','true');
surfaceStack.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:2147483647';
doc.body.append(surfaceStack);
const layers=cfg.map((v,i)=>{const el=doc.createElement('div');el.setAttribute('aria-hidden','true');el.style.cssText='position:fixed;inset:'+(i===4?'0':'-54px')+';pointer-events:none;z-index:2147483647';surfaceStack.append(el);return el});
// The pointer-following preview paints above the animated surfaces.
doc.body.append(doc.getElementById('pv'));
let hovered=null, pending=0;
function cutout(){
 pending=0;
 const image=hovered;
 if(!image||!image.matches(':hover')||doc.body.classList.contains('so')||!film.hidden){
  surfaceStack.style.clipPath='';return;
 }
 pending=requestAnimationFrame(cutout);
 if(!image.naturalWidth)return;
 const box=image.getBoundingClientRect(),frame=image.parentElement.getBoundingClientRect();
 const scale=Math.min(box.width/image.naturalWidth,box.height/image.naturalHeight);
 const x=(box.width-image.naturalWidth*scale)/2,y=(box.height-image.naturalHeight*scale)/2;
 const l=Math.max(frame.left+1,box.left+x,0),r=Math.min(frame.right-1,box.right-x,innerWidth);
 const t=Math.max(frame.top+1,box.top+y,0),b=Math.min(frame.bottom-1,box.bottom-y,innerHeight);
 surfaceStack.style.clipPath=r>l&&b>t?
  `polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${l}px ${t}px,${r}px ${t}px,${r}px ${b}px,${l}px ${b}px,${l}px ${t}px)`:'';
}
doc.addEventListener('pointerover',e=>{
 if(e.pointerType==='touch'||!e.target.matches('.gallery-image img'))return;
 hovered=e.target;if(!pending)cutout()
});
doc.addEventListener('pointerout',e=>{
 if(e.target===hovered){hovered=null;surfaceStack.style.clipPath=''}
});
{
const effect=doc.getElementById('labEffect'),level=doc.getElementById('labLevel'),tileEl=doc.getElementById('grainTile'),play=doc.getElementById('labPlay'),stage=tileEl.parentNode;
['Paper fibre','Halftone','Film grain','Linen','Laid paper','Recycled stock','Brushed metal','Photocopy','Mezzotint','Crosshatch','Moiré','Dot grid','RGB mask','Ordered dither','Topography'].forEach((v,i)=>effect.add(new Option(v,i)));
effect.value='13';
let invert=false,paused=false;
const drift=tileEl.animate([{transform:'translate(0,0)'},{transform:'translate(-384px,-384px)'}],{duration:16000,iterations:Infinity,easing:'linear'});
drift.pause();
function paint(){
 const i=+effect.value;
 tileEl.style.backgroundImage=i<3?maps[i]:surface(i-3);tileEl.style.opacity=level.value/100;
 if(paused||doc.getElementById('lab').hidden)drift.pause();else drift.play();play.textContent=paused?'Play':'Pause';
 doc.getElementById('labValue').value=level.value+'%';
 stage.style.color=invert?'#000ecc':'#f2f0f0';stage.style.background=invert?'#f2f0f0':'#000ecc';
}
effect.onchange=level.oninput=paint;play.onclick=()=>{paused=!paused;paint()};
doc.getElementById('labInvert').onclick=()=>{invert=!invert;paint()};
addEventListener('ew-layout',()=>{if(doc.getElementById('lab').hidden)drift.pause();else paint()});
}

let bypass=false,dark=false;
try{bypass=localStorage.getItem('ew-no-fx')==='1'}catch{}
function refresh(){
 dark=root.dataset.theme==='dark';
 const de=root.lang==='de';
 fx.title=de?(bypass?'Texturen zeigen':'Texturen ausblenden'):(bypass?'Show textures':'Hide textures');
 fx.setAttribute('aria-label',de?'Texturen':'Textures');fx.setAttribute('aria-pressed',!bypass);
 fx.lastElementChild.textContent=de?(bypass?'Texturen · Aus':'Texturen · An'):(bypass?'Textures · Off':'Textures · On');
 apply()
}
fx.onclick=()=>{bypass=!bypass;try{localStorage.setItem('ew-no-fx',+bypass)}catch{}refresh()};
new MutationObserver(refresh).observe(film,{attributes:true,attributeFilter:['hidden']});
new MutationObserver(refresh).observe(root,{attributes:true,attributeFilter:['data-theme','lang']});
addEventListener('pageshow',refresh);
doc.addEventListener('visibilitychange',()=>{if(!doc.hidden)refresh()});
refresh();
})();