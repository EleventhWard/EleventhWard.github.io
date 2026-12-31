
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var st={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var R=document.documentElement;
function dark(){return R.getAttribute('data-theme')==='dark'}
var sv=new URLSearchParams(location.search).get('theme')==='dark'?'dark':st.get('ew-theme2');if(sv)R.setAttribute('data-theme',sv);$('#th').setAttribute('aria-pressed',sv==='dark');
function syncThemeControl(){var b=$('#th'),isDark=dark(),de=typeof L!=='undefined'&&L==='de',toLight=de?'Zum hellen Modus wechseln':'Switch to light theme',toDark=de?'Zum dunklen Modus wechseln':'Switch to dark theme';b.setAttribute('aria-pressed',isDark?'true':'false');b.setAttribute('aria-label',isDark?toLight:toDark);b.title=isDark?toLight:toDark;var label=$('#dockThemeLabel');if(label)label.textContent=isDark?(de?'Hellmodus':'Light mode'):(de?'Dunkelmodus':'Dark mode')}
function theme(){var n=dark()?'light':'dark';if(!matchMedia('(prefers-reduced-motion:reduce)').matches){R.classList.add('tt');clearTimeout(theme.t);theme.t=setTimeout(function(){R.classList.remove('tt')},700)}R.setAttribute('data-theme',n);st.set('ew-theme2',n);syncThemeControl()}
syncThemeControl();
$('#th').onclick=theme;

var h=$('#hero'),txt='Eleventh Ward';h.setAttribute('aria-label',txt);
var ix=0;h.innerHTML=txt.split(' ').map(function(w,wi,a){return'<span class="wd">'+w.split('').map(function(c){return'<span class="ch" aria-hidden="true" style="--i:'+(ix++)+'">'+c+'</span>'}).join('')+(wi===a.length-1?'<span class="dot" aria-hidden="true"></span>':'')+'</span>'}).join(' ');
var chs=$$('.ch',h),mx=-1e4,my=-1e4,raf=0;
function tick(){raf=0;chs.forEach(function(c){var r=c.getBoundingClientRect(),d=Math.hypot(mx-(r.left+r.width/2),my-(r.top+r.height/2));c.style.setProperty('--p',Math.max(0,1-d/220).toFixed(3))})}
addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;if(!raf)raf=requestAnimationFrame(tick)});


/* Dock interaction: expand on approach, then tuck away after 1.5 seconds of inactivity. */
var dock=$('#ewDock'),dockIdleTimer,dockHover=false;
function wakeDock(){
 clearTimeout(dockIdleTimer);
 dock.classList.remove('is-idle');dock.classList.add('is-expanded');
}
function scheduleDockIdle(){
 clearTimeout(dockIdleTimer);
 if(dockHover||dock.querySelector(':focus-visible')||document.getElementById('ewFilm')?.hidden===false)return;
 dockIdleTimer=setTimeout(function(){
  if(dockHover||dock.querySelector(':focus-visible')||document.getElementById('ewFilm')?.hidden===false)return;
  dock.classList.remove('is-expanded');dock.classList.add('is-idle');
 },1500);
}
dock.addEventListener('pointerenter',function(e){if(e.pointerType!=='touch'){dockHover=true;wakeDock()}});
dock.addEventListener('pointerleave',function(){dockHover=false;scheduleDockIdle()});
dock.addEventListener('pointerdown',wakeDock);
dock.addEventListener('pointerup',scheduleDockIdle);
dock.addEventListener('pointercancel',function(){dockHover=false;scheduleDockIdle()});
dock.addEventListener('focusin',wakeDock);
dock.addEventListener('focusout',function(){setTimeout(scheduleDockIdle,0)});
dock.addEventListener('click',function(){wakeDock();scheduleDockIdle()});
function dockAfterFilm(){
 dockHover=matchMedia('(hover:hover)').matches&&dock.matches(':hover');
 if(dockHover)wakeDock();else scheduleDockIdle();
}
document.addEventListener('DOMContentLoaded',function(){
 new MutationObserver(dockAfterFilm).observe($('#ewFilm'),{attributes:true,attributeFilter:['hidden']});
 dockAfterFilm();
});

var IM=["ew30/5b8f600c57ea95.jpeg", "ew30/9b38bcc9bb9872.jpeg", "ew30/fc0f6247e6c8f4.jpeg", "ew30/f55021b75f3352.jpeg", "ew30/6b30b3b96f415c.jpeg", "ew30/ad5cece7305ad4.jpeg","ew30/842b56aa46ec50.jpeg","ew30/7d50fc2ffdad7c.jpeg","ew30/7045a393239231.jpeg","ew30/fb60879b759efa.jpeg"];
var P=[["I'd Like To Try That", 'Poster', 0], ['Contrasting The Eleventh', 'Poster', 1], ['A Modern Warhol', 'Portrait', 2], ['Untitled 12', 'Portrait', 3], ['Concrete Jungle', 'Graphic Design', 4], ['äää', 'Graphic Design', 5], ["A11 The Flashing Lights", "Graphic Design", 6], ["Northern Blues", "Graphic Design", 7], ["Songbird", "Graphic Design", 8], ["Das Dreieck", "Graphic Design", 9]];
var list=$('#list'),pv=$('#pv');
function setPv(s){var m=document.createElement('img');m.src=IM[s];m.alt=P[s][3]||P[s][0];pv.innerHTML='';pv.appendChild(m)}
function renderWork(f){
 list.innerHTML='';
 P.filter(function(p){return!f||p[1]===f}).forEach(function(p){
  var li=document.createElement('li'),b=document.createElement('button');
  b.className='row';
  b.innerHTML='<em>('+String(p[2]+1).padStart(2,'0')+')</em><strong>'+esc(p[0])+'</strong><span>'+esc(T(p[1]))+'</span>';
  function on(){$$('.row',list).forEach(function(x){x.removeAttribute('aria-current')});b.setAttribute('aria-current','true');setPv(p[2])}
  b.onmouseenter=on;b.onfocus=on;b.onclick=function(){on();openP(p[2],b)};
  li.appendChild(b);list.appendChild(li);
 });
 var first=$('.row',list);if(first)first.dispatchEvent(new Event('focus'));
}
function updateProjectGalleryLanguage(){
 var gallery=$('#projectGallery');if(!gallery)return;
 var de=typeof L!=='undefined'&&L==='de';
 $('#galleryTitle').textContent=de?'PROJEKTBILDER':'PROJECT IMAGES';
 $('#galleryCount').textContent=P.length+' '+(de?'PROJEKTE':'PROJECTS');
 $('#galleryAction').textContent=gallery.open?(de?'BILDER AUSBLENDEN':'HIDE IMAGES'):(de?'BILDER ANZEIGEN':'SHOW IMAGES');
 $('#galleryIcon').textContent=gallery.open?'−':'+';
}
function renderProjectGallery(){
 var grid=$('#projectGalleryGrid');if(!grid)return;
 grid.innerHTML='';
 P.forEach(function(p){
  var card=document.createElement('button');card.type='button';card.className='gallery-card';
  card.setAttribute('aria-label',((typeof L!=='undefined'&&L==='de')?'Projekt öffnen: ':'Open project: ')+p[0]);
  var frame=document.createElement('span');frame.className='gallery-image';
  var img=document.createElement('img');img.src=IM[p[2]];img.alt=p[3]||p[0];img.loading='lazy';img.decoding='async';
  frame.appendChild(img);
  var caption=document.createElement('span');caption.className='gallery-caption';
  var index=document.createElement('span');index.className='gallery-no';index.textContent='('+String(p[2]+1).padStart(2,'0')+')';
  var name=document.createElement('strong');name.className='gallery-name';name.textContent=p[0];
  var kind=document.createElement('em');kind.className='gallery-kind';kind.textContent=p[1];
  caption.appendChild(index);caption.appendChild(name);caption.appendChild(kind);
  card.appendChild(frame);card.appendChild(caption);
  card.addEventListener('click',function(){openP(p[2],card)});
  grid.appendChild(card);
 });
}
var projectGallery=$('#projectGallery');
if(projectGallery)projectGallery.addEventListener('toggle',updateProjectGalleryLanguage);


