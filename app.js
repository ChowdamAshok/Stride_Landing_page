/* STRIDE X — store, router & pages. Loaded after script.js (shares its globals). */
const ls={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const wait=ms=>new Promise(r=>setTimeout(r,ms)),money=n=>'$'+(Number.isInteger(n)?n:n.toFixed(2)),stars=r=>'★'.repeat(Math.round(r))+'☆'.repeat(5-Math.round(r));

/* ============ PRODUCTS ============ */
const EX=[
 {id:'phantom',name:'SX-06 Phantom Black',price:215,cat:'high-top',shape:'high',word:'PHANTOM',tag:'New',desc:'A stealth high-top in matte black knit with a ghost-grey sole. Built for the night shift.',bg:['#3a3a44','#0b0b0e'],c:{upper:'#1b1b1f',sole:'#34343c',accent:'#e5e5ea'},rating:4.7,rev:94},
 {id:'sunset',name:'SX-07 Sunset Drift',price:199,cat:'lifestyle',shape:'run',word:'SUNSET',tag:'Limited',desc:'Peach mesh fading into hot-pink ribbons. Every pair dips a little differently.',bg:['#7a2a8a','#1f0630'],c:{upper:'#ffd9b8',sole:'#fff1e4',accent:'#ff4f8b'},rating:4.6,rev:67},
 {id:'mint',name:'SX-08 Mint Court',price:179,cat:'high-top',shape:'high',word:'MINT',tag:'New',desc:'Crisp white high-top with a fresh mint core and a cushioned court-ready midsole.',bg:['#0f6b52','#04241b'],c:{upper:'#f1fff9',sole:'#ffffff',accent:'#00d49a'},rating:4.8,rev:121}];
const CAT={velocity:'running',inferno:'running',volt:'running',hyper:'lifestyle',arctic:'lifestyle'};
const PRODUCTS=[...THEMES.map((t,i)=>({id:t.k,name:t.name,price:t.price,cat:CAT[t.k],shape:'run',word:t.word,tag:['Bestseller','Hot','Top rated','Light','Cool'][i],desc:t.blurb+' Engineered with a responsive hollow-core midsole and a seamless adaptive knit upper.',bg:[t.bg1,t.bg2],c:{upper:t.upper,sole:t.sole,accent:t.accent},rating:[4.8,4.6,4.9,4.7,4.8][i],rev:[312,188,421,156,203][i]})),...EX];
const prod=id=>PRODUCTS.find(p=>p.id===id);
PRODUCTS.forEach(p=>{const image=new Image();image.onload=()=>{imgs[p.id]=image;document.querySelectorAll(`[data-id=\"${p.id}\"] .ps`).forEach(el=>el.innerHTML=shoeHTML(p));if(p.id===THEMES[cur]?.k&&document.body.dataset.view==='home'){tilt.innerHTML='';tilt.append(image.cloneNode())}};image.src=`shoes/${p.id}.png`;});
/* Transparent product cutouts are loaded for every catalogue style. SVG remains the fallback. */

const UD='M120 190C110 140 130 100 175 86L240 70C275 52 310 78 345 108C410 130 520 140 585 170L592 196C510 182 400 196 300 198L150 204Z';
const HD='M118 196C100 124 116 56 166 40L230 30C262 28 292 62 345 108C410 130 520 140 585 170L592 196C510 182 400 196 300 198L150 204Z';
let uid=0;
function shoeSVG(p){
  const n=++uid;let s=SVG.replaceAll('url(#m)',`url(#m${n})`).replace('id="m"',`id="m${n}"`);
  if(p.shape==='high')s=s.replaceAll(UD,HD).replace('M175 86C190 60 215 56 240 70L250 96L190 112Z','M166 40C186 22 215 22 232 30L244 62L176 78Z');
  return s.replace('<svg ',`<svg style="--upper:${p.c.upper};--sole:${p.c.sole};--accent:${p.c.accent};--bg2:${p.bg[1]}" `);
}
const shoeHTML=p=>`<img src="shoes/${p.id}.png" alt="${p.name}" loading="lazy" draggable="false">`;
const grad=p=>`radial-gradient(90% 80% at 50% 70%,${p.bg[0]},${p.bg[1]})`;

/* ============ CART STATE ============ */
let cart=ls.get('sx-cart',[]),wish=new Set(ls.get('sx-wish',[])),promo=null;
const CODES={STRIDE10:10,WELCOME15:15};
const count=()=>cart.reduce((a,l)=>a+l.q,0);
function save(){ls.set('sx-cart',cart);ls.set('sx-wish',[...wish]);$('#bagc').textContent=count()}
function bump(){const b=$('#bag');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
function add(id,s,q=1,src){const l=cart.find(x=>x.id===id&&x.s===s);l?l.q=Math.min(10,l.q+q):cart.push({id,s,q});save();src?fly(src):bump();toast(`${prod(id).name} · UK ${s} added`)}
function totals(){const sub=cart.reduce((a,l)=>a+prod(l.id).price*l.q,0),disc=promo?+(sub*promo.pct/100).toFixed(2):0,ship=!sub||sub-disc>=250?0:9;return{sub,disc,ship,total:+(sub-disc+ship).toFixed(2)}}
function fly(src){
  const r=src.getBoundingClientRect(),b=$('#bag').getBoundingClientRect(),c=src.cloneNode(true);
  Object.assign(c.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',margin:0,zIndex:98,pointerEvents:'none',transform:'none',translate:'none',scale:'1',animation:'none'});
  document.body.append(c);
  const dx=b.left+b.width/2-(r.left+r.width/2),dy=b.top+b.height/2-(r.top+r.height/2);
  c.animate([{transform:'none',opacity:1},{transform:`translate(${dx*.4}px,${dy*.2-90}px) scale(.45) rotate(-14deg)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.04) rotate(-35deg)`,opacity:.2}],{duration:950,easing:'cubic-bezier(.5,0,.3,1)'}).onfinish=()=>{c.remove();bump()};
}

/* ============ CARDS ============ */
function card(p,i=0){return `<article class="pc" data-id="${p.id}" style="--i:${i};--a:${p.c.accent}"><div class="pimg" style="background:${grad(p)}"><span class="pw d">${p.word}</span><div class="ps">${shoeHTML(p)}</div><span class="badge c">${p.tag}</span><button class="heart${wish.has(p.id)?' on':''}" data-h aria-label="Wishlist">♥</button><div class="qs">${[7,8,9,10,11].map(n=>`<button data-qs="${n}">UK ${n}</button>`).join('')}</div><button class="qa btn p c" data-q>Quick add</button></div><div class="pm"><div><h3 class="c">${p.name}</h3><span class="c">${p.cat} · ${stars(p.rating)}</span></div><b>${money(p.price)}</b></div></article>`}
let moved=false;
document.addEventListener('click',e=>{
  const c=e.target.closest('.pc');if(!c||moved)return;const id=c.dataset.id,h=e.target.closest('[data-h]'),q=e.target.closest('[data-qs]');
  if(h){wish.has(id)?wish.delete(id):wish.add(id);h.classList.toggle('on');save();return}
  if(e.target.closest('[data-q]')){c.classList.toggle('pick');return}
  if(q){add(id,+q.dataset.qs.replace('UK ',''),1,c.querySelector('.ps'));c.classList.remove('pick');return}
  location.hash='#/product/'+id});
document.addEventListener('pointermove',e=>{const m=e.target.closest?.('.pimg');if(!m)return;const r=m.getBoundingClientRect(),s=m.querySelector('.ps');
  s.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*18+'deg');s.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*12+'deg')});
document.addEventListener('pointerout',e=>{const m=e.target.closest?.('.pimg');if(m&&!m.contains(e.relatedTarget)){const s=m.querySelector('.ps');s.style.setProperty('--ry','0deg');s.style.setProperty('--rx','0deg')}});

/* ============ SHOP ============ */
const SH={cat:'all',q:'',sort:'feat'};
function fillGrid(){
  let l=PRODUCTS.filter(p=>(SH.cat==='all'||p.cat===SH.cat)&&(p.name+p.cat+p.word).toLowerCase().includes(SH.q));
  if(SH.sort==='lo')l.sort((a,b)=>a.price-b.price);if(SH.sort==='hi')l.sort((a,b)=>b.price-a.price);if(SH.sort==='rate')l.sort((a,b)=>b.rating-a.rating);
  $('#pgrid').innerHTML=l.length?l.map(card).join(''):'<p class="none">No shoes match your search.</p>';$('#cnt').textContent=l.length+' styles';
}
const viewShop=()=>`<section class="pg"><div class="ph rv"><div class="c eb">STRIDE X · Collection</div><h1 class="d">The <em>collection</em></h1></div><div class="bar rv"><div class="chips">${['all','running','lifestyle','high-top'].map(c=>`<button class="chip c${SH.cat===c?' on':''}" data-cat="${c}">${c}</button>`).join('')}</div><span class="c" id="cnt"></span><input id="q" class="inp" placeholder="Search shoes…" value="${SH.q}"><select id="sort" class="inp"><option value="feat">Featured</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option><option value="rate">Top rated</option></select></div><div class="pgrid" id="pgrid"></div></section>`;
function bindShop(){fillGrid();$('#sort').value=SH.sort;
  $$('.chip').forEach(b=>b.onclick=()=>{SH.cat=b.dataset.cat;$$('.chip').forEach(x=>x.classList.toggle('on',x===b));fillGrid()});
  $('#q').oninput=e=>{SH.q=e.target.value.toLowerCase();fillGrid()};$('#sort').onchange=e=>{SH.sort=e.target.value;fillGrid()}}

/* ============ PRODUCT ============ */
const VAR=['','rotate(-7deg) scale(1.08)','scale(2.3) translate(-20%,6%)','scaleX(-1)'],VN=['Side','Angle','Detail','Mirror'];
const viewProduct=p=>`<section class="pd"><a class="back c rv" href="#/shop">← Collection</a><div class="pd-g">
<div class="rv"><div class="stage" id="stage" style="background:${grad(p)}"><span class="pw d" style="--a:${p.c.accent}">${p.word}</span><div class="main" id="main">${shoeHTML(p)}</div></div><div class="thumbs">${VAR.map((v,i)=>`<button class="th${i?'':' on'}" data-v="${i}" style="background:${p.bg[1]}"><span style="transform:${v}">${shoeHTML(p)}</span><i class="c">${VN[i]}</i></button>`).join('')}</div></div>
<div class="pd-i"><div class="c rv eb">${p.tag} · ${p.cat}</div><h1 class="d rv">${p.name}</h1><div class="rate rv"><b>${stars(p.rating)}</b> ${p.rating} · ${p.rev} reviews</div><div class="pr rv">${money(p.price)}<small class="c">Free returns</small></div><p class="rv">${p.desc}</p>
<div class="rv"><div class="lab c">Colorway</div><div class="cols">${PRODUCTS.map(x=>`<a href="#/product/${x.id}" class="${x.id===p.id?'on':''}" style="background:${x.c.accent}" title="${x.name}"></a>`).join('')}</div></div>
<div class="rv"><div class="lab c">Select size (UK)</div><div class="sizes" id="psz">${[6,7,8,9,10,11].map(n=>`<button data-s="${n}">${n}</button>`).join('')}</div></div>
<div class="rv qrow"><div class="qty"><button data-d="-1">−</button><b id="pq">1</b><button data-d="1">+</button></div><button class="btn p c mag" id="atc">Add to bag</button></div>
<button class="btn g c mag buy rv" id="buy">Buy it now</button>
<div class="acc rv"><details open><summary class="c">Details</summary><p>Seamless adaptive knit upper, 3D-printed lattice midsole and carbon-infused outsole lugs.</p></details><details><summary class="c">Shipping</summary><p>Free delivery over $250. Standard 3–5 days, express 1–2 days.</p></details><details><summary class="c">Returns</summary><p>30-day free returns on unworn pairs.</p></details></div></div></div>
<div class="rel"><h2 class="d rv">You may <em>also like</em></h2><div class="pgrid">${PRODUCTS.filter(x=>x.id!==p.id).slice(0,4).map(card).join('')}</div></div></section>`;
function bindProduct(p){
  let sz=null,q=1;const main=$('#main');
  $$('.th').forEach(b=>b.onclick=()=>{$$('.th').forEach(x=>x.classList.toggle('on',x===b));main.style.transform=VAR[b.dataset.v]});
  $('#stage').onpointermove=e=>{const r=e.currentTarget.getBoundingClientRect();main.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*16+'deg');main.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*10+'deg')};
  $$('#psz button').forEach(b=>b.onclick=()=>{sz=+b.dataset.s;$$('#psz button').forEach(x=>x.classList.toggle('on',x===b))});
  $$('.pd-i .qty button').forEach(b=>b.onclick=()=>{q=Math.max(1,Math.min(10,q+ +b.dataset.d));$('#pq').textContent=q});
  const ok=()=>{if(sz)return true;const s=$('#psz');s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake');toast('Pick a size first');return false};
  $('#atc').onclick=()=>ok()&&add(p.id,sz,q,main);
  $('#buy').onclick=()=>{if(ok()){add(p.id,sz,q);location.hash='#/checkout'}};
}

