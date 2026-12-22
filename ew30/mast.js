(()=>{
const hero=document.querySelector('.hero'),topbar=document.querySelector('header'),stage=document.createElement('div');
stage.id='press';
stage.innerHTML=`<div id="pressInside"><nav aria-label="Eleventh Ward"><a href="#top" class="ewCorner" aria-label="Eleventh Ward"><span class="lg" aria-hidden="true"></span><span>Eleventh Ward™</span></a><a href="#work" data-de="Projekte">Work</a><a href="#foundry" data-de="Schriften">Foundry</a><a href="#notes" data-de="Notizen">Notes</a><a href="#approach">Studio</a></nav>
<a href="#top" aria-label="Eleventh Ward" class="plate"><svg viewBox="0 0 1054 480" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">
<path transform="translate(0 480) scale(0.7453875 -0.6675939) translate(-26 0)" d="M159 0V515H26V616Q80 617 111.5 626.0Q143 635 158.5 657.5Q174 680 181 719H297V0Z"/><path transform="translate(230 480) scale(0.7453875 -0.6675939) translate(-26 0)" d="M159 0V515H26V616Q80 617 111.5 626.0Q143 635 158.5 657.5Q174 680 181 719H297V0Z"/><path transform="translate(502 480) scale(0.5080460 -0.6675939) translate(-10 0)" d="M193 0 10 719H153L268 220L383 719H513L627 224L741 719H880L698 0H561L446 479L329 0Z"/><path transform="translate(962 480) scale(0.6388889 -0.6857143) translate(-46 0)" d="M190 0H46V140H190Z"/></svg></a>
<div class="credit"></div></div>`;
hero.before(stage);
const copy=stage.querySelector('.credit'),plate=stage.querySelector('svg'),inside=stage.firstElementChild;
copy.append(hero.querySelector('.lede'));
const tools=document.querySelector('.tools'),anchor=document.createComment('tools');
tools.before(anchor);
function update(){
 const home=document.documentElement.dataset.view==='top';
 if(home)copy.append(tools);else anchor.after(tools);
 resize()
}
let distance=0,height=0;
function resize(){
 if(!stage.offsetWidth)return;
 height=Math.round(Math.min(stage.clientWidth*.6,innerHeight*.65));
 distance=matchMedia('(prefers-reduced-motion:reduce)').matches?0:Math.round(height*.64);
 stage.style.setProperty('--height',height+'px');
 stage.style.height=inside.offsetHeight+'px';
 scroll()
}
function scroll(){
 if(!stage.offsetWidth)return;
 const y=Math.min(distance,Math.max(0,window.scrollY));
 inside.style.transform='translateY('+y+'px)';
 plate.style.transform='scaleY('+(1-y/height)+')';
 copy.style.transform='translateY('+(-y)+'px)'
}
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',resize);
new ResizeObserver(resize).observe(copy);
addEventListener('ew-layout',update);
update()
})();
