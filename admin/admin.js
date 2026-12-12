"use strict";
/* Админка Shmitt.
   Весь контент сайта — один файл data/content.json в репозитории GitHub (kireunn/shmitt-site).
   Админка читает его через GitHub API, даёт править, а «Опубликовать» делает один коммит:
   content.json + новые фото (сжатые в браузере до 1600 px) + удалённые фото. GitHub Pages обновляет сайт за 1–2 минуты.
   Вход — логин и пароль через Cloudflare Worker (папка worker/, адрес в API): ключ GitHub хранится на сервере.
   Пока API пустой — вход ключом GitHub (fine-grained, Contents: read & write только к shmitt-site), он хранится только в этом браузере. */
const REPO={owner:"kireunn",repo:"shmitt-site",branch:"main"};
const SITE_URL="https://kireunn.github.io/shmitt-site/";
const FILE="data/content.json",UPL="assets/img/u/";
const BUILTIN=["ant","hood1","hood3","hood4","hood5","mtn","mtn2","shirt","tee1","tee2","tee3","bag","patches","tags","key","redtag",
 "p_pants","p_shorts","p_vest","p_rig","p_snow","p_cap2","p_beanie","p_bp1","p_bp2","p_tote","p_cam","p_wake",
 "r_erk_white","r_tee_white","r_zip_mtn","r_erk_black","r_tee_black","r_sweat","r_zip_studio","r_crew"];
for(let n=120;n<=167;n++)if(![132,141,166].includes(n))BUILTIN.push("g"+n);
const LS_TOKEN="shmitt-admin-token",LS_SESSION="shmitt-admin-session",LS_DRAFT="shmitt-admin-draft";
/* адрес Cloudflare Worker для входа по логину и паролю; для проверки можно задать localStorage "shmitt-admin-api" */
const API=(localStorage.getItem("shmitt-admin-api")||"").replace(/\/+$/,"")||"";

const S={mode:null,auth:"",user:"",token:"",base:null,data:null,saved:"",pending:{},local:{},files:[],trash:new Set(),view:"products",edit:null,q:"",cat:"",newIds:new Set()};
const $=s=>document.querySelector(s);
const clone=o=>JSON.parse(JSON.stringify(o));
const fmt=n=>(+n||0).toLocaleString("ru-RU").replace(/,/g," ")+" сом";

/* ---------- DOM ---------- */
function h(tag,props,...kids){const e=document.createElement(tag);
 for(const[k,v]of Object.entries(props||{})){if(v==null||v===false)continue;
  if(k.startsWith("on")&&typeof v==="function")e.addEventListener(k.slice(2),v);
  else if(k==="class")e.className=v;else if(["value","checked","disabled","hidden","selected"].includes(k))e[k]=v;else e.setAttribute(k,v===true?"":v)}
 for(const c of kids.flat(Infinity)){if(c==null||c===false)continue;e.append(c.nodeType?c:document.createTextNode(c))}return e}
function selfDraw(build){let el;const draw=()=>{const n=build(draw);if(el&&el.isConnected)el.replaceWith(n);el=n;return n};return draw()}
let toastT;function toast(msg,o={}){let t=$(".toast");if(!t){t=h("div",{class:"toast"});document.body.append(t)}
 t.className="toast on"+(o.bad?" bad":"");t.replaceChildren(msg);t.style.pointerEvents=o.undo?"auto":"none";
 if(o.undo)t.append(" ",h("button",{class:"b sm",style:"margin-left:10px",onclick:()=>{o.undo();t.classList.remove("on")}},"Вернуть"));
 clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),o.undo?6000:(o.bad?5000:2200))}
function busy(text){let b=$(".busy");if(text===false){b&&b.remove();return}if(!b){b=h("div",{class:"busy"},h("div",{class:"spin"}),h("div",{class:"bt"}));document.body.append(b)}b.querySelector(".bt").textContent=text}
function modal({title,body,foot,small,onclose}){const m=h("div",{class:"modal"+(small?" small":"")});
 const close=()=>{m.remove();document.removeEventListener("keydown",esc);onclose&&onclose()};const esc=e=>{if(e.key==="Escape")close()};
 m.append(h("div",{class:"box",role:"dialog","aria-modal":"true"},h("div",{class:"mh"},h("h2",{},title),h("button",{class:"b ghost ic",type:"button","aria-label":"Закрыть",onclick:close},"×")),h("div",{class:"mb"},body),foot?h("div",{class:"mf"},foot):null));
 m.addEventListener("mousedown",e=>{if(e.target===m)close()});document.addEventListener("keydown",esc);document.body.append(m);return close}
function ask(title,text,ok="Да",danger){return new Promise(res=>{let r=false;const close=modal({title,small:true,onclose:()=>res(r),
 body:h("div",{style:"white-space:pre-line;font-size:14.5px"},text),
 foot:[h("button",{class:"b",type:"button",onclick:()=>close()},"Отмена"),h("button",{class:"b "+(danger?"red":"pri"),type:"button",onclick:()=>{r=true;close()}},ok)]})})}

/* ---------- фото ---------- */
const imgUrl=k=>!k?"":S.pending[k]?S.pending[k].url:S.local[k]?S.local[k]:k.includes("/")?"../"+k:"../assets/img/"+k+".jpg";
function walk(o,out=[]){if(typeof o==="string")out.push(o);else if(Array.isArray(o))o.forEach(x=>walk(x,out));else if(o&&typeof o==="object")Object.values(o).forEach(x=>walk(x,out));return out}
function usage(){const m={};const lib=new Set(library());walk(S.data).forEach(s=>{if(lib.has(s))m[s]=(m[s]||0)+1});return m}
function library(){const out=[],seen=new Set(),add=k=>{if(k&&!seen.has(k)&&!S.trash.has(k)){seen.add(k);out.push(k)}};
 Object.keys(S.pending).reverse().forEach(add);
 S.files.filter(p=>p.startsWith(UPL)).sort().reverse().forEach(add);
 BUILTIN.slice().reverse().filter(k=>k.startsWith("g")).forEach(add);BUILTIN.filter(k=>!k.startsWith("g")).forEach(add);
 S.files.filter(p=>!p.startsWith(UPL)).forEach(p=>{const m=p.match(/^assets\/img\/([^/]+)\.jpg$/);if(!(m&&BUILTIN.includes(m[1])))add(p)});
 return out}
function stamp(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function loadImg(f){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=URL.createObjectURL(f)})}
async function shrink(f){let bmp;try{bmp=await createImageBitmap(f,{imageOrientation:"from-image"})}catch(e){bmp=await loadImg(f)}
 const w=bmp.width||bmp.naturalWidth,hh=bmp.height||bmp.naturalHeight;if(!w)throw new Error("bad");const s=Math.min(1,1600/Math.max(w,hh));
 const c=document.createElement("canvas");c.width=Math.round(w*s);c.height=Math.round(hh*s);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(bmp,0,0,c.width,c.height);
 return new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(new Error("toBlob")),"image/jpeg",.84))}
