
(()=>{
const root=document.documentElement, sheet=document.querySelector('.sheet'), box=document.getElementById('ewFilm'), canvas=box.querySelector('canvas'), ctx=canvas.getContext('2d'), skip=box.querySelector('button'), meter=box.querySelector('.meter'), pct=box.querySelector('.pct'), label=box.querySelector('.face'), replay=document.createElement('button');
replay.id='ewReplay';replay.type='button';
const localize=()=>{let de=root.lang==='de';skip.textContent=de?'Weiter ↗':'Skip ↗';replay.textContent='Intro';replay.setAttribute('aria-label',de?'Intro abspielen':'Replay intro')};
localize();new MutationObserver(localize).observe(root,{attributes:true,attributeFilter:['lang']});
const faces=["<path transform=\"translate(0 480) scale(1.0100000 -0.6675939) translate(-27 0)\" d=\"M171 0V599Q153 581 116.0 570.5Q79 560 27 560V608Q102 608 137.0 633.5Q172 659 181 719H227V0Z\"/><path transform=\"translate(230 480) scale(1.0100000 -0.6675939) translate(-27 0)\" d=\"M171 0V599Q153 581 116.0 570.5Q79 560 27 560V608Q102 608 137.0 633.5Q172 659 181 719H227V0Z\"/><path transform=\"translate(502 480) scale(0.5249406 -0.6675939) translate(-16 0)\" d=\"M204 0 16 719H77L238 88L406 719H470L637 89L799 719H858L669 0H606L437 628L267 0Z\"/><path transform=\"translate(962 480) scale(1.3142857 -1.2307692) translate(-40 0)\" d=\"M110 0H40V78H110Z\"/>", "<path transform=\"translate(0 480) scale(0.3191153 -0.3310345) translate(-142 0)\" d=\"M142 1000V1194Q277 1200 331 1212Q417 1231 471 1288Q508 1327 527 1392Q538 1431 538 1450H775V0H483V1000Z\"/><path transform=\"translate(230 480) scale(0.3191153 -0.3310345) translate(-142 0)\" d=\"M142 1000V1194Q277 1200 331 1212Q417 1231 471 1288Q508 1327 527 1392Q538 1431 538 1450H775V0H483V1000Z\"/><path transform=\"translate(502 480) scale(0.2359851 -0.3256445) translate(-30 0)\" d=\"M357 1474 552 630 594 395 637 625 803 1474H1128L1303 630L1348 395L1393 621L1590 1474H1903L1488 0H1194L1016 862L964 1147L912 862L734 0H448L30 1474Z\"/><path transform=\"translate(962 480) scale(0.3036304 -0.3221477) translate(-128 0)\" d=\"M128 298H431V0H128Z\"/>", "<path transform=\"translate(0 480) scale(0.9351852 -0.6675939) translate(-29 0)\" d=\"M170 0V580Q150 566 113.5 558.0Q77 550 29 550V609Q105 610 139.5 634.5Q174 659 183 719H245V0Z\"/><path transform=\"translate(230 480) scale(0.9351852 -0.6675939) translate(-29 0)\" d=\"M170 0V580Q150 566 113.5 558.0Q77 550 29 550V609Q105 610 139.5 634.5Q174 659 183 719H245V0Z\"/><path transform=\"translate(502 480) scale(0.5212264 -0.6675939) translate(-17 0)\" d=\"M204 0 17 719H96L248 116L403 719H482L637 118L788 719H865L678 0H599L441 595L283 0Z\"/><path transform=\"translate(962 480) scale(1.0574713 -1.0434783) translate(-44 0)\" d=\"M131 0H44V92H131Z\"/>", "<path transform=\"translate(0 480) scale(0.4353448 -0.4948454) translate(-15 124)\" d=\"M319 652V330L172 175Q179 173 195 166Q315 119 370 119Q416 119 445.5 145.0Q475 171 475 207Q475 265 414 284L415 286Q448 276 463.5 255.0Q479 234 479 206Q479 182 467.5 155.5Q456 129 437 109L318 -16Q314 -15 306.5 -12.0Q299 -9 288 -5Q236 16 194.0 29.5Q152 43 118 43Q76 43 47.5 16.5Q19 -10 19 -45Q19 -103 80 -122L79 -124Q46 -114 30.5 -93.0Q15 -72 15 -44Q15 -20 26.5 6.5Q38 33 57 53L170 175Q180 186 182.5 226.0Q185 266 185 339V613Q185 666 166.0 688.5Q147 711 111 711H75L201 846Q319 799 319 652Z\"/><path transform=\"translate(230 480) scale(0.4353448 -0.4948454) translate(-15 124)\" d=\"M319 652V330L172 175Q179 173 195 166Q315 119 370 119Q416 119 445.5 145.0Q475 171 475 207Q475 265 414 284L415 286Q448 276 463.5 255.0Q479 234 479 206Q479 182 467.5 155.5Q456 129 437 109L318 -16Q314 -15 306.5 -12.0Q299 -9 288 -5Q236 16 194.0 29.5Q152 43 118 43Q76 43 47.5 16.5Q19 -10 19 -45Q19 -103 80 -122L79 -124Q46 -114 30.5 -93.0Q15 -72 15 -44Q15 -20 26.5 6.5Q38 33 57 53L170 175Q180 186 182.5 226.0Q185 266 185 339V613Q185 666 166.0 688.5Q147 711 111 711H75L201 846Q319 799 319 652Z\"/><path transform=\"translate(502 480) scale(0.3516309 -0.5568445) translate(-16 16)\" d=\"M91 695Q76 695 59.5 682.5Q43 670 31.5 650.0Q20 630 20 608Q20 550 81 531L80 529Q47 539 31.5 560.0Q16 581 16 609Q16 633 32.0 661.5Q48 690 83 728L179 830Q229 818 276 727L596 106Q636 156 667.5 221.0Q699 286 699 358Q699 419 671 474L583 644Q568 674 554.5 684.5Q541 695 520 695Q505 695 488.5 682.5Q472 670 460.5 650.0Q449 630 449 608Q449 550 510 531L509 529Q476 539 460.5 560.0Q445 581 445 609Q445 633 461.0 661.5Q477 690 512 728L608 830Q657 819 705 727L767 608Q802 655 850.5 710.0Q899 765 939.0 805.5Q979 846 982 846Q1065 846 1131.5 808.0Q1198 770 1235.5 705.5Q1273 641 1273 567Q1273 486 1242.0 412.5Q1211 339 1168.0 281.5Q1125 224 1058 147L1027 111L920 -7L757 308Q698 220 598 102L491 -16L154 644Q139 674 125.5 684.5Q112 695 91 695ZM1025 115Q1159 282 1159 477Q1159 547 1131.5 600.5Q1104 654 1056.0 683.0Q1008 712 949 712Q900 712 854.5 680.0Q809 648 771 601Z\"/><path transform=\"translate(962 480) scale(0.4623116 -0.4873096) translate(-35 16)\" d=\"M35 83 135 181 234 83 135 -16Z\"/>", "<path transform=\"translate(0 480) scale(0.6917808 -0.6956522) translate(-27 0)\" d=\"M182 478V0H319V690H200C197 668 190 649 179 634C168 619 155 606 140 597C124 588 106 581 87 576C68 571 48 569 27 568V478Z\"/><path transform=\"translate(230 480) scale(0.6917808 -0.6956522) translate(-27 0)\" d=\"M182 478V0H319V690H200C197 668 190 649 179 634C168 619 155 606 140 597C124 588 106 581 87 576C68 571 48 569 27 568V478Z\"/><path transform=\"translate(502 480) scale(0.4878587 -0.6713287) translate(-5 0)\" d=\"M5 715 213 0H347L435 383C438 396 441 410 444 425C447 440 449 453 451 466C454 481 456 495 458 510H460L468 466C471 453 473 440 476 425C479 410 482 396 485 383L572 0H707L911 715H768L678 361C675 346 671 329 667 310C662 291 658 274 655 259C651 240 647 222 643 204H641C637 222 633 240 630 257C627 272 623 289 619 307C615 324 611 341 608 357L530 715H390L312 356C308 340 304 323 301 306C297 288 293 271 290 256C287 239 283 221 279 204H277C274 223 270 241 267 259C264 274 260 291 257 310C253 328 249 345 246 360L153 715Z\"/><path transform=\"translate(962 480) scale(0.6301370 -0.6620690) translate(-36 0)\" d=\"M36 145V0H182V145Z\"/>", "<path transform=\"translate(0 480) scale(0.4297872 -0.6857143) translate(-95 0)\" d=\"M565 0H95V90H283V450H100V540H223Q257 540 272.5 556.0Q288 572 288 615V700H385V90H565Z\"/><path transform=\"translate(230 480) scale(0.4297872 -0.6857143) translate(-95 0)\" d=\"M565 0H95V90H283V450H100V540H223Q257 540 272.5 556.0Q288 572 288 615V700H385V90H565Z\"/><path transform=\"translate(502 480) scale(0.7754386 -0.6857143) translate(-25 0)\" d=\"M258 538H362L408 310Q424 230 449 82Q459 268 462 313L492 700H595L530 0H387L329 295Q323 323 310 398Q297 323 291 295L233 0H90L25 700H128L158 313Q161 268 171 82Q196 230 212 310Z\"/><path transform=\"translate(962 480) scale(0.7076923 -0.7680000) translate(-245 0)\" d=\"M375 125V0H245V125Z\"/>", "<path transform=\"translate(0 480) scale(0.7453875 -0.6675939) translate(-26 0)\" d=\"M159 0V515H26V616Q80 617 111.5 626.0Q143 635 158.5 657.5Q174 680 181 719H297V0Z\"/><path transform=\"translate(230 480) scale(0.7453875 -0.6675939) translate(-26 0)\" d=\"M159 0V515H26V616Q80 617 111.5 626.0Q143 635 158.5 657.5Q174 680 181 719H297V0Z\"/><path transform=\"translate(502 480) scale(0.5080460 -0.6675939) translate(-10 0)\" d=\"M193 0 10 719H153L268 220L383 719H513L627 224L741 719H880L698 0H561L446 479L329 0Z\"/><path transform=\"translate(962 480) scale(0.6388889 -0.6857143) translate(-46 0)\" d=\"M190 0H46V140H190Z\"/>"],names=['BER11N LIGHT','HELVETICA BOLD','MUN11CH','EMERITUS DISPLAY','NEUE HAAS GROTESK','SUSTAIN','BER11N BOLD'];
const mark=document.createElementNS('http://www.w3.org/2000/svg','svg');
mark.setAttribute('viewBox','0 0 1054 480');mark.setAttribute('preserveAspectRatio','none');mark.setAttribute('aria-hidden','true');
mark.style.cssText='position:absolute;left:0;top:0;fill:var(--accent);pointer-events:none;will-change:transform';
canvas.after(mark);
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
let raf,start,face,manual,w,h,ink,blue,timer;
const words=['ELEVENTH WARD','ONE ONE WARD','TYPE FOUNDRY','NORTH OF SCOTLAND','DESIGN STUDIO','SOLACE IN MINIMALISM','BER11N','UI DESIGN','11W / STUDIO','MUN11CH','TYPE SPECIMENS','GRAPHIC DESIGN','11W','SWISS MODERNISM','SCOTLAND / UK','REGA11','TYPOGRAPHY','12 COLUMNS','ELEVEN','LETTERFORMS','STUDIO NOTES','GLYPH INDEX','TYPE DESIGN','KERNING','FORM AND SPACE','GRID SYSTEMS','VISUAL IDENTITY','11W / ARCHIVE','EMERITUS','DISPLAY TYPE','INTERFACES'];
let layoutKey,lines;
function size(){
 w=box.clientWidth;h=box.clientHeight;
 const r=Math.min(devicePixelRatio||1,2,Math.sqrt(4000000/(w*h)));
 canvas.width=w*r;canvas.height=h*r;ctx.setTransform(r,0,0,r,0,0)
}
function stop(){
 if(box.hidden)return;
 cancelAnimationFrame(raf);clearTimeout(timer);box.hidden=true;sheet.inert=false;root.classList.remove('ew-playing');
 if(manual)replay.focus({preventScroll:true})
}
function frame(now){
 if(box.hidden)return;
 start??=now;
 const t=(now-start)/1000;
 if(t>=4.85)return stop();
 raf=requestAnimationFrame(frame);
 const end=ease((t-3.73)/.85),fade=ease((t-4.53)/.32);
 box.style.opacity=1-fade;
 const p=t/4.85;
 meter.style.transform='scaleX('+p+')';pct.textContent=String(Math.floor(p*100)).padStart(3,'0')+'%';
 const b=box.getBoundingClientRect(),target=document.querySelector('#press svg')?.getBoundingClientRect();
 const live=target?.width>0;
 const left=live?target.left-b.left:w*.06,width=live?target.width:w*.88,top=live?target.top-b.top:h*.24,height=live?target.height:h*.52;
 ctx.clearRect(0,0,w,h);
 ctx.strokeStyle=ctx.fillStyle=blue;ctx.font='10px monospace';ctx.lineWidth=.8;
 const tail=1-ease((t-3.78)/.62),count=w<600?6:12;
 ctx.globalAlpha=.58*tail;
 for(let i=0;i<=count;i++){
 const x=left+width*i/count,a=ease((t-i*.018)/.39)*tail;
 ctx.beginPath();ctx.moveTo(x,42);ctx.lineTo(x,42+a*(h-84));ctx.stroke();
 if(a>.6)ctx.fillText(String(i).padStart(2,'0'),x+4,56)
 }
 for(const y of [top,h*.5,top+height]){
 const a=ease((t-.1)/.43)*tail;
 ctx.fillRect(w*(1-a)/2,y,w*a,.8);
 for(const x of [left,left+width]){ctx.fillRect(x-5,y,10,1);ctx.fillRect(x,y-5,1,10)}
 }
 const cols=w<630?1:w<1100?2:3,cw=width/cols;
 const key=[width,h,cols].join('/');
 if(key!==layoutKey){
  layoutKey=key;lines=[];
  const edge=Math.min(68,h*.18),span=h-2*edge;
  const rows=Math.max(6,Math.round(span/Math.min(33,cw*.074))),unit=span/rows;
  for(let j=0;j<cols;j++){
   for(let i=0;i<rows;i++){
    const n=i+j*7,pattern=n%11;
    const rank=j===1?rows-i-1:j===2?Math.abs(i/rows-.43)*1.73*rows:i;
    const delay=[.24,.60,.95][j]+rank/rows*[1.21,1.04,.99][j]+(n*13%7)*.018;
    const pieces=[2,5,7].includes(pattern)?2:1;
    for(let k=0;k<pieces;k++){
     const small=pieces===2||pattern===4;
     const text=words[(n*7+j*3+k*4+Math.floor(i/words.length)*3)%words.length];
     const pad=(pattern===4||pattern===8||pattern===7)?width/count:0;
     const room=cw-pad-Math.min(18,cw*.05);
     const bold=!small||k===0?'bold ':'';
     ctx.font=bold+'100px monospace';
     const size=Math.min(unit*(pieces===2?.41:small?.57:pattern===6?.72:.91),97*room/ctx.measureText(text).width);
     const font=bold+size+'px monospace';
     ctx.font=font;
     lines.push({text,font,small,x:j*cw+pad,y:edge+unit*(i+(k+.5)/pieces),room,dy:unit/pieces,bearing:ctx.measureText(text).actualBoundingBoxLeft,
      at:delay+k*.13,duration:.23+(n%4)*.063,reverse:(j+n%3)%2,off:3.34+.61*rank/rows+.07*j+.04*k})
    }
   }
  }
 }
 ctx.textBaseline='middle';
 for(const l of lines){
  if(t<=l.at||t>=l.off+.33)continue;
  const a=ease((t-l.at)/l.duration),out=ease((t-l.off)/.33),x=left+l.x;
  ctx.save();ctx.font=l.font;ctx.fillStyle=l.small?blue:ink;
  ctx.beginPath();ctx.rect(x-1+(l.reverse?1-a:out)*l.room,l.y-l.dy/2,(l.room+2)*(a-out),l.dy);ctx.clip();
  ctx.globalAlpha=(.84-.47*ease((t-1.38)/.55))*(1-out);
  ctx.fillText(l.text,x+l.bearing,l.y+(l.reverse?1:-1)*l.dy*(1-a+out));ctx.restore()
 }
 const f=t<1.24?-1:t<1.68?0:Math.min(6,1+Math.floor((t-1.68)/.344));
 if(face!==f){
 face=f;mark.innerHTML=f<0?'':faces[f];
 label.textContent=f<0?'ONE ONE WARD':names[f];
 box.querySelector('.rail:nth-of-type(2) span').textContent='11W / 0'+(f+1);
 for(const path of mark.children)path.dataset.base=path.getAttribute('transform')
 }
 if(f<0)return;
 const mw=mix(w*.94,width,end),mh=mix(Math.min(h*.65,w*.65),height,end);
 mark.style.width=mw+'px';mark.style.height=mh+'px';
 mark.style.transform='translate('+mix(w*.03,left,end)+'px,'+mix((h-mh)/2,top,end)+'px)';
 for(let i=0;i<4;i++){
 const el=mark.children[i],dot=i===3,k=Math.min(i,2);
 const slide=ease((t-3.77-.085*k)/.47),rise=ease((t-1.24-.05*k)/.28);
 const dx=[6,0,-35][k]*(1-end),dy=dot?(1-slide)*170:(1-rise)*(k===1?-670:670);
 el.style.opacity=dot?slide:rise;
 el.setAttribute('transform','translate('+dx+' '+dy+') '+el.dataset.base)
 }
}
function resume(){
 if(box.hidden)return;
 cancelAnimationFrame(raf);clearTimeout(timer);
 if(document.hidden)return;
 size();start=null;timer=setTimeout(stop,7800);raf=requestAnimationFrame(frame)
}
function play(user){
 if(!box.hidden)return;
 manual=user;face=-2;mark.innerHTML='';box.style.opacity=1;
 if(root.dataset.view==='top')scrollTo({top:0,behavior:'instant'});
 const css=getComputedStyle(root);ink=css.getPropertyValue('--fg').trim();blue=css.getPropertyValue('--accent').trim();
 box.hidden=false;sheet.inert=true;root.classList.add('ew-playing');if(user)skip.focus({preventScroll:true});resume()
}
document.querySelector('.tools').prepend(replay);replay.onclick=()=>play(true);box.onclick=stop;
addEventListener('keydown',e=>{if(!box.hidden&&['Escape','Enter',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();stop()}},true);
addEventListener('resize',()=>{if(!box.hidden)size()});
document.addEventListener('visibilitychange',resume);addEventListener('pagehide',stop);
addEventListener('DOMContentLoaded',()=>{if(window.ewHome&&root.dataset.view==='top'&&new URLSearchParams(location.search).get('intro')!=='0')play(false)});
})();
