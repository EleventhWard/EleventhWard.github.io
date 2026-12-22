(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],root=document.documentElement,main=$('#top'),motion=matchMedia('(prefers-reduced-motion:reduce)');
const paths={top:'',work:'work/',tester:'playground/',specimen:'playground/#specimen',foundry:'foundry/',notes:'notes/',lab:'lab/',approach:'studio/',contact:'studio/#contact'};
const names={top:['Overview','Übersicht'],work:['Work','Projekte'],foundry:['Foundry','Schriften'],tester:['Playground','Spielplatz'],specimen:['Playground','Spielplatz'],notes:['Notes','Notizen'],lab:['Lab','Labor'],approach:['Studio','Studio'],contact:['Studio','Studio']};
const getLang=()=>root.lang==='de'?1:0;
const pages={top:['.hero','.mq','#homeWork','#homeLast'],work:['#work'],foundry:['#foundry'],tester:['#tester'],specimen:['#specimen'],notes:['#notes'],lab:['#lab'],approach:['#approach','#contact']};
pages.contact=pages.approach;
const deNodes=all('[data-de]').map(el=>[el,el.textContent]);
const nav=$('#ewDock'),mobile=$('#phoneNav'),menu=$('#mobilePages'),head=$('#heading30'),tabs=$('.subnav');
const anchors=all('a[href^="#"]').filter(a=>Object.hasOwn(paths,a.hash.slice(1)));
anchors.forEach(a=>{const id=a.hash.slice(1);a.dataset.page=id;a.href=window.ewBase+paths[id]});
const icons=id=>nav.querySelector('[data-page="'+id+'"] svg').outerHTML;
mobile.innerHTML=['top','work','foundry','notes'].map(id=>'<a data-page="'+id+'" href="'+window.ewBase+paths[id]+'">'+icons(id)+'<span></span></a>').join('')+'<button id="more30" aria-haspopup="dialog"><svg viewBox="0 0 24 24"><path d="M2 8h20M2 16h20"/></svg><span>Menu</span></button>';
let current,anim;
function here(){
 const hash=location.hash.slice(1).split('/')[0];
 if(Object.hasOwn(paths,hash))return hash;
 return ({work:'work',foundry:'foundry',playground:'tester',notes:'notes',studio:'approach',lab:'lab'})[location.pathname.split('/').filter(Boolean).pop()]||'top';
}
function labels(){
 const de=getLang();
 deNodes.forEach(([el,en])=>el.textContent=de?el.dataset.de:en);
 all('#phoneNav span').forEach((el,i)=>el.textContent=(de?['Start','Projekte','Schrift','Notizen','Menü']:['Home','Work','Type','Notes','Menu'])[i]);
 menu.innerHTML='<button id="endMenu">11W® <span>'+(de?'Schließen':'Close')+' ×</span></button>'+['top','work','foundry','tester','notes','lab','approach','contact'].map(id=>'<a data-page="'+id+'" href="'+window.ewBase+paths[id]+'">'+(id==='contact'?(de?'Kontakt':'Contact'):names[id][de])+'</a>').join('')+['lg','fx','th'].map(k=>'<button data-for="'+k+'">'+$('#'+k+' .ew-dock-label').textContent+'</button>').join('');
 $('#endMenu').onclick=()=>menu.close();
 if(current)setLabels();
}
function setLabels(){
 const group=current==='specimen'?'tester':current;
 const title=names[current][getLang()];head.firstElementChild.textContent=title;
 if(!location.hash.startsWith('#notes/'))document.title=current==='top'?'Eleventh Ward Design':title+' — Eleventh Ward';
 all('#ewDock a,#phoneNav a,#mobilePages a').forEach(a=>{
 let key=a.closest('#phoneNav')&&group==='tester'?'foundry':group;
 a.setAttribute('aria-current',String(a.dataset.page===key))});
 $('#more30').setAttribute('aria-current',String(['lab','approach','contact'].includes(group)));
 tabs.querySelectorAll('a').forEach(a=>a.classList.toggle('current',a.dataset.page===current));
}
$('#more30').onclick=()=>{labels();menu.showModal()};
menu.addEventListener('click',e=>{const id=e.target.dataset.for;if(id){$('#'+id).click();labels();menu.querySelector('[data-for="'+id+'"]').focus()}});
function draw(force=false){
 const id=here(),last=current;current=id;
 if(menu.open)menu.close();
 if(last===id&&!force){setLabels();return}
 if(document.body.classList.contains('so'))$('#pjc').click();
 $('#pv').classList.remove('on');
 [...main.children].forEach(el=>{if(!el.matches('.way'))el.hidden=!pages[id].some(sel=>el.matches(sel))});
 head.hidden=['top','notes'].includes(id);tabs.hidden=!['tester','specimen'].includes(id);
 root.dataset.view=id;
 setLabels();
 const strength=({top:1,work:.5,approach:.6,contact:.6,notes:.3,foundry:.35})[id]||0;
 root.style.setProperty('--fx30',strength);
 window.dispatchEvent(new Event('ew-layout'));
 if(last&&last!==id&&!motion.matches&&!location.hash.startsWith('#notes/')){
  const veil=$('#swipe30');veil.textContent=names[id][getLang()].toUpperCase();
  anim?.cancel();anim=veil.animate([{visibility:'visible',opacity:1,clipPath:'inset(0 0 0 0)',transform:'translateY(0)'},{visibility:'visible',opacity:1,offset:.47,clipPath:'inset(0 0 0 0)',transform:'translateY(0)'},{visibility:'visible',opacity:0,clipPath:'inset(0 0 100% 0)',transform:'translateY(-4%)'}],{duration:450,easing:'ease-in-out'});
  main.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'});
 }
 if(last&&!$('#reader').open)main.focus({preventScroll:true});
 scrollTo({top:0,behavior:'instant'});
 if(id==='contact')requestAnimationFrame(()=>$('#contact').scrollIntoView({behavior:'instant'}));
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-page],#notes .entry,#reader nav a,#latest30');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return;
 e.preventDefault();
 if(location.href!==a.href)history[a.closest('#reader')?'replaceState':'pushState'](null,'',a.href);
 draw(!location.hash.startsWith('#notes/'));window.dispatchEvent(new Event('ew-route'));
});
addEventListener('popstate',()=>draw());addEventListener('hashchange',()=>draw());
new MutationObserver(labels).observe(root,{attributes:true,attributeFilter:['lang']});
addEventListener('ew-title',setLabels);labels();draw();
})();