async function upload(files){const out=[];files=[...files].filter(f=>f.type.startsWith("image/")||/\.(heic|heif)$/i.test(f.name));if(!files.length)return out;
 let i=0;for(const f of files){busy(`Готовим фото ${++i} из ${files.length}…`);
  try{const blob=await shrink(f);const path=UPL+stamp()+".jpg";S.pending[path]={blob,url:URL.createObjectURL(blob)};await idb("put",path,blob);out.push(path)}
  catch(e){toast("Не получилось открыть «"+f.name+"». Если это HEIC с iPhone — сохраните фото как JPG.",{bad:1})}}
 busy(false);touch();return out}
function pickFiles(){return new Promise(res=>{const i=$("#fileIn");i.value="";i.onchange=()=>res([...i.files]);i.click()})}
function dropZone(el,onFiles){el.addEventListener("dragover",e=>{if([...e.dataTransfer.types].includes("Files")){e.preventDefault();el.classList.add("drop")}});
 el.addEventListener("dragleave",()=>el.classList.remove("drop"));el.addEventListener("drop",async e=>{if(!e.dataTransfer.files.length)return;e.preventDefault();el.classList.remove("drop");onFiles(await upload(e.dataTransfer.files))});return el}
/* выбор из медиатеки */
function pick({multi=false,title}={}){return new Promise(res=>{let sel=[],result=null;
 const grid=()=>selfDraw(draw=>{const use=usage();return h("div",{class:"lib"},library().map(k=>h("div",{class:"ph"+(sel.includes(k)?" sel":""),tabindex:0,
  onclick:()=>{if(!multi){result=[k];close();return}sel=sel.includes(k)?sel.filter(x=>x!==k):[...sel,k];draw();cnt.textContent=sel.length?`Выбрано: ${sel.length}`:"Нажимайте на фото, чтобы выбрать несколько"}},
  h("img",{src:imgUrl(k),loading:"lazy",alt:""}),S.pending[k]?h("span",{class:"use zero",style:"background:var(--accent)"},"новое"):use[k]?h("span",{class:"use"},"на сайте ×"+use[k]):null,h("span",{class:"chk1"},sel.indexOf(k)+1||""))))});
 const cnt=h("span",{class:"hint"},multi?"Нажимайте на фото, чтобы выбрать несколько":"Нажмите на фото, чтобы выбрать");
 let g=grid();const wrap=h("div",{},g);
 const up=h("button",{class:"b pri",type:"button",onclick:async()=>{const p=await upload(await pickFiles());if(!p.length)return;if(!multi){result=[p[0]];close();return}sel=[...sel,...p];const n=grid();g.replaceWith(n);g=n;cnt.textContent=`Выбрано: ${sel.length}`}},"＋ Загрузить с устройства");
 const close=modal({title:title||(multi?"Выберите фото":"Выберите фото"),body:dropZone(wrap,p=>{if(!p.length)return;if(!multi){result=[p[0]];close();return}sel=[...sel,...p];const n=grid();g.replaceWith(n);g=n}),
  foot:[cnt,up,multi?h("button",{class:"b red",type:"button",onclick:()=>{result=sel;close()}},"Готово"):null],onclose:()=>res(result)})})}

/* ---------- поля ---------- */
function fld(label,hint,...ctl){return h("div",{class:"fld"},label?h("label",{},label):null,ctl,hint?h("div",{class:"hint"},hint):null)}
function inp(o,k,x={}){const e=h(x.area?"textarea":"input",{class:"inp",placeholder:x.ph||"",rows:x.rows||(x.area?3:null),type:x.area?null:(x.num?"number":x.type||"text"),inputmode:x.num?"numeric":null,list:x.list||null});
 e.value=o[k]??"";e.addEventListener("input",()=>{o[k]=x.num?(e.value===""?0:+e.value):e.value;x.on&&x.on(o[k]);touch()});
 if(x.change)e.addEventListener("change",()=>x.change(e.value,e));
 if(x.area){const fit=()=>{e.style.height="auto";e.style.height=Math.min(600,e.scrollHeight+2)+"px"};e.addEventListener("input",fit);requestAnimationFrame(fit)}return e}
const T=(o,k,label,x={})=>fld(label,x.hint,inp(o,k,x));
const A=(o,k,label,x={})=>fld(label,x.hint??"Пустая строка между абзацами — новый абзац.",inp(o,k,{...x,area:true}));
function sel(o,k,label,opts,x={}){const e=h("select",{class:"inp"},opts.map(v=>Array.isArray(v)?h("option",{value:v[0],selected:o[k]===v[0]},v[1]):h("option",{value:v,selected:o[k]===v},v)));
 if(!opts.some(v=>(Array.isArray(v)?v[0]:v)===o[k]))e.prepend(h("option",{value:o[k]??"",selected:true},o[k]||"—"));
 e.addEventListener("change",()=>{o[k]=e.value;x.on&&x.on(e.value,e);touch()});return fld(label,x.hint,e)}
function img1(o,k,label,x={}){return selfDraw(draw=>fld(label,x.hint,h("div",{class:"one"+(x.tall?" tall":"")},
 dropZone(h("div",{class:"ph"},o[k]?h("img",{src:imgUrl(o[k]),alt:""}):h("div",{class:"addph",style:"aspect-ratio:auto;height:100%;border:0"},"нет фото")),p=>{if(p[0]){o[k]=p[0];touch();draw();x.on&&x.on()}}),
 h("div",{class:"acts"},h("button",{class:"b",type:"button",onclick:async()=>{const r=await pick({title:label});if(r){o[k]=r[0];touch();draw();x.on&&x.on()}}},o[k]?"Заменить фото":"Выбрать фото"),
  o[k]&&!x.req?h("button",{class:"b ghost danger",type:"button",onclick:()=>{o[k]="";touch();draw();x.on&&x.on()}},"Убрать"):null,x.extra?x.extra():null))))}
function imgs(o,k,label,x={}){if(!Array.isArray(o[k]))o[k]=[];return selfDraw(draw=>{const a=o[k];
 const mv=(i,d)=>{const j=i+d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];touch();draw()};
 const box=h("div",{class:"imgs"},a.map((key,i)=>h("div",{class:"ph"+(S.pending[key]?" new":"")},h("img",{src:imgUrl(key),alt:"",loading:"lazy"}),i===0&&x.cover?h("span",{class:"cv"},"обложка"):null,
   h("div",{class:"ctl"},h("button",{type:"button",title:"Левее",onclick:()=>mv(i,-1)},"←"),h("button",{class:"x",type:"button",title:"Убрать",onclick:()=>{const was=a.splice(i,1)[0];touch();draw();toast("Фото убрано",{undo:()=>{a.splice(i,0,was);touch();draw()}})}},"×"),h("button",{type:"button",title:"Правее",onclick:()=>mv(i,1)},"→")))),
  (x.max&&a.length>=x.max)?null:h("button",{class:"addph",type:"button",onclick:async()=>{const r=await pick({multi:true,title:label});if(r&&r.length){a.push(...r.filter(z=>!x.unique||!a.includes(z)));if(x.max)a.splice(x.max);touch();draw()}}},h("b",{},"+"),"Добавить фото",h("span",{style:"font-weight:500;font-size:11.5px"},"или перетащите сюда")));
 return fld(label,x.hint,dropZone(box,p=>{if(p.length){a.push(...p);if(x.max)a.splice(x.max);touch();draw()}}))})}
