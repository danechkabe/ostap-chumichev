const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const live=$('#live');if(new Date>new Date(live.dataset.until))live.hidden=true;

/* первый экран: одна голова, разные роли */
const roles=[['062_v','2026','Исследую сознание'],['853_2','2021','Модель, Zara'],['1105_0','2017','Золотая рыбка'],['785_0','2024','L’Officiel Türkiye'],['200_7','2026','Бегу марафон'],['1010_0','2017','D’SCENE'],['750_0','2025','Рубашка с рюшами'],['884_0','2020','Блондин, L’Officiel Hommes']];
const figs=roles.map(([f],i)=>{const m=new Image;m.src=`img/h-${f}.webp`;m.alt='';if(!i)m.className='on';$('#figs').append(m);return m});
let cur=0,auto=!calm,seen=true;
const show=n=>{if(!figs[n].complete)return;figs[cur].className='';cur=n;figs[n].className='on';$('#yr').textContent=roles[n][1];$('#role').textContent=roles[n][2]};
$('#role').textContent=roles[0][2];
$('#stage').onclick=()=>{auto=false;show((cur+1)%figs.length)};
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe($('#stage'));
setInterval(()=>{if(auto&&seen&&!document.hidden)show((cur+1)%figs.length)},1500);

/* круг, который размыкается в линию */
const pics=[['1106_0','2017, D’SCENE'],['1083_0','2017'],['1096_0','2017'],['1001_0','2018, Diesel'],['956_0','2019, Boy London'],['948_0','2019, Khrisjoy'],['881_0','2020, Diesel'],['887_0','2020'],['851_2','2021, Zara'],['836_0','2022, Ray-Ban'],['837_0','2022, GQ Italia'],['812_0','2023, Whyred'],['807_0','2023'],['799_0','2024, обложка L’Officiel Hommes'],['786_1','2024'],['766_0','2024, Max Siedentopf'],['759_0','2025, Fucking Young!'],['752_0','2025, Bogner Fire + Ice'],['674_0','2025, Fucking Young!'],['576_1','2026, Grimelange'],['357_1','2026'],['200_7','2026, марафон']];
const world=$('#world'),ring=$('#ring'),N=pics.length,says=[...document.querySelectorAll('.says p')];
const cards=pics.map(([f,t])=>{const m=new Image;m.src=`img/r-${f}.webp`;m.alt=t;world.append(m);return m});
let w,sp,R,vw,last=-1;
const size=()=>{vw=innerWidth;w=Math.min(vw*.56,innerHeight*.3,290);sp=w*1.13;R=N*sp/2/Math.PI;world.style.setProperty('--w',w+'px');last=-1};
const ease=t=>t*t*(3-2*t),part=(p,a,b)=>Math.min(1,Math.max(0,(p-a)/(b-a)));
function draw(){
  const r=ring.getBoundingClientRect(),p=part(-r.top,0,r.height-innerHeight);
  if(r.top<innerHeight&&r.bottom>0&&p!==last){last=p;
    const u=ease(part(p,.38,.56)),k=(1-u)/R,c=p<.56?part(p,0,.38)*N:part(p,.58,.97)*(N-1),turn=p<.56&&u===0?c*sp:u<1?0:c*sp;
    cards.forEach((m,i)=>{const s=i*sp-turn,a=s*k,x=k<1e-7?s:Math.sin(a)/k,z=k<1e-7?0:(Math.cos(a)-1)/k;
      const off=Math.abs(x)>vw*2.6;m.style.visibility=off?'hidden':'';if(!off)m.style.transform=`translate3d(${x.toFixed(1)}px,0,${z.toFixed(1)}px) rotateY(${a.toFixed(4)}rad)`});
    world.style.transform=`rotateX(${-10*(1-u)}deg)`;
    ring.classList.toggle('open',u>.6);const n=p<.36?0:p<.6?1:2;says.forEach((e,i)=>e.classList.toggle('on',i===n));
    $('#cap').textContent=pics[Math.round(p<.56?0:c)][1];}
  requestAnimationFrame(draw)}
size();if(calm)ring.classList.add('still');else{addEventListener('resize',size);draw()}

/* силуэты практики: h это рост фигуры относительно остальных */
[['138_v',86],['139_v',116],['140_v',84],['163_v',86],['165_v',82],['166_v',92],['167_v',94],['168_v',86]].forEach(([f,h])=>{const m=new Image;m.loading='lazy';m.src=`img/b-${f}.webp`;m.alt='';m.style.setProperty('--h',h);$('#moves').append(m)});

const P='https://www.instagram.com/p/';
$('#brands').innerHTML=[['Grimelange','2026','DTt-9dRD-NF'],['Bogner Fire + Ice','2025','DKRKXA2Nnje'],['Fucking Young!','2025','DFK5fwHN_V4'],['L’Officiel Hommes, обложка','2024','C5lX4g1tjx8'],['Norse Projects × Adidas','2023','CwNUdy8NRQ5'],['Whyred','2023','Cr0p25XtrZw'],['Springfield','2023','CpxOfROtS-G'],['GQ Italia','2022','CdRJsJ1tN6c'],['Liu Jo Uomo','2022','CcYaSKmNT5w'],['Ray-Ban','2022','CbvZCIUNBCp'],['Herno Laminar','2022','CZG4BSYNUv1'],['Zara','2021','CTpJ2XOtOPt'],['Diesel, Kings of Denim','2020','CED1lSEnfWN'],['Stone Island','2020','B8T9p3VHUv5'],['Z Zegna, лукбук на Vogue','2019','BsY8cFcBtss'],['Isabel Benenato, показ','2019','Bsnx6dHFG-B'],['Timberland','2019','BsJQ0xqBdi0'],['Mr. Burberry, Esquire SG','2017','BTq1Zc9gN1S']].map(([n,y,u])=>`<li><a href="${P}${u}/"><b>${n}</b><i>${y}</i></a></li>`).join('');
