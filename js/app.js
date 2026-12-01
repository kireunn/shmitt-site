// Весь контент сайта (товары, фото, тексты) — в data/content.json. Его правит админка: /admin/
// Встроенные фото: ключ → путь. В контенте фото — либо ключ отсюда, либо путь (загруженные через админку: assets/img/u/...).
const IMG={};
["ant","hood1","hood3","hood4","hood5","mtn","mtn2","shirt","tee1","tee2","tee3","bag","patches","tags","key","redtag",
 "p_pants","p_shorts","p_vest","p_rig","p_snow","p_cap2","p_beanie","p_bp1","p_bp2","p_tote","p_cam","p_wake",
 "r_erk_white","r_tee_white","r_zip_mtn","r_erk_black","r_tee_black","r_sweat","r_zip_studio","r_crew"].forEach(k=>IMG[k]="assets/img/"+k+".jpg");
// SHMITT GRID SET — фото от бренда (Кума, Telegram, 23.11): g<номер>
for(let n=120;n<=167;n++)if(![132,141,166].includes(n))IMG["g"+n]="assets/img/g"+n+".jpg";
let BLOBS={}; // предпросмотр из админки: ещё не опубликованные фото
const src=k=>!k?"":IMG[k]||BLOBS[k]||k;
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const nl=s=>esc(s).replace(/\n/g,"<br>");
const paras=s=>String(s||"").split(/\n\s*\n/).map(p=>`<p>${nl(p.trim())}</p>`).join("");

let C={},P=[],CATS=[],COLS=[],LOOK=[],GAL=[],NEWS=[],SVC=[],CL={},PMIN=500,PMAX=25000;
function useContent(c){C=c;P=(c.products||[]).filter(p=>!p.hidden&&p.img&&p.img.length);CATS=c.cats||[];COLS=c.cols||[];LOOK=c.look||[];GAL=c.gal||[];NEWS=c.news||[];SVC=c.services||[];CL=c.clients||{};
 const pr=P.map(p=>+p.price||0);PMIN=Math.min(500,...pr.map(v=>Math.floor(v/100)*100));PMAX=Math.max(5000,...pr.map(v=>Math.ceil(v/1000)*1000));
 const s=c.site||{};
 document.querySelectorAll("[data-s]").forEach(e=>e.textContent=s[e.dataset.s]||"");
 document.querySelectorAll("[data-href]").forEach(e=>{const v=s[e.dataset.href];e.hidden=!v;if(v)e.href=v});
}
const ACC_SZ="—";

function client(r){const c=CL[r];return `<section class="cl">
 <aside class="cl-side"><div class="crumbs"><a href="#home">Главная</a> /<br>Клиентам</div>
  <nav class="cl-nav" aria-label="Клиентам">${Object.entries(CL).map(([k,v])=>`<a href="#${k}" class="${k===r?"on":""}">${esc(v.t)}</a>`).join("")}</nav></aside>
 <div class="cl-txt"><h1>${esc(c.t)}</h1><div class="cl-body">${c.lead?`<p class="lead">${nl(c.lead)}</p>`:""}<dl>${(c.rows||[]).map(x=>`<dt>${esc(x.k)}:</dt><dd>${nl(x.v)}</dd>`).join("")}</dl></div>${["showroom","contacts"].includes(r)?mapBlock():""}</div>
 <figure class="cl-ph"><img src="${src(c.img)}" alt=""><figcaption><span class="ant-w"></span>shmitt · ${esc(c.t)}</figcaption></figure></section>`}
