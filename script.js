const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),P='';
const at=(x,y,w,h)=>`style="--x:${x};--y:${y};--w:${w};--h:${h}"`,img=(c,f,box,alt='')=>`<div class="b ${c}" ${at(...box)}><img src="${P+f}" alt="${alt}"></div>`;
const title=(t,pos)=>{let i=0;return`<h2 aria-label="${t}">${[...t].map(c=>{if(c==' ')return' ';const[x,y,r=0]=pos[i];return`<span aria-hidden="true" style="--x:${x};--y:${y};--r:${r}deg;transition-delay:${i++*.05}s">${c}</span>`}).join('')}</h2>`};
const arc=t=>`<h2 class="arc" aria-label="${t}">${[...t].map((c,i)=>{if(c==' ')return'<i></i>';const e=i==0?-1:i==t.length-1?1:0;return`<span aria-hidden="true" style="--r:${e*15}deg;--t:${e?'.4em':'0px'};transition-delay:${i*.05}s">${c}</span>`}).join('')}</h2>`;
const best=[[435,190,-22],[558,120],[680,170],[805,170],[975,170],[1093,120],[1190,170],[1288,170],[1383,120],[1505,170,12]];
const sub=(t,y,f)=>`<h3 style="--y:${y};--f:${f/19.2}">${t}</h3>`,price={};
// [image, name, [centre x, top, width, height, side], price, old price]
const item=([f,n,[x,y,w,h,side],p,o])=>{price[n]=p;const l=true;return`<div class="item">${img('drink',f+'.png',[x-w/2,y,w,h],n)}<span class="tag ${l?'R':''}" style="--x:${l?x-160:x+160};--y:${y+(h>400?90:45)};--r:${l?25:-25}deg">${o?`<s>₱${o}</s>`:''}<b>₱${p}</b></span><div class="lab" style="--x:${x};--y:${y+h+12}"><span>${n}</span><button class="btn add" data-n="${n}">Add</button></div></div>`};
const three=[[340,390,400,480,'L'],[960,390,360,480,'L'],[1580,390,400,480,'R']];
const five=[[280,235,320,285,'L'],[960,300,300,310,'L'],[1640,235,320,285,'R'],[600,625,320,285,'L'],[1320,625,320,285,'R']];
const page=(id,html)=>`<section id="${id}" class="reveal"><div class="stage">${html}</div></section>`;
const steam=(x,y)=>`<svg class="b" ${at(x,y,80,150)} viewBox="0 0 80 150"><path class="steam" d="M30 140C-10 100 70 80 35 40M55 120C30 90 85 65 55 10"/></svg>`;
$('main').innerHTML=`<section id="home"><img class="beans" src="bean-design-2.png" alt=""><div class="stage">
${img('pile','bean-design-1.png',[505,360,895,480])}
<h1 aria-label="Karapehan"><svg viewBox="0 0 1920 1080" font-size="168"><text x="255" y="490" textLength="462" lengthAdjust="spacingAndGlyphs">KARA</text><text x="1180" y="490" textLength="555" lengthAdjust="spacingAndGlyphs">PEHAN</text></svg><span class="m">KARA<br>PEHAN</span></h1>
${img('cl','hot-coffee-first-page.png',[155,492,430,353])}${img('cr','hot-coffee-first-page.png',[1360,492,430,353])}${img('ice','ice-coffee-first-page.png',[685,110,550,690],'Iced coffee')}
${[[545,230,105,90],[505,668,125,95],[268,798,105,90],[1225,728,150,105],[1470,820,90,95]].map(b=>img('loose','bean.png',b)).join('')}
<div class="foot b" ${at(442,915,330,70)}>Quiet cups<br>&nbsp;for busy days.</div><a class="btn b" href="#menu" ${at(830,925,215,88)}>Buy now</a><div class="foot b" ${at(1112,908,370,95)}>Handcrafted hot<br>and iced coffee<br>brewed fresh to order.</div></div></section>`
+page('best-iced',title('BEST SELLER',best)+sub('For iced coffee',298,84)+[
['americano','Americano',three[0],150,175],
['Vanilla_Sweet_Cream_Cold_Brew','Vanilla Sweet Cream Cold Brew',three[1],180,205],
['Iced_Shaken_Espresso','Iced Shaken Espresso',three[2],170,190]].map(item).join(''))
+page('best-hot',title('BEST SELLER',best)+sub('For hot coffee',298,84)+steam(300,350)+steam(1540,350)+[
['MACCHIATO','Macchiato',three[0],90,110],
['pull_over__V60_','Pour Over (V60)',three[1],140,160],
['Café_au_Lait_-_Coffee_Class','Café au Lait',three[2],100,120]].map(item).join(''))
+page('menu',arc('OUR MENU')+sub('Hot coffee section',196,50)+[
['cappuccino','Cappuccino',five[0],95],
['flat_white_coffee','Flat White',five[1],100],
['Hazelnut_latte__3','Hazelnut Latte',five[2],95],
['Spanish_Latte','Spanish Latte',five[3],105],
['coffee_mocha','Coffee Mocha',five[4],120]].map(item).join(''))
+page('iced',sub('Iced coffee section',76,46)+[
['iced_coffee_jelly','Iced Coffee Jelly',five[0],95],
['iced_mocha','Iced Mocha',five[1],130],
['iced_caramel_machiatto','Iced Caramel Macchiato',five[2],150],
['iced_spanish_latte','Iced Spanish Latte',five[3],115],
['orange_espresso','Orange Espresso',five[4],85]].map(item).join(''))
+page('story',arc('OUR STORY')+sub('More than a quick cup',196,46)
+img('photo','making-coffee-3.jpg',[108,212,357,399],'Pouring latte art')+img('photo','making-coffee-2.jpg',[383,425,357,396],'Barista at the grinder')+img('photo','making-coffee-1.jpg',[104,678,360,395],'Brewing pour over')
+`<p class="copy b" ${at(765,370,1100,480)}>We started with a simple idea: good coffee shouldn’t feel rushed. From carefully sourced beans to milk steamed just right, every cup is made to help you slow down; whether it’s your first stop of the morning or an afternoon reset. Pull up a chair, take a sip, and stay a while.</p>`);
const links=[['home','Home',473],['best-iced','Menu',737],['story','Our Story',1037],['visit','Visit Us',1313]];
$('nav ul').innerHTML=links.map(([h,t,x])=>`<li style="left:${x/19.2}%"><a href="#${h}">${t}</a></li>`).join('');
if(!window.IntersectionObserver)$$('.reveal').forEach(s=>s.classList.add('in'));else{const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.05});$$('.reveal').forEach(s=>io.observe(s))}
let cart={};try{cart=JSON.parse(localStorage.karapehan||'{}')}catch(e){}
function draw(){let t=0,q=0;$('#items').innerHTML=Object.entries(cart).filter(([n])=>price[n]).map(([n,k])=>{t+=k*price[n];q+=k;return`<div class="row"><span>${n}<br>₱${k*price[n]}</span><span><button data-n="${n}" data-d="-1" aria-label="Less">−</button> ${k} <button data-n="${n}" data-d="1" aria-label="More">+</button></span></div>`}).join('')+(q?`<p class="row"><b>Total</b><b>₱${t}</b></p>`:'<p>Your order is empty. Add a drink from the menu.</p>');$('#count').textContent=q;$('#form').hidden=!q;try{localStorage.karapehan=JSON.stringify(cart)}catch(e){}return t}
addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b)return;const n=b.dataset.n;cart[n]=(cart[n]||0)+Number(b.dataset.d||1);if(cart[n]<1)delete cart[n];$('#msg').textContent='';draw();const c=$('#cartBtn');c.classList.remove('pop');c.offsetWidth;c.classList.add('pop')});
$('#cartBtn').onclick=()=>$('#cart').classList.add('open');$('#close').onclick=()=>$('#cart').classList.remove('open');addEventListener('keydown',e=>e.key=='Escape'&&$('#cart').classList.remove('open'));
$('#form').onsubmit=e=>{e.preventDefault();const f=e.target,t=draw();$('#msg').textContent=`Thanks, ${f.who.value}! ₱${t}, ${f.when.value.toLowerCase()}. (Demo only, nothing was sent.)`;cart={};f.reset();draw()};
$('#burger').onclick=()=>$('nav ul').classList.toggle('open');$$('nav a').forEach(a=>a.addEventListener('click',()=>$('nav ul').classList.remove('open')));
function spy(){$('nav').classList.toggle('solid',scrollY>40);let c='home';links.forEach(([i])=>{if($('#'+i).getBoundingClientRect().top<innerHeight/2)c=i});$$('nav li a').forEach(a=>a.classList.toggle('on',a.hash=='#'+c))}
addEventListener('scroll',spy);spy();draw();