function strs(o,k,label,x={}){const e=h("input",{class:"inp",placeholder:x.ph||""});e.value=(o[k]||[]).join(", ");
 e.addEventListener("input",()=>{o[k]=e.value.split(",").map(s=>s.trim()).filter(Boolean);touch()});return fld(label,x.hint,e,x.presets?h("div",{class:"row"},x.presets.map(([l,v])=>h("button",{class:"b sm",type:"button",onclick:()=>{o[k]=v.slice();e.value=v.join(", ");touch()}},l))):null)}
function chk(o,k,label,x={}){const e=h("input",{type:"checkbox",checked:!!o[k]});e.addEventListener("change",()=>{o[k]=e.checked;x.on&&x.on(e.checked);touch()});return h("label",{class:"chk"},e,label)}
/* список объектов: добавить / удалить / порядок */
function list(o,k,x){if(!Array.isArray(o[k]))o[k]=[];return selfDraw(draw=>{const a=o[k];
 const mv=(i,d)=>{const j=i+d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];touch();draw()};
 return h("div",{class:"items"},a.length?null:h("div",{class:"hint"},x.empty||"Пока пусто."),
  a.map((it,i)=>h("div",{class:"item"},h("div",{class:"item-h"},h("span",{class:"num"},String(i+1).padStart(2,"0")),h("span",{class:"tt"},x.title?x.title(it,i):""),
   h("button",{class:"b ghost ic",type:"button",title:"Выше",disabled:i===0,onclick:()=>mv(i,-1)},"↑"),h("button",{class:"b ghost ic",type:"button",title:"Ниже",disabled:i===a.length-1,onclick:()=>mv(i,1)},"↓"),
   h("button",{class:"b ghost ic danger",type:"button",title:"Удалить",onclick:()=>{const was=a.splice(i,1)[0];touch();draw();toast("Удалено",{undo:()=>{a.splice(i,0,was);touch();draw()}})}},"×")),
   x.body(it,i,draw))),
  (x.max&&a.length>=x.max)?null:h("div",{},h("button",{class:"b",type:"button",onclick:()=>{a.push(x.make());touch();draw()}},"＋ "+(x.add||"Добавить"))))})}
const card=(title,...kids)=>h("section",{class:"card"},title?h("h2",{},title):null,kids);
const pageH=(title,text,...right)=>h("div",{class:"page-h"},h("div",{},title&&title.nodeType?title:h("h1",{},title),text?h("p",{},text):null),right.length?h("div",{class:"row"},right):null);

/* ---------- состояние ---------- */
let draftT;
function isDirty(){return JSON.stringify(S.data)!==S.saved||Object.keys(S.pending).length>0||S.trash.size>0}
function saveDraft(){clearTimeout(draftT);try{localStorage.setItem(LS_DRAFT,JSON.stringify({base:S.base&&S.base.commit,data:S.data,trash:[...S.trash],ts:Date.now()}))}catch(e){}drawStatus()}
function touch(){clearTimeout(draftT);draftT=setTimeout(saveDraft,250)}
function drawStatus(){const st=$("#st");if(!st)return;const d=isDirty();st.className="st"+(d?" dirty":"");
 st.replaceChildren(h("i"),d?"Есть неопубликованные изменения":(S.mode==="local"?"Локальный режим (без публикации)":"Всё опубликовано"));
 const pb=$("#pubBtn");if(pb)pb.disabled=!d;const rb=$("#revBtn");if(rb)rb.hidden=!d}
/* IndexedDB — новые фото переживают перезагрузку страницы до публикации */
function idb(op,key,val){return new Promise(res=>{let r;try{r=indexedDB.open("shmitt-admin",1)}catch(e){res(null);return}
 r.onupgradeneeded=()=>r.result.createObjectStore("img");r.onerror=()=>res(null);
 r.onsuccess=()=>{const db=r.result,tx=db.transaction("img",op==="all"?"readonly":"readwrite"),st=tx.objectStore("img");let q;
  if(op==="put")q=st.put(val,key);else if(op==="del")q=st.delete(key);else if(op==="clear")q=st.clear();
  else if(op==="all"){const out={};const c=st.openCursor();c.onsuccess=()=>{const cu=c.result;if(cu){out[cu.key]=cu.value;cu.continue()}else res(out)};return}
  tx.oncomplete=()=>res(true);tx.onerror=()=>res(null)}})}

/* ---------- GitHub API ---------- */
async function gh(path,opt={}){const viaApi=S.auth==="api";const r=await fetch(viaApi?API+"/gh"+path:`https://api.github.com/repos/${REPO.owner}/${REPO.repo}${path}`,{...opt,cache:"no-store",
  headers:{Authorization:"Bearer "+S.token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28",...(opt.body?{"Content-Type":"application/json"}:{})}});
 if(!r.ok){let m="";try{m=(await r.json()).message}catch(e){}const err=new Error(r.status===401?(viaApi?"Сессия закончилась. Войдите снова.":"Токен не подходит или истёк."):r.status===403?"Нет прав на запись. Проверьте у токена Contents: Read and write.":r.status===404?"Репозиторий не найден или у токена нет к нему доступа.":r.status===409||r.status===422?"Конфликт при сохранении ("+m+"). Попробуйте ещё раз.":`Ошибка GitHub ${r.status}: ${m}`);err.status=r.status;throw err}
 return r.status===204?null:r.json()}
function b64utf8(b){const bin=atob(b.replace(/\s/g,""));const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new TextDecoder().decode(u)}
function blob64(blob){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(",")[1]);r.onerror=rej;r.readAsDataURL(blob)})}
async function loadRemote(){const ref=await gh(`/git/ref/heads/${REPO.branch}`);const c=await gh(`/git/commits/${ref.object.sha}`);
 const t=await gh(`/git/trees/${c.tree.sha}?recursive=1`);const f=t.tree.find(x=>x.path===FILE);if(!f)throw new Error("В репозитории нет "+FILE);
 const b=await gh(`/git/blobs/${f.sha}`);
 return {base:{commit:ref.object.sha,tree:c.tree.sha,fileSha:f.sha},data:JSON.parse(b64utf8(b.content)),files:t.tree.filter(x=>x.type==="blob"&&/^assets\/img\/.+\.(jpe?g|png|webp)$/i.test(x.path)).map(x=>x.path)}}

