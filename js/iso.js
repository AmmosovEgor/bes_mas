// Изометрия мебели: параллелепипеды и призмы -> SVG
const ISO=(()=>{
const C=Math.cos(Math.PI/6),S=.5;
const P=(x,y,z)=>[(x-y)*C,(x+y)*S-z];
const mix=(a,b,t)=>{const h=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16));const p=h(a),q=h(b);return'#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const MAT={white:['#ffffff','#e3dfdb','#c9c3bd'],wood:['#fbd3a4','#efb070','#d98d45'],orange:['#ff9a3d','#ef7f1a','#c9620a'],dark:['#6b4a33','#4d3322','#362317'],black:['#4a4a4a','#262626','#111111'],grey:['#a9a9a9','#868686','#6b6b6b'],blue:['#3d4f86','#2b3a68','#1e294c'],greyw:['#a39a90','#857c73','#6a625a'],yellow:['#f2c230','#d9a514','#b3860a'],fgrey:['#8d9096','#71747a','#595c61'],glass:['#dfe8ea','#c8d4d7','#b4c2c6'],steel:['#7a7a7a','#555555','#3b3b3b']};
const box=(x,y,z,w,d,h,m)=>({b:[x,x+w,y,y+d,z,z+h],m,k:'b'});
// выпуклый многоугольник в плоскости axis ('y': точки x,z; 'x': точки y,z; 'z': точки x,y), вытянутый от a до b
const pr=(axis,pts,a,b,m)=>{const u=pts.map(p=>p[0]),v=pts.map(p=>p[1]),mm=[Math.min(...u),Math.max(...u)],nn=[Math.min(...v),Math.max(...v)];
 return{b:axis=='y'?[...mm,a,b,...nn]:axis=='x'?[a,b,...mm,...nn]:[...mm,...nn,a,b],m,k:axis,pts,a,c:b}};
const cyl=(cx,cy,r,z,h,m,ry=r)=>pr('z',Array.from({length:44},(_,i)=>[cx+r*Math.cos(i/22*Math.PI),cy+ry*Math.sin(i/22*Math.PI)]),z,z+h,m);
const beam=(axis,p,q,t,a,b,m)=>{const dx=q[0]-p[0],dz=q[1]-p[1],l=Math.hypot(dx,dz),nx=-dz/l*t/2,nz=dx/l*t/2;return pr(axis,[[p[0]+nx,p[1]+nz],[q[0]+nx,q[1]+nz],[q[0]-nx,q[1]-nz],[p[0]-nx,p[1]-nz]],a,b,m)};
const rot=(o,n)=>{n=((n%4)+4)%4;for(;n--;)o=o.map(s=>{const[x0,x1,y0,y1,z0,z1]=s.b,b=[-y1,-y0,x0,x1,z0,z1];
 if(s.k=='b')return{...s,b};
 if(s.k=='y')return{...s,b,k:'x',a:-s.c,c:-s.a};
 if(s.k=='x')return{...s,b,k:'y',pts:s.pts.map(p=>[-p[0],p[1]])};
 return{...s,b,pts:s.pts.map(p=>[-p[1],p[0]])}});return o};
const mv=(o,x,y,z=0)=>o.map(s=>{const b=[s.b[0]+x,s.b[1]+x,s.b[2]+y,s.b[3]+y,s.b[4]+z,s.b[5]+z];
 if(s.k=='b')return{...s,b};
 if(s.k=='y')return{...s,b,a:s.a+y,c:s.c+y,pts:s.pts.map(p=>[p[0]+x,p[1]+z])};
 if(s.k=='x')return{...s,b,a:s.a+x,c:s.c+x,pts:s.pts.map(p=>[p[0]+y,p[1]+z])};
 return{...s,b,a:s.a+z,c:s.c+z,pts:s.pts.map(p=>[p[0]+x,p[1]+y])}});
const shade=(m,nx,ny,nz)=>{const t=Math.max(0,nz),a=Math.max(0,nx),c=Math.max(0,ny),s=t+a+c||1,k=MAT[m];
 return mix(mix(k[1],k[2],c/(a+c||1)),k[0],t/s)};
const f1=n=>Math.round(n*10)/10;
const poly=(ps,fill,o)=>`<path d="M${ps.map(p=>P(...p).map(f1).join(' ')).join('L')}Z" fill="${fill}"${o}/>`;
const faces=(s,o)=>{const L=o.line?` stroke="${o.line}" stroke-width="${o.lw||1}" stroke-linejoin="round"`:'',F=(p,n)=>poly(p,o.fill||shade(s.m,...n),o.line?L:` stroke="${o.fill||shade(s.m,...n)}" stroke-width=".4"`);
 const[x0,x1,y0,y1,z0,z1]=s.b;
 if(s.k=='b')return F([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],[0,0,1])+F([[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],[1,0,0])+F([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],[0,1,0]);
 let r='';const p=s.pts,n=p.length,ar=p.reduce((q,c,i)=>{const d=p[(i+1)%n];return q+c[0]*d[1]-d[0]*c[1]},0)>0?1:-1;
 const at=(u,v,w)=>s.k=='y'?[u,w,v]:s.k=='x'?[w,u,v]:[u,v,w];
 if(s.k=='z'&&n>8){let g='';for(let i=0;i<n;i++){const c=p[i],d=p[(i+1)%n],nx=(d[1]-c[1])*ar,ny=-(d[0]-c[0])*ar;if(nx+ny>0){const l=Math.hypot(nx,ny);g+=F0(c,d,nx/l,ny/l)}}
  function F0(c,d,nx,ny){const k=o.fill||shade(s.m,nx,ny,0);return poly([[...c,s.a],[...d,s.a],[...d,s.c],[...c,s.c]],k,` stroke="${k}" stroke-width=".6"`)}
  if(o.line){const fr=p.map((c,i)=>{const d=p[(i+1)%n];return((d[1]-c[1])-(d[0]-c[0]))*ar>0?i:-1}).filter(i=>i>=0);let q=fr.findIndex((v,i)=>fr[(i+fr.length-1)%fr.length]!=(v+n-1)%n);if(q<0)q=0;const ch=fr.slice(q).concat(fr.slice(0,q)),pt=ch.map(i=>p[i]).concat([p[(ch[ch.length-1]+1)%n]]);
  g+=`<path d="M${[[...pt[0],s.c],...pt.map(c=>[...c,s.a]),[...pt[pt.length-1],s.c]].map(c=>P(...c).map(f1).join(' ')).join('L')}" fill="none"${L}/>`}
  return g+F(p.map(c=>[...c,s.c]),[0,0,1])}
 for(let i=0;i<n;i++){const c=p[i],d=p[(i+1)%n],a=(d[1]-c[1])*ar,b=-(d[0]-c[0])*ar,N=s.k=='y'?[a,0,b]:s.k=='x'?[0,a,b]:[a,b,0];
  if(N[0]*.61+N[1]*.61+N[2]*.5>1e-6){const l=Math.hypot(...N);r+=F([at(...c,s.a),at(...d,s.a),at(...d,s.c),at(...c,s.c)],N.map(v=>v/l))}}
 return r+F(p.map(c=>at(...c,s.c)),s.k=='y'?[0,1,0]:s.k=='x'?[1,0,0]:[0,0,1])};
const scr=b=>{const[x0,x1,y0,y1,z0,z1]=b;return[(x0-y1)*C,(x1-y0)*C,(x0+y0)*S-z1,(x1+y1)*S-z0]};
const sort=o=>{const n=o.length,R=o.map(s=>scr(s.b)),bh=o.map(()=>[]),e=.05;
 const behind=(a,b)=>a[1]<=b[0]+e?1:b[1]<=a[0]+e?-1:a[3]<=b[2]+e?1:b[3]<=a[2]+e?-1:a[5]<=b[4]+e?1:b[5]<=a[4]+e?-1:(a[0]+a[1]+a[2]+a[3]+a[4]+a[5]<b[0]+b[1]+b[2]+b[3]+b[4]+b[5]?1:-1);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=R[i],b=R[j];if(a[1]<=b[0]||b[1]<=a[0]||a[3]<=b[2]||b[3]<=a[2])continue;behind(o[i].b,o[j].b)>0?bh[j].push(i):bh[i].push(j)}
 const st=Array(n).fill(0),out=[];const go=i=>{if(st[i])return;st[i]=1;bh[i].forEach(go);out.push(o[i])};
 o.map((s,i)=>i).sort((i,j)=>o[i].b[0]+o[i].b[2]-o[j].b[0]-o[j].b[2]).forEach(go);return out};
const draw=(o,opt={})=>{const s=sort(o).map(q=>{const h=faces(q,opt);return opt.part?opt.part(q,h,faces(q,{...opt,fill:null})):h}).join('');const R=o.map(q=>scr(q.b));return{svg:s,box:[Math.min(...R.map(r=>r[0])),Math.min(...R.map(r=>r[2])),Math.max(...R.map(r=>r[1])),Math.max(...R.map(r=>r[3]))].map(f1)}};
// Стул: спинка у y=0, сидящий смотрит в +y
const chair=(model='ingolf',body='white',seat=body,o={})=>{const h=o.h||45,t=o.t||48,W=43,D=42,a=[],p=4;
 [[0,0],[W-p,0]].forEach(([x,y])=>a.push(box(x,y,0,p,p,h+t,body)));
 [[1,D-p],[W-p-1,D-p]].forEach(([x,y])=>a.push(box(x,y,0,p,p,h-3,body)));
 a.push(box(p,1,h-9,W-2*p,2,6,body),box(p+1,D-3,h-9,W-2*p-2,2,6,body),box(1,p,h-9,2,D-2*p,6,body),box(W-3,p,h-9,2,D-2*p,6,body));
 if(o.h)a.push(box(p+1,D-3,20,W-2*p-2,2,4,body),box(1,p,26,2,D-2*p,4,body),box(W-3,p,26,2,D-2*p,4,body));
 if(o.soft){a.push(box(-.5,p,h-3,W+1,D-p+1,2,body),box(0,p+.5,h-1,W,D-p,5,seat))}else a.push(box(-1,p,h-3,W+2,D-p+2,3,seat));
 const T=h+t;
 if(model=='ingolf'){a.push(box(-1,0,T,W+2,p,9,body),box(p,1,h+12,W-2*p,2,4,body),beam('y',[p+1,h+17],[W-p-1,T-1],3.4,1,2.4,body),beam('y',[W-p-1,h+17],[p+1,T-1],3.4,2.4,3.4,body))}
 if(model=='klassik'){a.push(pr('y',[[0,T],[W,T],[W,T+4],[W*.72,T+8],[W*.5,T+9.5],[W*.28,T+8],[0,T+4]],0,p,body),box(p,1,h+9,W-2*p,2,4,body));for(let i=0;i<5;i++)a.push(box(p+2.6+i*6.6,1.2,h+13,3,1.6,t-13,body))}
 if(model=='vertikal'){a.push(box(0,0,T,W,p,7,body),box(p,1,h+9,W-2*p,2,4,body));for(let i=0;i<4;i++)a.push(box(p+2.6+i*8.2,1.2,h+13,4.4,1.6,t-13,body))}
 if(model=='gorizontal'){a.push(box(0,0,T,W,p,3,body));for(let i=0;i<4;i++)a.push(box(p,1,h+9+i*10.4,W-2*p,2,5.4,body))}
 if(model=='saydam')a.push(pr('z',[[-2,0],[W+2,0],[W+2,5],[W*.75,2.5],[W*.25,2.5],[-2,5]],T-1,T+9,body));
 return mv(a,-W/2,-D/2)};
const table=(L,W,top='wood',leg='white',o={})=>{const a=[],h=75,q=7,i=6;
 [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([x,y])=>a.push(box(x*(L/2-i)-q/2,y*(W/2-i)-q/2,0,q,q,h-4,leg)));
 a.push(box(-L/2+i+q/2,-W/2+i-2,h-14,L-2*i-q,3,10,leg),box(-L/2+i+q/2,W/2-i-1,h-14,L-2*i-q,3,10,leg),box(-L/2+i-2,-W/2+i+q/2,h-14,3,W-2*i-q,10,leg),box(L/2-i-1,-W/2+i+q/2,h-14,3,W-2*i-q,10,leg));
 if(o.oval){const r=W/2,pts=[];for(let k=0;k<=16;k++){const t=-Math.PI/2+k/16*Math.PI;pts.push([L/2-r*.75+r*.75*Math.cos(t),r*Math.sin(t)])}for(let k=0;k<=16;k++){const t=Math.PI/2+k/16*Math.PI;pts.push([-L/2+r*.75+r*.75*Math.cos(t),r*Math.sin(t)])}a.push(pr('z',pts,h-4,h,top))}
 else a.push(box(-L/2,-W/2,h-4,L,W,4,top));return a};
const round=(d,top='wood',leg='white')=>[box(-d*.3,-3.5,0,d*.6,7,8,leg),box(-3.5,-d*.3,0,7,d*.3-3.5,8,leg),box(-3.5,3.5,0,7,d*.3-3.5,8,leg),cyl(0,0,7,8,55,leg),cyl(0,0,12,63,8,leg),cyl(0,0,d/2,71,4,top)];
return{P,box,pr,cyl,beam,rot,mv,draw,chair,table,round,MAT,sort}})();
if(typeof module!='undefined')module.exports=ISO;