/* ============ CART ============ */
const line=l=>{const p=prod(l.id);return `<div class="ln" data-k="${l.id}|${l.s}"><a class="lt" href="#/product/${p.id}" style="background:${grad(p)}">${shoeHTML(p)}</a><div class="li"><a href="#/product/${p.id}"><h3 class="c">${p.name}</h3></a><span class="c">UK ${l.s} · ${p.cat}</span><div class="qty sm"><button data-d="-1">−</button><b>${l.q}</b><button data-d="1">+</button></div></div><div class="lp"><b data-lp>${money(p.price*l.q)}</b><button class="rm" data-rm aria-label="Remove">×</button></div></div>`};
const viewCart=()=>!cart.length
 ?`<section class="ct empty"><div class="ee rv">${shoeSVG(PRODUCTS[0])}</div><h1 class="d rv">Your bag is <em>empty</em></h1><p class="rv">Great shoes don't walk themselves.</p><a class="btn p c mag rv" href="#/shop">Start shopping</a></section>`
 :`<section class="ct"><h1 class="d rv">Your <em>bag</em></h1><div class="ship rv"><p id="shp"></p><div class="sbar"><i id="sbi"></i></div></div><div class="ct-g"><div class="lines rv" id="lines">${cart.map(line).join('')}</div><aside class="sum rv"><h3 class="c">Order summary</h3><div class="sr"><span>Subtotal</span><b id="t-sub"></b></div><div class="sr dis"><span>Discount</span><b id="t-dis"></b></div><div class="sr"><span>Shipping</span><b id="t-shp"></b></div><div class="promo"><input class="inp" id="pc" placeholder="Code: STRIDE10"><button class="btn g c" id="pa">Apply</button></div><div class="sr tot"><span class="c">Total</span><b id="t-tot"></b></div><a class="btn p c mag chk" href="#/checkout">Checkout →</a><p class="sec c">Secure checkout · 30-day returns</p></aside></div></section>`;