/* ---------- вход ---------- */
function login(err,useToken){S.mode=null;if(API&&!useToken){loginPass(err);return}const tok=h("input",{class:"inp",type:"password",placeholder:"github_pat_…",autocomplete:"off"});
 const go=async(raw)=>{const v=(typeof raw==="string"?raw:tok.value).replace(/[^A-Za-z0-9_]/g,"");if(!v)return;
  if(!/^(github_pat_|ghp_)/.test(v)){login("Это не ключ: он должен начинаться с github_pat_. Скопируйте его кнопкой копирования справа от ключа на GitHub.");return}
  if(v.startsWith("github_pat_")&&v.length!==93){login(`Ключ скопировался не полностью: вставлено ${v.length} символов из 93. Скопируйте его кнопкой копирования справа от ключа на GitHub.`);return}S.token=v;busy("Проверяем доступ…");
  S.auth="token";try{const r=await gh("");if(r.permissions&&!r.permissions.push)throw new Error("У токена нет права записи в репозиторий.");localStorage.setItem(LS_TOKEN,v);await start("gh")}
  catch(e){busy(false);S.token="";login(e.message)}};
 tok.addEventListener("keydown",e=>{if(e.key==="Enter")go()});
 const local=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
 $("#root").replaceChildren(h("div",{class:"login"},h("div",{class:"box"},h("div",{class:"logo"}),h("div",{},h("h1",{style:"font-size:22px"},"Админка сайта"),h("p",{class:"hint",style:"margin:8px 0 0;font-size:14px"},"Товары, фото, тексты, фон — всё правится здесь и публикуется на сайт одной кнопкой.")),
  fld("Ключ доступа GitHub",null,tok),err?h("div",{class:"err"},err):null,
  h("button",{class:"b pri",type:"button",onclick:go},"Войти"),
  navigator.clipboard&&navigator.clipboard.readText?h("button",{class:"b",type:"button",onclick:async()=>{try{const t=await navigator.clipboard.readText();if(!t.trim()){login("Буфер обмена пуст. Скопируйте ключ на GitHub кнопкой с двумя квадратиками.");return}go(t)}catch(e){login("Браузер не дал прочитать буфер обмена — разрешите доступ или вставьте ключ в поле вручную (Ctrl+V).")}}},"Вставить ключ из буфера и войти"):null,
  h("details",{},h("summary",{},"Где взять ключ (один раз, 2 минуты)"),h("ol",{style:"margin-top:10px"},
   h("li",{},"Войдите на GitHub в аккаунт, которому принадлежит сайт, и откройте ",h("a",{href:"https://github.com/settings/personal-access-tokens/new",target:"_blank",rel:"noopener"},"создание токена"),"."),
   h("li",{},"Token name — «Shmitt админка», Expiration — 1 год."),
   h("li",{},"Repository access → Only select repositories → ",h("b",{},REPO.repo),"."),
   h("li",{},"Permissions → Repository permissions → ",h("b",{},"Contents: Read and write"),"."),
   h("li",{},"Generate token → скопируйте и вставьте сюда.")),
   h("p",{class:"hint"},"Ключ хранится только в этом браузере. На чужом компьютере после работы нажмите «Выйти».")),
  API?h("button",{class:"b ghost",type:"button",onclick:()=>login()},"← Войти по логину и паролю"):null,
  local?h("button",{class:"b ghost",type:"button",onclick:()=>start("local")},"Открыть локально без публикации (для разработки)"):null)));
 tok.focus()}

function loginPass(err,who){const u=h("input",{class:"inp",type:"text",value:who||"",autocomplete:"username",autocapitalize:"none",spellcheck:"false",name:"username"});
 const p=h("input",{class:"inp",type:"password",autocomplete:"current-password",name:"password"});
 const go=async e=>{e&&e.preventDefault();const login_=u.value.trim(),pass=p.value;if(!login_||!pass){loginPass("Введите логин и пароль.",login_);return}busy("Входим…");
  try{const r=await fetch(API+"/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({login:login_,password:pass})});
   const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.message||"Не удалось войти ("+r.status+").");
   localStorage.setItem(LS_SESSION,JSON.stringify({token:d.token,user:d.user,exp:d.exp}));S.auth="api";S.token=d.token;S.user=d.user;await start("gh")}
  catch(e){busy(false);loginPass(e.message==="Failed to fetch"?"Нет связи с сервером входа. Проверьте интернет и попробуйте ещё раз.":e.message,login_)}};
 const local=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
 $("#root").replaceChildren(h("div",{class:"login"},h("form",{class:"box",onsubmit:go},h("div",{class:"logo"}),h("div",{},h("h1",{style:"font-size:22px"},"Админка сайта"),h("p",{class:"hint",style:"margin:8px 0 0;font-size:14px"},"Товары, фото, тексты, фон — всё правится здесь и публикуется на сайт одной кнопкой.")),
  fld("Логин",null,u),fld("Пароль",null,p),err?h("div",{class:"err"},err):null,
  h("button",{class:"b pri",type:"submit"},"Войти"),
  h("p",{class:"hint",style:"margin:0;font-size:13px"},"Забыли пароль — напишите разработчику сайта, он задаст новый."),
  h("button",{class:"b ghost",type:"button",onclick:()=>login(null,true)},"Войти ключом GitHub (для разработчика)"),
  local?h("button",{class:"b ghost",type:"button",onclick:()=>start("local")},"Открыть локально без публикации (для разработки)"):null)));
 (who?p:u).focus()}

