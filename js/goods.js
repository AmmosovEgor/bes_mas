// Товары, цены и варианты. Единственное место, где меняются цены: после правки запустите node tools/build.js
const GOODS=(()=>{
const I=typeof ISO!='undefined'?ISO:require('./iso.js');
const {box,pr,mv,rot,chair,table,round,cyl}=I;
const COLOR={white:'белый',wood:'натуральное дерево',dark:'тёмная тонировка',greyw:'серая тонировка',black:'чёрный',other:'свой цвет'};
const pick=(...k)=>k.map(v=>[v,COLOR[v][0].toUpperCase()+COLOR[v].slice(1)]);
const mat=c=>c=='other'?'orange':c;
const FINISH={k:'finish',t:'Лак и покрытие',o:[['matt','Матовый лак'],['gloss','Глянцевый лак'],['oil','Масло и воск'],['ask','Посоветуйте']]};
const ENGR={k:'engr',t:'Надпись или логотип',o:[['no','Без надписи'],['yes','С надписью или логотипом']]};
// цена стула за штуку: белое сиденье, натуральное, мягкое
const CHAIR={same:6500,wood:7000,soft:8500};
// каркас и сиденье в натуральном цвете 7500, мягкое сиденье добавляет 1500
const chairPrice=o=>o.color=='wood'?(o.seat=='soft'?9000:7500):CHAIR[o.seat]||CHAIR.same;
const PH={ingolf:3,klassik:3,vertikal:2,gorizontal:2};
const FAB={grey:'fgrey',blue:'blue',yellow:'yellow',other:'orange'};
const chairOpts=[
 {k:'color',t:'Цвет каркаса',o:pick('white','wood','dark','black','other')},
 {k:'seat',t:'Сиденье',o:[['same','В цвет каркаса'],['wood','Натуральное'],['soft','Мягкое']]},
 {k:'fabric',t:'Обивка',o:[['grey','Серая'],['blue','Синяя'],['yellow','Жёлтая'],['other','Другая']],if:o=>o.seat=='soft'},FINISH];
const mkChair=(m,name,desc)=>({photos:PH[m],name:'Стул «'+name+'»',short:name,desc,from:6500,opts:chairOpts,def:{color:'white',seat:'wood',fabric:'blue',finish:'matt'},price:chairPrice,each:1,
 draw:o=>chair(m,mat(o.color),o.seat=='soft'?FAB[o.fabric]:o.seat=='wood'?'wood':mat(o.color),{soft:o.seat=='soft'})});
// «Сайдам»: масло и воск 8900, масло и лак или эмаль 9200, полубарный 10000
const saydam={name:'Стул «Сайдам»',short:'Сайдам',desc:'Обычный или полубарный',from:8900,each:1,photos:1,opts:[{k:'height',t:'Высота',o:[['std','Обычный'],['bar','Полубарный, 62 см']]},{k:'finish',t:'Покрытие',o:[['wax','Масло и воск'],['lac','Масло и лак'],['enamel','Эмаль, сплошной цвет']]},{k:'color',t:'Цвет эмали',o:pick('white','black','other'),if:o=>o.finish=='enamel'},{k:'seat',t:'Сиденье',o:[['same','Деревянное'],['soft','Мягкое']]},chairOpts[2]],def:{height:'std',finish:'wax',color:'white',seat:'same',fabric:'grey'},
 price:o=>(o.height=='bar'?10000:o.finish=='wax'?8900:9200)+(o.seat=='soft'?1500:0),
 draw:o=>{const c=o.finish=='enamel'?mat(o.color):'wood';return chair('saydam',c,o.seat=='soft'?FAB[o.fabric]:c,{t:30,soft:o.seat=='soft',h:o.height=='bar'?62:0})}};
const tableOpts=[{k:'top',t:'Цвет столешницы',o:pick('wood','white','dark','greyw','other')},{k:'legs',t:'Цвет ножек',o:pick('white','wood','dark','black','other')},
 {k:'shape',t:'Форма столешницы',o:[['rect','Прямоугольная'],['oval','Овальная']]},{k:'leg',t:'Ножки',o:[['plain','Прямые'],['turned','Точёные'],['carved','Резные']]},FINISH];
const mkTable=(L,W,p,range,desc,carved=p)=>({photos:1,name:'Стол '+L+' × '+W,desc,from:p,range,opts:tableOpts,def:{top:'wood',legs:'white',shape:'rect',leg:'plain',finish:'matt'},price:o=>o.leg=='plain'?p:carved,draw:o=>table(L,W,mat(o.top),mat(o.legs),{oval:o.shape=='oval'})});
const ov=(w,d,r,cx=0,cy=0)=>{const p=[];[[1,-1,-90],[1,1,0],[-1,1,90],[-1,-1,180]].forEach(([a,b,s])=>{for(let k=0;k<=5;k++){const t=(s+k*18)*Math.PI/180;p.push([cx+a*(w/2-r)+r*Math.cos(t),cy+b*(d/2-r)+r*Math.sin(t)])}});return p};
const slab=(p,z,h,m)=>pr('z',p,z,z+h,m);
const round4=(d,t,l)=>{const a=[],r=d*.31;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([x,y])=>a.push(box(x*r-3.5,y*r-3.5,0,7,7,63,l)));[-1,1].forEach(s=>a.push(box(-r+3.5,s*r-1.5,55,2*r-7,3,8,l),box(s*r-1.5,-r+3.5,55,3,2*r-7,8,l)));a.push(box(-r-3.5,-r-3.5,63,2*r+7,2*r+7,8,l),cyl(0,0,d/2,71,4,t));return a};
const ROUND={80:26000,90:28000,100:30000,105:32000,110:34000,115:36000,120:38000};
const G={
ingolf:mkChair('ingolf','Ингольф','Крест на спинке'),
klassik:mkChair('klassik','Классик','Рейки под мягкой дугой'),
vertikal:mkChair('vertikal','Вертикал','Прямые рейки'),
gorizontal:mkChair('gorizontal','Горизонтал','Поперечные рейки'),
saydam,
t140:mkTable(140,80,38000,'36 000–40 000 ₽','Для квартиры'),
t160:mkTable(160,90,40000,'40 000–44 000 ₽','Для дома',44000),
t180:mkTable(180,90,48000,'48 000 ₽','Для большой семьи'),
krug:{photos:2,name:'Круглый стол',desc:'Диаметр 80–120 см',from:26000,opts:[{k:'d',t:'Диаметр, см',o:Object.keys(ROUND).map(d=>[d,d])},{k:'base',t:'Изножье',o:[['one','На одной опоре'],['four','На четырёх ножках']]},...tableOpts.slice(0,2),FINISH],def:{d:'100',base:'one',top:'wood',legs:'white',finish:'matt'},price:o=>ROUND[o.d],draw:o=>o.base=='four'?round4(+o.d,mat(o.top),mat(o.legs)):round(+o.d,mat(o.top),mat(o.legs))},
taburet:{photos:1,name:'Табурет',desc:'С прорезью для руки',from:3500,opts:[{k:'model',t:'Модель',o:[['a','«Классик»'],['b','«Классический»'],['c','«Сайдам»']]},{k:'color',t:'Цвет',o:pick('wood','white','dark','other')},FINISH],def:{model:'a',color:'wood',finish:'matt'},price:o=>o.model=='a'?3500:4000,
 draw:o=>{const c=mat(o.color);return[pr('y',[[3,0],[10,0],[13,42],[8,42]],3,30,c),pr('y',[[24,0],[31,0],[26,42],[21,42]],3,30,c),box(9,14,16,16,4,6,c),box(0,0,42,34,14,4,c),box(0,19,42,34,14,4,c),box(0,14,42,8,5,4,c),box(26,14,42,8,5,4,c)]}},
desk:{photos:1,name:'Письменный стол',desc:'70 × 130 см, сосна 35 мм',from:24000,opts:[{k:'top',t:'Цвет столешницы',o:pick('dark','wood','white','greyw','other')},{k:'legs',t:'Цвет ножек',o:pick('black','white','wood','dark','other')},FINISH],def:{top:'dark',legs:'black',finish:'matt'},price:()=>24000,draw:o=>table(130,70,mat(o.top),mat(o.legs))},
bed:{photos:1,name:'Кровать',desc:'90 × 200 см, сосна',from:20000,opts:[{k:'size',t:'Размер матраса, см',o:[['90','90 × 200'],['other','Другой размер']]},{k:'color',t:'Цвет',o:pick('wood','white','dark','other')},FINISH],def:{size:'90',color:'wood',finish:'oil'},price:o=>o.size=='90'?20000:null,
 draw:o=>{const c=mat(o.color),b=[];[[0,0],[90,0],[0,200],[90,200]].forEach(([x,y])=>b.push(box(x,y,0,8,8,y?55:92,c)));b.push(box(8,2,78,82,4,8,c),box(8,2,36,82,4,8,c),box(8,202,44,82,4,7,c),box(8,202,14,82,4,16,c),box(1,8,18,5,192,16,c),box(92,8,18,5,192,16,c),box(7,8,24,84,192,20,'white'),box(22,14,44,54,34,9,'white'));for(let i=0;i<5;i++)b.push(box(16+i*16,3,44,4,2,34,c),box(16+i*16,203,30,4,2,14,c));return b}},
mangal:{photos:1,name:'Мангальная зона',desc:'Металл и дерево',from:40000,opts:[],def:{},price:()=>40000,
 draw:()=>{const m=[];[[0,0],[116,0],[0,56],[116,56]].forEach(([x,y])=>m.push(box(x,y,0,4,4,190,'black')));m.push(box(0,0,78,120,60,4,'wood'),box(4,4,22,112,52,3,'black'),box(30,14,82,60,32,18,'black'),pr('y',[[-14,186],[134,206],[134,210],[-14,190]],-10,70,'black'));for(let i=0;i<5;i++)m.push(box(10+i*22,12,25,18,34,10,'wood'));return m}},
doska:{photos:1,name:'Доска для подачи',desc:'53 × 12 см, карагач',from:3500,opts:[ENGR],def:{engr:'no'},price:()=>3500,draw:()=>[slab(ov(120,40,9),0,6,'dark'),slab(ov(104,24,5),6,.6,'wood'),slab(ov(34,13,6,75,0),0,6,'dark'),cyl(84,0,3,6,.5,'white')]},
toporik:{photos:1,name:'Доска-топорик',desc:'19 × 38 см, лиственница',from:1800,opts:[ENGR],def:{engr:'no'},price:()=>1800,draw:()=>[slab([[-34,-26],[26,-26],[34,-18],[34,14],[18,26],[-20,30],[-38,22]],0,5,'wood'),slab(ov(40,13,6,52,-14),0,5,'wood'),cyl(64,-14,3,5,.5,'white')]},
nabor:{photos:1,name:'Набор из трёх досок',desc:'До 29 × 38 см, карагач',from:7900,opts:[ENGR],def:{engr:'no'},price:()=>7900,draw:()=>[[46,'dark'],[38,'wood'],[30,'dark']].map((a,i)=>cyl(0,0,a[0],i*6.4,6,a[1],a[0]*.86)).concat(cyl(0,-16,6,19.2,.5,'white',4))},
box:{photos:1,name:'Подарочный ящик',desc:'С ручкой, дерево с обжигом',from:1500,opts:[ENGR],def:{engr:'no'},price:()=>1500,draw:()=>{const a=[box(0,3,0,70,34,3,'wood')];for(let i=0;i<3;i++)a.push(box(0,37,1+i*9,70,2.4,7.6,'wood'),box(0,.6,1+i*9,70,2.4,7.6,'wood'));[-3,70].forEach(x=>a.push(pr('x',[[0,0],[40,0],[40,28],[24,56],[16,56],[0,28]],x,x+3,'wood')));a.push(box(0,18,48,70,4,4,'dark'));return a}}};
// Готовые комплекты с фото: стол, стулья и их количество. Цена складывается из цен выше
const kl=(seat,fabric='blue')=>({color:'white',seat,fabric,finish:'gloss'});
const SETS=[
{img:'doma',t:'Белый комплект',d:'Стол 140 × 80 и 4 стула «Классик»',set:[['t140',{top:'white',legs:'white',shape:'oval',leg:'turned',finish:'gloss'},1],['klassik',kl('same'),4]]},
{img:'stol6',t:'С натуральным деревом',d:'Стол 160 × 90 и 6 стульев «Классик»',set:[['t160',{top:'wood',legs:'white',shape:'oval',leg:'plain',finish:'gloss'},1],['klassik',kl('wood'),6]]},
{img:'k180',t:'С синей обивкой',d:'Стол 180 × 90 и 6 стульев «Классик»',set:[['t180',{top:'white',legs:'white',shape:'oval',leg:'carved',finish:'gloss'},1],['klassik',kl('soft','blue'),6]]},
{img:'k160s',t:'С жёлтой обивкой',d:'Стол 160 × 90 и 6 стульев «Классик»',set:[['t160',{top:'white',legs:'white',shape:'oval',leg:'carved',finish:'gloss'},1],['klassik',kl('soft','yellow'),6]]},
{img:'k100',t:'Круглый с серой обивкой',d:'Стол 100 см и 4 стула «Вертикал»',set:[['krug',{d:'100',base:'one',top:'greyw',legs:'white',finish:'gloss'},1],['vertikal',kl('soft','grey'),4]]}];
const setItems=i=>SETS[i].set.map(([id,o,n])=>({id,o:{...G[id].def,...o},n,memo:''}));
const setPrice=i=>setItems(i).reduce((s,x)=>s+G[x.id].price(x.o,x.n)*x.n,0);
const GROUPS=[['stulya','Стулья','Сосна, белая эмаль или тонировка.',['ingolf','klassik','vertikal','gorizontal','saydam']],['stoly','Столы','Массив сушёной сосны. Цена зависит от формы столешницы и ножек.',['t140','t160','t180','krug']],['dom','Дом и двор','Готовые модели, которые мы делаем постоянно.',['taburet','desk','bed','mangal']],['doski','Доски и подарки','Можно добавить вашу надпись или логотип.',['doska','toporik','nabor','box']]];
const opts=(id,o)=>G[id].opts.filter(q=>!q.if||q.if(o));
const label=(id,o)=>opts(id,o).map(q=>{const v=q.o.find(x=>x[0]==o[q.k]);return v?[q.t.replace(', см',''),v[1]+(q.t.includes(', см')&&v[0]!='other'?' см':'')]:null}).filter(Boolean);
const rub=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0₽';
const f=n=>Math.round(n*10)/10;
// Рисунок товара на подставке. opt.plate:0 убирает подставку, opt.line рисует контуром и хранит цвет в --c
const pic=(id,o,opt={})=>{const g=G[id].draw({...G[id].def,...o}),P=I.P,b=[0,1,2,3].map(i=>g.reduce((a,s)=>i%2?Math.max(a,s.b[i]):Math.min(a,s.b[i]),i%2?-1e9:1e9)),m=Math.max(b[1]-b[0],b[3]-b[2])*.14+4,h=m*.5,x0=b[0]-m,x1=b[1]+m,y0=b[2]-m,y1=b[3]+m,H=Math.max(...g.map(s=>s.b[5]));
 const q=(a,c)=>`<path fill="${c}" d="M${a.map(p=>P(...p).map(f).join(' ')).join('L')}Z"/>`;
 const zip=(ink,col)=>{const c=[...col.matchAll(/fill="(#\w+)"/g)].map(m=>m[1]);let i=0;return ink.replace(/<path ([^>]*?)\/>/g,(_,a)=>a.includes('fill="none"')?`<path style="--c:${c[0]}" ${a}/>`:`<path style="--c:${c[i++]}" ${a}/>`)};
 const r=I.draw(g,opt.line?{line:'#000',lw:1,fill:'#fff',part:(s,ink,col)=>`<g style="--d:${Math.round(s.b[4]/H*240)}ms">${zip(ink,col)}</g>`}:{});
 const plate=q([[x0,y0,0],[x1,y0,0],[x1,y1,0],[x0,y1,0]],'#EF7F1A')+q([[x0,y1,0],[x1,y1,0],[x1,y1,-h],[x0,y1,-h]],'#8F470A')+q([[x1,y0,0],[x1,y1,0],[x1,y1,-h],[x1,y0,-h]],'#C9620A');
 const c=[P(x0,y1,0),P(x1,y0,0),P(x1,y1,-h),P(x0,y0,0)],B=[Math.min(r.box[0],c[0][0]),Math.min(r.box[1],c[3][1]),Math.max(r.box[2],c[1][0]),Math.max(r.box[3],c[2][1])];
 return`<svg viewBox="${f(B[0]-2)} ${f(B[1]-2)} ${f(B[2]-B[0]+4)} ${f(B[3]-B[1]+4)}" aria-hidden="true">${plate}<g class="tovar">${r.svg}</g></svg>`};
// Комплект для калькулятора
const kit=s=>{const rd=s.t=='krug',ch=()=>chair(s.m,'white',s.s=='soft'?'blue':s.s=='wood'?'wood':'white',{soft:s.s=='soft'}),o=[];
 if(rd){const d=+s.d;o.push(...round(d,s.c,'white'));const at=s.n==2?[0,2]:s.n>=4?[0,1,2,3]:[];at.forEach(k=>o.push(...rot(mv(ch(),0,-d/2-12),k)))}
 else{const L=+s.t.slice(1),W=L==140?80:90;o.push(...table(L,W,s.c,'white'));const ends=s.n==8||(s.n==6&&L==140),k=(s.n-(ends?2:0))/2;
  for(let i=0;i<k;i++){const x=(i-(k-1)/2)*Math.min(56,(L-14)/k);o.push(...mv(ch(),x,-W/2-14),...mv(rot(ch(),2),x,W/2+14))}
  if(ends)o.push(...mv(rot(ch(),3),-L/2-14,0),...mv(rot(ch(),1),L/2+14,0))}
 const R=(x,y,z=0)=>I.P(x,y,z).map(f).join(' '),a=rd?118:150,b=rd?118:108,q=(p,c)=>`<path fill="${c}" d="M${p.join('L')}Z"/>`;
 return q([R(-a,-b),R(a,-b),R(a,b),R(-a,b)],'#EF7F1A')+q([R(-a,b),R(a,b),R(a,b,-12),R(-a,b,-12)],'#8F470A')+q([R(a,-b),R(a,b),R(a,b,-12),R(a,-b,-12)],'#C9620A')+I.draw(o).svg};
return{G,GROUPS,SETS,setItems,setPrice,opts,label,rub,pic,kit}})();
if(typeof module!='undefined')module.exports=GOODS;
