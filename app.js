'use strict';
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const letters=t=>[...t].map((c,i)=>`<i style="--i:${i}" aria-hidden="true">${c}</i>`).join('');
const onView=(el,f,o)=>new IntersectionObserver(e=>f(e.at(-1).isIntersecting),o).observe(el);

/* тень живёт отдельно от него */
{const box=$('#shade'),p=[23,24,17,19,18,26,29,28].map((k,i)=>{const m=new Image;m.src=`img/p-${k}.webp`;m.alt='';if(!i)m.className='on';box.append(m);return m});
let n=0,on=true;onView($('.hero'),v=>on=v);if(!calm)setInterval(()=>{if(!on||document.hidden)return;const q=(n+1)%p.length;if(!p[q].complete)return;p[n].className='';n=q;p[n].className='on'},1700)}

/* фраза идёт по кругу, пока его не разомкнёшь */
{const head=$('#head'),fold=v=>{head.classList.toggle('shut',v);head.inert=v};fold(true);
const sec=$('#say'),box=$('#loop'),btn=$('#open'),txt='замкнутый круг событий это программа внутри наших убеждений   ';
const ch=[...txt].map(c=>{const s=document.createElement('span');s.textContent=c;box.append(s);return s});
let L=0,R=0,pos=[],off=0,u=0,want=0,on=false,t0=0,raf=0;
const size=()=>{const fs=innerWidth<760?innerWidth*.083:Math.min(innerWidth*.036,64);sec.style.setProperty('--fs',fs+'px');L=0;pos=ch.map(s=>{const w=s.getBoundingClientRect().width||s.offsetWidth,x=L+w/2;L+=w;return x});R=L/2/Math.PI;sec.style.setProperty('--d',R*2+'px');put()};
const measure=()=>{ch.forEach(s=>s.style.transform='none');size()};
function put(){const e=u*u*(3-2*u),k=(1-e)/R;ch.forEach((s,i)=>{let d=((pos[i]+off)%L+L)%L-L/2,a=d*k,x=k<1e-6?d:Math.sin(a)/k,y=k<1e-6?0:(1-Math.cos(a))/k;s.style.transform=`translate(${x.toFixed(1)}px,${(y-R*(1-e)-R*.15*e).toFixed(1)}px) rotate(${a.toFixed(4)}rad)`})}
function tick(t){raf=0;const dt=Math.min(50,t-t0);t0=t;off-=calm?0:dt*.035;u+=Math.sign(want-u)*Math.min(Math.abs(want-u),dt/1500);put();if(on&&(!calm||u!==want))raf=requestAnimationFrame(tick)}
const go=()=>{if(!raf&&on){t0=performance.now();raf=requestAnimationFrame(tick)}};
onView(sec,v=>{on=v;go()});btn.onclick=()=>{want=1-want;sec.classList.toggle('out',!!want);btn.textContent=want?'Замкнуть':'Разомкнуть';btn.setAttribute('aria-expanded',!!want);fold(!want);go()};
let w0=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w0){w0=innerWidth;measure()}});measure();document.fonts.ready.then(measure)}

/* снимок собирается из полос */
{const s=$('#slices');s.innerHTML=['9%','-7%','11%','-10%','6%'].map((o,i)=>`<i style="--i:${i};--o:${o}"></i>`).join('');onView(s,v=>s.classList.toggle('whole',v),{threshold:.45})}