async function start(mode){S.mode=mode;busy("Загружаем сайт…");
 try{if(mode==="gh"){const r=await loadRemote();S.base=r.base;S.data=r.data;S.files=r.files}
  else{S.base=null;S.data=await (await fetch("../data/content.json?v="+Date.now(),{cache:"no-store"})).json();S.files=[]}}
 catch(e){busy(false);if(mode==="gh"&&(e.status===401||e.status===404)){localStorage.removeItem(S.auth==="api"?LS_SESSION:LS_TOKEN);login(e.message,S.auth==="token")}else{login("Не удалось загрузить: "+e.message)}return}
 S.saved=JSON.stringify(S.data);S.pending={};S.trash=new Set();
 const blobs=await idb("all")||{};for(const[p,b]of Object.entries(blobs))S.pending[p]={blob:b,url:URL.createObjectURL(b)};
 busy(false);
 let d=null;try{d=JSON.parse(localStorage.getItem(LS_DRAFT)||"null")}catch(e){}
 if(d&&d.data&&(JSON.stringify(d.data)!==S.saved||(d.trash||[]).length||Object.keys(S.pending).length)){
  const when=new Date(d.ts).toLocaleString("ru-RU",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"});
  if(await ask("Есть неопубликованные правки",`В этом браузере остались неопубликованные правки (последняя — ${when}).`+(S.base&&d.base&&d.base!==S.base.commit?"\n\nСайт с тех пор уже обновлялся — проверьте правки перед публикацией.":"")+"\n\nВосстановить их?","Восстановить")){S.data=d.data;S.trash=new Set(d.trash||[])}
  else discardLocal()}
 shell()}
function discardLocal(){S.data=JSON.parse(S.saved);Object.values(S.pending).forEach(p=>URL.revokeObjectURL(p.url));S.pending={};S.trash=new Set();idb("clear");try{localStorage.removeItem(LS_DRAFT)}catch(e){}}

/* ---------- каркас ---------- */
const VIEWS=[["products","Товары",()=>(S.data.products||[]).length],["home","Главная и фон"],["look","Лукбук",()=>(S.data.look||[]).length],["news","Новости",()=>(S.data.news||[]).length],
 ["about","О нас"],["videos","Видео"],["catalog","Категории и коллекции"],["services","Услуги"],["clients","Страницы «Клиентам»"],["docs","Документы"],["contacts","Контакты и соцсети"],["media","Медиатека",()=>library().length]];
function shell(){const side=h("aside",{class:"side",id:"side"},h("div",{class:"logo"}),
  h("nav",{},VIEWS.map(([k,l,n])=>h("button",{type:"button",class:S.view===k?"on":"",onclick:()=>{S.view=k;S.edit=null;side.classList.remove("open");shell();window.scrollTo(0,0)}},l,n?h("small",{},n()):null))),
  h("div",{class:"bottom"},h("a",{href:SITE_URL,target:"_blank",rel:"noopener"},"Открыть сайт ↗"),S.mode==="gh"?h("a",{href:`https://github.com/${REPO.owner}/${REPO.repo}/commits/${REPO.branch}`,target:"_blank",rel:"noopener"},"История изменений ↗"):null,
   h("button",{type:"button",onclick:async()=>{if(isDirty()&&!await ask("Выйти?","Неопубликованные правки останутся в этом браузере до следующего входа.","Выйти"))return;localStorage.removeItem(LS_TOKEN);localStorage.removeItem(LS_SESSION);S.token="";S.auth="";login()}},S.user?"Выйти ("+S.user+")":"Выйти")));
 const bar=h("div",{class:"bar"},h("button",{class:"b mob",type:"button","aria-label":"Меню",onclick:()=>side.classList.toggle("open")},"☰"),h("div",{class:"st",id:"st"}),
  h("button",{class:"b ghost",type:"button",id:"revBtn",onclick:async()=>{if(await ask("Отменить все изменения?","Вернётся то, что сейчас опубликовано на сайте. Новые загруженные фото тоже удалятся.","Отменить изменения",true)){discardLocal();shell();toast("Изменения отменены")}}},"Отменить изменения"),
  h("button",{class:"b",type:"button",onclick:preview},"Предпросмотр"),
  h("button",{class:"b red",type:"button",id:"pubBtn",onclick:publish},S.mode==="local"?"Скачать content.json":"Опубликовать"));
 $("#root").replaceChildren(h("div",{class:"shell"},side,h("div",{class:"main"},bar,h("main",{class:"page",id:"page"},view()))));drawStatus()}
function rerender(){const p=$("#page");if(p){p.replaceChildren(view())}}
function view(){return ({products:S.edit?vProduct:vProducts,home:vHome,look:vLook,news:vNews,about:vAbout,videos:vVideos,catalog:vCatalog,services:vServices,clients:vClients,docs:vDocs,contacts:vContacts,media:vMedia}[S.view]||vProducts)()}
window.addEventListener("beforeunload",e=>{if(S.data&&isDirty()){e.preventDefault();e.returnValue=""}});

/* ---------- товары ---------- */
const TR={а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"e",ж:"zh",з:"z",и:"i",й:"y",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"h",ц:"c",ч:"ch",ш:"sh",щ:"sch",ъ:"",ы:"y",ь:"",э:"e",ю:"yu",я:"ya",ң:"n",ө:"o",ү:"u"};
const slug=s=>String(s||"").toLowerCase().split("").map(c=>TR[c]??c).join("").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,48)||"tovar";
function uniqId(base,self){let id=base,i=2;while(S.data.products.some(p=>p.id===id&&p!==self))id=base+"-"+i++;return id}
function newProduct(){const ps=S.data.products;const p={id:"",name:"Новый товар",cat:(S.data.cats||[])[0]||"",col:"",price:0,img:[],tag:"New",n:Math.max(0,...ps.map(x=>+x.n||0))+1,sizes:["S","M","L","XL"],comp:"",desc:"",hidden:false};
 p.id=uniqId(slug("tovar"),p);ps.unshift(p);S.newIds.add(p);touch();S.edit=p.id;rerender();window.scrollTo(0,0)}
function vProducts(){const ps=S.data.products||(S.data.products=[]);const q=S.q.toLowerCase();
 const shown=ps.filter(p=>(!S.cat||p.cat===S.cat)&&(!q||(p.name+" "+p.cat+" "+(p.col||"")).toLowerCase().includes(q)));const filtered=shown.length!==ps.length;
 const search=h("input",{class:"inp",type:"search",placeholder:"Поиск по названию",value:S.q});search.addEventListener("input",()=>{S.q=search.value;const pos=search.selectionStart;rerender();const n=$("#page input[type=search]");n.focus();n.setSelectionRange(pos,pos)});
 const cs=h("select",{class:"inp",style:"flex:0 1 220px"},h("option",{value:""},"Все категории"),(S.data.cats||[]).map(c=>h("option",{value:c,selected:S.cat===c},c)));cs.addEventListener("change",()=>{S.cat=cs.value;rerender()});
 const mv=(p,d)=>{const i=ps.indexOf(p),j=i+d;if(j<0||j>=ps.length)return;[ps[i],ps[j]]=[ps[j],ps[i]];touch();rerender()};
 return h("div",{style:"display:grid;gap:18px"},pageH("Товары",`Порядок здесь = порядок «по умолчанию» в каталоге. Первые 4 видимых товара показываются на главной.`,h("button",{class:"b red",type:"button",onclick:newProduct},"＋ Новый товар")),
  h("div",{class:"tools"},search,cs),
  shown.length?h("div",{class:"plist"},shown.map(p=>{const i=ps.indexOf(p);return h("div",{class:"pi",onclick:e=>{if(e.target.closest("button"))return;S.edit=p.id;rerender();window.scrollTo(0,0)}},
   p.img&&p.img[0]?h("img",{class:"th",src:imgUrl(p.img[0]),alt:"",loading:"lazy"}):h("div",{class:"th"}),
   h("div",{},h("div",{class:"nm"},p.name||"Без названия"),h("div",{class:"mt"},h("b",{},fmt(p.price)),h("span",{},p.cat),p.col?h("span",{},"· "+p.col):null,p.tag?h("span",{class:"pill"},p.tag):null,p.hidden?h("span",{class:"pill off"},"скрыт"):null,!(p.img||[]).length?h("span",{class:"pill warn"},"нет фото"):null,i<4&&!filtered?h("span",{class:"pill"},"на главной"):null)),
   h("div",{class:"act"},filtered?null:[h("button",{class:"b ghost ic",type:"button",title:"Выше",disabled:i===0,onclick:()=>mv(p,-1)},"↑"),h("button",{class:"b ghost ic",type:"button",title:"Ниже",disabled:i===ps.length-1,onclick:()=>mv(p,1)},"↓")],
    h("button",{class:"b sm",type:"button",onclick:()=>{p.hidden=!p.hidden;touch();rerender()}},p.hidden?"Показать":"Скрыть"),
    h("button",{class:"b sm",type:"button",onclick:()=>{S.edit=p.id;rerender();window.scrollTo(0,0)}},"Изменить")))})):h("div",{class:"empty"},"Ничего не нашлось."))}