function mapBlock(){return `<div class="map"><svg viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <rect width="800" height="300" fill="var(--soft)"/>
 <g stroke="var(--line)" stroke-width="14" fill="none" stroke-linecap="round"><path d="M-10 70 L820 40"/><path d="M-10 190 L820 230"/><path d="M140 -10 L190 320"/><path d="M430 -10 L400 320"/><path d="M640 -10 L700 320"/></g>
 <g stroke="var(--line)" stroke-width="5" fill="none"><path d="M-10 130 L820 135"/><path d="M60 -10 L80 320"/><path d="M290 -10 L300 320"/><path d="M540 -10 L530 320"/><path d="M-10 260 Q300 240 820 280"/><path d="M200 100 Q330 160 380 260"/></g>
 <g fill="var(--muted)" font-family="Montserrat,Arial,sans-serif" font-size="13"><text x="20" y="62">пр. Чуй</text><text x="460" y="225">ул. Киевская</text><text x="150" y="290" transform="rotate(-80 150 290)">ул. Советская</text><text x="560" y="125">ул. Токтогула</text></g>
 <g transform="translate(400 150)"><circle r="34" fill="var(--accent)" opacity=".15"><animate attributeName="r" values="18;40;18" dur="2.4s" repeatCount="indefinite"/></circle><path d="M0 0 C-14 -16 -16 -24 -16 -30 A16 16 0 0 1 16 -30 C16 -24 14 -16 0 0Z" fill="var(--accent)"/><circle cy="-30" r="6" fill="#fff"/></g>
 <g transform="translate(424 112)"><rect width="88" height="28" fill="var(--fg)"/><text x="44" y="19" text-anchor="middle" fill="var(--bg)" font-family="Unbounded,Arial,sans-serif" font-size="12" font-weight="700">shmitt</text></g>
 </svg><a class="map-link" href="https://2gis.kg/bishkek" target="_blank" rel="noopener">Открыть в 2ГИС</a></div>`}
const fmt=n=>(+n||0).toLocaleString("ru-RU").replace(/,/g," ")+" сом";
const $=s=>document.querySelector(s);
const app=$("#app");
let cart=[];try{cart=JSON.parse(localStorage.getItem("shmitt-cart")||"[]")}catch(e){}
const save=()=>{try{localStorage.setItem("shmitt-cart",JSON.stringify(cart))}catch(e){}};
const prod=id=>P.find(x=>x.id===id);

function card(p){return `<a class="card" href="#p-${esc(p.id)}"><div class="ph"><img src="${src(p.img[0])}" alt="${esc(p.name)}" loading="lazy">${p.tag?`<span class="badge">${esc(p.tag)}</span>`:""}<button class="add" data-add="${esc(p.id)}" type="button">В корзину</button></div><div class="nm">${esc(p.name)}</div><div class="pr">${fmt(p.price)}</div></a>`}
function head(t,crumb){return `<section class="ph-head"><div class="wrap"><div class="crumbs"><a href="#home">Главная</a> / ${esc(crumb||t)}</div><h1>${esc(t)}</h1></div></section>`}
function band(b){b=b||{};return `<section class="plx band"><div class="plx-bg" style="background-image:url('${src(b.img)}')"></div><div class="in"><span class="ant-w"></span><h2>${esc(b.t)}</h2><p>${esc(b.s)}</p></div></section>`}
function slider(id,items,wide){if(!items.length)return "";return `<div class="slider${wide?" wide":""}" data-slider="${id}"><div class="track">${items.map(s=>`<figure class="slide" style="margin:0"><img src="${src(s.img)}" alt="${esc(s.cap)}" loading="lazy"><figcaption>${esc(s.cap)}</figcaption></figure>`).join("")}</div><div class="sl-ctrl"><button class="arr" type="button" data-sl="${id}" data-dir="-1" aria-label="Назад">←</button><button class="arr" type="button" data-sl="${id}" data-dir="1" aria-label="Вперёд">→</button><div class="dots">${items.map((_,i)=>`<i class="${i?"":"on"}"></i>`).join("")}</div></div></div>`}
function vid(v,lg){if(!v)return "";return `<button class="vid${lg?" lg":""}" type="button" data-vid="${esc(v.url||"")}"><img src="${src(v.img)}" alt=""><span class="soon"${v.url?" hidden":""}>Видео скоро</span><span class="play"></span><span class="cap"><span>${esc(v.t)}</span><span>${esc(v.dur)}</span></span></button>`}
function videos(){const v=C.videos||[];if(!v.length)return "";return `<div class="vids">${vid(v[0],true)}<div class="col">${v.slice(1,3).map(x=>vid(x)).join("")}</div></div>`}
function about(){const a=C.about||{};return head(a.title||"о нас","О нас")+`
<section class="sec"><div class="wrap about-lead"><h2>shmitt</h2><h3>${nl(a.lead)}</h3></div>
<div class="wrap"><div class="facts">${(a.facts||[]).map(f=>`<div><b>${esc(f.b)}</b><span>${esc(f.s)}</span></div>`).join("")}</div></div></section>
${band(a.band1)}
${(a.slider||[]).length?`<section class="sec"><div class="wrap"><div class="sec-head"><h2>лукбук</h2><span style="color:var(--muted);font-size:13px">Листайте или нажимайте стрелки</span></div>${slider("ab",a.slider,true)}</div></section>`:""}
${(C.videos||[]).length?`<section class="sec"><div class="wrap"><div class="sec-head"><h2>видео</h2></div>${videos()}</div></section>`:""}
${band(a.band2)}
${(a.team||[]).length?`<section class="sec"><div class="wrap"><div class="sec-head"><h2>команда</h2></div><div class="team">${a.team.map(m=>`<figure><img src="${src(m.img)}" alt="" loading="lazy"><b>${esc(m.name)}</b><small>${esc(m.role)}</small></figure>`).join("")}</div></div></section>`:""}
${GAL.length?`<section class="sec"><div class="wrap"><div class="sec-head"><h2>фото</h2><span style="color:var(--muted);font-size:13px">${GAL.length} фото</span></div><div class="masonry">${GAL.map((k,i)=>`<button type="button" data-lb="${i}" aria-label="Открыть фото ${i+1}"><img src="${src(k)}" alt="" loading="lazy"></button>`).join("")}</div></div></section>`:""}
${contacts()}`}
function initSliders(){document.querySelectorAll("[data-slider]").forEach(s=>{const tr=s.querySelector(".track"),dots=s.querySelectorAll(".dots i");
 const upd=()=>{const w=tr.firstElementChild.getBoundingClientRect().width+16;const i=Math.round(tr.scrollLeft/w);dots.forEach((d,j)=>d.classList.toggle("on",j===Math.min(i,dots.length-1)))};
 tr.addEventListener("scroll",()=>{clearTimeout(tr._t);tr._t=setTimeout(upd,60)},{passive:true});
 clearInterval(s._a);s._a=setInterval(()=>{if(!document.body.contains(s)){clearInterval(s._a);return}if(s.matches(":hover"))return;slide(s.dataset.slider,1,true)},4500)})}