/* записки: смахнуть или нажать */
{const d=$('#deck'),tilt=[-2,3,-4,2,5,-3,1],notes=['Я альфа и омега. Я причина всего, что со мной происходит!!!','Не хочу: скрытая форма не могу','Я буду тем, кем рисую себя в воображении!','Я объект любви','Честность лучше, чем скрытое раздражение','Я образец божественного стандарта','Чем больше мастерство, тем больше самодостаточность. Формула'];
let st=notes.map((t,i)=>{const m=new Image;m.src=`img/n-${i+1}.webp`;m.alt='';m.draggable=false;m.loading='lazy';m.t=t;m.r=tilt[i];return m}).reverse(),sx=null,dx=0,busy=false;
const lay=()=>{st.forEach((m,i)=>{const k=st.length-1-i;m.style.zIndex=i;m.style.transform=`translate(${k*(k%2?5:-4)}px,${k*3}px) rotate(${m.r}deg)`});d.setAttribute('aria-label','Записка: '+st.at(-1).t+'. Показать следующую')};
const ways=[[70,-125,24],[-95,105,-32],[-125,-45,-18],[25,140,14],[120,50,30],[-35,-140,-26],[95,-100,-20],[-120,75,22]];let w=0;
const next=s=>{if(busy)return;busy=true;const m=st.at(-1);let v=ways[w++%ways.length];if(s)v=[s*Math.max(80,Math.abs(v[0])),v[1],s*Math.abs(v[2])];m.style.transform=`translate(${v[0]}%,${v[1]}%) rotate(${v[2]}deg)`;setTimeout(()=>{st.unshift(st.pop());lay();$('#note').textContent=st.at(-1).t;busy=false},calm?0:380)};
st.forEach(m=>d.append(m));lay();
d.onpointerdown=e=>{sx=e.clientX;dx=0;d.setPointerCapture(e.pointerId)};
d.onpointermove=e=>{if(sx===null||busy)return;dx=e.clientX-sx;const m=st.at(-1);m.style.transition='none';m.style.transform=`translate(${dx}px,${-Math.abs(dx)*.08}px) rotate(${m.r+dx*.05}deg)`};
const up=()=>{if(sx===null)return;sx=null;st.at(-1).style.transition='';if(Math.abs(dx)>55)next(Math.sign(dx));else if(Math.abs(dx)>6)lay()};d.onpointerup=up;d.onpointercancel=()=>{sx=null;st.at(-1).style.transition='';lay()};
d.onclick=()=>{if(Math.abs(dx)<=6)next(0);dx=0}}
$('#wave').innerHTML=letters('Напиши мне');

$('#map').innerHTML=[['Сознание','То, что мы замечаем',[['Намерения','То, что мы называем своим выбором. Часто решение формируется раньше, чем мы успеваем его осознать.'],['Решения','Мы объясняем их логикой, но на выбор влияют контекст, настроение и то, как был задан вопрос.'],['Рассуждения','Рациональный голос, который нередко объясняет уже принятое решение, а не принимает его.']]],
['Предсознание','На границе внимания',[['Фильтр внимания','Решает, что вы заметите, а что пройдёт мимо. Мы видим мир не целиком, а то, к чему подготовлены.'],['Привычки','Автоматические сценарии поведения. Они экономят энергию, но запускаются без вашего участия.'],['Внутренний диалог','Постоянный поток комментариев о себе и мире. Его тон незаметно задаёт настроение и самооценку.']]],
['Бессознательное','Глубинные программы',[['Эмоциональные реакции','Быстрые ответы тела и психики раньше мыслей. Именно они часто направляют решение.'],['Автобиографическая память','Память не хранит прошлое, а каждый раз заново собирает его, подстраивая под нынешние убеждения.'],['Убеждения о себе','Глубинные установки вроде «я справлюсь» или «я недостаточно хорош». Они управляют выбором задолго до рассуждений.'],['Социальные сценарии','Роли и ожидания, усвоенные в семье и обществе. Мы следуем им, не замечая, что это сценарий.'],['Когнитивные искажения','Системные ошибки мышления: подтверждение своей правоты, якорение, избегание потерь.']]]]
.map(([n,s,l])=>`<div class="band"><div><h3 aria-label="${n}">${n==='Предсознание'?`<span class="haze">${letters(n)}</span>`:n==='Бессознательное'?`<span class="deep">${n}</span>`:n}</h3><p>${s}</p></div><div>${l.map(([a,b])=>`<details name="map"><summary>${a}</summary><p>${b}</p></details>`).join('')}</div></div>`).join('');