function vProduct(){const ps=S.data.products;const p=ps.find(x=>x.id===S.edit);if(!p){S.edit=null;return vProducts()}const isNew=S.newIds.has(p);
 const back=()=>{S.edit=null;rerender();window.scrollTo(0,0)};
 const idIn=h("input",{class:"inp",value:p.id});idIn.addEventListener("change",()=>{const v=uniqId(slug(idIn.value),p);p.id=v;idIn.value=v;S.edit=v;S.newIds.delete(p);touch()});
 const cats=S.data.cats||[],cols=S.data.cols||[];
 const catSel=sel(p,"cat","Категория",[...cats,["__new","＋ Новая категория…"]],{on:(v,e)=>{if(v!=="__new")return;const n=(prompt("Название новой категории")||"").trim();if(n){if(!cats.includes(n))cats.push(n);p.cat=n}else p.cat=cats[0]||"";touch();rerender()}});
 const colSel=sel(p,"col","Коллекция",[["","— без коллекции"],...cols,["__new","＋ Новая коллекция…"]],{on:(v)=>{if(v!=="__new")return;const n=(prompt("Название новой коллекции")||"").trim();if(n){if(!cols.includes(n))cols.push(n);p.col=n}else p.col="";touch();rerender()}});
 const title=h("h1",{},p.name||"Без названия");
 return h("div",{style:"display:grid;gap:18px"},
  h("div",{},h("button",{class:"b ghost",type:"button",onclick:back},"← Все товары")),
  pageH(title,null,
   h("button",{class:"b",type:"button",onclick:()=>{const c=clone(p);c.name=p.name+" (копия)";c.id=uniqId(p.id+"-copy",c);c.n=Math.max(0,...ps.map(x=>+x.n||0))+1;ps.splice(ps.indexOf(p)+1,0,c);touch();S.edit=c.id;rerender();toast("Создана копия")}},"Дублировать"),
   h("button",{class:"b danger",type:"button",onclick:async()=>{if(!await ask("Удалить товар?",`«${p.name}» исчезнет с сайта после публикации.`,"Удалить",true))return;const i=ps.indexOf(p);ps.splice(i,1);touch();back();toast("Товар удалён",{undo:()=>{ps.splice(i,0,p);touch();rerender()}})}},"Удалить")),
  card("Фото",imgs(p,"img",null,{cover:true,hint:"Первое фото — обложка в каталоге. Стрелками меняйте порядок. Можно перетащить файлы прямо сюда."})),
  card("Основное",h("div",{class:"grid2"},
   T(p,"name","Название",{on:v=>{title.textContent=v||"Без названия";if(isNew){p.id=uniqId(slug(v),p);idIn.value=p.id;S.edit=p.id}}}),
   T(p,"price","Цена, сом",{num:true}),catSel,colSel,
   fld("Метка на фото",null,inp(p,"tag",{ph:"New, Хит, Pre-order…",list:"tagList"}),h("datalist",{id:"tagList"},["New","Хит","Pre-order","Sale","Drop 01"].map(v=>h("option",{value:v})))),
   fld("Видимость",null,chk(p,"hidden","Скрыть с сайта (черновик)")))),
  card("Описание",A(p,"desc","Описание",{rows:4,hint:null}),A(p,"comp","Состав и уход",{rows:2,hint:"Если пусто — блок не показывается."})),
  card("Размеры",strs(p,"sizes",null,{ph:"S, M, L, XL",hint:"Через запятую. Пусто — товар без размеров (аксессуары).",presets:[["XS–XL",["XS","S","M","L","XL"]],["S–XL",["S","M","L","XL"]],["S–XXL",["S","M","L","XL","XXL"]],["One size",["One size"]],["Без размеров",[]]]})),
  card("Адрес страницы",fld(null,"Латиница и дефисы. Ссылка на товар: "+SITE_URL+"#p-"+p.id+" — меняйте, только если очень нужно: старые ссылки перестанут работать.",idIn)),
  h("div",{class:"row"},h("button",{class:"b pri",type:"button",onclick:back},"Готово — к списку товаров")))}

/* ---------- главная ---------- */
function bandFields(o,label){return card(label,img1(o,"img","Фото фона"),h("div",{class:"grid2"},T(o,"t","Заголовок"),T(o,"s","Подпись")))}
function vHome(){const d=S.data;d.hero=d.hero||{};d.home=d.home||{};const H=d.hero,M=d.home;["band1","band2","indiv","corp"].forEach(k=>M[k]=M[k]||{});
 const posNum=()=>{const m=String(H.pos||"").match(/(\d+)%\s*$/);return m?+m[1]:50};
 const pimg=h("img",{src:imgUrl(H.bg),alt:"",style:`object-position:center ${posNum()}%`});
 const prev=h("div",{class:"focus"},pimg,h("div",{class:"ov"},h("div",{},h("b",{},"shmitt"),h("br"),h("span",{},H.sub||""))));
 const rng=h("input",{type:"range",min:0,max:100,value:posNum()});rng.addEventListener("input",()=>{H.pos=`center ${rng.value}%`;pimg.style.objectPosition=H.pos;touch()});
 return h("div",{style:"display:grid;gap:18px"},pageH("Главная и фон","Первый экран сайта, полосы-фоны между блоками и тексты главной."),
  card("Первый экран (фон сайта)",prev,
   img1(H,"bg","Фоновое фото",{req:true,on:()=>{pimg.src=imgUrl(H.bg)},hint:"Лучше горизонтальное фото от 1600 px. Текст и логотип ложатся поверх, фото слегка затемняется."}),
   fld("Какую часть фото показывать (по высоте)","Двигайте ползунок: 0 — верх фото, 100 — низ.",rng),
   h("div",{class:"grid2"},T(H,"title","Строка под логотипом"),T(H,"sub","Слоган",{on:()=>{const s=prev.querySelector(".ov span");if(s)s.textContent=H.sub}}))),
  bandFields(M.band1,"Полоса-фон после каталога"),
  card("Лукбук на главной",T(M,"lookTitle","Заголовок блока",{hint:"Сами фото — в разделе «Лукбук»."})),
  card("Блок «Индивидуальный пошив»",T(M.indiv,"t","Заголовок"),A(M.indiv,"d","Текст",{hint:null}),imgs(M.indiv,"pics","Фото (2 шт.)",{max:2})),
  bandFields(M.band2,"Полоса-фон в середине"),
  card("Блок «Корпоративный пошив»",T(M.corp,"t","Заголовок"),A(M.corp,"d","Текст",{hint:null}),imgs(M.corp,"pics","Фото (2 шт.)",{max:2})),
  card("Карточки услуг на главной",list(M,"svc",{title:it=>it.t,add:"Добавить карточку",make:()=>({img:"",t:"новая услуга",d:""}),body:it=>h("div",{class:"one"},img1(it,"img",null),h("div",{style:"display:grid;gap:10px"},T(it,"t","Заголовок"),A(it,"d","Текст",{hint:null,rows:2})))})))}
function vLook(){return h("div",{style:"display:grid;gap:18px"},pageH("Лукбук","Слайдер с образами на главной. Порядок — как здесь."),
 card(null,list(S.data,"look",{title:it=>it.cap,add:"Добавить слайд",make:()=>({img:"",cap:""}),body:it=>h("div",{class:"one tall"},img1(it,"img",null,{tall:true}),T(it,"cap","Подпись"))})))}
function vNews(){return h("div",{style:"display:grid;gap:18px"},pageH("Новости","Блок «Новости» на главной. Если удалить все — блок скроется."),
 card(null,list(S.data,"news",{title:it=>it.t,add:"Добавить новость",make:()=>({d:new Date().toLocaleDateString("ru-RU"),t:"",p:"",img:""}),
  body:it=>h("div",{class:"one"},img1(it,"img",null),h("div",{style:"display:grid;gap:10px"},h("div",{class:"grid2"},T(it,"d","Дата"),T(it,"t","Заголовок")),A(it,"p","Текст",{hint:null,rows:2})))})))}
