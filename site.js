(function(){
var $=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
// Home: one film fills the window; hover, scroll, swipe or the arrow keys slide to the next. Only the film on screen plays.
var list=$('.list a'),strip=document.querySelector('.strip');
if(strip){var fr=$('.strip a'),cur=0,hov=matchMedia('(hover:hover)'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches||(navigator.connection&&navigator.connection.saveData);
var play=function(){fr.forEach(function(a,k){var v=a.querySelector('video');if(!v)return;
if(k===cur&&!calm){if(!v.src){v.muted=true;v.addEventListener('playing',function(){v.classList.add('in')});v.src=innerWidth>760?v.dataset.src:v.dataset.small}var q=v.play();if(q)q.catch(function(){})}
else setTimeout(function(){if(k!==cur)v.pause()},800)})};
var go=function(i){i=Math.max(0,Math.min(fr.length-1,i));if(i===cur)return;cur=i;strip.style.transform='translateY('+-i*100+'%)';
list.forEach(function(x,k){x.classList.toggle('on',k===i)});fr.forEach(function(x,k){x.classList.toggle('on',k===i)});play()};
list.forEach(function(a,i){a.addEventListener('mouseenter',function(){if(hov.matches)go(i)});a.addEventListener('focus',function(){if(hov.matches)go(i)});
a.addEventListener('click',function(e){if(!hov.matches&&i!==cur){e.preventDefault();go(i)}})});
var lock=0,rest;addEventListener('wheel',function(e){if(e.ctrlKey||document.documentElement.scrollHeight>innerHeight+1)return;e.preventDefault();var t=Date.now();clearTimeout(rest);rest=setTimeout(function(){lock=0},160);
if(Math.abs(e.deltaY)<6||t<lock)return;lock=t+900;go(cur+(e.deltaY>0?1:-1))},{passive:false});
addEventListener('keydown',function(e){var d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d&&!e.altKey&&!e.metaKey&&!e.ctrlKey){e.preventDefault();go(cur+d)}});
var sx,sy,st=document.querySelector('.stage'),moved=false;st.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY;moved=false},{passive:true});
st.addEventListener('touchend',function(e){var x=e.changedTouches[0].clientX-sx,y=e.changedTouches[0].clientY-sy,d=Math.abs(x)>Math.abs(y)?x:y;if(Math.abs(d)>36){moved=true;go(cur+(d<0?1:-1))}});
st.addEventListener('click',function(e){if(moved){e.preventDefault();moved=false}});
addEventListener('pageshow',play);document.addEventListener('visibilitychange',function(){if(!document.hidden)play()})}
// About: the get in touch form, emailed through Web3Forms (the key only allows sending to Andy)
var gt=document.querySelector('.gt');if(gt){var td=document.querySelector('.touch'),tf=td.querySelector('form'),sb=tf.querySelector('.send'),nt=tf.querySelector('.note');
gt.addEventListener('click',function(){nt.textContent='';td.showModal();tf.elements.name.focus()});td.querySelector('.x').addEventListener('click',function(){td.close()});
tf.addEventListener('submit',function(e){e.preventDefault();if(sb.disabled)return;sb.disabled=true;sb.textContent='Sending';nt.textContent='';var f=tf.elements;
fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:'4dc84f66-6f1f-4fb0-9828-f0d624eadfe0',subject:'andyyoun.com: message from '+f.name.value,from_name:'andyyoun.com',name:f.name.value,email:f.email.value,message:f.message.value,botcheck:f.botcheck.checked})})
.then(function(r){return r.json()}).then(function(j){if(!j.success)throw 0;tf.reset();nt.textContent="Thanks, your message was sent. I'll get back to you soon."})
.catch(function(){nt.textContent="That didn't send, and your message is still here. Try again, or message me on Instagram, @younandy."}).then(function(){sb.disabled=false;sb.textContent='Send'})})}
// Work: filters
var fb=$('.filt button');fb.forEach(function(b){b.addEventListener('click',function(){fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
$('.grid a').forEach(function(a){a.hidden=b.dataset.f!=='All'&&a.dataset.c!==b.dataset.f})})});
// Video: plays on the page once online; opens YouTube when the file is opened from a computer
$('.play[data-v]').forEach(function(p){p.addEventListener('click',function(e){if(location.protocol==='file:')return;e.preventDefault();
var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+p.dataset.v+'?autoplay=1&rel=0';f.allow='autoplay; fullscreen; picture-in-picture; encrypted-media';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.title=p.getAttribute('aria-label');
p.parentNode.classList.add('playing');p.parentNode.style.setProperty('--r','1.7778');p.replaceWith(f);f.focus()})});
$('.play[data-file]').forEach(function(p){p.addEventListener('click',function(e){e.preventDefault();var v=document.createElement('video');v.className='own';v.controls=true;v.playsInline=true;v.poster=p.querySelector('img').src;v.setAttribute('aria-label',p.getAttribute('aria-label').replace('Play ',''));
v.style.setProperty('--p',p.style.getPropertyValue('--p'));v.src=innerWidth>760?p.dataset.file:p.dataset.small;p.replaceWith(v);v.focus();var q=v.play();if(q)q.catch(function(){})})});
// Slideshow: films without a video fade through their stills; click for the next one
$('.show:not(.loop)').forEach(function(w){var L=w.dataset.s.split(' '),a=w.querySelector('img'),b=new Image(),i=0,busy=false,t,HOLD=3500,still=matchMedia('(prefers-reduced-motion:reduce)').matches,play=!still,seen=true;
b.className='over';b.alt='';w.appendChild(b);var p=document.createElement('button');p.type='button';w.appendChild(p);
function label(){p.textContent=play?'Pause':'Play'}label();
function plan(){clearTimeout(t);if(play&&seen&&!document.hidden)t=setTimeout(next,HOLD)}
function ready(im,src,f){im.src=src;(im.decode?im.decode():Promise.resolve()).then(f,f)}
function next(){if(busy)return;busy=true;clearTimeout(t);i=(i+1)%L.length;w.dataset.i=i;
ready(b,L[i],function(){b.classList.add('in');setTimeout(function(){ready(a,L[i],function(){b.classList.remove('in');busy=false;new Image().src=L[(i+1)%L.length];plan()})},still?0:1150)})}
p.addEventListener('click',function(e){e.stopPropagation();play=!play;label();plan()});w.addEventListener('click',next);
document.addEventListener('visibilitychange',plan);
if('IntersectionObserver' in window)new IntersectionObserver(function(x){seen=x[x.length-1].isIntersecting;plan()}).observe(w);plan()});
// Looping clips in the grid: each plays only while it is on screen
var gv=$('.stills video'),halt=matchMedia('(prefers-reduced-motion:reduce)').matches||!!(navigator.connection&&navigator.connection.saveData);
function clips(){gv.forEach(function(v){if(!halt&&v.on&&!document.querySelector('dialog[open]')){if(!v.src)v.src=v.dataset.src;var q=v.play();if(q)q.catch(function(){})}else v.pause()})}
if(gv.length){if('IntersectionObserver' in window){var io=new IntersectionObserver(function(x){x.forEach(function(y){y.target.on=y.isIntersecting});clips()},{threshold:.15});gv.forEach(function(v){io.observe(v)})}else{gv.forEach(function(v){v.on=true});clips()}
document.addEventListener('visibilitychange',function(){if(!document.hidden)clips()})}
// Looping clip at the top of a film page: click to pause or play
$('.loop').forEach(function(w){var v=w.querySelector('video'),p=document.createElement('button');p.type='button';w.appendChild(p);
function label(){p.textContent=v.paused?'Play':'Pause'}v.addEventListener('play',label);v.addEventListener('pause',label);label();
if(matchMedia('(prefers-reduced-motion:reduce)').matches){v.autoplay=false;v.pause()}
w.addEventListener('click',function(){halt=!v.paused;if(v.paused)v.play();else v.pause();clips()})});
// Stills: full-screen viewer
var d=document.querySelector('dialog:not(.touch)');if(d){var S=$('.stills button'),im=d.querySelector('img'),n=0;
var vd=document.createElement('video');vd.muted=vd.loop=vd.playsInline=true;vd.hidden=true;im.after(vd);vd.addEventListener('click',function(){d.close()});
function show(k){n=(k+S.length)%S.length;var u=S[n].dataset.big,m=u.indexOf('.mp4')>0;im.hidden=m;vd.hidden=!m;if(m){vd.poster=S[n].querySelector('video').poster;vd.src=u;vd.play().catch(function(){})}else{vd.pause();im.src=u;im.alt=S[n].querySelector('img').alt}}
S.forEach(function(b,k){b.addEventListener('click',function(){show(k);d.showModal();clips()})});
im.addEventListener('click',function(){d.close()});d.querySelector('.x').addEventListener('click',function(){d.close()});
d.querySelector('.pv').addEventListener('click',function(){show(n-1)});d.querySelector('.nx').addEventListener('click',function(){show(n+1)});
d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1)});
d.addEventListener('close',function(){vd.pause();setTimeout(clips);S[n].focus({preventScroll:true});S[n].scrollIntoView({block:'nearest'})})}
})();
