// Корзина, окно товара и сообщение для WhatsApp
{
const PHONE='79142744334',KEY='besmas-korzina',{G,opts,label,rub,pic}=GOODS;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let cart={items:[],note:''};
// из сохранённого берём только то, что сейчас есть в каталоге
const clean=o=>{const items=(Array.isArray(o?.items)?o.items:[]).filter(i=>i&&Object.hasOwn(G,i.id)).map(i=>{const v={...G[i.id].def};G[i.id].opts.forEach(q=>{if(q.o.some(x=>x[0]==i.o?.[q.k]))v[q.k]=i.o[q.k]});return{id:i.id,o:v,n:Math.min(999,Math.max(1,Math.round(+i.n)||1)),memo:String(i.memo||'').slice(0,300)}});return{items,note:String(o?.note||'').slice(0,600)}};
const load=()=>{try{cart=clean(JSON.parse(localStorage.getItem(KEY)))}catch{}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cart))}catch{}};
const same=(a,b)=>a.id==b.id&&a.memo==b.memo&&JSON.stringify(label(a.id,a.o))==JSON.stringify(label(b.id,b.o));
const add=i=>{const x=cart.items.find(y=>same(i,y));x?x.n=Math.min(999,x.n+i.n):cart.items.push(i)};
const total=()=>cart.items.reduce((s,i)=>{const p=G[i.id].price(i.o,i.n);return p==null?{...s,open:1}:{...s,sum:s.sum+p*i.n}},{sum:0,open:0});
const message=()=>{const t=total(),L=['Здравствуйте! Хочу заказать:',''];
 cart.items.forEach((i,k)=>{const p=G[i.id].price(i.o,i.n);L.push(`${k+1}. ${G[i.id].name}, ${i.n} шт.`);label(i.id,i.o).forEach(l=>L.push(`   ${l[0]}: ${l[1].toLowerCase()}`));if(i.memo)L.push('   Детали: '+i.memo);L.push('   '+(p==null?'Цену посчитать':i.n>1?`${i.n} × ${rub(p)} = ${rub(p*i.n)}`:rub(p)),'')});
 L.push('Предварительно: '+(t.sum?rub(t.sum)+(t.open?', вещи без цены посчитать отдельно':''):'посчитать'));if(cart.note)L.push('','Пожелания: '+cart.note);return L.join('\n').replace(/\u00a0/g,' ')};
const link=()=>'https://wa.me/'+PHONE+'?text='+encodeURIComponent(message());

document.body.insertAdjacentHTML('beforeend',`<dialog id="item" aria-labelledby="item-h"><form method="dialog" novalidate><div class="ip"><div class="view"></div><div class="ph"></div></div><div class="if"><h2 id="item-h"></h2><p class="id"></p><div class="io"></div><label class="memo">Детали<textarea id="memo" rows="2" maxlength="300" placeholder="Например: выше на 3 см, с подлокотниками"></textarea></label><p class="tip" id="tip"></p><div class="ib"><div class="qty"><button type="button" data-q="-1" aria-label="Меньше">−</button><input id="qty" inputmode="numeric" aria-label="Количество" value="1"/><button type="button" data-q="1" aria-label="Больше">+</button></div><div class="ipr" aria-live="polite"></div><button type="button" class="btn" id="put">В корзину</button></div></div><button type="button" class="x" data-close aria-label="Закрыть">×</button></form></dialog>
<dialog id="cart" aria-labelledby="cart-h"><div class="cb"><h2 id="cart-h">Корзина</h2><div class="cl"></div><label class="memo" id="note-l">Пожелания к заказу<textarea id="note" rows="2" maxlength="600" placeholder="Например: к какому дню нужно, куда привезти"></textarea></label></div><div class="cf"><div class="ct"><span>Предварительно*</span><b aria-live="polite"></b></div><p class="more"></p><a class="btn" id="wa" target="_blank" rel="noopener">Заказать в WhatsApp</a><button type="button" class="lnk" id="copy">Скопировать текст заказа</button><p>* Цвет, лак, размеры и другие детали можно обговорить в WhatsApp. Точную сумму назовёт менеджер.</p></div><button type="button" class="x" data-close aria-label="Закрыть корзину">×</button></dialog>`);
const D=$('#item'),C=$('#cart');let cur=null,edit=-1,photo=0;
// рисунок и живые фото товара
const view=n=>{photo=n;$$('.ph button',D).forEach((b,i)=>b.setAttribute('aria-pressed',i==n));$('.ip',D).classList.toggle('on',n>0);$('.view',D).innerHTML=n?`<img src="img/tovar/${cur.id}-${n}.webp" alt="${G[cur.id].name}, фото ${n}"/>`:pic(cur.id,cur.o)};
const strip=()=>{const n=G[cur.id].photos||0;$('.ph',D).innerHTML=n?`<button type="button" aria-label="Рисунок">${pic(cur.id,cur.o)}</button>`+Array.from({length:n},(_,i)=>`<button type="button" aria-label="Фото ${i+1}"><img src="img/tovar/${cur.id}-${i+1}.webp" alt=""/></button>`).join(''):'';view(0)};