function vAbout(){const a=S.data.about=S.data.about||{};a.band1=a.band1||{};a.band2=a.band2||{};
 return h("div",{style:"display:grid;gap:18px"},pageH("О нас","Страница «О нас»: текст, факты, фото, команда, галерея."),
  card("Шапка",T(a,"title","Заголовок страницы"),A(a,"lead","Текст о бренде",{hint:null,rows:5})),
  card("Цифры",list(a,"facts",{title:it=>it.b+" — "+it.s,add:"Добавить цифру",make:()=>({b:"",s:""}),body:it=>h("div",{class:"grid2"},T(it,"b","Крупно"),T(it,"s","Подпись"))})),
  bandFields(a.band1,"Полоса-фон 1"),
  card("Лукбук «О нас»",list(a,"slider",{title:it=>it.cap,add:"Добавить слайд",make:()=>({img:"",cap:""}),body:it=>h("div",{class:"one tall"},img1(it,"img",null,{tall:true}),T(it,"cap","Подпись"))})),
  bandFields(a.band2,"Полоса-фон 2"),
  card("Команда",list(a,"team",{title:it=>it.name+(it.role?" · "+it.role:""),add:"Добавить человека",make:()=>({img:"",name:"",role:""}),body:it=>h("div",{class:"one tall"},img1(it,"img",null,{tall:true}),h("div",{style:"display:grid;gap:10px"},T(it,"name","Имя и фамилия"),T(it,"role","Роль")))})),
  card("Галерея фото",imgs(S.data,"gal",null,{hint:"Сетка фото внизу страницы. По клику открываются крупно."})))}
function vVideos(){return h("div",{style:"display:grid;gap:18px"},pageH("Видео","Блок видео на главной и «О нас»: первое — большое, ещё два — справа. Без ссылки показывается «Видео скоро»."),
 card(null,list(S.data,"videos",{max:3,title:it=>it.t,add:"Добавить видео",make:()=>({img:"",t:"",dur:"",url:""}),body:it=>h("div",{class:"one"},img1(it,"img",null,{hint:"Обложка"}),h("div",{style:"display:grid;gap:10px"},T(it,"t","Подпись"),h("div",{class:"grid2"},T(it,"dur","Длительность",{ph:"02:14"}),T(it,"url","Ссылка на видео",{ph:"https://youtube.com/…",type:"url"}))))})))}
function vCatalog(){const d=S.data;d.cats=d.cats||[];d.cols=d.cols||[];
 const block=(arr,field,label,none)=>selfDraw(draw=>{const count=v=>d.products.filter(p=>p[field]===v).length;
  const add=h("input",{class:"inp",placeholder:"Новая "+label+"…"});const doAdd=()=>{const v=add.value.trim();if(!v)return;if(arr.includes(v)){toast("Такая уже есть",{bad:1});return}arr.push(v);touch();draw()};
  add.addEventListener("keydown",e=>{if(e.key==="Enter")doAdd()});
  return h("div",{class:"tags"},arr.map((v,i)=>{const e=h("input",{class:"inp",value:v});
   e.addEventListener("change",()=>{const n=e.value.trim();if(!n||n===v){e.value=v;return}if(arr.includes(n)){toast("Такое название уже есть",{bad:1});e.value=v;return}arr[i]=n;d.products.forEach(p=>{if(p[field]===v)p[field]=n});touch();draw();toast(`Переименовано, товары перенесены`)});
   const mv=dd=>{const j=i+dd;if(j<0||j>=arr.length)return;[arr[i],arr[j]]=[arr[j],arr[i]];touch();draw()};
   return h("div",{class:"tg"},e,h("small",{},count(v)+" тов."),h("button",{class:"b ghost ic",type:"button",disabled:i===0,onclick:()=>mv(-1)},"↑"),h("button",{class:"b ghost ic",type:"button",disabled:i===arr.length-1,onclick:()=>mv(1)},"↓"),
    h("button",{class:"b ghost ic danger",type:"button",title:"Удалить",onclick:async()=>{const c=count(v);if(c){if(!await ask("Удалить «"+v+"»?",`В ней ${c} тов. ${none?"Они останутся без коллекции.":"Сначала перенесите их в другую категорию (в карточке товара) — иначе они пропадут из фильтра."}`,"Удалить",true))return;if(none)d.products.forEach(p=>{if(p[field]===v)p[field]=""})}arr.splice(i,1);touch();draw()}},"×"))}),
   h("div",{class:"row"},add,h("button",{class:"b",type:"button",onclick:doAdd},"＋ Добавить")))});
 return h("div",{style:"display:grid;gap:18px"},pageH("Категории и коллекции","Список слева в каталоге. Переименование сразу переносит все товары."),
  card("Категории",block(d.cats,"cat","категория",false)),card("Коллекции",block(d.cols,"col","коллекция",true)))}
function vServices(){return h("div",{style:"display:grid;gap:18px"},pageH("Услуги","Вкладки на странице «Услуги»."),
 card(null,list(S.data,"services",{title:it=>it.t,add:"Добавить услугу",make:()=>({t:"",d:"",img:[]}),body:it=>[T(it,"t","Название"),A(it,"d","Описание",{hint:null,rows:3}),imgs(it,"img","Фото (до 2 шт.)",{max:2})]})))}
function vClients(){const c=S.data.clients=S.data.clients||{};
 return h("div",{style:"display:grid;gap:18px"},pageH("Страницы «Клиентам»","Шоурум, доставка, контакты, возврат, гарантия, оплата: текст слева, фото справа."),
  Object.entries(c).map(([k,pg])=>card(pg.t,h("div",{class:"one tall"},img1(pg,"img",null,{tall:true,hint:"Фото справа"}),h("div",{style:"display:grid;gap:12px"},T(pg,"t","Название"),A(pg,"lead","Вступление",{hint:null,rows:3}))),
   h("div",{class:"lbl"},"Пункты"),list(pg,"rows",{title:it=>it.k,add:"Добавить пункт",make:()=>({k:"",v:""}),body:it=>h("div",{class:"grid2"},T(it,"k","Подпись (жирным)"),A(it,"v","Текст",{hint:"Enter — новая строка.",rows:2}))}))))}
function vDocs(){const p=S.data.pages=S.data.pages||{};
 return h("div",{style:"display:grid;gap:18px"},pageH("Документы","Политика конфиденциальности и договор оферты."),
  Object.values(p).map(pg=>card(pg.t,T(pg,"t","Заголовок"),A(pg,"text","Текст",{rows:8}))))}
function vContacts(){const s=S.data.site=S.data.site||{};
 return h("div",{style:"display:grid;gap:18px"},pageH("Контакты и соцсети","Показываются в шапке, меню, футере и блоке «Контакты»."),
  card("Контакты",h("div",{class:"grid2"},T(s,"phone","Телефон"),T(s,"email","Почта"),T(s,"address","Адрес"),T(s,"domain","Сайт")),T(s,"contactsNote","Подпись в блоке «Контакты»")),
  card("Соцсети",h("div",{class:"hint"},"Полная ссылка. Пустое поле — иконка скрывается."),h("div",{class:"grid2"},T(s,"instagram","Instagram",{type:"url",ph:"https://instagram.com/…"}),T(s,"telegram","Telegram",{type:"url",ph:"https://t.me/…"}),T(s,"tiktok","TikTok",{type:"url"}),T(s,"youtube","YouTube",{type:"url"}))),
  card("Футер",A(s,"footer","Текст под логотипом",{hint:null,rows:2})))}