const choices=$('#choices');
function picks(indices){
choices.replaceChildren();
$('#homeWork').style.display=indices.length?'':'none';
indices.slice(0,4).forEach(i=>{
const item=list.children[i].cloneNode(true),btn=item.querySelector('button');
btn.removeAttribute('aria-current');
btn.onclick=()=>openP(i,btn);
btn.onmouseenter=btn.onfocus=()=>setPv(i);
choices.append(item)
});
}
choices.onpointermove=e=>{place(e.clientX+28,e.clientY-150);pv.classList.add('on')};
choices.onpointerleave=()=>pv.classList.remove('on');
addEventListener('ew-layout',()=>{if(!$('#tester').hidden)fit();if(!$('#specimen').hidden)cmpFit()});
var t=$('#t'),S={s:100,w:700,k:-3,l:105};
t.value=st.get('ew-text2')||'The triangle is the strongest shape; each side relies on the other.';
function fit(){t.style.height='auto';t.style.height=t.scrollHeight+'px'}
function apply(){t.style.fontSize=S.s+'px';t.style.letterSpacing=(S.k/100)+'em';t.style.lineHeight=S.l/100;
$('#sv').textContent=S.s+'px';$('#kv').textContent=(S.k/100).toFixed(2)+'em';$('#lv').textContent=(S.l/100).toFixed(2);fit()}
[['s','s'],['k','k'],['l','l']].forEach(function(p){$('#'+p[0]).oninput=function(e){S[p[1]]=+e.target.value;apply()}});
t.oninput=function(){fit();st.set('ew-text2',t.value)};
function seg(id,key,fn){$$('#'+id+' button').forEach(function(b){b.onclick=function(){$$('#'+id+' button').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');fn(b.dataset[key])}})}
seg('al','a',function(v){t.style.textAlign=v});seg('cs','c',function(v){t.style.textTransform=v;fit()});
$$('#pre button').forEach(function(b){b.onclick=function(){t.value=b.dataset.x;S.s=b.dataset.x.length>100?36:64;$('#s').value=S.s;apply();st.set('ew-text2',t.value)}});
var gl=$('#gl');'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789&?!%#*+='.split('').forEach(function(c){var b=document.createElement('button');b.textContent=c;b.setAttribute('aria-label','Insert '+c);b.onclick=function(){var a=t.selectionStart||t.value.length,e=t.selectionEnd||a;t.value=t.value.slice(0,a)+c+t.value.slice(e);t.focus();t.selectionStart=t.selectionEnd=a+1;t.oninput()};gl.appendChild(b)});
apply();

var still=matchMedia('(prefers-reduced-motion:reduce)').matches;

var mt=$('#mt'),set=['Graphic design','Typography','Web design','Type foundry'].map(function(s){return'<span>'+s+'</span><i>+</i>'}).join('');
mt.innerHTML=set;mt.style.transform='none';

var px=0,py=0,tx=0,ty=0;
function pm(){px+=(tx-px)*.14;py+=(ty-py)*.14;pv.style.transform='translate('+px.toFixed(1)+'px,'+py.toFixed(1)+'px) rotate('+Math.max(-10,Math.min(10,(tx-px)*.06)).toFixed(2)+'deg)';requestAnimationFrame(pm)}
pm();
function place(x,y){tx=Math.max(8,Math.min(x,innerWidth-316));ty=Math.max(70,Math.min(y,innerHeight-356))}
list.addEventListener('pointermove',function(e){place(e.clientX+28,e.clientY-150);pv.classList.add('on')});
list.addEventListener('pointerleave',function(){pv.classList.remove('on')});
list.addEventListener('focusin',function(e){var r=e.target.getBoundingClientRect();place(r.right-240,r.top-120);pv.classList.add('on')});
list.addEventListener('focusout',function(){pv.classList.remove('on')});

var cp=$('#cp');cp.onclick=function(){var a='zwne000@proton.me';function ok(m){cp.textContent=m;setTimeout(function(){cp.textContent=T('Copy email address')},2000)}
try{navigator.clipboard.writeText(a).then(function(){ok(T('Copied'))},function(){ok(a)})}catch(e){ok(a)}};

var ck=$('#clk');function clock(){ck.textContent='UK '+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/London'}).format(new Date())}clock();setInterval(clock,30000);
var L='en',curSpec='BER11N';var FONTS={BER11N:{fam:"'BER11N','Helvetica Neue',Helvetica,Arial,sans-serif",w:[['Bold',700],['Light',300]],n:"Eleventh Ward's own typeface in two weights, Light and Bold, 84 characters each.",d:"Die hauseigene Schrift von Eleventh Ward in zwei Schnitten, Light und Bold, je 84 Zeichen."},Sustain:{fam:"'Sustain','Helvetica Neue',Helvetica,Arial,sans-serif",w:[['Regular',400]],n:"Eleventh Ward's own typeface, based on the type of a Continental Wanderer 50 typewriter, dated by its serial number to around the 1920s to 1930s. Regular so far, more weights on the way. 336 characters.",d:"Die hauseigene Schrift von Eleventh Ward, nach dem Schriftbild einer Continental Wanderer 50 Schreibmaschine, anhand der Seriennummer auf etwa die 1920er bis 1930er Jahre datiert. Bisher nur Regular, weitere Schnitte folgen. 336 Zeichen."},MUN11CH:{fam:"'MUN11CH','Helvetica Neue',Helvetica,Arial,sans-serif",w:[['Light',300],['Semibold',600],['Bold',700]],n:"Eleventh Ward's own typeface in Light, Semibold and Bold is a direct continuation of BER11N.",d:"Die hauseigene Schriftart von Eleventh Ward in den Schnitten Light, Semibold und Bold. Sie ist eine direkte Fortführung von BER11N."},REGA11:{fam:"'REGA11',Georgia,'Times New Roman',serif",w:[['Medium',500],['Black',900]],n:"A serif typeface developed by Eleventh Ward, available in Medium and Black.",d:"Eine Serifenschrift von Eleventh Ward, erhältlich in Medium und Black."}},CH={BER11N:"!\"#%&'*+,-./0123456789<=>?ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyzĥıĸ’ﬁ",Sustain:"!\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~¡¢£¤¥¦§¨©ª«¬®¯°±²³´¶·¸¹º»¼½¾¿ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖ×ØÙÚÛÜÝÞßàáâãäåæçèéêëìíîïðñòóôõö÷øùúûüýþÿĀāĂăĄąĆćĈĉĊċČčĎďĐđĒēĔĕĖėĘęĚěĜĝĞğĠġĢģĤĥĦħĨĩĪīĬĭĮįİıĲĳĴĵĶķĸĹĺĻļĽľĿŀŁłŃńŅņŇňŊŋŌōŎŏŐőŒœŔŕŖŗŘřŚśŜŝŞşŠšŢţŤťŦŧŨũŪūŬŭŮůŰűŲųŴŵŶŷŸŹźŻżŽž–—‘’‚“”„†‡•‣‥…‹›€™ﬀﬁﬂﬃﬄ",MUN11CH:" !\"#%&'*+,-./0123456789<=>?ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyzÀÁÂÃÄÅÈÉÊËÌÍÎÏÑÒÓÔÕÖÙÚÛÜÝàáâãäåèéêëìíîïñòóôõöùúûüýÿĀāĂăĆćĈĉĊċČčĎĒēĔĕĖėĚěĜĝĞğĠġĤĥĨĩĪīĬĭİıĴĵĸĹľŃńŇňŌōŎŏŐőŔŕŘřŤŨũŪūŬŭŮůŰűŴŶŷŸŹźŻżŽžȷẀẂẄỲỳ’ﬁﬂ",REGA11:" !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~\u00a1\u00a2\u00a3\u00a4\u00a5\u00a6\u00a7\u00a8\u00a9\u00aa\u00ab\u00ac\u00ae\u00af\u00b0\u00b1\u00b2\u00b3\u00b4\u00b6\u00b7\u00b8\u00b9\u00ba\u00bb\u00bc\u00bd\u00be\u00bf\u00c0\u00c1\u00c2\u00c3\u00c4\u00c5\u00c6\u00c7\u00c8\u00c9\u00ca\u00cb\u00cc\u00cd\u00ce\u00cf\u00d0\u00d1\u00d2\u00d3\u00d4\u00d5\u00d6\u00d7\u00d8\u00d9\u00da\u00db\u00dc\u00dd\u00de\u00df\u00e0\u00e1\u00e2\u00e3\u00e4\u00e5\u00e6\u00e7\u00e8\u00e9\u00ea\u00eb\u00ec\u00ed\u00ee\u00ef\u00f0\u00f1\u00f2\u00f3\u00f4\u00f5\u00f6\u00f7\u00f8\u00f9\u00fa\u00fb\u00fc\u00fd\u00fe\u00ff\u0100\u0101\u0102\u0103\u0104\u0105\u0106\u0107\u0108\u0109\u010a\u010b\u010c\u010d\u010e\u010f\u0110\u0111\u0112\u0113\u0114\u0115\u0116\u0117\u0118\u0119\u011a\u011b\u011c\u011d\u011e\u011f\u0120\u0121\u0122\u0123\u0124\u0125\u0126\u0127\u0128\u0129\u012b\u012c\u012e\u012f\u0130\u0131\u0132\u0133\u0134\u0135\u0136\u0137\u0138\u0139\u013a\u013b\u013c\u013d\u013e\u013f\u0140\u0141\u0142\u0143\u0144\u0145\u0146\u0147\u0148\u014a\u014b\u014c\u014d\u014e\u014f\u0150\u0151\u0152\u0153\u0154\u0155\u0156\u0157\u0158\u0159\u015a\u015b\u015c\u015d\u015e\u015f\u0160\u0161\u0162\u0163\u0164\u0165\u0166\u0167\u0168\u0169\u016a\u016b\u016c\u016d\u016e\u016f\u0170\u0171\u0172\u0173\u0174\u0175\u0176\u0177\u0178\u0179\u017a\u017b\u017c\u017d\u017e\u018f\u0192\u01b7\u01cd\u01ce\u01cf\u01d0\u01d1\u01d2\u01d3\u01d4\u01de\u01df\u01e2\u01e3\u01e4\u01e5\u01e6\u01e7\u01e8\u01e9\u01ea\u01eb\u01ec\u01ed\u01ee\u01ef\u01f0\u01f4\u01f5\u01fa\u01fb\u01fc\u01fd\u01fe\u01ff\u0202\u0203\u0206\u0207\u020a\u020b\u020e\u020f\u0212\u0213\u0216\u0217\u0218\u0219\u021a\u021b\u0230\u0231\u0237\u0292\u02c6\u02c7\u02d8\u02d9\u02da\u02dc\u02dd\u0e3f\u1e0c\u1e0d\u1e10\u1e11\u1e24\u1e25\u1e36\u1e37\u1e38\u1e39\u1e42\u1e43\u1e44\u1e45\u1e46\u1e47\u1e5a\u1e5b\u1e5c\u1e5d\u1e62\u1e63\u1e6c\u1e6d\u1e80\u1e81\u1e82\u1e83\u1e84\u1e85\u1eca\u1ecb\u1ecc\u1ecd\u1ee4\u1ee5\u1ef2\u1ef3\u1ef8\u1ef9\u2012\u2013\u2014\u2015\u2018\u2019\u201a\u201c\u201d\u201e\u2070\u2074\u2075\u2076\u2077\u2078\u2079\u207a\u207b\u207c\u207d\u207e\u207f\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089\u208a\u208b\u208c\u208d\u208e\u20a1\u20a2\u20a3\u20a4\u20ac\u20ae\u20b1\u2122\u2153\u2154\u2155\u2156\u2157\u2158\u2159\u215a\u215b\u215c\u215d\u215e\u215f\u2202\u2206\u220f\u2211\u2212\u221a\u221e\u222b\u2248\u2260\u2264\u2265\u3008\u3009\ufb00\ufb01\ufb02\ufb03\ufb04\ufb06"};
function mkW(id,list,cb){var g=$('#'+id);g.innerHTML='';list.forEach(function(w,i){var b=document.createElement('button');b.textContent=w[0];b.setAttribute('aria-pressed',i===0);b.onclick=function(){$$('#'+id+' button').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');cb(w[1])};g.appendChild(b)})}
function mkF(id,cb){$$('#'+id+' button').forEach(function(b){b.onclick=function(){$$('#'+id+' button').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');cb(b.textContent)}})}
function esc(c){return c.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;').replace(/'/g,'&#39;')}
var TYPEFACE_RECORDS={
 BER11N:{index:'01 / EW–TF',title:'BER11N',category:['Sans serif','Serifenlos'],description:["A house sans-serif developed by Eleventh Ward, drawn in Light and Bold.","Eine hauseigene serifenlose Schrift von Eleventh Ward, gestaltet in Light und Bold."],sample:'Aa',sampleWeight:700,styles:'LIGHT 300 / BOLD 700',meta:[['Classification','Sans serif','Serifenlos'],['Available styles','Light · 300; Bold · 700','Light · 300; Bold · 700'],['Designer','Eleventh Ward','Eleventh Ward'],['Availability','Contact the studio','Studio kontaktieren']],note:["A house typeface developed as part of the Eleventh Ward visual language.","Eine Hausschrift, entwickelt als Teil der visuellen Sprache von Eleventh Ward."]},
 Sustain:{index:'02 / EW–TF',title:'SUSTAIN',category:['Monospaced · typewriter-inspired','Monospace · schreibmaschineninspiriert'],description:["A monospaced typeface informed by the type of a Continental Wanderer 50 typewriter, estimated from its serial number to date from around the 1920s–1930s.","Eine Monospace-Schrift, inspiriert vom Schriftbild einer Continental Wanderer 50 Schreibmaschine, die anhand ihrer Seriennummer auf etwa die 1920er–1930er Jahre datiert wird."],sample:'11W',sampleWeight:400,styles:'REGULAR 400',meta:[['Classification','Monospaced','Monospace'],['Available styles','Regular · 400','Regular · 400'],['Reference','Continental Wanderer 50 typewriter','Continental Wanderer 50 Schreibmaschine'],['Reference period','Estimated 1920s–1930s','Geschätzt 1920er–1930er Jahre'],['Designer','Eleventh Ward','Eleventh Ward'],['Availability','Contact the studio','Studio kontaktieren']],note:["A typewriter-informed design; the historical date is an estimate based on the machine's serial number.","Ein vom Schreibmaschinenbild geprägter Entwurf; die historische Datierung ist eine Schätzung anhand der Seriennummer der Maschine."]},
 MUN11CH:{index:'03 / EW–TF',title:'MUN11CH',category:['Sans serif','Serifenlos'],description:["A direct continuation of BER11N, developed as a three-weight family with a stronger range of expression.","Eine direkte Weiterentwicklung von BER11N, als dreiteilige Schriftfamilie mit größerer Ausdrucksbreite gestaltet."],sample:'MUN11CH',sampleWeight:600,styles:'LIGHT 300 / SEMIBOLD 600 / BOLD 700',meta:[['Classification','Sans serif','Serifenlos'],['Available styles','Light · 300; Semibold · 600; Bold · 700','Light · 300; Semibold · 600; Bold · 700'],['Related typeface','BER11N','BER11N'],['Designer','Eleventh Ward','Eleventh Ward'],['Release model','Paid commercial typeface','Kommerzielle Schrift · kostenpflichtig'],['Licence','Commercial licence enquiry','Anfrage zur kommerziellen Lizenz']],note:["MUN11CH is a paid typeface. Contact Eleventh Ward for licensing and purchase enquiries.","MUN11CH ist eine kostenpflichtige Schrift. Für Lizenz- und Kaufanfragen bitte Eleventh Ward kontaktieren."],licence:true},
 REGA11:{index:'04 / EW–TF',title:'REGA11',category:['Serif','Serifenschrift'],description:["A serif typeface developed by Eleventh Ward, available in Medium and Black.","Eine Serifenschrift von Eleventh Ward, erhältlich in Medium und Black."],sample:'Rr',sampleWeight:500,styles:'MEDIUM 500 / BLACK 900',meta:[['Classification','Serif','Serifenschrift'],['Available styles','Medium · 500; Black · 900','Medium · 500; Black · 900'],['Designer','Eleventh Ward','Eleventh Ward'],['Availability','Contact the studio','Studio kontaktieren']],note:["REGA11 is a serif typeface from the Eleventh Ward catalogue.","REGA11 ist eine Serifenschrift aus dem Schriftkatalog von Eleventh Ward."]}
};
function openTypefaceDetails(name){
 var d=TYPEFACE_RECORDS[name];if(!d)return;
 var panel=$('#fcDetail'),isSame=!panel.hidden&&panel.dataset.typeface===name;
 if(isSame){closeTypefaceDetails();return}
 panel.dataset.typeface=name;$('#fcDetailKicker').textContent=d.index+' · '+(L==='de'?'SCHRIFT-METADATEN':'TYPEFACE RECORD');$('#fcDetailTitle').textContent=d.title;$('#fcDetailDescription').textContent=d.description[L==='de'?1:0];$('#fcDetailClose').setAttribute('aria-label',L==='de'?'Schriftdetails schließen':'Close typeface details');$('#fcDetailClose').title=L==='de'?'Schließen':'Close';
 var sample=$('#fcDetailSample');sample.classList.remove('rega-sample');sample.replaceChildren();if(name==='REGA11'&&d.sample==='Rr'){var cap=document.createElement('span'),lower=document.createElement('span');cap.className='rega-cap';cap.textContent='R';lower.className='rega-lower';lower.textContent='r';sample.append(cap,lower);sample.classList.add('rega-sample')}else{sample.textContent=d.sample}sample.style.fontFamily=FONTS[name].fam;sample.style.fontWeight=d.sampleWeight;sample.style.letterSpacing=name==='Sustain'?'-0.06em':name==='REGA11'?'0em':'-.075em';
 $('#fcDetailStyles').textContent=d.styles;$('#fcDetailNote').textContent=d.note[L==='de'?1:0];
 var labels={Classification:['Classification','Klassifikation'],'Available styles':['Available styles','Verfügbare Schnitte'],Designer:['Designer','Gestaltung'],Availability:['Availability','Verfügbarkeit'],Reference:['Reference','Vorbild'],'Reference period':['Reference period','Datierung'],'Related typeface':['Related typeface','Verwandte Schrift'],'Release model':['Release model','Veröffentlichung'],Licence:['Licence','Lizenz']};var meta=$('#fcDetailMeta');meta.innerHTML='';d.meta.forEach(function(row){var wrap=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=labels[row[0]]?labels[row[0]][L==='de'?1:0]:row[0];dd.textContent=row[L==='de'?2:1];wrap.appendChild(dt);wrap.appendChild(dd);meta.appendChild(wrap)});$('#fcDetailSpecLabel').textContent=L==='de'?'MUSTER / ANZEIGE':'SPECIMEN / DISPLAY';
 var specimen=$('#fcDetailSpecimen');specimen.dataset.openSpecimen=name;specimen.setAttribute('aria-label',(L==='de'?'Schriftprobe für ':'View specimen for ')+name);
 var licence=$('#fcDetailLicence');licence.hidden=!d.licence;if(d.licence)licence.href='mailto:zwne000@proton.me?subject='+encodeURIComponent(name+' licence enquiry');
 panel.hidden=false;$$('[data-typeface-details]').forEach(function(b){var active=b.dataset.typefaceDetails===name;b.setAttribute('aria-expanded',active?'true':'false');b.textContent=active?(L==='de'?'Details schließen −':'Close details −'):(L==='de'?'Details +':'Details +')});
 }
function closeTypefaceDetails(){var panel=$('#fcDetail');panel.hidden=true;delete panel.dataset.typeface;$$('[data-typeface-details]').forEach(function(b){b.setAttribute('aria-expanded','false');b.textContent=L==='de'?'Details +':'Details +'})}
$$('[data-typeface-details]').forEach(function(b){b.addEventListener('click',function(){openTypefaceDetails(b.dataset.typefaceDetails)})});
$('#fcDetailClose').addEventListener('click',closeTypefaceDetails);
addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('#fcDetail').hidden)closeTypefaceDetails()});

var bg=$('#bg'),cg=$('#cg'),sp=$('#specimen');
function specFont(n){var F=FONTS[n];sp.style.setProperty('--sf',F.fam);sp.style.setProperty('--sw',F.w[0][1]);mkW('sw',F.w,function(v){sp.style.setProperty('--sw',v)});$('#sn').textContent=n;curSpec=n;specText();$('#sq').href='mailto:zwne000@proton.me?subject='+encodeURIComponent(n+' enquiry');cg.innerHTML=Array.from(CH[n]).map(function(c){return'<button type="button" aria-label="'+esc(c)+'">'+esc(c)+'</button>'}).join('');$$('#cg button').forEach(function(b){function on(){bg.textContent=b.textContent}b.onmouseenter=on;b.onfocus=on;b.onclick=on});bg.textContent='Aa';cmpFont(n)}
function testFont(n){var F=FONTS[n];$('#tester').style.setProperty('--tf',F.fam);t.style.fontWeight=F.w[0][1];mkW('wt',F.w,function(v){t.style.fontWeight=v;fit()});fit()}
mkF('sf',specFont);mkF('tf',testFont);specFont('BER11N');mkW('wt',FONTS.BER11N.w,function(v){t.style.fontWeight=v;fit()});
$$('[data-open-specimen]').forEach(function(a){a.addEventListener('click',function(){var n=a.getAttribute('data-open-specimen');$$('#sf button').forEach(function(b){b.setAttribute('aria-pressed',b.textContent===n?'true':'false')});specFont(n)})});
var FILES=['i-d-like-to-try-that','contrasting-the-eleventh','a-modern-warhol','untitled-12','concrete-jungle','aaa','a11-the-flashing-lights','northern-blues','songbird','das-dreieck'];
var META=[{y:'2026',n:'Abstract minimalist view on my favourite shape.',t:'Photoshop 26'},{y:'2026',n:"Destroyed black swirls on a blue background, one of my favourite things I've made.",t:'Photoshop 26'},{y:'2026',n:'My \u201cModern\u201d take on one of my biggest inspirations, Andy Warhol.',t:'Photoshop 26',u:'https://collection.warhol.org/portals/warhol-exhibitions',d:'collection.warhol.org'},{y:'2026',n:'One of my favourite photoshoots of all time. Shot for the movie \u201cThe Drama\u201d, this was my edit.',t:'Photoshop 26',u:'https://www.interviewmagazine.com/film/robert-pattinson-and-zendaya-enter-the-unknown',d:'interviewmagazine.com'},{y:'2026',n:'One of my earlier designs & one of my favourites, too.',t:'Photoshop 26'},{y:'2025',n:'I am featured in this. Heavy motion blur & chromatic aberration, one of my earlier designs.',t:'Photoshop 25'},{y:'2026',n:'This was by far the most time-consuming & complicated image I have created.',t:'Photoshop 26 using Nik Analog 8, Oniric Glow, heavy texturing & double exposure'},{y:'2026',n:'This was one of my earlier versions of an advertisement. I wanted to try out condensing everything together.',t:'Photoshop 2026'},{y:'2026',n:'The official poster for the typeface \u201cSustain\u201d.',t:'Photoshop 26'},{y:'2026',n:'One of my new favourites, most text unaligned, yet in the right place.',t:'Photoshop 26'}];
var pj=$('#pj'),pji=$('#pji'),pjb=null,pjc=0;
// Keep the finished image in charge of layout. Only mount a comparison
// when both files have loaded for the project still being viewed.
const compareCSS=document.createElement('style');
compareCSS.textContent=`
body.so:has(#pj.on .pj-pair) #ewDock#ewDock{display:none!important}
.pj-pair{min-width:0;max-width:100%;width:fit-content}
.pj-frame{position:relative;isolation:isolate;overflow:hidden;user-select:none}
.pj-frame #pji{max-height:calc(100svh - 80px - 2*var(--pad))}
.pj-frame .pj-original{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:inset(0 calc(100% - var(--cut)) 0 0)}
.pj-frame .pj-rule{position:absolute;inset:0 auto 0 var(--cut);width:2px;transform:translateX(-50%);background:#fff;box-shadow:0 0 3px #0009}
.pj-frame .pj-grip{position:absolute;left:clamp(23px,var(--cut),100% - 23px);top:50%;transform:translate(-50%,-50%);background:#101010;color:#fff;display:grid;place-items:center;width:44px;height:44px;border:1px solid white;border-radius:50%;box-shadow:0 2px 10px #0003}
#pj .pj-split{position:absolute;inset:0;opacity:0;width:100%;height:100%;margin:0;padding:0;cursor:ew-resize;touch-action:pan-y pinch-zoom}
.pj-split:hover~.pj-grip,.pj-split:focus-visible~.pj-grip,.pj-split:active~.pj-grip{background:#001ce0}
.pj-frame:has(:focus-visible){outline:3px solid var(--accent);outline-offset:3px}
.pj-rule,.pj-grip{pointer-events:none}
.pj-modes{display:flex;justify-content:space-between;align-items:center;padding-top:6px;gap:4px;flex-wrap:wrap}
#pj .pj-modes button{background:transparent;border:0;padding:0;font:12px var(--mono);text-transform:uppercase;letter-spacing:.03em;min-height:44px;min-width:44px;color:var(--fg);cursor:pointer}
.pj-modes button[aria-pressed=true],.pj-modes button:hover{text-decoration:underline;text-decoration-color:var(--accent);text-decoration-thickness:2px;text-underline-offset:5px}
`;
document.head.append(compareCSS);
let viewId=0,pair=null;
function clearComparison(){
 viewId++;
 if(pair){pair.replaceWith(pji);pair=null}
}
function comparePortrait(m,title){
 if(!m.before||pair||!pji.naturalWidth)return;
 const id=viewId,original=new Image(),de=L==='de';
 original.className='pj-original';
 original.alt=(de?'Original von ':'Original of ')+title;
 original.draggable=false;
 original.onload=()=>{
  if(id!==viewId||pair||!pj.classList.contains('on'))return;
  pair=document.createElement('div');
  pair.className='pj-pair';
  pair.innerHTML='<div class="pj-frame"><div class="pj-rule"></div><input type="range" class="pj-split" min="0" max="100" step="1" value="50"><span class="pj-grip" aria-hidden="true"><svg width="26" height="18" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 26 18"><path d="m8 4-5 5 5 5M18 4l5 5-5 5"/></svg></span></div><div class="pj-modes"></div>';
  const frame=pair.firstChild,modes=pair.lastChild,input=$('input',frame);
  const words=de?['Vorher','Teilen','Nachher']:['Before','Split','After'];
  input.setAttribute('aria-label',(de?'Vergleich für ':'Compare edits to ')+title);
  const values=[100,50,0];
  function render(v){
   input.value=v;
   frame.style.setProperty('--cut',v+'%');
   input.setAttribute('aria-valuetext',v+'% '+words[0]+', '+(100-v)+'% '+words[2]);
   values.forEach((value,i)=>modes.children[i].setAttribute('aria-pressed',String(v===value)));
  }
  words.forEach((word,i)=>{
   const b=document.createElement('button');b.type='button';b.textContent=word;
   b.onclick=()=>render(values[i]);modes.append(b);
  });
  input.oninput=()=>render(+input.value);
  const move=e=>{
   const r=frame.getBoundingClientRect();
   render(Math.max(0,Math.min(100,Math.round(100*(e.clientX-r.left)/r.width))));
  };
  input.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   e.preventDefault();input.focus({preventScroll:true});input.setPointerCapture(e.pointerId);move(e);
  };
  input.onpointermove=e=>{if(e.isPrimary&&input.hasPointerCapture(e.pointerId))move(e)};
  pji.replaceWith(pair);frame.prepend(pji,original);render(50);
 };
 original.src=m.before;
}

function showP(i){
 clearComparison();
 const request=viewId;
pjc=(i+P.length)%P.length;var p=P[pjc],m=META[pjc];pji.style.opacity=0;pji.onload=function(){if(request!==viewId)return;pji.style.opacity=1;comparePortrait(m,p[0])};pji.onerror=function(){pji.onerror=null;pji.src=IM[pjc]};pji.alt=p[3]||p[0]+'. '+nt(pjc);pji.src=m.image||window.ewBase+'images/'+FILES[pjc]+'.jpg';if(pji.complete&&pji.naturalWidth)pji.style.opacity=1;
$('#pjx').textContent='('+String(pjc+1).padStart(2,'0')+' / '+String(P.length).padStart(2,'0')+')';$('#pjt').textContent=p[0];$('#pjn').textContent=nt(pjc);
var r=[[T('Year'),esc(m.y)],[T('Category'),esc(T(p[1]))],[T('Made with'),esc(tt(m))]];if(m.materials)r.splice(2,0,[L==='de'?'Materialien':'Materials',esc(m.materials)]);if(m.u)r.push([T('Source image'),'<a href="'+esc(m.u)+'" target="_blank" rel="noopener noreferrer">'+esc(m.d)+'</a>. '+T('All rights reserved.')]);
$('#pjm').innerHTML=r.map(function(x){return'<dt>'+x[0]+'</dt><dd>'+x[1]+'</dd>'}).join('')}
function openP(i,btn){pjb=btn||null;showP(i);pj.classList.add('on');pj.setAttribute('aria-hidden','false');document.body.classList.add('so');$('.sheet').inert=true;$('#pjc').focus({preventScroll:true});pj.scrollTop=0}
function closeP(){clearComparison();pj.classList.remove('on');pj.setAttribute('aria-hidden','true');document.body.classList.remove('so');$('.sheet').inert=false;if(pjb)pjb.focus()}
$('#pjc').onclick=closeP;$('#pjp').onclick=function(){showP(pjc-1)};$('#pjnx').onclick=function(){showP(pjc+1)};
addEventListener('keydown',function(e){if(!pj.classList.contains('on')||(e.target.matches('.pj-split')&&e.key!=='Escape'))return;if(e.key==='Escape')closeP();else if(e.key==='ArrowRight')showP(pjc+1);else if(e.key==='ArrowLeft')showP(pjc-1)});
var tx0=0;pj.addEventListener('touchstart',function(e){tx0=e.changedTouches[0].clientX},{passive:true});pj.addEventListener('touchend',function(e){if(e.target.closest('.pj-pair'))return;var d=e.changedTouches[0].clientX-tx0;if(Math.abs(d)>60)showP(pjc+(d<0?1:-1))},{passive:true});
function cmpFont(n){var ws=FONTS[n].w.slice().sort(function(a,b){return a[1]-b[1]}),c=$('#cmp');if(ws.length<2){c.hidden=true;return}c.hidden=false;var lo=ws[0],hi=ws[ws.length-1];$('#cmpL').style.fontWeight=lo[1];$('#cmpR').style.fontWeight=hi[1];$('#cmpA').textContent=lo[0];$('#cmpB').textContent=hi[0];cmpFit()}
function cmpFit(){var S=$('#cmpS');if(!S||$('#cmp').hidden)return;var a=$('#cmpL'),b=$('#cmpR'),m=document.createElement('span');m.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;font-size:100px;letter-spacing:-.03em;font-synthesis:none;font-family:'+getComputedStyle(a).fontFamily;m.textContent=a.textContent;document.body.appendChild(m);var w=0;[a,b].forEach(function(x){m.style.fontWeight=getComputedStyle(x).fontWeight;w=Math.max(w,m.getBoundingClientRect().width)});document.body.removeChild(m);var base=Math.min(130,Math.max(36,innerWidth*.084)),f=S.clientWidth/(w/100+.4);S.style.setProperty('--fs',Math.max(10,Math.min(base,f*.98))+'px')}
(function(){var S=$('#cmpS'),I=$('#cmpI'),drag=false,user=false;
function setX(v){v=Math.max(0,Math.min(100,v));S.style.setProperty('--cx',v+'%');S.setAttribute('aria-valuenow',Math.round(v))}
function at(e){var r=S.getBoundingClientRect();setX((e.clientX-r.left)/r.width*100)}
S.addEventListener('pointerdown',function(e){user=true;drag=true;S.setPointerCapture(e.pointerId);at(e)});
S.addEventListener('pointermove',function(e){if(drag||e.pointerType==='mouse'){user=true;at(e)}});
S.addEventListener('pointerup',function(){drag=false});S.addEventListener('pointercancel',function(){drag=false});
S.addEventListener('keydown',function(e){var v=+S.getAttribute('aria-valuenow'),k=e.key;if(k==='ArrowLeft')v-=5;else if(k==='ArrowRight')v+=5;else if(k==='Home')v=0;else if(k==='End')v=100;else return;e.preventDefault();user=true;setX(v)});
I.addEventListener('input',function(){$('#cmpL').textContent=$('#cmpR').textContent=I.value||'\u00a0';cmpFit()});addEventListener('resize',cmpFit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(cmpFit);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)new IntersectionObserver(function(es,o){if(!es[0].isIntersecting)return;o.disconnect();var t0=performance.now();(function f(now){if(user)return;var k=Math.min(1,(now-t0)/1800);setX(50+40*Math.sin(k*6.2832)*(1-.3*k));if(k<1)requestAnimationFrame(f)})(t0)},{threshold:.6}).observe(S);
setX(50)})();
addEventListener('keydown',function(e){if(e.metaKey||e.ctrlKey||e.altKey)return;var n=e.target.tagName;if(n==='TEXTAREA'||n==='INPUT'||n==='BUTTON')return;
if(e.key==='t'||e.key==='T')theme();});

var PRE_EN=$$('#pre button').map(function(b){return b.dataset.x}),PRE_DE=["Das Dreieck ist die stabilste Form; jede Seite ist auf die andere angewiesen.", "Zwei flinke Boxer jagen die quirlige Eva und ihren Mops durch Sylt.", "Ein Raster ist keine Fessel. Es ist die stille Vereinbarung, die allem anderen auf der Seite erlaubt, klar zu sprechen. Setze die Schrift, dann lass den Raum in Ruhe."],EN_D=PRE_EN[0],DE_D="Das Dreieck ist die stabilste Form; jede Seite ist auf die andere angewiesen.",DE={"Work": "Arbeiten", "Type tester": "Schrifttester", "Specimen": "Schriftprobe", "Character set": "Zeichensatz", "Approach": "Ansatz", "Contact": "Kontakt", "Theme": "Modus", "(00) Design studio and type foundry": "(00) Designstudio und Schriftgießerei", "We design graphics, typefaces and interfaces in the North of Scotland.": "Wir gestalten Grafiken, Schriften und Benutzeroberflächen im Norden Schottlands.", "Hover a project to preview it, click to open it.": "Mit der Maus über ein Projekt fahren für die Vorschau, klicken zum Öffnen.", "Headline": "Überschrift", "Pangram": "Pangramm", "Paragraph": "Absatz", "Size": "Größe", "Tracking": "Laufweite", "Leading": "Zeilenabstand", "Left": "Links", "Centre": "Zentriert", "Right": "Rechts", "Glyphs are displayed in the selected typeface.": "Gesetzt in BER11N. Auf ein Zeichen klicken, um es an der Cursorposition einzufügen.", "Grids, Grids, Grids.": "Raster, Raster, Raster.", "Grids are a vital part of Swiss design since they provide structure, balance, and consistency. They assist in aligning text, images, and other elements, which in turn leads to clean and well-organised layouts that are simple to navigate. Through the establishment of a clear visual hierarchy, grids enable designers to communicate information efficiently without compromising on simplicity and clarity.": "Raster sind ein wesentlicher Bestandteil des Schweizer Designs, da sie Struktur, Gleichgewicht und Konsistenz schaffen. Sie helfen dabei, Text, Bilder und andere Elemente auszurichten, was zu klaren, gut geordneten Layouts führt, die sich leicht erschließen lassen. Durch eine klare visuelle Hierarchie ermöglichen Raster es Gestaltern, Informationen effizient zu vermitteln, ohne Einfachheit und Klarheit zu opfern.", "Eleventh Ward's own typeface, in Light and Bold, with 223 glyphs. Type something in the tester above to see it at work.": "Die hauseigene Schrift von Eleventh Ward in Light und Bold mit 223 Glyphen. Tippe oben im Schrifttester etwas ein, um sie in Aktion zu sehen.", "Solace In Minimalism": "Trost im Minimalismus", "I do more with the little I have.": "Ich erreiche mehr mit dem Wenigen, das ich habe.", "Follow": "Folgen", "Message": "Nachricht", "Email": "E-Mail", "Copy email address": "E-Mail-Adresse kopieren", "Copied": "Kopiert", "Close": "Schließen", "← Prev": "← Zurück", "Next →": "Weiter →", "Portrait": "Porträt", "Graphic Design": "Grafikdesign", "Year": "Jahr", "Category": "Kategorie", "Made with": "Erstellt mit", "Source image": "Quellbild", "All rights reserved.": "Alle Rechte vorbehalten."},DE_N=["Abstrakter, minimalistischer Blick auf meine Lieblingsform.", "Zerstörte schwarze Wirbel auf blauem Hintergrund, eines meiner Lieblingswerke.", "Meine „moderne“ Interpretation einer meiner größten Inspirationen, Andy Warhol.", "Eines meiner liebsten Fotoshootings aller Zeiten. Für den Film „The Drama“ aufgenommen, dies war meine Bearbeitung.", "Eines meiner frühen Designs und auch eines meiner Lieblingsdesigns.", "Ich bin selbst darauf zu sehen. Starke Bewegungsunschärfe und chromatische Aberration, eines meiner frühen Designs.", "Das war mit Abstand das aufwendigste und komplizierteste Bild, das ich je erstellt habe.", "Das war eine meiner frühen Fassungen einer Anzeige. Ich wollte ausprobieren, alles zu verdichten.","Das offizielle Poster f\u00fcr die Schrift \u201eSustain\u201c.","Eines meiner neuen Lieblingsst\u00fccke: Der Text ist gr\u00f6\u00dftenteils nicht ausgerichtet und trotzdem genau am richtigen Platz."],DE_T={"Photoshop 26 using Nik Analog 8, Oniric Glow, heavy texturing & double exposure": "Photoshop 26 mit Nik Analog 8, Oniric Glow, aufwendiger Texturierung & Doppelbelichtung"},FLAG={de:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC8AAAAcCAIAAAB+q3H4AAAAZElEQVR42u3VsQ2AQAxDUfvOgs0YkOnYgYKG9sgtQWGQ/wRPSpQAKaX/xm6lAeij0U4jDk+nSemy0lhtcUM039AIToujZzhplm0lgbI4gayjg2WiUd2jbH6V0Iz+VO5NNNG82wTZVA3M5hFWVAAAAABJRU5ErkJggg==",uk:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADgAAAAcCAIAAAC72etpAAALCUlEQVR42q1XaVBUVxb+7n2voemm6YVFBUxKx0CMxqQmCo0rNIuaCagVo3EDZdNRVFAnMaPzI1UZzeIekyoUQVGjuEQgUVRkMS4soqZKjdGKxh0FoVmlpd+9d340jag4mdR4f3S/uve+e7/znXO+cx75OSLOb3GC15gRADjjEOLO/YYvvy3I3FPWZm0leo0sU6Ywge6HJFGloTUnc+6k6KCq0On2k+WSXgeAN7eqhg5+p/S7PfkVkxO+lQ06xli3JxACSaJ2O0N9s9pTn5wcsWjaSJeTp+9/mW77+YpwcfGIDvdbHC83HDvWfOyk4f2oXvNiPcPMAF7x99y4Ynry9FHrthTuyq2y1TVD7yZLEmf8RXDhWCDgFFIXBB2zEADvBiJAJaoonNc3qU3uU9Oi508c2ufWtdsJafWFJTJV698L7TUvVh81nFJKhxza7hM1rG7/vouWiRfHJ9eXVDguHfRG78zV8WcLlifEj1ITKPUtXECSJPIiWgAIIYF0A0c4/p5lkQuh1DaqCU1Ki646tGyjuYc27ZOf/zbVWljqGT329cLtr/+QYRozUqKUAPTjs1bbus+GHN7bIyKsNi/3ouWDS+Nn15eUc0AAbwT4ZnwVX3VoecLMUa4EirWJA5JEyQuYJX80RQBJopxDqW1SU5KYFl156JO1QT5SykflY6feP3bCJyZmQPGewPzNJkuIwzkXrt6eszSbbvzq++D3VqaVPbBvWDGkYE+PiBG1ebkXLJMuj5ttLSlzOGxAoH/G6viqw8sSZo5So5Nd6nTuEzDseUJFFxZlygWU2kZXShLTYioPfrLO7OOy4OOqsZNrj530Hjd+YFFOYF66KSxEBgD8cuVu0pLMIWNXpG8qllU9PNrtYtO6/G3ZhbFx4Qs2fBF067c7qzLu5efW5R/2jHm3Z2qcMcxMgYEB/hmrEtKSx6xLP7rjQKWtvgUeGhcXygheGLtOM2SZ2myc1zW7empnpsXMnWx+7cb1Wwv/WXm0WAWV17gJvRbMNFjM1PnKpat31m4u3Pn9GVtDKzw0Ki+drCgCFLKPx2O72Lz2x+3bS2NnWFK+Xhl0M+nuqi138/fX5R/0Gjemx8J4B9wBAX6bV89aODtyXXrhztxKW10LOKgzFqTnc4YSISRbTZOrwS02NSblw+B+N6/dXrCsqrAQUHuPi/ZbMFNvCSFOt1y6cndtxtGd+yttjTbo1bKnjitMURRZkqgjbVUylXqa7My+acOPO3cej5sRNu+blSG3Em+vyqjO+8Gad0QfE+WbmmgMCyYOdlfPSpsdtT6jKDOrqM3W7kDFyZOsdwxbm12SyeyFMXM+COl3/ert+UsrjxURuHqPi+m5IN5kMXfuvHKtevXmI7v2n2lpbJM83Ny8dXbOIASVKAACrziIToEBQCATKALWZpjcJ8WGzv8wpM+132u/2dZw8jiFpBsxwjc1zhg1UlK7SrIEoOrC7xpX+Y2A3ucsM2ynymV3d4eOqkcEvVW04/Kvtxtr6wdU37r5VWZN1UkVNF4xo3stjDdazAAE44qinL1wa/WmI/vyKmF9DA83yAScQwgI4gxzQnbnnwGEc0YAVBBOBaGypChKY12Ld0+Pd8cMdmHMWlzGm5p5cyuXZIMlxM3Xx6GsDrgQ4nxkbNuJJ0A1I4PfLMwmhLDbd+4dPqVyUUkatezbwzDsHQKAc8E5qPSozVZ44teah016vUZSyYwxIkQHOggIIggAQYT475nwx8Mp9jgfOa3tp0on0BZNaMigo9niRbL1Jwc5HzoFgIDociN3VA1HRSGQKCUEEJw7lwgoJeQpDALE9us1NDdBkiEAzolOp+7fFwIQXHDH+QQEhFJnGej4ZZyLjvAjTtsdSxQQIByCkDL5NYCAOIEK0iF9onNTl/QgDCAQFAAId27rgEo0LpRS4biMAIzztseA+P/ZBIRMPbROMzosRlemxNNue2bpGacyITphCUCiVKfFSxoy8LTN4sUP6G5GPF2FRLeF/mUA5c2tL8to6uYKiXYyLRgXLW0vjVGXoYNBOCG0I+AIf74zerYJEQDnnewRSkEICHl8+TfR3NrRSTFOdDq3IYNAHGFPiBDccTzjnIAKIQiBRKmAXQgIQQQ4AQAqIDreQsckwZ+TJ9Gd0Dgso8C5qNj242XUqaNuI81vHcsWT7K3e5ES/5t4yTn5VYIISggHByekI50IlcEVWJtae5i0USMHaNxcwTkhFBIFYD11zl5dzVptSrviGzVcetVPCEEY7xqRXDAhBCGEAExhBCCUPqqusRafpswuabXUYDBaQuwSLTh07kFNg8GoValUjDEOTgV1SlSHDMkfxm8E4YAECAgBKkEG2hmabDC4TpxgXpQU6SJLECCyDMBaUn53w5a63MMKHnn/dWifJUlnbj3Ut6H/635CKE9RJQQIuXz1zqPH9nfe7AOAKUzW62R3zb01mY0nTxAIj2GjfFJm+Pyl357ii7u3FaG+CUYPyBKYgGAdqCAAUNmolQ062aBRGdzVXnpZrwGHu8k9KfXdy6c/35s+N2TwaypXFyLR+tKySxPmXLJMqsvN62UZGVKwn+5O//gGGz5xzdmLNwEoT0cR54IAZy/cCgr7NGnp1otX70iy5OKu6TFh9NsncgaVfO8VHd16quz3KYk9//XvraNf/eX0irmfTtOYdFAY1WtcvQ2ySSsbtbLRXTa5y4xxECJRalfsdqvNVa+Nmz4iNTliYEBvOM1pKCmrXp9Zl1fAofSKtPinJV/v0zd1T+X2lD22hmYI4qZWAaCimy7PzdWVQ2Rk/bR9X8W0CUGLEqMGBPoRwBRqNoSarSUV99dnVucV3Dhy1C8y6stFs+a8/9HGvWXZ20pt9xuIXierJIVzALIkU8XOlYZmF4PbjLjQ1NmRAwP8O7OkofR09fpsa25BO9r8wyP8F8++1rdvWk7FjpSctroWGLVqL8PjumbWwWU3ecnACYSrUWtrVzKzju86UDFlQlBaUtTAAH8KeIYFG8OCG0rKq9dvq807dL/wSM/w0WuWzEqZtOzb3WVbs0tsDxthdFfJkqzUtbgY1LFxoxbMiXwzoPcTiCXl99dnPsw7yMB8I8L9FifeeLVf2r6K7JQcW30TMbjLPnrOmMJYl7TlL9IKhXEKSEZ3G1MyM3/aeeDM1AlDFieOHhDoRwFjmNkQZm4sLr/3dVZN7pEHRYd9w6PWLE6eO3npxr3l27YVP65plJMTI+bHhw4M7Oro8nsbMutzjzC0+YVH+i9OuNYnYHFO2faUPW11LTC4y156xjhTWGcNFU9/ID+HkzraNoUxgMgmbTsTWVuP7zpQMW18SGpSxMBAfwIYLGa9xdxYXH5vQ9aDvIK7RUU9wy1r/5E0b9Ly9H2VcvoXM7qyWL0usz7/oAK7b8To3ktmXX8lMG3v6ez5K20Pm2DUqrw9mMIZ491/aT5pULqWVfJMVDDGCYFs1NkUtiWrdEduxfQJQWlJUQMC/AhgtJgNFrO1uKx6Q1Zt3tGaosJeo0evWjhL5gAXorHwVPXGrIaDxwVvM4VbXkmN+61PQOreiu1zP7PVN8Ggk709OOOKwv9LSwrCuut8uulIhYCiMApQk7adiS1bS3YeqJgSE7wgKfzt/q8QwGQJMVlCrKUV9zZmP9h/qPpIkdxYdv7+6s2NPxSJdrv6rf7+S5Jto4Yt33VqU+rntpomeLqrvA2MdcPi84wS0a0N5EV5Jp6w62Gzs6ytpd/lVyRMHv7R38f07mkEJcbQYGNo8MOjJ6pXZfwH72s3XnZm82kAAAAASUVORK5CYII="};
DE['Type foundry']='Schriftgießerei';
DE['Independent type, drawn in-house.']='Eigenständige Schrift, im eigenen Haus gestaltet.';
DE['A growing collection of typefaces developed at Eleventh Ward. Each one begins with a distinct purpose, then earns its place through use.']='Eine wachsende Sammlung von Schriftfamilien, entwickelt bei Eleventh Ward. Jede beginnt mit einer eigenen Idee und bewährt sich im Einsatz.';
DE['typefaces']='Schriftfamilien';
DE['08 available styles']='08 verfügbare Schnitte';
DE['Serif']='Serifenschrift';
DE['Glyphs are displayed in the selected typeface.']='Glyphen werden in der ausgewählten Schrift angezeigt.';
DE['A serif typeface developed by Eleventh Ward, available in Medium and Black.']='Eine Serifenschrift von Eleventh Ward, erhältlich in Medium und Black.';
DE['02 WEIGHTS']='02 SCHNITTE';
DE['Sans serif']='Serifenlos';
DE['Typewriter-inspired']='Schreibmaschineninspiriert';
DE['A house sans-serif developed by Eleventh Ward, drawn in Light and Bold.']='Eine hauseigene serifenlose Schrift von Eleventh Ward, gestaltet in Light und Bold.';
DE['02 WEIGHTS']='02 SCHNITTE';

DE['View specimen']='Schriftprobe ansehen';
DE['Details +']='Details +';
DE['Close details −']='Details schließen −';
DE['Enquire about a licence']='Lizenz anfragen';

DE['A monospaced face informed by the type of a Continental Wanderer 50 typewriter, estimated to date from the 1920s–1930s.']='Eine Monospace-Schrift, inspiriert vom Schriftbild einer Continental Wanderer 50 Schreibmaschine, die vermutlich aus den 1920er- bis 1930er-Jahren stammt.';
DE['01 WEIGHT']='01 SCHNITT';
DE['A direct continuation of BER11N, developed as a three-weight family with a stronger range of expression.']='Eine direkte Weiterentwicklung von BER11N, als dreiteilige Schriftfamilie mit größerer Ausdrucksbreite gestaltet.';
DE['COMMERCIAL RELEASE']='KOMMERZIELLE SCHRIFT';
DE['Enquire about a licence']='Lizenz anfragen';
DE['ELEVENTH WARD TYPE FOUNDRY']='ELEVENTH WARD SCHRIFTGIESSEREI';
DE['SCOTLAND · EST. 2026']='SCHOTTLAND · GEGR. 2026';

// Updated foundry copy supplied in the latest English revision.
DE['Independent Type Will Save The World.']='Unabhängige Schrift wird die Welt retten.';
DE['Probably.']='Wahrscheinlich.';
DE['A sans serif font, drawn in Light and Bold. It is the predecessor of MUN11CH']='Eine serifenlose Schrift in Light und Bold. Sie ist die Vorgängerin von MUN11CH.';
DE["A typeface informed by the type of a Continental Wanderer 50 typewriter. It dates back by it's serial number to around the 1930's in Germany."]='Eine Schrift, deren Gestaltung von der Continental Wanderer 50 Schreibmaschine geprägt ist. Anhand ihrer Seriennummer lässt sie sich auf die Zeit um die 1930er-Jahre in Deutschland datieren.';
DE['Typewriter-inspired Monospaced']='Schreibmaschineninspirierte Monospace-Schrift';
DE['A typeface from the Eleventh Ward catalogue.']='Eine Schrift aus dem Schriftkatalog von Eleventh Ward.';
DE[EN_D]=DE_D;DE['Drag, hover or use the arrow keys to compare weights.']='Ziehen, mit der Maus dar\u00fcberfahren oder die Pfeiltasten nutzen, um die Schnitte zu vergleichen.';
Object.assign(DE,{
 "LIVE TYPE TESTER":"LIVE-SCHRIFTTESTER",
 "EDIT MODE":"BEARBEITEN",
 "SPECIMEN / 01":"MUSTER / 01",
 "Typeface":"Schrift",
 "Style":"Schnitt",
 "LIVE SPECIMEN":"LIVE-MUSTER",
 "EDITABLE TEXT / UTF–8":"EDITIERBARER TEXT / UTF–8",
 "Alignment":"Ausrichtung",
 "Case":"Groß-/Kleinschreibung",
 "Typesetting controls":"Satzsteuerung",
 "GLYPH INSERTION":"GLYPH-EINFÜGUNG",
 "Select a character to insert it at the cursor.":"Ein Zeichen auswählen, um es an der Cursorposition einzufügen.",
 "CHOOSE TYPEFACE":"SCHRIFT AUSWÄHLEN"
});
function T(x){return L==='de'&&DE.hasOwnProperty(x)?DE[x]:x}
function nt(i){return L==='de'&&DE_N[i]||META[i].n}
function tt(m){return L==='de'&&DE_T[m.t]||m.t}
function specText(){var F=FONTS[curSpec];$('#sd').textContent=(L==='de'?F.d:F.n)+' '+(L==='de'?'Mit der Maus \u00fcber ein Zeichen fahren oder es antippen, um es gro\u00df zu sehen.':'Hover or tap a character below to see it large.');$('#sq').textContent=(L==='de'?'Anfrage zu ':'Enquire about ')+curSpec;$('#cgCount').textContent=Array.from(CH[curSpec]).length+' '+(L==='de'?'Zeichen':'characters')}
var swapped=[];
function walk(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode&&n.parentNode.nodeName;return p==='SCRIPT'||p==='STYLE'||p==='TEXTAREA'?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),n;while(n=w.nextNode()){var k=n.nodeValue.trim();if(k&&DE.hasOwnProperty(k)){swapped.push([n,n.nodeValue]);n.nodeValue=n.nodeValue.replace(k,function(){return DE[k]})}}}
function applyLang(l){L=l;R.lang=l;st.set('ew-lang',l);updateProjectGalleryLanguage();renderProjectGallery();
swapped.forEach(function(x){x[0].nodeValue=x[1]});swapped=[];
if(l==='de'){walk($('.sheet'));walk($('#pj'))}
$('#lgi').src=l==='de'?FLAG.uk:FLAG.de;var b=$('#lg'),nm=l==='de'?'English':'Deutsch';b.title=nm;b.setAttribute('aria-label',nm);var dockLangLabel=$('#dockLangLabel');if(dockLangLabel)dockLangLabel.textContent=l==='de'?'Sprache · DE':'Language · EN';
var dockLinks=$$('.ew-dock-link'),dockNames=l==='de'?['Übersicht','Projekte','Spielplatz','Labor','Schriften','Notizen','Studio','Kontakt']:['Overview','Work','Playground','Lab','Foundry','Notes','Studio','Contact'];
dockLinks.forEach(function(a,i){var n=dockNames[i]||a.getAttribute('aria-label');var label=$('.ew-dock-label',a);if(label)label.textContent=n;a.setAttribute('aria-label',n);a.title=n});
var dockGroups=$$('.ew-dock-group-label');var groupNames=l==='de'?['STUDIO','KONTAKT','EINSTELLUNGEN']:['STUDIO','CONNECT','PREFERENCES'];dockGroups.forEach(function(el,i){if(groupNames[i])el.textContent=groupNames[i]});syncThemeControl();
var it=l==='de'?['Grafikdesign','Typografie','Webdesign','Schriftgie\u00dferei']:['Graphic design','Typography','Web design','Type foundry'];
mt.innerHTML=it.map(function(s){return'<span>'+s+'</span><i>+</i>'}).join('');
var searchField=$('#fcSearch');if(searchField)searchField.placeholder=l==='de'?'Schriften suchen':'Search typefaces';
specText();
 var detailPanel=$('#fcDetail');if(detailPanel&&!detailPanel.hidden&&detailPanel.dataset.typeface){var selected=detailPanel.dataset.typeface;closeTypefaceDetails();openTypefaceDetails(selected)}
 var pre=l==='de'?PRE_DE:PRE_EN;$$('#pre button').forEach(function(x,i){x.dataset.x=pre[i]});
var from=l==='de'?EN_D:DE_D,to=l==='de'?DE_D:EN_D;if(t.value===from){t.value=to;fit()}
if(pj.classList.contains('on'))showP(pjc)}
$('#lg').onclick=function(){applyLang(L==='de'?'en':'de')};
const defaults=IM.slice();
const oldImages=new Map(FILES.map((slug,i)=>['images/'+slug+'.jpg',defaults[i]]));
function paintProjects(indices){
 renderWork('');renderProjectGallery();updateProjectGalleryLanguage();picks(indices);
 if(!P.length){
   list.textContent=L==='de'?'Noch keine Projekte.':'No projects published yet.';
   pv.replaceChildren();projectGallery.hidden=true;
 }
 document.dispatchEvent(new CustomEvent('ew-projects-ready'));
}
function loadProjects(data){
 if(!Array.isArray(data.projects))throw Error('Invalid project data');
 const rows=[],meta=[],images=[],translations=[],indices=[];
 const str=x=>String(x??'').trim();
 for(const item of data.projects){
   if(item?.published!==true||!str(item.title))continue;
   const path=str(item.image).replace(/^\/?/,'');
   if(!/^images\/.+\.(?:jpe?g|png|webp|avif|gif)$/i.test(path)||path.includes('..')||path.includes('\\'))continue;
   const image=new URL(path,document.baseURI).href;
   const i=rows.length;
   rows.push([str(item.title),str(item.category)||'Graphic Design',i,str(item.alt)]);
   const m={image,y:str(item.year),n:str(item.description),t:str(item.software),materials:str(item.materials)};
   const before=str(item.before).replace(/^\//,'');
   if(/^images\/.+\.(?:jpe?g|png|webp|avif|gif)$/i.test(before)&&!before.includes('..')&&!before.includes('\\')){
     const url=new URL(before,document.baseURI);
     if(url.href!==image&&url.pathname.startsWith(new URL('images/',document.baseURI).pathname))m.before=url.href;
   }
   try{const u=new URL(item.source);if(['https:','http:'].includes(u.protocol)){m.u=u.href;m.d=u.hostname}}catch{}
   meta.push(m);images.push(oldImages.get(path)||image);translations.push(str(item.german));
   if(item.featured===true)indices.push(i);
 }
 P=rows;IM=images;META=meta;DE_N=translations;
 paintProjects(indices);
}
if(location.protocol==='file:')paintProjects([2,4,7,9]);
else fetch(new URL('projects.json',document.baseURI),{cache:'no-cache'})
 .then(res=>{if(!res.ok)throw Error(res.status);return res.json()})
 .then(loadProjects).catch(err=>{console.warn('Portfolio unavailable',err);list.textContent='Projects unavailable. Please reload.';projectGallery.hidden=true;});
if(st.get('ew-lang')==='de')applyLang('de');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setTimeout(function(){var n=chs.length,t0=null,D=1700,sg=1.3;requestAnimationFrame(function f(now){if(t0===null)t0=now;var k=Math.min(1,(now-t0)/D),c=k*(n-1+4*sg)-2*sg;chs.forEach(function(el,i){el.style.setProperty('--w',k<1?Math.exp(-Math.pow(i-c,2)/(2*sg*sg)).toFixed(3):0)});if(k<1)requestAnimationFrame(f)})},1000);
})();

var fcSearch=document.getElementById('fcSearch'),fcVisible=document.getElementById('fcVisibleCount'),fcCards=Array.prototype.slice.call(document.querySelectorAll('.fc-card'));
if(fcSearch){
 function filterTypefaceList(){
  var q=fcSearch.value.trim().toLocaleLowerCase(),count=0;
  fcCards.forEach(function(card){
   var match=card.textContent.toLocaleLowerCase().indexOf(q)!==-1;
   card.hidden=!match;if(match)count++;
  });
  fcVisible.textContent=String(count).padStart(2,'0');
 }
 fcSearch.addEventListener('input',filterTypefaceList);
}
