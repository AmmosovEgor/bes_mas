// Собирает index.html, katalog.html и na-zakaz.html. Запуск из корня сайта: node tools/build.js
const fs=require('fs'),path=require('path');process.chdir(path.join(__dirname,'..'));
const {G,GROUPS,SETS,setPrice,rub,pic,kit}=require('../js/goods.js'),{house,saw}=require('./scenes.js'),SZ=JSON.parse(fs.readFileSync('tools/img.json'));
const TEL='tel:+79142744334',WA='https://wa.me/79142744334',GIS='https://2gis.ru/yakutsk/firm/70000001075467935';
const wa=t=>WA+'?text='+encodeURIComponent(t),ASK=wa('Здравствуйте! Хочу вещь на заказ. Вот фото и размеры:');
const img=(n,alt,sizes,attr='')=>{const[w,h]=SZ[n],[m]=SZ[n+'-m'];return`<img src="img/${n}.webp" srcset="img/${n}-m.webp ${m}w, img/${n}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}" loading="lazy"${attr}/>`};
const header=cur=>`<header class="hd"><a class="lg" href="index.html"><img src="img/logo-dark.svg" alt="Bes Mas, на главную" width="177" height="109"/></a><nav aria-label="Страницы">${[['index','Главная'],['katalog','Каталог'],['na-zakaz','На заказ']].map(n=>`<a href="${n[0]}.html"${n[0]==cur?' aria-current="page"':''}>${n[1]}</a>`).join('')}</nav><div class="hr"><a class="tel" href="${TEL}">+7 914 274-43-34</a><button type="button" class="basket" aria-label="Корзина"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h18l-2 11H5L3 9zM8 9l3-6M16 9l-3-6"/></svg><i style="font-style:normal">Корзина</i><span></span></button></div></header>`;
const footer=`<footer class="ft black"><img src="img/logo-dark.svg" alt="Bes Mas" width="177" height="109"/><p><b>Якутск, ул. Кальвица, 16а</b><br/>Каждый день 10:00–18:00<br/><a href="${GIS}">Открыть в 2ГИС</a><br/><a href="${GIS}/tab/reviews">Отзывы</a></p><p><b><a href="${TEL}">+7 914 274-43-34</a></b><br/><a href="${WA}">WhatsApp</a><br/><a href="https://t.me/bes_mas_ykt">Telegram</a></p><p>Новые работы:<br/><a href="https://t.me/bes_mas_ykt24">Telegram-канал</a><br/><a href="https://vk.ru/bes_mas_ykt">ВКонтакте</a></p><small>Цены на сайте не являются публичной офертой.</small></footer>`;