function setNum(el,v){const from=+el.dataset.v||0,t0=performance.now();el.dataset.v=v;(function f(t){const k=Math.min((t-t0)/600,1),e=1-(1-k)**3;el.textContent=money(+(from+(v-from)*e).toFixed(2));if(k<1)requestAnimationFrame(f)})(t0)}
function refresh(){
  const t=totals(),left=250-(t.sub-t.disc);setNum($('#t-sub'),t.sub);setNum($('#t-tot'),t.total);
  $('#t-dis').textContent=t.disc?'−'+money(t.disc):'—';$('#t-shp').textContent=t.ship?money(t.ship):'Free';
  $('#shp').innerHTML=left>0?`Add <b>${money(left)}</b> more for free shipping`:'🎉 You unlocked free shipping';
  $('#sbi').style.width=Math.min(100,(t.sub-t.disc)/2.5)+'%';
}
function bindCart(){
  if(!cart.length)return;refresh();
  $('#lines').onclick=e=>{
    const ln=e.target.closest('.ln');if(!ln)return;const[id,s]=ln.dataset.k.split('|'),l=cart.find(x=>x.id===id&&x.s===+s),d=e.target.closest('[data-d]');
    if(d){l.q=Math.max(1,Math.min(10,l.q+ +d.dataset.d));ln.querySelector('.qty b').textContent=l.q;ln.querySelector('[data-lp]').textContent=money(prod(id).price*l.q);save();refresh()}
    if(e.target.closest('[data-rm]')){const h=ln.offsetHeight;ln.animate([{opacity:1,transform:'none',maxHeight:h+'px'},{opacity:0,transform:'translateX(60%)',maxHeight:h+'px',offset:.6},{opacity:0,transform:'translateX(60%)',maxHeight:0,padding:0,margin:0,border:0}],{duration:650,easing:'ease-in',fill:'forwards'}).onfinish=()=>{cart=cart.filter(x=>x!==l);save();if(cart.length){ln.remove();refresh()}else draw('cart')}}};
  $('#pa').onclick=()=>{const c=$('#pc').value.trim().toUpperCase();promo=CODES[c]?{code:c,pct:CODES[c]}:null;toast(promo?`${c} applied · ${promo.pct}% off`:'Invalid code');refresh()};
}