{const n=$('#next'),end=new Date(n.dataset.until),day=d=>new Date(d).toLocaleDateString('en-CA',{timeZone:'Europe/Kyiv'}),now=Date.now();
if(now>end){n.hidden=true;$('#gone').insertAdjacentHTML('afterbegin','<li><b>Стихии</b><span>декабрь</span></li>')}
else if(day(now)===day(end))$('#soon').textContent='Открытый эфир уже сегодня';else if(day(now+864e5)===day(end))$('#soon').textContent='Открытый эфир уже завтра'}
/* четыре недели, четыре фазы */
$('#moons').innerHTML=['27 48 0 0 0','0 48 0 0 0','27 48 0 0 1','48 48 0 0 1'].map((e,i)=>`<svg viewBox="0 0 100 100" style="--i:${i}"><circle cx="50" cy="50" r="48" fill="#24282a"/><path fill="#eceeee" d="M50 2A48 48 0 0 1 50 98A${e} 50 2Z"/></svg>`).join('');onView($('#moons'),v=>v&&$('#moons').classList.add('lit'),{threshold:.4});

/* практика: силуэты идут по кругу без конца, страницу не держат */
const wheel=$('#wheel'),poses=[24,23,29,28,26,25,19,17,18,30].map(k=>{const m=new Image;m.src=`img/p-${k}.webp`;m.alt='';m.draggable=false;wheel.append(m);return m});
let ang=0,run=!calm,vis=false,drag=null,vel=0,t0=0,raf=0,rx,h;
const btn=$('#pause'),label=()=>btn.textContent=run?'Остановить':'Запустить';label();
function size(){h=Math.min(innerHeight*.62,innerWidth*.98,560);wheel.style.setProperty('--h',h+'px');rx=innerWidth<760?innerWidth*.66:Math.min(innerWidth*.4,h*1.25);place()}
function place(){poses.forEach((m,i)=>{const a=ang+i/poses.length*2*Math.PI,d=(Math.cos(a)+1)/2,s=.42+.58*d;
  m.style.transform=`translate(-50%,${(-(1-d)*h*.2).toFixed(1)}px) translateX(${(Math.sin(a)*rx).toFixed(1)}px) scale(${s.toFixed(3)})`;m.style.opacity=(.07+.93*d**3).toFixed(3);m.style.zIndex=Math.round(d*100)})}
function tick(t){raf=0;const dt=Math.min(50,t-t0||16);t0=t;if(!drag){ang+=vel*dt+(run?-dt*.00028:0);vel*=.94;if(Math.abs(vel)<1e-5)vel=0}place();if(vis&&(run||drag||vel))raf=requestAnimationFrame(tick)}
const go=()=>{if(!raf&&vis){t0=performance.now();raf=requestAnimationFrame(tick)}};
onView(wheel,v=>{vis=v;go()});
wheel.onpointerdown=e=>{drag={x:e.clientX,t:e.timeStamp};vel=0;wheel.setPointerCapture(e.pointerId);go()};
wheel.onpointermove=e=>{if(!drag)return;const d=(e.clientX-drag.x)/rx*.8;ang+=d;vel=d/Math.max(8,e.timeStamp-drag.t);drag={x:e.clientX,t:e.timeStamp}};
wheel.onpointerup=wheel.onpointercancel=()=>{drag=null;go()};
btn.onclick=()=>{run=!run;label();go()};
addEventListener('resize',size);size();

const strip=$('#strip');
strip.innerHTML=[['576_1','Grimelange','2026','DTt-9dRD-NF'],['759_0','Fucking Young!','2025','DFK5fwHN_V4'],['752_0','Bogner Fire + Ice','2025','DKRKXA2Nnje'],['799_0','L’Officiel Hommes, обложка','2024','C5lX4g1tjx8'],['814_0','Springfield','2023','CpxOfROtS-G'],['837_0','GQ Italia','2022','CdRJsJ1tN6c'],['841_1','Ray-Ban','2022','CbvZCIUNBCp'],['851_2','Zara','2021','CTpJ2XOtOPt'],['881_0','Diesel','2020','CED1lSEnfWN'],['918_0','Stone Island','2020','B8T9p3VHUv5'],['948_0','Khrisjoy','2019','Bz-NhTIoVTC']]
.map(([f,n,y,u])=>`<li><a href="https://www.instagram.com/p/${u}/"><img src="img/e-${f}.webp" alt="" loading="lazy" width="880" height="1100"><b>${n}</b><span>${y}</span></a></li>`).join('');
document.querySelectorAll('.ar button').forEach(b=>b.onclick=()=>strip.scrollBy({left:b.dataset.d*strip.clientWidth*.7,behavior:'smooth'}));
