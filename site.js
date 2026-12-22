(function(){
var $=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
// Home: hovering a title shows its still
var list=$('.list a'),stage=$('.stage a');
list.forEach(function(a,i){function on(){list.forEach(function(x,k){x.classList.toggle('on',k===i);stage[k].classList.toggle('on',k===i)})}
var hov=matchMedia('(hover:hover)');a.addEventListener('mouseenter',function(){if(hov.matches)on()});a.addEventListener('focus',function(){if(hov.matches)on()});
a.addEventListener('click',function(e){if(matchMedia('(hover:none)').matches&&!a.classList.contains('on')){e.preventDefault();on()}})});
// Work: filters
var fb=$('.filt button');fb.forEach(function(b){b.addEventListener('click',function(){fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
$('.grid a').forEach(function(a){a.hidden=b.dataset.f!=='All'&&a.dataset.c!==b.dataset.f})})});
// Video: plays on the page once online; opens YouTube when the file is opened from a computer
$('.play[data-v]').forEach(function(p){p.addEventListener('click',function(e){if(location.protocol==='file:')return;e.preventDefault();
var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+p.dataset.v+'?autoplay=1&rel=0';f.allow='autoplay; fullscreen; picture-in-picture; encrypted-media';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.title=p.getAttribute('aria-label');
p.parentNode.classList.add('playing');p.parentNode.style.setProperty('--r','1.7778');p.replaceWith(f);f.focus()})});
// Slideshow: films without a video fade through their stills; click for the next one
$('.show').forEach(function(w){var L=w.dataset.s.split(' '),a=w.querySelector('img'),b=new Image(),i=0,busy=false,t,HOLD=3500,still=matchMedia('(prefers-reduced-motion:reduce)').matches,play=!still,seen=true;
b.className='over';b.alt='';w.appendChild(b);var p=document.createElement('button');p.type='button';w.appendChild(p);
function label(){p.textContent=play?'Pause':'Play'}label();
function plan(){clearTimeout(t);if(play&&seen&&!document.hidden)t=setTimeout(next,HOLD)}
function ready(im,src,f){im.src=src;(im.decode?im.decode():Promise.resolve()).then(f,f)}
function next(){if(busy)return;busy=true;clearTimeout(t);i=(i+1)%L.length;w.dataset.i=i;
ready(b,L[i],function(){b.classList.add('in');setTimeout(function(){ready(a,L[i],function(){b.classList.remove('in');busy=false;new Image().src=L[(i+1)%L.length];plan()})},still?0:1150)})}
p.addEventListener('click',function(e){e.stopPropagation();play=!play;label();plan()});w.addEventListener('click',next);
document.addEventListener('visibilitychange',plan);
if('IntersectionObserver' in window)new IntersectionObserver(function(x){seen=x[x.length-1].isIntersecting;plan()}).observe(w);plan()});
// Stills: full-screen viewer
var d=document.querySelector('dialog');if(d){var S=$('.stills button'),im=d.querySelector('img'),n=0;
function show(k){n=(k+S.length)%S.length;im.src=S[n].dataset.big;im.alt=S[n].querySelector('img').alt}
S.forEach(function(b,k){b.addEventListener('click',function(){show(k);d.showModal()})});
im.addEventListener('click',function(){d.close()});d.querySelector('.x').addEventListener('click',function(){d.close()});
d.querySelector('.pv').addEventListener('click',function(){show(n-1)});d.querySelector('.nx').addEventListener('click',function(){show(n+1)});
d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1)});
d.addEventListener('close',function(){S[n].focus({preventScroll:true});S[n].scrollIntoView({block:'nearest'})})}
})();