function slide(id,dir,loop){const tr=document.querySelector(`[data-slider="${id}"] .track`);if(!tr)return;const w=tr.firstElementChild.getBoundingClientRect().width+16;
 if(loop&&dir>0&&tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4)tr.scrollTo({left:0});else tr.scrollBy({left:dir*w})}
let lbI=0;function lb(i){lbI=(i+GAL.length)%GAL.length;let e=$("#lb");if(!e){e=document.createElement("div");e.id="lb";e.className="lb";document.body.appendChild(e)}
 e.innerHTML=`<img src="${src(GAL[lbI])}" alt="Фото ${lbI+1}"><button class="lx" type="button" data-lbx aria-label="Закрыть">×</button><button class="lp" type="button" data-lbm="-1" aria-label="Предыдущее">‹</button><button class="ln" type="button" data-lbm="1" aria-label="Следующее">›</button>`}

function pics(a,alt){return (a||[]).map(k=>`<img src="${src(k)}" alt="${esc(alt||"")}" loading="lazy">`).join("")}
function home(){const h=C.hero||{},m=C.home||{};return `
<section class="hero"><div class="hero-bg"${h.bg?` style="background-image:url('${src(h.bg)}');background-position:${esc(h.pos||"center")}"`:""}></div><div class="wrap">
 <div class="big" role="img" aria-label="shmitt"></div>
 <h1>${esc(h.title)}</h1>
 <h2>${esc(h.sub)}</h2>
 <div class="btns"><a class="btn fill" href="#shop">Коллекция</a><a class="btn" href="#about">О нас</a></div>
</div><span class="scroll">scroll</span></section>
<section class="sec"><div class="wrap"><div class="sec-head"><h2>каталог</h2><a class="more" href="#shop">Весь каталог</a></div><div class="grid">${P.slice(0,4).map(card).join("")}</div></div></section>
${band(m.band1)}
${LOOK.length?`<section class="sec"><div class="wrap"><div class="sec-head"><h2>${esc(m.lookTitle||"лукбук")}</h2><a class="more" href="#shop">Купить образ</a></div>${slider("home",LOOK)}</div></section>`:""}
${NEWS.length?`<section class="sec"><div class="wrap"><div class="sec-head"><h2>новости</h2></div><div class="news">${NEWS.map(n=>`<article class="nw"><div class="ph"><img src="${src(n.img)}" alt="" loading="lazy"></div><time>${esc(n.d)}</time><h3>${esc(n.t)}</h3><p>${nl(n.p)}</p></article>`).join("")}</div></div></section>`:""}
${m.indiv?`<section class="sec"><div class="wrap split"><div class="txt"><h2>${esc(m.indiv.t)}</h2><h3>${nl(m.indiv.d)}</h3><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn fill" href="#services">Подробнее</a><a class="btn" href="#contacts">Контакты</a></div></div><div class="pics">${pics(m.indiv.pics,m.indiv.t)}</div></div></section>`:""}
${band(m.band2)}
${m.corp?`<section class="sec"><div class="wrap split rev"><div class="txt"><h2>${esc(m.corp.t)}</h2><h3>${nl(m.corp.d)}</h3><a class="btn fill" href="#services">Подробнее</a></div><div class="pics">${pics(m.corp.pics,m.corp.t)}</div></div></section>`:""}
${(m.svc||[]).length?`<section class="sec"><div class="wrap"><div class="sec-head"><h2>услуги</h2><a class="more" href="#services">Полный список на странице «Услуги»</a></div><div class="svc">${m.svc.map(s=>`
 <a class="sv" href="#services"><img src="${src(s.img)}" alt="" loading="lazy"><h3>${esc(s.t)}</h3><p>${nl(s.d)}</p><span class="more">Подробнее</span></a>`).join("")}
</div></div></section>`:""}
${(C.videos||[]).length?`<section class="sec"><div class="wrap"><div class="sec-head"><h2>видео</h2><a class="more" href="#about">Больше о нас</a></div>${videos()}</div></section>`:""}
${contacts()}`}

function contacts(){const s=C.site||{};return `<section class="contacts"><div class="wrap"><div><h2>контакты:</h2><p style="opacity:.7;max-width:34ch;margin-top:14px">${esc(s.contactsNote)}</p></div><div class="clist"><div><span>Адрес</span><b>${esc(s.address)}</b></div><div><span>Телефон</span><b>${esc(s.phone)}</b></div><div><span>Почта</span><b>${esc(s.email)}</b></div><div><span>Сайт</span><b>${esc(s.domain)}</b></div></div></div></section>`}

const F={cat:"Все",col:null,q:"",min:500,max:25000,sort:"def",colOpen:false};
function shop(){return `<section class="sec shop"><div class="wrap shop-grid">
<aside class="side" id="side"><h1>Каталог</h1>
 <div class="cats" role="list">${["Все",...CATS].map(c=>`<button type="button" role="listitem" data-cat="${esc(c)}" class="${F.cat===c&&!F.col?"on":""}">${esc(c)}</button>`).join("")}
 ${COLS.length?`<button type="button" class="colbtn${F.colOpen?" open":""}" data-colt aria-expanded="${F.colOpen}">Коллекции <svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></button>
 <div class="colsub"${F.colOpen?"":" hidden"}>${COLS.map(c=>`<button type="button" data-col="${esc(c)}" class="${F.col===c?"on":""}">${esc(c)}</button>`).join("")}</div>`:""}</div>
 <div class="price-f"><div class="pt">Цена</div>
  <div class="range"><div class="rtrack"><i id="rfill"></i></div><input type="range" id="rMin" min="${PMIN}" max="${PMAX}" step="100" value="${F.min}" aria-label="Цена от"><input type="range" id="rMax" min="${PMIN}" max="${PMAX}" step="100" value="${F.max}" aria-label="Цена до"></div>
  <div class="pin"><input type="text" inputmode="numeric" id="pMin" value="${sp(F.min)}" aria-label="Цена от"><span>—</span><input type="text" inputmode="numeric" id="pMax" value="${sp(F.max)}" aria-label="Цена до"></div></div>
 <button type="button" class="reset" data-reset>Сбросить фильтры</button>
</aside>
<div class="shop-main">
 <h2 class="m-title">Каталог</h2>
 <div class="toolbar"><button type="button" class="ftoggle" data-side>Фильтры</button>
  <label class="search"><input type="search" id="q" placeholder="Поиск" value="${esc(F.q)}"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg></label>
  <label class="sort"><select id="sort" aria-label="Порядок">${[["def","Порядок: по умолчанию"],["asc","Цена: по возрастанию"],["desc","Цена: по убыванию"],["az","Название: А–Я"],["za","Название: Я–А"],["new","Сначала новые"]].map(o=>`<option value="${o[0]}"${F.sort===o[0]?" selected":""}>${o[1]}</option>`).join("")}</select></label></div>
 <div class="found" id="found"></div>
 <div class="grid g3" id="pgrid"></div>
</div></div></section>`}
const sp=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");
function list(){let l=P.filter(p=>(F.col?p.col===F.col:(F.cat==="Все"||p.cat===F.cat))&&p.price>=F.min&&p.price<=F.max&&(!F.q||(p.name+" "+p.cat).toLowerCase().includes(F.q.toLowerCase())));
 const s={asc:(a,b)=>a.price-b.price,desc:(a,b)=>b.price-a.price,az:(a,b)=>a.name.localeCompare(b.name,"ru"),za:(a,b)=>b.name.localeCompare(a.name,"ru"),new:(a,b)=>(b.n||0)-(a.n||0)}[F.sort];if(s)l=[...l].sort(s);return l}
function drawGrid(){const g=$("#pgrid");if(!g)return;const l=list();
 $("#found").textContent=(F.col||F.cat)+" · "+l.length+" "+(l.length%10===1&&l.length%100!==11?"товар":[2,3,4].includes(l.length%10)&&![12,13,14].includes(l.length%100)?"товара":"товаров");
 g.innerHTML=l.length?l.map(card).join(""):`<div class="nores"><span class="ant-img"></span><b>Ничего не нашлось</b><p>Попробуйте другую категорию, цену или запрос.</p><button class="btn" type="button" data-reset>Сбросить фильтры</button></div>`;
 const a=(F.min-PMIN)/(PMAX-PMIN)*100,b=(F.max-PMIN)/(PMAX-PMIN)*100;const f=$("#rfill");if(f){f.style.left=a+"%";f.style.right=(100-b)+"%"}}
// после смены фильтра — к началу списка товаров, если он ушёл выше экрана
function toGrid(){const g=$(".shop");if(!g)return;const top=Math.max(0,g.getBoundingClientRect().top+scrollY-($(".top")?.offsetHeight||0));if(scrollY>top+4)window.scrollTo({top,behavior:"smooth"})}
function shopSync(){document.querySelectorAll("[data-cat]").forEach(b=>b.classList.toggle("on",!F.col&&b.dataset.cat===F.cat));document.querySelectorAll("[data-col]").forEach(b=>b.classList.toggle("on",b.dataset.col===F.col));drawGrid()}
document.addEventListener("input",e=>{const id=e.target.id;
 if(id==="q"){F.q=e.target.value.trim();drawGrid()}
 else if(id==="rMin"||id==="rMax"){let a=+$("#rMin").value,b=+$("#rMax").value;if(a>b-500){if(id==="rMin")a=b-500;else b=a+500;$("#rMin").value=a;$("#rMax").value=b}F.min=a;F.max=b;$("#pMin").value=sp(a);$("#pMax").value=sp(b);drawGrid()}});
document.addEventListener("change",e=>{const id=e.target.id;
 if(id==="sort"){F.sort=e.target.value;drawGrid();toGrid()}
 else if(id==="pMin"||id==="pMax"){const v=n=>Math.min(PMAX,Math.max(PMIN,parseInt(String(n).replace(/\D/g,""))||0));let a=v($("#pMin").value),b=v($("#pMax").value);if(a>b)[a,b]=[b,a];F.min=a;F.max=b;$("#rMin").value=a;$("#rMax").value=b;$("#pMin").value=sp(a);$("#pMax").value=sp(b);drawGrid();toGrid()}
 else if(id==="rMin"||id==="rMax")toGrid()});

let size="M";
function product(id){const p=prod(id);if(!p)return shop();const sz=p.sizes||[];if(sz.length&&!sz.includes(size))size=sz.includes("M")?"M":sz[0];
 return `<div class="wrap"><div class="crumbs" style="margin-top:28px"><a href="#home">Главная</a> / <a href="#shop">Каталог</a> / ${esc(p.name)}</div>
 <div class="pd"><div class="gal"><div class="thumbs">${p.img.map((k,i)=>`<button type="button" class="${i?"":"on"}" data-th="${esc(k)}"><img src="${src(k)}" alt=""></button>`).join("")}</div><div class="main-ph"><img id="mainImg" src="${src(p.img[0])}" alt="${esc(p.name)}"></div></div>
 <div class="pinfo"><div class="crumbs" style="margin:0">${esc(p.cat)}</div><h1>${esc(p.name)}</h1><div class="price">${fmt(p.price)}</div><p style="margin:0;color:var(--muted)">${nl(p.desc)}</p>
 ${sz.length?`<div><div class="lbl">Размер</div><div class="sizes">${sz.map(s=>`<button type="button" class="${s===size?"on":""}" data-sz="${esc(s)}">${esc(s)}</button>`).join("")}</div></div>`:""}
 <button class="btn fill" type="button" data-add="${esc(p.id)}" style="width:100%">Добавить в корзину</button>
 <div>${p.comp?`<details open><summary>Состав и уход</summary><p>${nl(p.comp)}</p></details>`:""}<details><summary>Доставка</summary><p>По Бишкеку 1–2 дня, по Кыргызстану 2–5 дней.</p></details><details><summary>Возврат</summary><p>14 дней на обмен и возврат при сохранённых бирках.</p></details></div></div></div>
 <div class="sec-head"><h2 style="font-size:clamp(24px,3vw,34px)">вам может понравиться</h2></div><div class="grid" style="margin-bottom:80px">${P.filter(x=>x.id!==p.id).slice(0,4).map(card).join("")}</div></div>`}

function textPage(t,body,crumb){return head(t,crumb)+`<section class="sec"><div class="wrap">${body}</div></section>`}
function render(){const r=decodeURIComponent((location.hash||"#home").slice(1))||"home";let html;const pg=(C.pages||{})[r];
 if(r==="home")html=home();else if(r==="shop")html=shop();else if(r.startsWith("cat-")){F.cat=r.slice(4);F.col=null;html=shop()}else if(r.startsWith("p-"))html=product(r.slice(2));else if(CL[r])html=client(r);else if(r==="about")html=about();
 else if(r==="services")html=textPage("услуги",`<div class="tabs">${SVC.map((s,i)=>`<button class="chip${i?"":" on"}" data-tab="${i}">${esc(s.t)}</button>`).join("")}</div><div id="tabBody"></div>`);
 else if(pg)html=textPage(pg.t,`<div class="prose">${paras(pg.text)}</div>`);else html=home();
 app.innerHTML=`<div class="page">${html}</div>`;
 document.querySelectorAll(".nav a[data-r]").forEach(a=>a.classList.toggle("on",a.dataset.r===r||(r.startsWith("p-")&&a.dataset.r==="shop")));
 if(r==="services"&&SVC.length)tab(0);initSliders();if(r==="shop")drawGrid();closeMenu();window.scrollTo({top:0,behavior:"instant"});}
function tab(i){const s=SVC[i];document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("on",+b.dataset.tab===i));
 $("#tabBody").innerHTML=`<div class="split page"><div class="txt"><h2>${esc(s.t)}</h2><h3>${nl(s.d)}</h3><a class="btn fill" href="#contacts">Обсудить проект</a></div><div class="pics">${pics(s.img)}</div></div>`}

/* cart */
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("on"),1800)}
function add(id){const p=prod(id);if(!p)return;const sz=(p.sizes||[]).length?size:ACC_SZ;const ex=cart.find(c=>c.id===id&&c.sz===sz);ex?ex.q++:cart.push({id,sz,q:1});save();badge();const b=$("#cartBtn");b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump");toast("Добавлено: "+p.name)}
function badge(){const n=cart.reduce((a,c)=>a+c.q,0);const e=$("#cartN");e.textContent=n;e.hidden=!n}
function drawer(done){const d=$("#drawer");const sum=cart.reduce((a,c)=>a+(+prod(c.id).price||0)*c.q,0);
 if(done){d.innerHTML=`<div class="drawer-h"><h2>заказ</h2><button type="button" data-close aria-label="Закрыть">×</button></div><div class="done"><span class="ant-img"></span><h2 style="font-size:22px">спасибо!</h2><p style="color:var(--muted);margin:0">Это демо-версия сайта: заявка никуда не отправлена. В рабочей версии менеджер свяжется с вами для подтверждения.</p><button class="btn fill" data-close type="button">Вернуться</button></div>`;return}
 d.innerHTML=`<div class="drawer-h"><h2>ваш заказ</h2><button type="button" data-close aria-label="Закрыть">×</button></div>`+
 (cart.length?cart.map((c,i)=>{const p=prod(c.id);return `<div class="ci"><img src="${src(p.img[0])}" alt=""><div><b>${esc(p.name)}</b><small>${c.sz!==ACC_SZ?"Размер "+esc(c.sz)+" · ":""}${fmt(p.price)}</small></div><div class="qty"><button type="button" data-q="${i}" data-d="-1" aria-label="Меньше">−</button>${c.q}<button type="button" data-q="${i}" data-d="1" aria-label="Больше">+</button></div></div>`}).join("")+
 `<div class="total"><span>Итого</span><span>${fmt(sum)}</span></div>
 <form class="form" id="orderForm"><h3>Информация</h3><input type="text" id="fName" placeholder="Имя" required><input type="tel" id="fPhone" placeholder="Телефон" required><input type="text" id="fAddr" placeholder="Адрес доставки">
 <h3>Способ оплаты</h3><label class="r"><input type="radio" name="pay" id="payCard" checked> Банковской картой</label><label class="r"><input type="radio" name="pay" id="payTr"> Переводом (MBank, О!Деньги)</label><label class="r"><input type="radio" name="pay" id="payCash"> Наличными при получении</label>
 <label class="r ok"><input type="checkbox" id="fOk" required> Я даю согласие на обработку моих&nbsp;<a href="#privacy">персональных данных</a></label>
 <button class="btn fill" type="submit">Купить</button></form>`:`<p class="empty">Корзина пуста.</p><a class="btn fill" href="#shop">Перейти в каталог</a>`)}
function openCart(){drawer();$("#drawer").classList.add("on");$("#veil").classList.add("on")}
function closeCart(){$("#drawer").classList.remove("on");$("#veil").classList.remove("on")}
function closeMenu(){$("#menu").classList.remove("open");$("#menu").setAttribute("aria-hidden","true")}

document.addEventListener("click",e=>{const t=e.target.closest("[data-add],[data-cat],[data-col],[data-colt],[data-reset],[data-side],[data-sz],[data-th],[data-tab],[data-q],[data-close],[data-sl],[data-vid],[data-lb],[data-lbm],[data-lbx]");if(!t){if(e.target.id==="lb")e.target.remove();const sd=$("#side");if(sd&&sd.classList.contains("open")&&!sd.contains(e.target))sd.classList.remove("open");return}
 if(t.dataset.cat){F.cat=t.dataset.cat;F.col=null;shopSync();toGrid();$("#side")?.classList.remove("open");return}
 if(t.dataset.col){F.col=t.dataset.col;shopSync();toGrid();$("#side")?.classList.remove("open");return}
 if(t.hasAttribute("data-colt")){F.colOpen=!F.colOpen;t.classList.toggle("open",F.colOpen);t.setAttribute("aria-expanded",F.colOpen);t.nextElementSibling.hidden=!F.colOpen;return}
 if(t.hasAttribute("data-reset")){Object.assign(F,{cat:"Все",col:null,q:"",min:PMIN,max:PMAX,sort:"def"});render();return}
 if(t.hasAttribute("data-side")){$("#side").classList.toggle("open");return}
 if(t.dataset.sl){slide(t.dataset.sl,+t.dataset.dir,true);return}
 if(t.hasAttribute("data-vid")){if(t.dataset.vid)window.open(t.dataset.vid,"_blank","noopener");else toast("Видео будет добавлено позже");return}
 if(t.dataset.lb){lb(+t.dataset.lb);return}
 if(t.dataset.lbm){lb(lbI+ +t.dataset.lbm);return}
 if(t.hasAttribute("data-lbx")){$("#lb").remove();return}
 if(t.dataset.add){e.preventDefault();add(t.dataset.add)}
 else if(t.dataset.sz){size=t.dataset.sz;document.querySelectorAll("[data-sz]").forEach(b=>b.classList.toggle("on",b===t))}
 else if(t.dataset.th){$("#mainImg").src=src(t.dataset.th);document.querySelectorAll("[data-th]").forEach(b=>b.classList.toggle("on",b===t))}
 else if(t.dataset.tab){tab(+t.dataset.tab)}
 else if(t.dataset.q){const c=cart[+t.dataset.q];c.q+=+t.dataset.d;if(c.q<1)cart.splice(+t.dataset.q,1);save();badge();drawer()}
 else if(t.hasAttribute("data-close")){closeCart()}});
document.addEventListener("submit",e=>{if(e.target.id==="orderForm"){e.preventDefault();cart=[];save();badge();drawer(true)}});
$("#cartBtn").onclick=openCart;$("#veil").onclick=closeCart;
$("#burger").onclick=()=>{$("#menu").classList.add("open");$("#menu").setAttribute("aria-hidden","false")};$("#menuX").onclick=closeMenu;
document.addEventListener("keydown",e=>{if(e.key==="Escape"){$("#side")?.classList.remove("open");closeCart();closeMenu();$("#lb")?.remove()}if($("#lb")&&(e.key==="ArrowRight"||e.key==="ArrowLeft"))lb(lbI+(e.key==="ArrowRight"?1:-1))});
$("#themeBtn").onclick=()=>{const root=document.documentElement;const cur=root.dataset.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");root.dataset.theme=cur==="dark"?"light":"dark";try{localStorage.setItem("shmitt-theme",root.dataset.theme)}catch(e){}tint()};
try{const t=localStorage.getItem("shmitt-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}
// цвет полосы браузера (адресная строка на телефоне) = фон сайта
function tint(){const m=$("#themeColor");if(m)m.content=getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()||"#ffffff"}
tint();matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",tint);

// Загрузка контента. ?preview — открыто из админки кнопкой «Предпросмотр»: показываем черновик, не опубликованный на сайте.
// новые фото черновика лежат в IndexedDB админки (тот же сайт)
function draftBlobs(){return new Promise(res=>{try{const r=indexedDB.open("shmitt-admin",1);r.onupgradeneeded=()=>r.result.createObjectStore("img");r.onerror=()=>res({});
 r.onsuccess=()=>{const out={};const c=r.result.transaction("img").objectStore("img").openCursor();c.onsuccess=()=>{const cu=c.result;if(cu){out[cu.key]=URL.createObjectURL(cu.value);cu.continue()}else res(out)};c.onerror=()=>res({})}}catch(e){res({})}})}
async function boot(){let c=null;
 if(/[?&]preview\b/.test(location.search)){try{const o=window.opener;if(o&&o.SHMITT_DRAFT){c=JSON.parse(JSON.stringify(o.SHMITT_DRAFT));BLOBS=o.SHMITT_BLOBS||{}}}catch(e){}
  if(!c){try{c=(JSON.parse(localStorage.getItem("shmitt-admin-draft")||"null")||{}).data||null}catch(e){}if(c)BLOBS=await draftBlobs()}
  if(c)document.body.insertAdjacentHTML("beforeend",`<div class="preview-flag">Предпросмотр · ещё не опубликовано</div>`)}
 if(!c){try{c=await (await fetch("data/content.json?v="+Date.now(),{cache:"no-store"})).json()}catch(e){c={}}}
 useContent(c);F.min=PMIN;F.max=PMAX;
 cart=cart.filter(x=>prod(x.id));save();badge();render();window.addEventListener("hashchange",render)}
boot();
