(()=>{const clean=s=>DOMPurify.sanitize(String(s||''),{ALLOWED_TAGS:'p div br hr b strong i em u s h2 h3 ul ol li blockquote pre code a img figure figcaption'.split(' '),ALLOWED_ATTR:['href','alt','src','title'],ALLOW_DATA_ATTR:false});
const escNote=s=>String(s||'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function dateNote(s,de=false){const t=new Date(String(s).slice(0,10)+'T12:00:00');return isNaN(t)?'':t.toLocaleDateString(de?'de-DE':'en-GB',{day:'2-digit',month:'short',year:'numeric'})}
function readNote(safeCover,d,n,footer='',preview=false,de=false){
 const e=escNote;
 const body=clean(n.body),len=Math.max(1,Math.ceil(body.replace(/<[^>]+>/g,' ').trim().split(/\s+/).length/215));
 const video=/^(https:\/\/|\/?[\w.-]+\/)/.test(n.video||'')?'<video controls playsinline preload="metadata" src="'+e(n.video)+'"></video>':'';
 d.innerHTML=`<div class="bar"><button type="button">← ${preview?'Edit':de?'Notizen':'Notes'}</button><small>11W®</small>${preview?'<small>Preview</small>':'<button class="copy">'+(de?'Link kopieren':'Copy link')+'</button>'}<div class="meter"></div></div><article><small class="kick">${e(n.category)} &nbsp; / &nbsp; ${dateNote(n.date,de)}</small><h1>${e(n.title)}</h1><small class="by">${e(n.author||'Eleventh Ward')}<span>${len} min ${de?'Lesezeit':'read'}</span></small>${safeCover(n)?'<img class="hero31" alt="" src="'+safeCover(n)+'">':''}<div class="prose">${video}${body}</div><nav>${footer}</nav></article>`;
 const photo=d.querySelector('.hero31');if(photo)photo.onerror=()=>photo.remove();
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
const spotlight=document.querySelector('#latest30');
const label=spotlight.previousElementSibling;
label.textContent='Featured Note';
label.dataset.de='Empfohlener Beitrag';
let items=[],failed=false;
try{
 const res=await fetch(window.ewBase+'notes.json',{cache:'no-cache'});if(!res.ok)throw Error();
 items=(await res.json()).articles.filter(n=>n.published===true&&n.title&&n.body&&/^[a-z0-9-]+$/.test(n.slug)).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
}catch{failed=true}
const url=n=>'#notes/'+n.slug;
let editorial=true,query='',category='',year='';
try{editorial=localStorage.getItem('ew-view')!=='index'}catch{}
const plain=n=>{const t=document.createElement('template');t.innerHTML=clean(n.body).replace(/<br\s*>/gi,' ').replace(/<\/(p|li|div|h[23])>/gi,' ');return t.content.textContent.replace(/\s+/g,' ').trim()};
const safeCover=n=>{try{if(!n.cover)return '';const u=new URL(n.cover,window.ewBase);return /^https?:$/.test(u.protocol)?escNote(u.href):''}catch{return ''}};
items.forEach((n,i)=>{n.text=plain(n);n.no=String(items.length-i).padStart(3,'0');n.year=String(n.date||'').slice(0,4)});
function draw(){
 const de=document.documentElement.lang==='de',tr=(a,b)=>de?b:a,e=escNote;
 const pick=items.find(n=>n.featured===true)||items[0];
 spotlight.textContent=pick?.title||tr('Browse Notes','Alle Beiträge');
 spotlight.href=window.ewBase+'notes/'+(pick?url(pick):'');
 const select=(key,title,value)=>'<select aria-label="'+title+'"><option value="">'+title+'</option>'+[...new Set(items.map(n=>n[key]).filter(Boolean))].map(v=>'<option '+(value===v?'selected':'')+'>'+e(v)+'</option>').join('')+'</select>';
 area.innerHTML=`<div class="ni"><h2>${tr('Notes','Notizen')}</h2><div class="modes"><button>Index</button><button>Editorial</button></div></div>
 <div class="tools31"><input type="search" aria-label="${tr('Search notes','Notizen suchen')}" placeholder="${tr('Search notes…','Notizen suchen…')}" value="${e(query)}">${select('category',tr('All categories','Alle Kategorien'),category)}${select('year',tr('All years','Alle Jahre'),year)}<small role="status"></small></div><div class="list31"></div>`;
 const [cat,yr]=area.querySelectorAll('select'),search=area.querySelector('input'),buttons=area.querySelectorAll('.modes button'),list=area.querySelector('.list31');
 function render(){
 const result=items.filter(n=>(!year||n.year===year)&&(!category||category===n.category)&&[n.title,n.author,n.category,n.text].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(editorial))));
 area.querySelector('[role=status]').textContent=result.length+' '+(de?(result.length===1?'Beitrag':'Beiträge'):(result.length===1?'note':'notes'));
 list.innerHTML=result.map((n,i)=>{
 const lead=editorial&&!i,cover=safeCover(n),minutes=Math.max(1,Math.ceil(n.text.split(/\s+/).length/215));
 const sample=n.text.slice(0,lead?174:116);
 const art=cover?'<img src="'+cover+'" alt="" loading="lazy">':'';
 return `<a class="entry ${lead?'lead':editorial?'story':'line'}" href="${window.ewBase}notes/${url(n)}">
 ${lead?`<div class="print31" aria-hidden="true"><b>11W</b><small>EW® &nbsp; / &nbsp; ${n.no}</small>${art}</div>`:''}
 <div class="copy31"><small class="tag31">${lead&&n===items[0]?tr('Latest','Neueste')+' &nbsp; / &nbsp; ':'№ '+n.no+' &nbsp; / &nbsp; '}${e(n.category||'11W')}</small>
 <strong>${e(n.title)}</strong>${editorial?'<p>'+e(sample)+(sample.length<n.text.length?'…':'')+'</p>':''}
 <small>${dateNote(n.date,de)} &nbsp; / &nbsp; ${minutes} min</small></div>${!lead&&editorial?art:''}<i aria-hidden="true">↗</i></a>`
 }).join('')||(failed?'<a href="'+window.ewBase+'notes/">'+tr('Retry loading Notes','Erneut versuchen')+'</a>':items.length?'<p>'+tr('No matching notes.','Keine Treffer.')+' <button>'+tr('Clear filters','Filter löschen')+'</button></p>':tr('First note coming soon.','Der erste Beitrag folgt bald.'));
 list.querySelectorAll('img').forEach(img=>img.onerror=()=>img.remove());
 const reset=list.querySelector('button');if(reset)reset.onclick=()=>{search.value=cat.value=yr.value='';update();search.focus()};
 }
 function update(){query=search.value;category=cat.value;year=yr.value;render()}
 search.oninput=cat.onchange=yr.onchange=update;
 buttons.forEach((b,i)=>b.onclick=()=>{editorial=!!i;try{localStorage.setItem('ew-view',editorial?'editorial':'index')}catch{}render()});
 render()
}
function route(){
 const i=items.findIndex(n=>url(n)===location.hash),de=document.documentElement.lang==='de';
 if(i<0){if(d.open)d.close();window.dispatchEvent(new Event("ew-title"));if(location.hash.startsWith('#notes/')){history.replaceState(null,'',window.ewBase+'notes/');window.dispatchEvent(new Event('ew-title'));area.insertAdjacentHTML('afterbegin','<p role="status">'+(de?'Beitrag nicht gefunden.':'Note unavailable.')+'</p>')}return}
 const n=items[i],prev=items[i+1],next=items[i-1];
 document.title=n.title+' — Eleventh Ward';
 readNote(safeCover,d,n,(prev?'<a href="'+window.ewBase+'notes/'+url(prev)+'">← '+escNote(prev.title)+'</a>':'<span></span>')+(next?'<a href="'+window.ewBase+'notes/'+url(next)+'">'+escNote(next.title)+' →</a>':''),false,de);
}
d.onclose=()=>{if(!d.open&&location.hash.startsWith('#notes/')){history.replaceState(null,'',window.ewBase+'notes/');window.dispatchEvent(new Event("ew-title"));}};
draw();route();addEventListener('hashchange',route);addEventListener('ew-route',route);addEventListener('popstate',route);
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
})();