const DO=[['Мебель из массива','Столы, стулья, табуреты и кровати из сушёной сосны. Под маслом, лаком, воском или эмалью.'],['Вещи на заказ','По вашему размеру, фото или эскизу. Лофт из дерева и металла, стеллажи, мебель для двора.'],['Художественная фрезеровка','Узоры, надписи и логотипы по дереву. Доски для подачи, ящики и подарки.']];
const WORKS=[['stol6','Стол 160 × 90 и шесть стульев',rub(setPrice(1)),'katalog'],['krugseryy','Круглый стол на опоре','от 26 000 ₽','katalog'],['ingolfryad','Стул «Ингольф»','от 6 500 ₽','katalog'],['krovattem','Кровать с точёными столбиками','на заказ','na-zakaz'],['stellazh','Стеллаж во всю стену','на заказ','na-zakaz'],['lavki','Стол с лавками для двора','на заказ','na-zakaz']];
const CATS=[['k','Кухня и гостиная','Столы под размер комнаты, резные ножки, барные стулья и стулья с подлокотниками.',[[['temnyykom','Обеденный стол со стульями, тёмная тонировка'],['gravirovka','Стол с вырезанной надписью']],[['stol-yakutsky','Круглый стол с резными ножками'],['podlokotniki','Стулья с подлокотниками'],['barnyy','Барный стул под маслом']]]],
['b','Спальня','Кровати любого размера, с ящиками, точёными столбиками и изголовьем по вашему рисунку.',[[['krovattem','Кровать с точёными столбиками'],['spalnya','Кровать с ящиком и изголовьем ёлочкой'],['krovatsvet','Кровать до покраски']]]],
['d','Детская','Мебель по росту ребёнка и под размер комнаты.',[[['detskaya','Стол и стулья со спинкой-радугой'],['detskiy','Те же стулья до покраски']]]],
['o','Кабинет и бизнес','Стеллажи, стойки и павильоны для кафе, магазинов и офисов.',[[['besedka','Павильон с остеклением'],['stellazh','Стеллаж из дерева и металла']],[['prilavok','Стойка с тремя мойками'],['loft','Стол на металлическом подстолье'],['pristavnoy','Приставной столик']]]],
['y','Двор','Столы с лавками, печи и решётки. Металл варим в своём цехе.',[[['lavki','Стол с лавками'],['pech','Печь для бани'],['reshetka','Металлическая решётка']]]],
['r','Резьба и подарки','Узоры, надписи и логотипы на дереве, от одной вещи до партии.',[[['uzor','Панно с узором'],['uzorkrug','Круглое панно'],['rybki','Доски-рыбы и ёлки'],['yashchiki','Ящики с верёвочными ручками']]]]];
const STEPS=[['Пришлите','фото, размеры или рисунок от руки'],['Посчитаем','и согласуем чертёж, дерево и цвет'],['Сделаем','в своём цехе на улице Кальвица']];
const ar=n=>(SZ[n][0]/SZ[n][1]).toFixed(3);
const rows=R=>R.map(r=>`<div class="rw">${r.map(p=>`<figure style="flex-grow: ${ar(p[0])}">${img(p[0],p[1],SZ[p[0]][0]>SZ[p[0]][1]?'(max-width:900px) 50vw, 900px':'(max-width:900px) 50vw, 460px',` style="aspect-ratio: ${ar(p[0])}"`)}<figcaption>${p[1]}</figcaption></figure>`).join('')}</div>`).join('');
const b=(k,v,t,on)=>`<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${!!on}">${t}</button>`;

const home=`<main><section class="hero black"><div class="disc"><svg viewBox="0 0 123 123" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="${saw}"/></svg><img src="img/pila.webp" width="900" height="900" alt="Склейка щита из сосны в цехе" fetchpriority="high"/></div><div><h1>Работы по дереву любой сложности</h1><p>Столярная мастерская в Якутске. С 2018 года делаем столы, стулья, кровати и вещи, которых нет в магазине.</p><a class="btn" href="katalog.html">Открыть каталог</a></div></section>
<section class="two"><a class="grey" href="katalog.html"><div><h2>Каталог</h2><p>Готовые модели с ценами. Соберите стол со стульями и сразу увидите сумму.</p></div>${pic('ingolf',{},{line:1}).replace(/ style="--[cd]:[^"]*"/g,'')}<span>Выбрать и купить</span></a><a class="grey" href="na-zakaz.html"><div><h2>На заказ</h2><p>Вещи по вашему размеру, фото или рисунку. Смотрите, что уже делали.</p></div><img src="img/dom.svg" width="1530" height="1115" alt=""/><span>Посмотреть работы</span></a></section>
<section class="sec"><h2>Пилим, клеим, красим сами</h2><div class="do">${DO.map(d=>`<div><h3>${d[0]}</h3><p>${d[1]}</p></div>`).join('')}</div></section>
<section class="sec" style="padding-top: 0"><h2>Вышло из цеха</h2><ul class="wk">${WORKS.map(w=>`<li><a href="${w[3]}.html">${img(w[0],'','(max-width:900px) 50vw, 440px')}<h3>${w[1]}</h3><b>${w[2]}</b></a></li>`).join('')}</ul></section>
<section class="sec orange"><h2>Пришлите фото или размеры, посчитаем</h2><a class="big" href="${TEL}">+7 914 274-43-34</a><a class="btn" href="${ASK}">Написать в WhatsApp</a></section></main>`;