function vMedia(){return selfDraw(draw=>{const use=usage();const all=library();
 const up=h("button",{class:"b red",type:"button",onclick:async()=>{const p=await upload(await pickFiles());if(p.length){draw();toast(`Загружено: ${p.length}. Опубликуйте, чтобы фото попали на сайт.`)}}},"＋ Загрузить фото");
 const open=k=>{const own=k.startsWith(UPL);const close=modal({title:S.pending[k]?"Новое фото":"Фото",body:h("div",{style:"display:grid;gap:12px"},h("img",{src:imgUrl(k),alt:"",style:"max-height:60vh;margin:auto;border-radius:10px"}),h("div",{class:"hint"},(use[k]?`Используется на сайте: ${use[k]} раз(а).`:"Нигде не используется.")+" Файл: "+(k.includes("/")?k:"assets/img/"+k+".jpg"))),
  foot:[own&&!use[k]?h("button",{class:"b danger",type:"button",onclick:()=>{if(S.pending[k]){URL.revokeObjectURL(S.pending[k].url);delete S.pending[k];idb("del",k)}else S.trash.add(k);touch();close();draw();toast("Фото удалено")}},"Удалить фото"):h("span",{class:"hint"},own?"Чтобы удалить, сначала уберите фото со всех страниц.":"Фото из первой версии сайта не удаляются."),h("button",{class:"b pri",type:"button",onclick:()=>close()},"Закрыть")]})};
 return h("div",{style:"display:grid;gap:18px"},pageH("Медиатека",`Все фото сайта (${all.length}). Новые фото сжимаются до 1600 px автоматически. Красная метка — фото нигде не используется.`,up),
  dropZone(h("div",{class:"lib"},all.map(k=>h("div",{class:"ph",tabindex:0,onclick:()=>open(k)},h("img",{src:imgUrl(k),alt:"",loading:"lazy"}),S.pending[k]?h("span",{class:"use zero"},"новое"):h("span",{class:"use"+(use[k]?"":" zero")},use[k]?"×"+use[k]:"не используется")))),p=>{if(p.length){draw();toast(`Загружено: ${p.length}`)}}))})}

/* ---------- проверка, предпросмотр, публикация ---------- */
function check(){const out=[],ids=new Set();(S.data.products||[]).forEach(p=>{const n=p.name||"(без названия)";
 if(!p.name)out.push("• Товар без названия");if(!p.id)out.push(`• «${n}»: пустой адрес страницы`);else if(ids.has(p.id))out.push(`• «${n}»: адрес #p-${p.id} уже занят другим товаром`);ids.add(p.id);
 if(!(+p.price>0))out.push(`• «${n}»: не указана цена`);if(!p.hidden&&!(p.img||[]).length)out.push(`• «${n}»: нет фото — на сайте не покажется`)});
 if(!(S.data.hero||{}).bg)out.push("• Не выбран фон первого экрана");return out}
function preview(){saveDraft();window.SHMITT_DRAFT=S.data;window.SHMITT_BLOBS=Object.fromEntries(Object.entries(S.pending).map(([k,v])=>[k,v.url]));
 const hash=S.view==="products"&&S.edit?"#p-"+S.edit:{products:"#shop",about:"#about",services:"#services",clients:"#showroom",docs:"#privacy",catalog:"#shop"}[S.view]||"#home";
 const w=window.open("../?preview"+hash,"shmitt-preview");if(!w)toast("Браузер заблокировал окно предпросмотра — разрешите всплывающие окна",{bad:1})}
function download(name,blob){const a=h("a",{href:URL.createObjectURL(blob),download:name});document.body.append(a);a.click();a.remove()}
async function publish(){const probs=check();
 if(probs.length&&!await ask("Проверьте перед публикацией",probs.join("\n"),"Всё равно опубликовать"))return;
 const json=JSON.stringify(S.data,null,1)+"\n";
 if(S.mode==="local"){download("content.json",new Blob([json],{type:"application/json"}));Object.entries(S.pending).forEach(([p,v])=>download(p.split("/").pop(),v.blob));toast("Скачано. Положите content.json в data/, фото — в assets/img/u/");return}
 busy("Публикуем…");
 try{const ref=await gh(`/git/ref/heads/${REPO.branch}`);const head=ref.object.sha;const hc=await gh(`/git/commits/${head}`);
  if(head!==S.base.commit){const t=await gh(`/git/trees/${hc.tree.sha}?recursive=1`);const f=t.tree.find(x=>x.path===FILE);
   if(f&&f.sha!==S.base.fileSha){busy(false);if(!await ask("Сайт уже изменили","Пока вы редактировали, кто-то опубликовал другие правки (или вы — в другой вкладке). Если продолжить, ваша версия заменит их.","Заменить моей версией",true))return;busy("Публикуем…")}}
  const tree=[],up=Object.keys(S.pending);let i=0;
  for(const p of up){busy(`Загружаем фото ${++i} из ${up.length}…`);const b=await gh("/git/blobs",{method:"POST",body:JSON.stringify({content:await blob64(S.pending[p].blob),encoding:"base64"})});tree.push({path:p,mode:"100644",type:"blob",sha:b.sha})}
  for(const p of S.trash)if(S.files.includes(p))tree.push({path:p,mode:"100644",type:"blob",sha:null});
  busy("Сохраняем…");
  const jb=await gh("/git/blobs",{method:"POST",body:JSON.stringify({content:json,encoding:"utf-8"})});tree.push({path:FILE,mode:"100644",type:"blob",sha:jb.sha});
  const nt=await gh("/git/trees",{method:"POST",body:JSON.stringify({base_tree:hc.tree.sha,tree})});
  const msg="Админка: обновлён контент сайта"+(up.length?`, новых фото: ${up.length}`:"")+(S.trash.size?`, удалено фото: ${S.trash.size}`:"");
  const nc=await gh("/git/commits",{method:"POST",body:JSON.stringify({message:msg,tree:nt.sha,parents:[head]})});
  await gh(`/git/refs/heads/${REPO.branch}`,{method:"PATCH",body:JSON.stringify({sha:nc.sha})});
  S.base={commit:nc.sha,tree:nt.sha,fileSha:jb.sha};S.files=[...S.files.filter(f=>!S.trash.has(f)),...up];
  for(const p of up)S.local[p]=S.pending[p].url;S.pending={};S.trash=new Set();S.saved=JSON.stringify(S.data);
  await idb("clear");try{localStorage.removeItem(LS_DRAFT)}catch(e){}
  busy(false);shell();
  modal({title:"Опубликовано",small:true,body:h("div",{class:"done-box"},h("p",{style:"margin:0"},"Изменения сохранены. Сайт обновится через 1–2 минуты."),h("p",{class:"hint",style:"margin:0"},"Если на телефоне видна старая версия — закройте вкладку и откройте сайт заново."),h("a",{href:SITE_URL,target:"_blank",rel:"noopener"},"Открыть сайт ↗"))})}
 catch(e){busy(false);toast("Не опубликовано: "+e.message,{bad:1})}}

/* ---------- старт ---------- */
(function(){let s=null;try{s=JSON.parse(localStorage.getItem(LS_SESSION)||"null")}catch(e){}
 if(API&&s&&s.token&&s.exp>Date.now()){S.auth="api";S.token=s.token;S.user=s.user;start("gh");return}
 const t=localStorage.getItem(LS_TOKEN);if(t){S.auth="token";S.token=t;start("gh")}else login()})();
