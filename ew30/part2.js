
(()=>{
const root=document.documentElement, sheet=document.querySelector('.sheet'), box=document.getElementById('ewFilm'), canvas=box.querySelector('canvas'), ctx=canvas.getContext('2d'), skip=box.querySelector('button'), meter=box.querySelector('.meter'), pct=box.querySelector('.pct'), label=box.querySelector('.face'), replay=document.createElement('button');
replay.id='ewReplay';replay.type='button';
const localize=()=>{let de=root.lang==='de';skip.textContent=de?'Weiter ↗':'Skip ↗';replay.textContent='Intro';replay.setAttribute('aria-label',de?'Intro abspielen':'Replay intro')};
localize();new MutationObserver(localize).observe(root,{attributes:true,attributeFilter:['lang']});
if(!ctx)return;
const pic=new Image(), masks=document.createElement('canvas'), g=masks.getContext('2d'), dims=[[4, 4, 301, 688], [404, 4, 874, 688], [4, 804, 368, 776], [404, 804, 988, 688], [4, 1604, 285, 688], [404, 1604, 933, 688], [4, 2404, 260, 688], [404, 2404, 832, 688]];
pic.src='ew30/2abca1f6039fe1.png';
let ticket=0,ready=false,start=0,raf=0,timer,w,h,col,manual=false;
const clamp=x=>Math.max(0,Math.min(1,x)), reduce=matchMedia('(prefers-reduced-motion:reduce)');
function size(){
 w=box.clientWidth;h=box.clientHeight;
 const r=Math.min(devicePixelRatio||1,2,Math.sqrt(6000000/(w*h)));
 canvas.width=Math.round(w*r);canvas.height=Math.round(h*r);ctx.setTransform(r,0,0,r,0,0);
}
function stop(){
 if(box.hidden)return;
 ticket++;ready=false;cancelAnimationFrame(raf);clearTimeout(timer);box.hidden=true;sheet.inert=false;
 root.classList.remove('ew-playing');box.style.opacity='';box.style.background='';
 if(manual)replay.focus({preventScroll:true});
}
function frame(now){
 if(box.hidden)return;
 if(!start)start=now;
 const stillIntro=reduce.matches&&!manual;
 const t=stillIntro?1.44:(now-start)*.0009;
 if(t>=2.87){stop();return}
 const p=stillIntro?1:t/2.87;
 meter.style.transform='scaleX('+p+')';pct.textContent=String(Math.floor(100*p)).padStart(3,'0')+'%';
 ctx.clearRect(0,0,w,h);
 const cx=w/2,cy=h/2;
 // Fill the viewport with repeated lines. Each diagonal clears independently.
 const cols=w<615?1:w<1150?2:w<2100?3:4;
 const edge=w<=520?36:40,dx=w/(cols*13), rows=Math.max(6,Math.round((h-2*edge)/(dx*1.54))),dy=(h-2*edge)/rows;
 const sz=Math.min(dx*1.51,dy*1.04);
 ctx.textAlign='center';ctx.textBaseline='middle';
 if(t<2.52){
  ctx.fillStyle=col.fg;ctx.globalAlpha=.76;
  ctx.font=sz+'px Sustain,monospace';
  const words=['11W — DESIGN','TYPE FOUNDRY','UI — DESIGN'];
  for(let y=-1;y<=rows;y++)for(let j=0;j<cols;j++){
   const str=words[Math.floor(y/4+3)%3];
   for(let i=0;i<str.length;i++){
    const delay=.43*(y+1)/(rows+2)+.023*(11-i)+j*.016;
    if(t>=delay-.12 && t<1.54+delay*.99)
     ctx.fillText(str[i],j*13*dx+(i+.5)*dx*12/str.length,edge+(y+.49)*dy,dx*.96);
   }
  }
  ctx.globalAlpha=1;
  ctx.font='12px Sustain,monospace';ctx.fillStyle=col.accent;
  for(let j=0;j<8;j++){
   const angle=j*Math.PI/4+t*.28;
   for(let i=1;i<=24;i++){
    let radius=i*Math.max(w,h)/38;
    if(i*.017+j*.014<t&&t<i*.017+1.73)ctx.fillText('ELEVEN11W'[(i+Math.floor(t*12))%9],cx+radius*Math.cos(angle),cy+radius*Math.sin(angle));
   }
  }
 }
 const scale=Math.min(w/446,(h-82)/205),names=['Helvetica','Emeritus','Sustain','BER11N'];
 let active=[];
 for(let i=0;i<3;i++){
 let a=t-.35-.055*i;if(a<=0||a>=1.91)continue;
 let idx=[94,110,126,148,168,190,210].filter((edge,j)=>t*120>=edge+(j<3?3*i:0)).length;
 let f=[0,1,2,3,1,0,2,3][idx];active.push(f);
 const [sx,sy,sw,sh]=dims[2*f+(i===2?1:0)];
 const off=(Math.pow(1-clamp(a/.23),3)-Math.pow(clamp((a-1.68)/.23),3))*(cy+125*scale)*(i===1?-1:1);
 const x=cx+([-171,-74,99][i]-sw/8)*scale,y=cy-86*scale+off;
 ctx.drawImage(masks,sx,sy,sw,sh,x,y,sw*scale/4,sh*scale/4);
 }
 const caption=active.length===3&&active.every(x=>x===active[0])?names[active[0]].toUpperCase():'ONE ONE WARD';
 if(label.textContent!==caption)label.textContent=caption;
 if(t>2.33){
 root.classList.remove('ew-playing');
 const a=clamp((t-2.33)/.54);box.style.opacity=1-a*a*(3-2*a);
 }
 if(stillIntro){clearTimeout(timer);timer=setTimeout(stop,900);return}
 raf=requestAnimationFrame(frame);
}
async function play(user){
 if(!box.hidden)return;
 const id=++ticket;
 manual=user;
 ready=false;start=0;meter.style.transform='scaleX(0)';pct.textContent='000%';label.textContent='ONE ONE WARD';
 canvas.width=1;box.hidden=false;sheet.inert=true;root.classList.add('ew-playing');
 if(user)skip.focus({preventScroll:true});
 timer=setTimeout(stop,10000);
 try{
 const style=getComputedStyle(root);col={fg:style.getPropertyValue('--fg').trim(),accent:style.getPropertyValue('--accent').trim()};
 if(pic.decode)await pic.decode();
 else if(!pic.complete)await new Promise((resolve,reject)=>{pic.onload=resolve;pic.onerror=reject});
 if(id!==ticket||box.hidden)return;
 masks.width=pic.width;masks.height=pic.height;g.drawImage(pic,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col.accent;g.fillRect(0,0,pic.width,pic.height);
 ready=true;resume();
 }catch(e){if(id===ticket)stop()}
}
document.querySelector('.tools').prepend(replay);
replay.onclick=()=>play(true);box.onclick=stop;
addEventListener('resize',()=>{if(!box.hidden){size()}});
addEventListener('keydown',e=>{if(!box.hidden&&!e.ctrlKey&&!e.metaKey&&!e.altKey){if(e.key!=='Tab')e.preventDefault();e.stopImmediatePropagation();stop()}},true);
addEventListener('wheel',stop,{passive:true,capture:true});box.addEventListener('touchmove',stop,{passive:true});

function resume(){
 if(box.hidden||!ready)return;
 cancelAnimationFrame(raf);clearTimeout(timer);
 if(document.hidden)return;
 start=0;box.style.opacity='';size();
 timer=setTimeout(stop,6500);
 raf=requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange',resume);
addEventListener('pagehide',stop);
reduce.addEventListener?.('change',stop);
function startup(){
 if(new URLSearchParams(location.search).get("intro")==="0")return;
 if(!window.ewHome||!['','#top','#home'].includes(location.hash))return;
 play(false);
}
addEventListener('pageshow',e=>{if(e.persisted)startup()});
startup();
})();