const k0={t:'t140',d:'100',c:'wood',n:4,m:'ingolf',s:'same'};
const cat=`<main><section class="app"><div class="scene black"><h1>Соберите стол со стульями</h1><svg id="stage" viewBox="-226 -178 452 345" role="img" aria-label="Собранный комплект">${kit(k0)}</svg><p id="cap">Стол 140 × 80 и 4 стула «Ингольф», сиденье белое</p></div>
<div id="f"><fieldset><legend>Стол, см</legend><div class="o">${b('t','t140','140 × 80',1)}${b('t','t160','160 × 90')}${b('t','t180','180 × 90')}${b('t','krug100','Круглый 100')}${b('t','krug110','Круглый 110')}${b('t','krug120','Круглый 120')}</div></fieldset>
<fieldset><legend>Столешница</legend><div class="o">${b('c','wood','Натуральная',1)}${b('c','white','Белая')}${b('c','dark','Тёмная')}</div></fieldset>
<fieldset><legend>Сколько стульев</legend><div class="o">${[0,2,4,6,8].map(n=>b('n',n,n||'Без стульев',n==4)).join('')}</div></fieldset>
<fieldset><legend>Модель стула</legend><div class="o">${GROUPS[0][3].slice(0,4).map((m,i)=>b('m',m,G[m].short,!i)).join('')}</div></fieldset>
<fieldset><legend>Сиденье</legend><div class="o">${b('s','same','Белое',1)}${b('s','wood','Натуральное')}${b('s','soft','Мягкое')}</div></fieldset>
<div class="sum"><div><span>Стол</span><b id="pt">38 000 ₽</b></div><div><span id="lc">4 стула по 6 500 ₽</span><b id="pc">26 000 ₽</b></div><div class="tot" aria-live="polite"><span>Вместе</span><span id="sum">64 000 ₽</span></div><button type="button" class="btn" id="kit">Комплект в корзину</button><p class="sm">Цвет, лак и форму ножек выберете в корзине. От них сумма может измениться.</p></div></div></section>
<nav class="jump" aria-label="Разделы каталога"><a href="#komplekty">Комплекты</a>${GROUPS.map(g=>`<a href="#${g[0]}">${g[1]}</a>`).join('')}</nav>
<section class="gr" id="komplekty"><div class="gh"><h2>Готовые комплекты</h2><p>Стол и стулья, которые мы уже делали. Цвет, обивку и лак можно поменять в корзине.</p></div><ul class="sets">${SETS.map((s,i)=>`<li>${img(s.img,s.d,'(max-width:900px) 92vw, 590px')}<div><h3>${s.t}</h3><p>${s.d}</p><b>${rub(setPrice(i))}</b><button type="button" data-set="${i}" aria-label="В корзину: ${s.t}">Комплект в корзину</button></div></li>`).join('')}</ul></section>
${GROUPS.map(g=>`<section class="gr" id="${g[0]}"><div class="gh"><h2>${g[1]}</h2><p>${g[2]}</p></div><ul class="grid${g[3].length==5?' five':''}">${g[3].map(id=>{const p=G[id];return`<li class="p"><div class="pi">${pic(id,{},{line:1})}</div><div class="pt"><h3>${p.short||p.name}</h3><p>${p.desc}</p><b>${p.range||(p.each||id=='krug'||id=='taburet'||id=='bed'?'от ':'')+rub(p.from)}</b><button type="button" data-item="${id}" aria-label="Выбрать: ${p.name}">Выбрать</button></div></li>`}).join('')}</ul></section>`).join('\n')}
<section class="sec grey end"><h2>Нужен другой размер или вещь, которой здесь нет?</h2><a class="btn dark" href="na-zakaz.html">Сделаем на заказ</a></section></main>`;