const drawItem=()=>{const g=G[cur.id];if(!photo)$('.view',D).innerHTML=pic(cur.id,cur.o);const p=g.price(cur.o,cur.n);$('.ipr',D).textContent=p==null?'Цену посчитаем':rub(p*cur.n);
 $('#tip').textContent=g.each&&cur.n>1?`По ${rub(p)} за стул.`:'';
 $('.memo textarea',D).placeholder=cur.o.size=='other'?'Напишите размер матраса, например 160 × 200':g.opts.includes(G.doska.opts[0])?'Например: какую надпись сделать':g.each?'Например: выше на 3 см, с подлокотниками':'Например: нужный размер'};
const drawOpts=()=>{$('.io',D).innerHTML=opts(cur.id,cur.o).map(q=>`<fieldset><legend>${q.t}</legend><div class="o">${q.o.map(v=>`<label><input type="radio" name="${q.k}" value="${v[0]}"${cur.o[q.k]==v[0]?' checked':''}/><span>${v[1]}</span></label>`).join('')}</div></fieldset>`).join('')};
const open=(id,k=-1)=>{edit=k;cur=k<0?{id,o:{...G[id].def},n:1,memo:''}:structuredClone(cart.items[k]);$('#item-h').textContent=G[cur.id].name;$('.id',D).textContent=G[cur.id].desc;$('#memo').value=cur.memo;$('#qty').value=cur.n;$('#put').textContent=k<0?'В корзину':'Сохранить';strip();drawOpts();drawItem();D.showModal();$('.if',D).scrollTop=0};
const setN=n=>{cur.n=Math.min(999,Math.max(1,Math.round(n)||1));drawItem()};
D.addEventListener('change',e=>{if(e.target.type!='radio')return;const{name,value}=e.target;cur.o[name]=value;if(photo)view(0);const had=$$('fieldset',D).length;if(opts(cur.id,cur.o).length!=had){drawOpts();$(`input[name=${name}]:checked`,D).focus()}drawItem()});
$('#memo').addEventListener('input',e=>cur.memo=e.target.value.trim());
$('#qty').addEventListener('input',e=>{const v=e.target.value.replace(/\D/g,'').slice(0,3);e.target.value=v;if(v)setN(+v)});$('#qty').addEventListener('blur',e=>{e.target.value=cur.n});
$('form',D).addEventListener('submit',e=>e.preventDefault());
D.addEventListener('click',e=>{const v=e.target.closest('.ph button');if(v)view([...v.parentNode.children].indexOf(v));const q=e.target.closest('[data-q]');if(q){setN(cur.n+ +q.dataset.q);$('#qty').value=cur.n}});
$('#put').addEventListener('click',()=>{if(edit>=0){cart.items.splice(edit,1);const x=cart.items.find(y=>same(cur,y));x?x.n+=cur.n:cart.items.splice(edit,0,cur)}else add(cur);render();D.close();show()});

const render=()=>{save();const n=cart.items.reduce((s,i)=>s+i.n,0);$$('.basket').forEach(b=>{b.classList.toggle('has',n>0);$('span',b).textContent=n||'';b.setAttribute('aria-label',n?`Корзина, товаров: ${n}`:'Корзина пуста')});
 C.classList.toggle('empty',!n);$('.cl',C).innerHTML=n?cart.items.map((i,k)=>{const g=G[i.id],p=g.price(i.o,i.n);return`<article><div class="th">${pic(i.id,i.o)}</div><div><h3>${g.name}</h3><p>${label(i.id,i.o).map(l=>`${l[0]}: ${l[1].toLowerCase()}`).join('. ')}${i.memo?`. Детали: ${esc(i.memo)}`:''}</p><div class="cr"><div class="qty"><button type="button" data-n="-1" data-k="${k}" aria-label="Меньше: ${g.name}">−</button><output>${i.n}</output><button type="button" data-n="1" data-k="${k}" aria-label="Больше: ${g.name}">+</button></div><b>${p==null?'Посчитаем':rub(p*i.n)}</b></div><button type="button" class="lnk" data-edit="${k}">Изменить</button><button type="button" class="lnk" data-del="${k}">Удалить</button></div></article>`}).join(''):`<p class="none">Пока пусто. Выберите мебель в каталоге, и мы соберём из неё сообщение для WhatsApp.</p><a class="btn" href="katalog.html">Открыть каталог</a>`;
 const t=total();$('.ct b',C).textContent=t.sum?rub(t.sum):'Посчитаем';$('.more',C).textContent=t.open&&t.sum?'Вещи без цены посчитаем отдельно.':'';$('#wa').href=link();$('#note').value=cart.note};