/* ============ CHECKOUT ============ */
const viewCheckout=()=>{const t=totals();return `<section class="ck"><h1 class="d rv">Check<em>out</em></h1><div class="ct-g"><form id="form" class="fm rv" novalidate>
<h3 class="c">Contact</h3><div class="f2"><label>Full name<input name="fn" required autocomplete="name"></label><label>Email<input name="email" type="email" required autocomplete="email"></label></div><label>Phone<input name="phone" required inputmode="tel" autocomplete="tel"></label>
<h3 class="c">Delivery</h3><label>Address<input name="addr" required autocomplete="street-address"></label><div class="f3"><label>City<input name="city" required></label><label>State<input name="state" required></label><label>PIN code<input name="pin" required inputmode="numeric" maxlength="6"></label></div>
<h3 class="c">Payment</h3><div class="pay">${[['card','Card'],['upi','UPI'],['cod','Cash on delivery']].map((x,i)=>`<label class="pm2"><input type="radio" name="pay" value="${x[0]}"${i?'':' checked'}><span class="c">${x[1]}</span></label>`).join('')}</div>
<div id="cardf" class="f3"><label class="w2">Card number<input name="cn" inputmode="numeric" placeholder="4242 4242 4242 4242"></label><label>Expiry<input name="ce" placeholder="MM/YY" maxlength="5"></label></div><div id="upif" hidden><label>UPI ID<input name="upi" placeholder="name@bank"></label></div>
<button class="btn p c mag" id="place" type="submit">Place order · ${money(t.total)}</button></form>
<aside class="sum rv"><h3 class="c">Your order</h3>${cart.map(l=>{const p=prod(l.id);return `<div class="mi"><span class="mt" style="background:${p.bg[0]}">${shoeHTML(p)}</span><div><b class="c">${p.name}</b><small class="c">UK ${l.s} × ${l.q}</small></div><b>${money(p.price*l.q)}</b></div>`}).join('')}<div class="sr"><span>Subtotal</span><b>${money(t.sub)}</b></div>${t.disc?`<div class="sr dis"><span>Discount</span><b>−${money(t.disc)}</b></div>`:''}<div class="sr"><span>Shipping</span><b>${t.ship?money(t.ship):'Free'}</b></div><div class="sr tot"><span class="c">Total</span><b>${money(t.total)}</b></div></aside></div></section>`};
function bindCheckout(){
  const f=$('#form');
  $$('[name=pay]').forEach(r=>r.onchange=()=>{$('#cardf').hidden=f.pay.value!=='card';$('#upif').hidden=f.pay.value!=='upi'});
  f.cn.oninput=e=>e.target.value=e.target.value.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim();
  f.ce.oninput=e=>{const v=e.target.value.replace(/\D/g,'').slice(0,4);e.target.value=v.length>2?v.slice(0,2)+'/'+v.slice(2):v};
  f.onsubmit=async e=>{
    e.preventDefault();const bad=[],chk=(i,ok)=>{i.parentElement.classList.toggle('err',!ok);if(!ok)bad.push(i)};
    ['fn','email','phone','addr','city','state','pin'].forEach(n=>{const i=f[n],v=i.value.trim();chk(i,v&&(n!=='email'||/^\S+@\S+\.\S+$/.test(v))&&(n!=='pin'||/^\d{6}$/.test(v)))});
    if(f.pay.value==='card'){chk(f.cn,f.cn.value.replace(/\s/g,'').length>=15);chk(f.ce,/^\d\d\/\d\d$/.test(f.ce.value))}
    if(f.pay.value==='upi')chk(f.upi,/^[\w.-]+@\w+$/.test(f.upi.value));
    if(bad.length){bad[0].focus();f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake');toast('Please fix the highlighted fields');return}
    $('#place').classList.add('load');await wait(1600);
    ls.set('sx-last',{id:'SX-'+Math.random().toString(36).slice(2,8).toUpperCase(),items:cart.map(l=>({...l})),total:totals().total,name:f.fn.value.trim().split(' ')[0],city:f.city.value.trim()});
    cart=[];promo=null;save();location.hash='#/done';
  };
}

/* ============ ORDER DONE ============ */
function viewDone(){
  const o=ls.get('sx-last');if(!o)return `<section class="dn"><h1 class="d">No order yet</h1><a class="btn p c" href="#/shop">Shop now</a></section>`;
  return `<section class="dn"><svg class="tick rv" viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" pathLength="1"/><path d="M34 62l17 17 35-38" pathLength="1"/></svg><div class="c eb rv">Order ${o.id}</div><h1 class="d rv">You're in, ${o.name}<em>.</em></h1><p class="rv">Your ${o.items.length>1?'pairs are':'pair is'} being laced up and will reach ${o.city||'you'} in 3–5 days. A confirmation is on its way.</p><div class="dl rv">${o.items.map(l=>`<span class="c">${prod(l.id).name} · UK ${l.s} × ${l.q}</span>`).join('')}<b>${money(o.total)}</b></div><div class="rv"><a class="btn p c mag" href="#/shop">Keep shopping</a> <a class="btn g c mag" href="#/">Home</a></div></section>`;
}
function confetti(){
  const c=$('#conf'),x=c.getContext('2d'),col=['#ff1f2d','#c6ff00','#2f6bff','#ff7a1a','#fff'];c.width=innerWidth;c.height=innerHeight;
  const a=Array.from({length:170},()=>({x:innerWidth/2,y:innerHeight*.45,vx:(Math.random()-.5)*20,vy:-6-Math.random()*13,w:6+Math.random()*6,h:4+Math.random()*8,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:col[Math.random()*5|0]}));
  (function f(){x.clearRect(0,0,c.width,c.height);let n=0;
    a.forEach(p=>{p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;if(p.y<c.height+20){n++;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()}});
    if(n)requestAnimationFrame(f)})();
}

/* ============ ROUTER + PAGE TRANSITIONS ============ */
const V={shop:()=>[viewShop(),bindShop],product:a=>{const p=prod(a)||PRODUCTS[0];return[viewProduct(p),()=>bindProduct(p)]},cart:()=>[viewCart(),bindCart],checkout:()=>[viewCheckout(),bindCheckout],done:()=>[viewDone(),()=>setTimeout(confetti,600)]};
const LABEL={home:'STRIDE X',shop:'The Drop',cart:'Your Bag',checkout:'Checkout',done:'Order placed'};
const pt=$('#pt'),strips=[...pt.querySelectorAll('i')],ptl=$('#ptl');
let at=null,busy2=false,pend=false,ready=false;
const parse=()=>{const[r,a]=location.hash.replace(/^#\/?/,'').split('/');return{r:r||'home',a}};
function enter(v){v.classList.remove('enter');void v.offsetWidth;v.querySelectorAll('.rv').forEach((e,i)=>e.style.setProperty('--i',i));v.classList.add('enter')}
function draw(k,a){const el=$('#v-'+k),[h,b]=V[k](a);el.innerHTML=h;b();enter(el)}
function strip(cover){
  return Promise.all(strips.map((s,i)=>{s.getAnimations().forEach(x=>x.cancel());
    return s.animate(cover?[{transform:'scaleY(0)',transformOrigin:'bottom'},{transform:'scaleY(1)',transformOrigin:'bottom'}]:[{transform:'scaleY(1)',transformOrigin:'top'},{transform:'scaleY(0)',transformOrigin:'top'}],{duration:560,delay:i*55,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).finished}));
}
async function route(first){
  const{r,a}=parse(),k=['home','tech','story'].includes(r)?'home':V[r]?r:'home',sec=r==='tech'?'#tech':r==='story'?'#end':null;
  if(k==='checkout'&&!cart.length){location.replace('#/cart');return}
  if(busy2){pend=true;return}
  if(k==='home'&&at==='home'){sec?$(sec).scrollIntoView({behavior:'smooth'}):scrollTo({top:0,behavior:'smooth'});return}
  busy2=true;
  const swap=()=>{
    $$('.view').forEach(v=>v.classList.remove('on'));const el=$('#v-'+k);el.classList.add('on');body.dataset.view=k;at=k;
    $('nav').style.color='';scrollTo({top:0,behavior:'instant'});
    if(k==='home'){init();onScroll()}else{const[h,b]=V[k](a);el.innerHTML=h;b()}
    $$('nav ul a,.menu a').forEach(l=>l.classList.toggle('act',l.getAttribute('href')===(k==='home'?'#/':'#/'+(k==='product'?'shop':k))));
    document.title='STRIDE X — '+(k==='product'?(prod(a)||{}).name||'Shop':LABEL[k]);
    if(sec)$(sec).scrollIntoView({behavior:'instant'});
  };
  if(first){swap();enter($('#v-'+k))}
  else{
    pt.style.visibility='visible';await strip(1);
    ptl.style.opacity=1;scramble(ptl,(k==='product'?(prod(a)||{}).word||'Shop':LABEL[k]).toUpperCase());await wait(650);
    swap();enter($('#v-'+k));ptl.style.opacity=0;await wait(160);await strip(0);pt.style.visibility='hidden';
  }
  busy2=false;if(pend){pend=false;route()}
}
function appStart(){
  save();$('#rail').innerHTML=PRODUCTS.map(card).join('');
  $$('[data-href]').forEach(b=>b.onclick=()=>location.hash=b.dataset.href);
  $('#viewp').onclick=()=>location.hash='#/product/'+THEMES[cur].k;
  ready=true;route(true);setTimeout(onScroll,450);
}
addEventListener('hashchange',()=>ready&&route());

/* drag-scroll rail (mouse), newsletter */
const rail=$('#rail');let rx=null,rl=0;
rail.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){rx=e.clientX;rl=rail.scrollLeft;moved=false}});
addEventListener('pointermove',e=>{if(rx===null)return;const d=e.clientX-rx;if(Math.abs(d)>6)moved=true;rail.scrollLeft=rl-d});
addEventListener('pointerup',()=>{rx=null;setTimeout(()=>moved=false,0)});
$('#news').onsubmit=e=>{e.preventDefault();toast('You\'re on the drop list ✓');e.target.reset()};