const zak=`<main><section class="night black"><div class="ttl"><h1>Сделаем то, чего нет в магазине</h1><p>Вещи по вашему размеру, фото или рисунку. Нажмите на комнату и посмотрите, что мы уже делали.</p></div><svg class="house" viewBox="-600 -265 1530 1115" role="img" aria-label="Дом в разрезе: кухня, спальня, детская, кабинет и двор">${house('col')}</svg>
<div class="tabs" role="tablist" aria-label="Категории работ">${CATS.map((c,i)=>`<button type="button" role="tab" id="t-${c[0]}" data-r="${c[0]}" aria-controls="c-${c[0]}" aria-selected="${!i}">${c[1]}</button>`).join('')}</div></section>
<div class="pan">${CATS.map(c=>`<section id="c-${c[0]}" role="tabpanel" aria-labelledby="t-${c[0]}"><div class="gh"><h2>${c[1]}</h2><p>${c[2]}</p></div>${rows(c[3])}</section>`).join('\n')}</div>
<section class="how orange">${img('doma','Белый стол и стулья в доме заказчика','(max-width:900px) 100vw, 50vw')}<div class="sec"><h2>Как заказать</h2><ol class="st">${STEPS.map(s=>`<li><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol><a class="btn" href="${ASK}">Отправить фото в WhatsApp</a></div></section></main>`;

const nb=h=>h.replace(/>[^<]+/g,t=>t.replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u00a0').replace(/ ₽/g,'\u00a0₽').replace(/ × /g,'\u00a0×\u00a0').replace(/(^|[\s>(])(в|и|с|к|на|из|по|до|от|о|у|за|для|или|со|ул\.) /gi,'$1$2\u00a0'));
const LD=`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'LocalBusiness',name:'Bes Mas',description:'Столярная мастерская в Якутске',telephone:'+79142744334',foundingDate:'2018',address:{'@type':'PostalAddress',addressCountry:'RU',addressLocality:'Якутск',streetAddress:'ул. Кальвица, 16а'},sameAs:['https://t.me/bes_mas_ykt24','https://vk.ru/bes_mas_ykt',GIS]})}</script>`;
const page=(f,title,desc,body)=>fs.writeFileSync(f+'.html',`<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#000000">
<meta property="og:type" content="website">
<meta property="og:locale" content="ru_RU">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="https://besmas.vercel.app/img/og.jpg">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/montserrat-cyrillic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/style.css">
${f=='index'?LD+'\n':''}</head>
<body>
${nb(header(f)+'\n'+body+'\n'+footer)}
<script src="js/iso.js"></script>
<script src="js/goods.js"></script>
<script src="js/shop.js"></script>
</body>
</html>
`);
fs.writeFileSync('img/dom.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-600 -265 1530 1115"><style>.fl{fill:#F6C191}[data-r=y] .fl{fill:#eeebe8}</style>${house('col').replace(/<g class="lb".*?<\/g><\/g>/g,'')}</svg>`);
page('index','Bes Mas, столярная мастерская в Якутске','Столы, стулья, кровати и подарки из дерева в Якутске. По готовым моделям и по вашим размерам. Ул. Кальвица, 16а, +7 914 274-43-34.',home);
page('katalog','Каталог мебели из сосны, Bes Mas в Якутске','Стулья от 6 500 ₽, столы от 26 000 ₽, кровати, табуреты и доски. Соберите комплект и отправьте заказ в WhatsApp.',cat);
page('na-zakaz','Мебель на заказ в Якутске, Bes Mas','Мебель по вашему размеру, фото или рисунку: кухня, спальня, детская, офис и двор. Посмотрите готовые работы мастерской.',zak);
console.log('Готово:',['index','katalog','na-zakaz'].map(f=>f+'.html '+Math.round(fs.statSync(f+'.html').size/1024)+' КБ').join(', '));