const show=()=>{if(!C.open)C.showModal();$('.cb',C).scrollTop=0};
$('.cl',C).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.n){const i=cart.items[d.k];i.n+=+d.n;if(i.n<1)cart.items.splice(d.k,1);render();($(`[data-n="${d.n}"][data-k="${d.k}"]`,C)||$('.x',C)).focus()}
 if(d.del){cart.items.splice(d.del,1);render();$('.x',C).focus()}
 if(d.edit){C.close();open(null,+d.edit)}});
$('#note').addEventListener('input',e=>{cart.note=e.target.value.trim();save();$('#wa').href=link()});
$('#copy').addEventListener('click',async e=>{const b=e.currentTarget;let ok=1;try{await navigator.clipboard.writeText(message())}catch{const t=document.createElement('textarea');t.value=message();C.append(t);t.select();ok=document.execCommand('copy');t.remove()}b.textContent=ok?'Скопировано':'Не получилось скопировать';setTimeout(()=>b.textContent='Скопировать текст заказа',2200)});
[D,C].forEach(d=>d.addEventListener('click',e=>{if(e.target==d||e.target.closest('[data-close]'))d.close()}));
$$('.basket').forEach(b=>b.addEventListener('click',show));
$$('[data-set]').forEach(b=>b.addEventListener('click',()=>{GOODS.setItems(+b.dataset.set).forEach(add);render();show()}));
$$('[data-item]').forEach(b=>b.addEventListener('click',()=>open(b.dataset.item)));
addEventListener('storage',e=>{if(e.key==KEY){load();render()}});
load();render();

// ---- калькулятор комплекта ----
const F=$('#f');if(F){const st={t:'t140',d:'100',c:'wood',n:4,m:'ingolf',s:'same'},SEAT={same:'белое',wood:'натуральное',soft:'мягкое'};
 const lines=()=>{const rd=st.t=='krug',t={id:st.t,o:{...G[st.t].def,top:st.c,legs:'white'},n:1,memo:''};if(rd)t.o.d=st.d;return[t,...(st.n?[{id:st.m,o:{...G[st.m].def,color:'white',seat:st.s,fabric:'blue'},n:st.n,memo:''}]:[])]};
 const up=()=>{const rd=st.t=='krug';if(rd&&st.n>4)st.n=4;$$('button[data-k]',F).forEach(b=>{const k=b.dataset.k,v=b.dataset.v;b.setAttribute('aria-pressed',k=='t'?v==(rd?st.t+st.d:st.t):String(st[k])==v);if(k=='n')b.disabled=rd&&+v>4});
  const[t,c]=lines(),a=G[t.id].price(t.o,1),p=c?G[c.id].price(c.o,c.n):0,w=st.n<5?' стула':' стульев';$('#pt').textContent=rub(a);$('#lc').textContent=c?`${st.n}${w} по ${rub(p)}`:'Без стульев';$('#pc').textContent=rub(p*st.n);$('#sum').textContent=rub(a+p*st.n);
  $('#cap').textContent=(rd?`Круглый стол ${st.d} см`:G[t.id].name)+(c?` и ${st.n}${w} «${G[c.id].short}», сиденье ${SEAT[st.s]}`:'');$('#stage').innerHTML=GOODS.kit(st)};
 F.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;const{k,v}=b.dataset;if(k=='t'&&v.startsWith('krug')){st.t='krug';st.d=v.slice(4)}else st[k]=k=='n'?+v:v;up()});
 $('#kit').addEventListener('click',()=>{lines().forEach(add);render();show()});up()}

// ---- дом с комнатами ----
if($('.tabs')){const pickR=r=>{$$('.room,.lb').forEach(e=>e.classList.toggle('on',e.dataset.r==r));$$('.tabs button').forEach(b=>{const s=b.dataset.r==r;b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1});$$('.pan>section').forEach(u=>u.hidden=u.id!='c-'+r)};
 $$('.tabs button').forEach((b,i,a)=>{b.addEventListener('click',()=>pickR(b.dataset.r));b.addEventListener('keydown',e=>{const s={ArrowRight:1,ArrowLeft:-1}[e.key];if(s){const x=a[(i+s+a.length)%a.length];x.focus();pickR(x.dataset.r)}})});
 $$('.room,.lb').forEach(e=>e.addEventListener('click',()=>{pickR(e.dataset.r);$('.tabs').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}));pickR('k')}

// ---- на телефоне товар получает цвет в середине экрана ----
if(matchMedia('(hover: none)').matches){const io=new IntersectionObserver(l=>l.forEach(x=>x.target.classList.toggle('is-active',x.isIntersecting)),{rootMargin:'-38% 0px -38% 0px'});$$('.p').forEach(p=>io.observe(p))}
}
