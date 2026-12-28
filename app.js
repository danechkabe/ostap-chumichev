const $=s=>document.querySelector(s);

$('#map').innerHTML=[['Сознание','То, что мы замечаем',[['Намерения','То, что мы называем своим выбором. Часто решение формируется раньше, чем мы успеваем его осознать.'],['Решения','Мы объясняем их логикой, но на выбор влияют контекст, настроение и то, как был задан вопрос.'],['Рассуждения','Рациональный голос, который нередко объясняет уже принятое решение, а не принимает его.']]],
['Предсознание','На границе внимания',[['Фильтр внимания','Решает, что вы заметите, а что пройдёт мимо. Мы видим мир не целиком, а то, к чему подготовлены.'],['Привычки','Автоматические сценарии поведения. Они экономят энергию, но запускаются без вашего участия.'],['Внутренний диалог','Постоянный поток комментариев о себе и мире. Его тон незаметно задаёт настроение и самооценку.']]],
['Бессознательное','Глубинные программы',[['Эмоциональные реакции','Быстрые ответы тела и психики раньше мыслей. Именно они часто направляют решение.'],['Автобиографическая память','Память не хранит прошлое, а каждый раз заново собирает его, подстраивая под нынешние убеждения.'],['Убеждения о себе','Глубинные установки вроде «я справлюсь» или «я недостаточно хорош». Они управляют выбором задолго до рассуждений.'],['Социальные сценарии','Роли и ожидания, усвоенные в семье и обществе. Мы следуем им, не замечая, что это сценарий.'],['Когнитивные искажения','Системные ошибки мышления: подтверждение своей правоты, якорение, избегание потерь.']]]]
.map(([n,s,l])=>`<div class="band"><div><h3>${n}</h3><p>${s}</p></div><div>${l.map(([a,b])=>`<details name="map"><summary>${a}</summary><p>${b}</p></details>`).join('')}</div></div>`).join('');

const next=$('#next');if(new Date>new Date(next.dataset.until))next.innerHTML='<b>Стихии</b><span>декабрь</span>';

/* практика: силуэты идут по кругу без конца, страницу не держат */
const wheel=$('#wheel'),poses=[24,23,29,28,26,25,19,17,18,30].map(k=>{const m=new Image;m.src=`img/p-${k}.webp`;m.alt='';m.draggable=false;wheel.append(m);return m});
let ang=0,run=!matchMedia('(prefers-reduced-motion:reduce)').matches,vis=false,drag=null,vel=0,t0=0,raf=0,rx,h;
const btn=$('#pause'),label=()=>btn.textContent=run?'Остановить':'Запустить';label();
function size(){h=Math.min(innerHeight*.62,innerWidth*.95,560);wheel.style.setProperty('--h',h+'px');rx=Math.min(innerWidth*.4,h*1.25);place()}
function place(){poses.forEach((m,i)=>{const a=ang+i/poses.length*2*Math.PI,d=(Math.cos(a)+1)/2,s=.42+.58*d;
  m.style.transform=`translate(-50%,${(-(1-d)*h*.2).toFixed(1)}px) translateX(${(Math.sin(a)*rx).toFixed(1)}px) scale(${s.toFixed(3)})`;m.style.opacity=(.1+.9*d**2.2).toFixed(3);m.style.zIndex=Math.round(d*100)})}
function tick(t){raf=0;const dt=Math.min(50,t-t0||16);t0=t;if(!drag){ang+=vel*dt+(run?-dt*.00028:0);vel*=.94;if(Math.abs(vel)<1e-5)vel=0}place();if(vis&&(run||drag||vel))raf=requestAnimationFrame(tick)}
const go=()=>{if(!raf&&vis){t0=performance.now();raf=requestAnimationFrame(tick)}};
new IntersectionObserver(e=>{vis=e[0].isIntersecting;go()}).observe(wheel);
wheel.onpointerdown=e=>{drag={x:e.clientX,t:e.timeStamp};vel=0;wheel.setPointerCapture(e.pointerId);go()};
wheel.onpointermove=e=>{if(!drag)return;const d=(e.clientX-drag.x)/rx*.8;ang+=d;vel=d/Math.max(8,e.timeStamp-drag.t);drag={x:e.clientX,t:e.timeStamp}};
wheel.onpointerup=wheel.onpointercancel=()=>{drag=null;go()};
btn.onclick=()=>{run=!run;label();go()};
addEventListener('resize',size);size();

const strip=$('#strip');
strip.innerHTML=[['576_1','Grimelange','2026','DTt-9dRD-NF'],['759_0','Fucking Young!','2025','DFK5fwHN_V4'],['752_0','Bogner Fire + Ice','2025','DKRKXA2Nnje'],['799_0','L’Officiel Hommes, обложка','2024','C5lX4g1tjx8'],['814_0','Springfield','2023','CpxOfROtS-G'],['837_0','GQ Italia','2022','CdRJsJ1tN6c'],['841_1','Ray-Ban','2022','CbvZCIUNBCp'],['851_2','Zara','2021','CTpJ2XOtOPt'],['881_0','Diesel','2020','CED1lSEnfWN'],['918_0','Stone Island','2020','B8T9p3VHUv5'],['948_0','Khrisjoy','2019','Bz-NhTIoVTC']]
.map(([f,n,y,u])=>`<li><a href="https://www.instagram.com/p/${u}/"><img src="img/e-${f}.webp" alt="" loading="lazy" width="880" height="1100"><b>${n}</b><span>${y}</span></a></li>`).join('');
document.querySelectorAll('.ar button').forEach(b=>b.onclick=()=>strip.scrollBy({left:b.dataset.d*strip.clientWidth*.7,behavior:'smooth'}));
