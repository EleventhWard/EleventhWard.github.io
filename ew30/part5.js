(()=>{const clean=s=>DOMPurify.sanitize(String(s||''),{ALLOWED_TAGS:'p div br hr b strong i em u s h2 h3 ul ol li blockquote pre code a img figure figcaption'.split(' '),ALLOWED_ATTR:['href','alt','src','title'],ALLOW_DATA_ATTR:false});
const escNote=s=>String(s||'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function dateNote(s,de=false){const t=new Date(String(s).slice(0,10)+'T12:00:00');return isNaN(t)?'':t.toLocaleDateString(de?'de-DE':'en-GB',{day:'2-digit',month:'short',year:'numeric'})}
function readNote(d,n,footer='',preview=false,de=false){
 const e=escNote;
 const body=clean(n.body),len=Math.max(1,Math.ceil(body.replace(/<[^>]+>/g,' ').trim().split(/\s+/).length/215));
 const video=/^(https:\/\/|\/?[\w.-]+\/)/.test(n.video||'')?'<video controls playsinline preload="metadata" src="'+e(n.video)+'"></video>':'';
 d.innerHTML=`<div class="bar"><button type="button">← ${preview?'Edit':de?'Notizen':'Notes'}</button><small>11W®</small>${preview?'<small>Preview</small>':'<button class="copy">'+(de?'Link kopieren':'Copy link')+'</button>'}<div class="meter"></div></div><article><small class="kick">${e(n.category)} &nbsp; / &nbsp; ${dateNote(n.date,de)}</small><h1>${e(n.title)}</h1><small class="by">${e(n.author||'Eleventh Ward')}<span>${len} min ${de?'Lesezeit':'read'}</span></small><div class="prose">${video}${body}</div><nav>${footer}</nav></article>`;
 const back=d.querySelector('button');
 back.onclick=()=>d.close();
 function copy(btn,value){let old=btn.textContent;navigator.clipboard?.writeText(value).then(()=>{btn.textContent=de?'Kopiert':'Copied';setTimeout(()=>btn.textContent=old,1600)},()=>prompt(old,value))||prompt(old,value)}
 if(!preview)d.querySelector('.copy').onclick=ev=>copy(ev.target,location.href);
 d.querySelectorAll('pre').forEach(p=>{let code=p.textContent,b=document.createElement('button');b.textContent=de?'Code kopieren':'Copy code';b.onclick=()=>copy(b,code);p.prepend(b)});
 if(!d.open)d.showModal();
 d.scrollTop=0;back.focus({preventScroll:true});
 d.onscroll=()=>d.querySelector('.meter').style.transform='scaleX('+Math.min(1,d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+')';
}
(async()=>{
const area=document.querySelector('#notes .body'),d=document.querySelector('#reader'),original=document.title;
let items=[],failed=false;
try{
 const res=await fetch(window.ewBase+'notes.json',{cache:'no-cache'});if(!res.ok)throw Error();
 items=(await res.json()).articles.filter(n=>n.published===true&&n.title&&n.body&&/^[a-z0-9-]+$/.test(n.slug)).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
}catch{failed=true}
const url=n=>'#notes/'+n.slug;
function draw(){
 const de=document.documentElement.lang==='de';
 const recent=document.querySelector('#latest30');
 recent.textContent=items[0]?.title||(de?'Notizen':'Notes');recent.href=window.ewBase+'notes/'+(items[0]?url(items[0]):'');
 area.innerHTML='<div class="ni"><h2>'+(de?'Notizen':'Notes')+'</h2><small>'+String(items.length).padStart(2,'0')+(de?(items.length===1?" Beitrag":" Beiträge"):(items.length===1?" article":" articles"))+'</small></div>'+items.map((n,i)=>`<a class="entry" href="${window.ewBase}notes/${url(n)}"><small>${String(items.length-i).padStart(3,'0')}</small><span><strong>${escNote(n.title)}</strong><small>${escNote(n.category)} &nbsp; / &nbsp; ${dateNote(n.date,de)}</small></span><i aria-hidden="true">↗</i></a>`).join('')+(items.length?'':failed?'<a href="">'+(de?'Erneut versuchen':'Couldn’t load Notes. Try again')+'</a>':de?'Der erste Beitrag folgt bald.':'First note coming soon.');
}
function route(){
 const i=items.findIndex(n=>url(n)===location.hash),de=document.documentElement.lang==='de';
 if(i<0){if(d.open)d.close();window.dispatchEvent(new Event("ew-title"));if(location.hash.startsWith('#notes/')){history.replaceState(null,'',window.ewBase+'notes/');window.dispatchEvent(new Event('ew-title'));area.insertAdjacentHTML('afterbegin','<p role="status">'+(de?'Beitrag nicht gefunden.':'Note unavailable.')+'</p>')}return}
 const n=items[i],prev=items[i+1],next=items[i-1];
 document.title=n.title+' — Eleventh Ward';
 readNote(d,n,(prev?'<a href="'+window.ewBase+'notes/'+url(prev)+'">← '+escNote(prev.title)+'</a>':'<span></span>')+(next?'<a href="'+window.ewBase+'notes/'+url(next)+'">'+escNote(next.title)+' →</a>':''),false,de);
}
d.onclose=()=>{if(!d.open&&location.hash.startsWith('#notes/')){history.replaceState(null,'',window.ewBase+'notes/');window.dispatchEvent(new Event("ew-title"));scrollTo({top:0,behavior:'instant'})}};
draw();route();addEventListener('hashchange',route);addEventListener('ew-route',route);addEventListener('popstate',route);
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
})();