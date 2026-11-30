// Пути к фото. Ключ используется в данных товаров (img:[...]) и в разметке.
const IMG={
 "ant": "assets/img/ant.jpg",
 "hood1": "assets/img/hood1.jpg",
 "hood3": "assets/img/hood3.jpg",
 "hood4": "assets/img/hood4.jpg",
 "hood5": "assets/img/hood5.jpg",
 "mtn": "assets/img/mtn.jpg",
 "mtn2": "assets/img/mtn2.jpg",
 "shirt": "assets/img/shirt.jpg",
 "tee1": "assets/img/tee1.jpg",
 "tee2": "assets/img/tee2.jpg",
 "tee3": "assets/img/tee3.jpg",
 "bag": "assets/img/bag.jpg",
 "patches": "assets/img/patches.jpg",
 "tags": "assets/img/tags.jpg",
 "key": "assets/img/key.jpg",
 "redtag": "assets/img/redtag.jpg",
 "p_pants": "assets/img/p_pants.jpg",
 "p_shorts": "assets/img/p_shorts.jpg",
 "p_vest": "assets/img/p_vest.jpg",
 "p_rig": "assets/img/p_rig.jpg",
 "p_snow": "assets/img/p_snow.jpg",
 "p_cap2": "assets/img/p_cap2.jpg",
 "p_beanie": "assets/img/p_beanie.jpg",
 "p_bp1": "assets/img/p_bp1.jpg",
 "p_bp2": "assets/img/p_bp2.jpg",
 "p_tote": "assets/img/p_tote.jpg",
 "p_cam": "assets/img/p_cam.jpg",
 "p_wake": "assets/img/p_wake.jpg",
 "r_erk_white": "assets/img/r_erk_white.jpg",
 "r_tee_white": "assets/img/r_tee_white.jpg",
 "r_zip_mtn": "assets/img/r_zip_mtn.jpg",
 "r_erk_black": "assets/img/r_erk_black.jpg",
 "r_tee_black": "assets/img/r_tee_black.jpg",
 "r_sweat": "assets/img/r_sweat.jpg",
 "r_zip_studio": "assets/img/r_zip_studio.jpg",
 "r_crew": "assets/img/r_crew.jpg"
};
// SHMITT GRID SET — фото от бренда (Кума, Telegram, 23.11): ключ g<номер> = assets/img/g<номер>.jpg
// тёмно-синий 120–136 · чёрный 137–146 · серый меланж 147–167
for(let n=120;n<=167;n++)if(![132,141,166].includes(n))IMG["g"+n]="assets/img/g"+n+".jpg";
const GRID_HD="Плотное зип-худи с клетчатым подкладом. Плотный футер с начёсом · 450 GSM. Можно заказать комплектом со штанами или отдельно.";
const GRID_PT="Широкие комфортные джоггеры с затяжками. Плотный футер с начёсом · 450 GSM. Можно заказать комплектом с зип-худи или отдельно.";
const P=[
 {id:"grid-zip-navy",name:"Зип-худи GRID SET тёмно-синее",cat:"Толстовки",col:"Grid Set",price:4190,img:["g126","g124","g133","g130","g128"],tag:"New",n:31,sizes:["S","M","L","XL"],comp:"Плотный футер с начёсом, 450 GSM.",desc:GRID_HD},
 {id:"grid-zip-grey",name:"Зип-худи GRID SET серое",cat:"Толстовки",col:"Grid Set",price:4190,img:["g167","g162","g164","g147","g158"],tag:"New",n:32,sizes:["S","M","L","XL"],comp:"Плотный футер с начёсом, 450 GSM.",desc:GRID_HD},
 {id:"grid-zip-black",name:"Зип-худи GRID SET чёрное",cat:"Толстовки",col:"Grid Set",price:4190,img:["g146","g137","g139","g144"],tag:"New",n:33,sizes:["S","M","L","XL"],comp:"Плотный футер с начёсом, 450 GSM.",desc:GRID_HD},
 {id:"grid-pants-grey",name:"Штаны GRID SET серые",cat:"Штаны",col:"Grid Set",price:2990,img:["g150","g148","g157","g159","g163"],tag:"New",n:34,sizes:["S","M","L","XL"],comp:"Плотный футер с начёсом, 450 GSM.",desc:GRID_PT},
 {id:"grid-pants-navy",name:"Штаны GRID SET тёмно-синие",cat:"Штаны",col:"Grid Set",price:2990,img:["g123","g125","g122","g121"],tag:"New",n:35,sizes:["S","M","L","XL"],comp:"Плотный футер с начёсом, 450 GSM.",desc:GRID_PT},
 {id:"grid-pants-black",name:"Штаны GRID SET чёрные",cat:"Штаны",col:"Grid Set",price:2990,img:["g145","g138","g140","g143","g127"],tag:"New",n:36,sizes:["S","M","L","XL"],comp:"Плотный футер с начёсом, 450 GSM.",desc:GRID_PT},
 {id:"arzyshmit-zip",name:"Black Zip Hoodie ARZYSHMIT",cat:"Толстовки",col:"Drop 01",price:3990,img:["r_zip_studio","r_zip_mtn"],tag:"Хит",n:9,desc:"Чёрное зип-худи свободного кроя с вышивкой ARZYSHMIT. Двойной капюшон, металлическая молния. Бесплатная доставка."},
 {id:"erkindik-white",name:"Футболка ERKINDIK белая",cat:"Футболки",col:"Drop 01",price:2490,img:["r_erk_white","r_erk_black"],tag:"New",n:10,desc:"ERKINDIK T-SHIRT. 100% хлопок, размеры S–XXL. Принт с монументом Эркиндик на груди и спине."},
 {id:"erkindik-black",name:"Футболка ERKINDIK чёрная",cat:"Футболки",col:"Drop 01",price:2490,img:["r_erk_black","r_erk_white"],tag:"New",n:8,desc:"ERKINDIK T-SHIRT. 100% хлопок, размеры S–XXL. Большой принт ERKINDIK с монументом на спине."},
 {id:"white-tee",name:"White T-Shirt Shmitt",cat:"Футболки",col:"Essentials",price:1990,img:["r_tee_white","r_tee_black"],n:3,desc:"Базовая белая футболка из 100% хлопка с фирменным лейблом на рукаве."},
 {id:"night-shirt",name:"Куртка-рубашка Night Shift",cat:"Куртки",col:"Essentials",price:6400,img:["shirt","tee2"],n:5,desc:"Свободная куртка-рубашка из плотного хлопка с ант-лейблом на кармане."},
 {id:"shmitty-pants",name:"Спортивные штаны SHMITTY",cat:"Штаны",col:"Essentials",price:2990,img:["r_sweat","r_crew"],tag:"New",n:7,desc:"Широкие спортивные штаны из футера на резинке. Серый меланж."},
 {id:"oversize-black",name:"Oversize T-Shirt Shmitt чёрная",cat:"Футболки",col:"Essentials",price:1990,img:["r_tee_black","r_tee_white"],n:6,desc:"Оверсайз футболка из плотного хлопка. Базовый чёрный цвет на каждый день."},
 {id:"arzyshmit-pants",name:"Штаны ARZYSHMIT",cat:"Штаны",col:"Drop 01",price:2990,img:["r_crew","r_sweat"],n:5,desc:"Широкие штаны от ARZYSHMIT. Серые и чёрные."},
 {id:"mountain-shorts",name:"Шорты Ala-Archa",cat:"Шорты",col:"Mountain",price:2900,img:["p_shorts","mtn"],n:2,desc:"Лёгкие шорты из нейлона для гор и города. Карман на молнии."},
 {id:"chest-rig",name:"Разгрузка Ant Carrier",cat:"Разгрузки",col:"Mountain",price:3900,img:["p_rig","p_bp2"],n:6,desc:"Нагрудная разгрузка с отсеками для телефона, ключей и документов."},
 {id:"puffer-vest",name:"Жилет Summit",cat:"Жилеты",col:"Mountain",price:7800,img:["p_vest","mtn2"],n:4,desc:"Утеплённый жилет с воротником-стойкой. Пакуется в собственный карман."},
 {id:"snow-jacket",name:"Куртка Snow Conquer",cat:"Сноубординг",col:"Mountain",price:24500,img:["p_snow","mtn2"],tag:"Pre-order",n:11,desc:"Мембранная сноубордическая куртка 20K/20K с проклеенными швами и снежной юбкой."},
 {id:"wake-tee",name:"Гидромайка Wake Ant",cat:"Вейкбординг",col:"Essentials",price:3200,img:["p_wake","tee2"],n:1,desc:"Быстросохнущая майка с UPF 50+ для вейка и воды."},
 {id:"cap",name:"Кепка Aim High",cat:"Головные уборы",col:"Drop 01",price:1500,img:["p_cap2","patches"],n:12,desc:"Шестипанельная кепка с вышивкой aim high и муравьём сбоку."},
 {id:"beanie",name:"Шапка Colony",cat:"Головные уборы",col:"Mountain",price:1300,img:["p_beanie","tags"],n:13,desc:"Вязаная шапка с тканым лейблом shmitt."},
 {id:"backpack",name:"Рюкзак Worker 25L",cat:"Рюкзаки",col:"Essentials",price:6900,img:["p_bp1","p_bp2"],n:14,desc:"Городской рюкзак 25 литров с отделением под ноутбук 16\"."},
 {id:"shopper",name:"Сумка Shopper Ant",cat:"Сумки",col:"Essentials",price:1200,img:["p_tote","redtag"],n:15,desc:"Плотный шоппер из хлопка с принтом муравья."},
 {id:"cam-strap",name:"Ремень для камеры Shmitt",cat:"Фото/Видео",col:"Essentials",price:1800,img:["p_cam","tags"],n:16,desc:"Плечевой ремень для камеры с быстросъёмными креплениями."},
 {id:"sport-tee",name:"Футболка Sport Dry",cat:"Спорт",col:"Mountain",price:2400,img:["mtn","p_shorts"],n:17,desc:"Спортивная футболка из дышащей ткани с плоскими швами."},
 {id:"zip-bag",name:"Zip-пакет Shmitt",cat:"Аксессуары",col:"Drop 01",price:500,img:["bag","tags"],n:18,desc:"Фирменный зип-пакет с муравьём. Многоразовый, подходит для хранения вещей."},
 {id:"ant-keychain",name:"Брелок Shmitt Lab",cat:"Аксессуары",col:"Drop 01",price:650,img:["key","patches"],tag:"Drop 01",n:19,desc:"Брелок из мягкого PVC в виде красного муравья."},
 {id:"sticker-pack",name:"Набор нашивок и стикеров",cat:"Аксессуары",col:"Drop 01",price:800,img:["patches","redtag"],n:20,desc:"Нашивка с муравьём и набор стикеров: aim high, built by everyone, горы."}
];
const CATS=["Штаны","Футболки","Сумки","Головные уборы","Аксессуары","Рюкзаки","Вейкбординг","Сноубординг","Куртки","Шорты","Разгрузки","Толстовки","Жилеты","Фото/Видео","Спорт"];
const COLS=["Grid Set","Drop 01","Mountain","Essentials"];
const PMIN=500,PMAX=25000;
const NEWS=[
 {d:"02.11.2026",t:"Футболки ERKINDIK уже в каталоге",p:"100% хлопок, размеры S–XXL. Белая и чёрная.",img:"r_erk_black"},
 {d:"20.10.2026",t:"Новые бирки и упаковка",p:"Красные навесные бирки, тканые лейблы с горами и зип-пакеты.",img:"redtag"},
 {d:"05.10.2026",t:"Съёмка в горах Ала-Арчи",p:"Снимали кампейн на высоте 3000 метров. Скоро покажем.",img:"mtn"}
];
const PAGES={
 aboutOld:{t:"о нас",body:`<div class="split"><div class="txt"><h2>маленький муравей поднимает в 50 раз больше своего веса</h2><h3>Shmitt — бренд одежды из Бишкека. Мы делаем базовые вещи, в которых удобно работать, учиться, гулять и подниматься выше.</h3><p style="color:var(--muted);margin:0">Муравей для нас — символ команды и упорства. Каждый в колонии важен, поэтому наш девиз: built by everyone. Explore, create, build, conquer.</p></div><div class="pics"><img src="${IMG.mtn}" alt="Горы"><img src="${IMG.ant}" alt="Муравьи"></div></div><div class="facts"><div><b>2026</b><span>год основания бренда</span></div><div><b>100%</b><span>хлопок в футболках и худи</span></div><div><b>KG</b><span>отшито в Кыргызстане</span></div></div>`},
 services:{t:"услуги",body:`<div class="tabs"><button class="chip on" data-tab="0">Индивидуальный пошив</button><button class="chip" data-tab="1">Корпоративный пошив</button><button class="chip" data-tab="2">Продакшн</button></div><div id="tabBody"></div>`},
 showroom:{t:"шоурум",body:`<div class="prose"><p>В шоуруме можно примерить всю коллекцию, выбрать размер и забрать заказ.</p><h3>Адрес</h3><p>Бишкек, адрес шоурума уточняется.</p><h3>Часы работы</h3><p>Пн–Пт 11:00–20:00, Сб–Вс 12:00–19:00.</p></div>`},
 delivery:{t:"доставка",body:`<div class="prose"><h3>По Бишкеку</h3><p>Курьером за 1–2 дня. Бесплатно при заказе от 5 000 сом.</p><h3>По Кыргызстану</h3><p>Почтой или транспортной компанией за 2–5 дней.</p><h3>Самовывоз</h3><p>Из шоурума в день заказа после подтверждения.</p></div>`},
 refund:{t:"возврат",body:`<div class="prose"><p>Вернуть или обменять вещь можно в течение <strong>14 дней</strong> после покупки, если сохранены бирки и товарный вид.</p><h3>Как вернуть</h3><p>Напишите нам в Instagram или Telegram с номером заказа, и мы согласуем удобный способ.</p></div>`},
 warranty:{t:"гарантия",body:`<div class="prose"><p>Мы отвечаем за качество швов, фурнитуры и принтов. Если вещь повредилась по нашей вине в течение 30 дней, заменим или отремонтируем её бесплатно.</p></div>`},
 payment:{t:"оплата",body:`<div class="prose"><h3>Банковской картой</h3><p>Visa, Mastercard, Элкарт при оформлении заказа на сайте.</p><h3>Переводом</h3><p>MBank, О!Деньги, Optima после подтверждения заказа менеджером.</p><h3>Наличными</h3><p>Курьеру или в шоуруме.</p></div>`},
 privacy:{t:"политика конфиденциальности",body:`<div class="prose"><p>Мы используем имя, телефон и адрес только для обработки и доставки заказа и не передаём их третьим лицам. Текст политики будет заменён на юридически выверенную версию.</p></div>`},
 offer:{t:"договор оферты",body:`<div class="prose"><p>Публичная оферта о продаже товаров дистанционным способом. Полный текст договора будет размещён здесь.</p></div>`}
};
const SVC=[
 {t:"индивидуальный пошив",d:"Процесс создания вещей, сумок и аксессуаров, полностью соответствующий вашим требованиям и желаниям: от эскиза до готового изделия.",img:["tags","redtag"]},
 {t:"корпоративный пошив",d:"Мерч и форма для команд: худи, футболки, нашивки и упаковка с вашим логотипом. Поможем вашей команде выглядеть как одно целое.",img:["hood3","patches"]},
 {t:"продакшн",d:"Команда и собственное оборудование. Обеспечиваем полный цикл производства фото- и видеоконтента для брендов.",img:["mtn2","hood1"]}
];
const CL={showroom:["Шоурум","r_tee_black"],delivery:["Доставка","bag"],contacts:["Контакты","r_zip_studio"],refund:["Возврат","r_tee_white"],warranty:["Гарантия","tags"],payment:["Оплата","redtag"]};
const PH='+996 (000) 00-00-00';
const CLB={
 showroom:`<p class="lead">Наш шоурум — база для работы, общения и творческих проектов. Здесь мы придумываем и создаём наши вещи, устраиваем показы, джемы и фотовыставки. Всегда рады активным и идейным людям, готовы обсуждать совместные идеи и предложения.</p>
 <dl><dt>Адрес:</dt><dd>г. Бишкек, адрес шоурума уточняется. Вход со двора.</dd>
 <dt>Время работы:</dt><dd>Пн/Пт — с 12:00 до 20:00<br>Сб/Вс — свободный график, позвоните перед посещением.</dd>
 <dt>Телефон для связи:</dt><dd><u>${PH}</u></dd></dl>`,
 delivery:`<p class="lead">Отправляем заказы по Бишкеку, Кыргызстану и в страны СНГ. Каждую вещь упаковываем в фирменный зип-пакет с муравьём.</p>
 <dl><dt>По Бишкеку:</dt><dd>Курьером за 1–2 дня — 200 сом.<br>Бесплатно при заказе от 5 000 сом.</dd>
 <dt>По Кыргызстану:</dt><dd>Почтой или транспортной компанией за 2–5 дней. Стоимость по тарифам перевозчика.</dd>
 <dt>Самовывоз:</dt><dd>Из шоурума в день заказа после подтверждения менеджером.</dd>
 <dt>СНГ:</dt><dd>По договорённости, напишите нам перед заказом.</dd></dl>`,
 contacts:`<p class="lead">Пишите и звоните по любым вопросам: заказы, размеры, сотрудничество, корпоративный пошив.</p>
 <dl><dt>Адрес:</dt><dd>г. Бишкек, Кыргызстан</dd>
 <dt>Телефон:</dt><dd><u>${PH}</u></dd>
 <dt>Почта:</dt><dd><u>hello@shmitt.kg</u></dd>
 <dt>Соцсети:</dt><dd>Instagram, Telegram, TikTok — @shmitt.kg</dd>
 <dt>Время работы:</dt><dd>Ежедневно с 11:00 до 20:00</dd></dl>`,
 refund:`<p class="lead">Если вещь не подошла, её можно вернуть или обменять в течение 14 дней после получения.</p>
 <dl><dt>Условия:</dt><dd>Вещь не была в носке, сохранены бирки, товарный вид и фирменная упаковка.</dd>
 <dt>Как вернуть:</dt><dd>Напишите нам номер заказа и причину возврата. Мы согласуем удобный способ: через шоурум или курьером.</dd>
 <dt>Возврат денег:</dt><dd>В течение 3–10 рабочих дней тем же способом, которым была оплата.</dd></dl>`,
 warranty:`<p class="lead">Мы отвечаем за качество каждой вещи: швы, фурнитуру, вышивку и принты.</p>
 <dl><dt>Срок гарантии:</dt><dd>30 дней с момента покупки.</dd>
 <dt>Что входит:</dt><dd>Производственный брак: расхождение швов, неисправная молния, отслоение принта при правильном уходе.</dd>
 <dt>Что делаем:</dt><dd>Бесплатно ремонтируем, меняем на такую же вещь или возвращаем деньги.</dd></dl>`,
 payment:`<p class="lead">Выберите удобный способ оплаты при оформлении заказа в корзине.</p>
 <dl><dt>Банковской картой:</dt><dd>Visa, Mastercard, Элкарт — онлайн на сайте.</dd>
 <dt>Переводом:</dt><dd>MBank, О!Деньги, Optima Bank — после подтверждения заказа менеджером.</dd>
 <dt>Наличными:</dt><dd>Курьеру при получении или в шоуруме.</dd></dl>`};
function mapBlock(){return `<div class="map"><svg viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <rect width="800" height="300" fill="var(--soft)"/>
 <g stroke="var(--line)" stroke-width="14" fill="none" stroke-linecap="round"><path d="M-10 70 L820 40"/><path d="M-10 190 L820 230"/><path d="M140 -10 L190 320"/><path d="M430 -10 L400 320"/><path d="M640 -10 L700 320"/></g>
 <g stroke="var(--line)" stroke-width="5" fill="none"><path d="M-10 130 L820 135"/><path d="M60 -10 L80 320"/><path d="M290 -10 L300 320"/><path d="M540 -10 L530 320"/><path d="M-10 260 Q300 240 820 280"/><path d="M200 100 Q330 160 380 260"/></g>
 <g fill="var(--muted)" font-family="Montserrat,Arial,sans-serif" font-size="13"><text x="20" y="62">пр. Чуй</text><text x="460" y="225">ул. Киевская</text><text x="150" y="290" transform="rotate(-80 150 290)">ул. Советская</text><text x="560" y="125">ул. Токтогула</text></g>
 <g transform="translate(400 150)"><circle r="34" fill="var(--accent)" opacity=".15"><animate attributeName="r" values="18;40;18" dur="2.4s" repeatCount="indefinite"/></circle><path d="M0 0 C-14 -16 -16 -24 -16 -30 A16 16 0 0 1 16 -30 C16 -24 14 -16 0 0Z" fill="var(--accent)"/><circle cy="-30" r="6" fill="#fff"/></g>
 <g transform="translate(424 112)"><rect width="88" height="28" fill="var(--fg)"/><text x="44" y="19" text-anchor="middle" fill="var(--bg)" font-family="Unbounded,Arial,sans-serif" font-size="12" font-weight="700">shmitt</text></g>
 </svg><a class="map-link" href="https://2gis.kg/bishkek" target="_blank" rel="noopener">Открыть в 2ГИС</a></div>`}
function client(r){return `<section class="cl">
 <aside class="cl-side"><div class="crumbs"><a href="#home">Главная</a> /<br>Клиентам</div>
  <nav class="cl-nav" aria-label="Клиентам">${Object.entries(CL).map(([k,v])=>`<a href="#${k}" class="${k===r?"on":""}">${v[0]}</a>`).join("")}</nav></aside>
 <div class="cl-txt"><h1>${CL[r][0]}</h1><div class="cl-body">${CLB[r]}</div>${["showroom","contacts"].includes(r)?mapBlock():""}</div>
 <figure class="cl-ph"><img src="${IMG[CL[r][1]]}" alt=""><figcaption><span class="ant-w"></span>shmitt · ${CL[r][0]}</figcaption></figure></section>`}
const fmt=n=>n.toLocaleString("ru-RU").replace(/,/g," ")+" сом";
const $=s=>document.querySelector(s);
const app=$("#app");
let cart=[];try{cart=JSON.parse(localStorage.getItem("shmitt-cart")||"[]")}catch(e){}
const save=()=>{try{localStorage.setItem("shmitt-cart",JSON.stringify(cart))}catch(e){}};

function card(p){return `<a class="card" href="#p-${p.id}"><div class="ph"><img src="${IMG[p.img[0]]}" alt="${p.name}" loading="lazy">${p.tag?`<span class="badge">${p.tag}</span>`:""}<button class="add" data-add="${p.id}" type="button">В корзину</button></div><div class="nm">${p.name}</div><div class="pr">${fmt(p.price)}</div></a>`}
function head(t,crumb){return `<section class="ph-head"><div class="wrap"><div class="crumbs"><a href="#home">Главная</a> / ${crumb||t}</div><h1>${t}</h1></div></section>`}


function band(img,title,sub){return `<section class="plx band"><div class="plx-bg" style="background-image:url(${IMG[img]})"></div><div class="in"><span class="ant-w"></span><h2>${title}</h2><p>${sub}</p></div></section>`}
function slider(id,items,wide){return `<div class="slider${wide?" wide":""}" data-slider="${id}"><div class="track">${items.map(s=>`<figure class="slide" style="margin:0"><img src="${IMG[s[0]]}" alt="${s[1]}" loading="lazy"><figcaption>${s[1]}</figcaption></figure>`).join("")}</div><div class="sl-ctrl"><button class="arr" type="button" data-sl="${id}" data-dir="-1" aria-label="Назад">←</button><button class="arr" type="button" data-sl="${id}" data-dir="1" aria-label="Вперёд">→</button><div class="dots">${items.map((_,i)=>`<i class="${i?"":"on"}"></i>`).join("")}</div></div></div>`}
function videos(){return `<div class="vids"><button class="vid lg" type="button" data-vid><img src="${IMG.mtn}" alt=""><span class="soon">Видео скоро</span><span class="play"></span><span class="cap"><span>Кампейн Drop 01 · Ала-Арча</span><span>02:14</span></span></button><div class="col"><button class="vid" type="button" data-vid><img src="${IMG.hood3}" alt=""><span class="soon">Видео скоро</span><span class="play"></span><span class="cap"><span>Бэкстейдж съёмки</span><span>00:58</span></span></button><button class="vid" type="button" data-vid><img src="${IMG.tags}" alt=""><span class="soon">Видео скоро</span><span class="play"></span><span class="cap"><span>Как мы шьём</span><span>01:30</span></span></button></div></div>`}
const LOOK=[["g124","Grid Set · тёмно-синий"],["g162","Grid Set · серый меланж"],["g137","Grid Set · чёрный"],["g150","Штаны Grid Set · серые"],["g133","Grid Set · комплект"],["r_zip_studio","Black Zip Hoodie ARZYSHMIT"],["r_erk_white","ERKINDIK · белая"],["r_erk_black","ERKINDIK · чёрная"],["r_tee_white","White T-Shirt"],["r_sweat","Штаны SHMITTY"],["r_tee_black","Oversize T-Shirt"],["r_zip_mtn","ARZYSHMIT · горы"]];
const GAL=["g124","g162","g146","g123","g160","g139","g136","g157","g144","g155","r_erk_white","r_zip_mtn","r_crew","r_erk_black","r_tee_white","r_zip_studio","r_tee_black","r_sweat","bag","redtag","patches","tags","hood5","mtn","tee1","ant","key","mtn2","hood1","shirt"];
function about(){return head("о бренде и команде shmitt","О нас")+`
<section class="sec"><div class="wrap about-lead"><h2>shmitt</h2><h3>Shmitt — бренд одежды из Бишкека на стыке улицы, гор и творчества. Муравей поднимает в 50 раз больше своего веса, и мы делаем одежду для тех, кто тоже тащит на себе большие цели. В команде дизайнеры, фотографы, видеографы и ребята, которые просто любят вещи, сделанные с умом. Built by everyone.</h3></div>
<div class="wrap"><div class="facts"><div><b>2026</b><span>год основания бренда</span></div><div><b>100%</b><span>хлопок в футболках и худи</span></div><div><b>KG</b><span>отшито в Кыргызстане</span></div></div></div></section>
${band("mtn","aim high","explore · create · build · conquer")}
<section class="sec"><div class="wrap"><div class="sec-head"><h2>лукбук</h2><span style="color:var(--muted);font-size:13px">Листайте или нажимайте стрелки</span></div>${slider("ab",[["mtn2","Ала-Арча, 3000 м"],["hood1","Drop 01 · Колония"],["hood3","Команда на съёмке"],["tee2","Улицы Бишкека"]],true)}</div></section>
<section class="sec"><div class="wrap"><div class="sec-head"><h2>видео</h2></div>${videos()}</div></section>
${band("ant","built by everyone","каждый в колонии важен")}
<section class="sec"><div class="wrap"><div class="sec-head"><h2>команда</h2></div><div class="team">${[["hood5","Имя Фамилия","Основатель"],["tee1","Имя Фамилия","Дизайнер"],["shirt","Имя Фамилия","Продюсер"],["tee3","Имя Фамилия","Фотограф"]].map(m=>`<figure><img src="${IMG[m[0]]}" alt="" loading="lazy"><b>${m[1]}</b><small>${m[2]}</small></figure>`).join("")}</div></div></section>
<section class="sec"><div class="wrap"><div class="sec-head"><h2>фото</h2><span style="color:var(--muted);font-size:13px">${GAL.length} фото</span></div><div class="masonry">${GAL.map((k,i)=>`<button type="button" data-lb="${i}" aria-label="Открыть фото ${i+1}"><img src="${IMG[k]}" alt="" loading="lazy"></button>`).join("")}</div></div></section>
${contacts()}`}
function initSliders(){document.querySelectorAll("[data-slider]").forEach(s=>{const tr=s.querySelector(".track"),dots=s.querySelectorAll(".dots i");
 const upd=()=>{const w=tr.firstElementChild.getBoundingClientRect().width+16;const i=Math.round(tr.scrollLeft/w);dots.forEach((d,j)=>d.classList.toggle("on",j===Math.min(i,dots.length-1)))};
 tr.addEventListener("scroll",()=>{clearTimeout(tr._t);tr._t=setTimeout(upd,60)},{passive:true});
 clearInterval(s._a);s._a=setInterval(()=>{if(!document.body.contains(s)){clearInterval(s._a);return}if(s.matches(":hover"))return;slide(s.dataset.slider,1,true)},4500)})}
function slide(id,dir,loop){const tr=document.querySelector(`[data-slider="${id}"] .track`);if(!tr)return;const w=tr.firstElementChild.getBoundingClientRect().width+16;
 if(loop&&dir>0&&tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4)tr.scrollTo({left:0});else tr.scrollBy({left:dir*w})}
let lbI=0;function lb(i){lbI=(i+GAL.length)%GAL.length;let e=$("#lb");if(!e){e=document.createElement("div");e.id="lb";e.className="lb";document.body.appendChild(e)}
 e.innerHTML=`<img src="${IMG[GAL[lbI]]}" alt="Фото ${lbI+1}"><button class="lx" type="button" data-lbx aria-label="Закрыть">×</button><button class="lp" type="button" data-lbm="-1" aria-label="Предыдущее">‹</button><button class="ln" type="button" data-lbm="1" aria-label="Следующее">›</button>`}

function home(){return `
<section class="hero"><div class="hero-bg"></div><div class="wrap">
 <div class="big" role="img" aria-label="shmitt"></div>
 <h1>SHMITT | бренд одежды</h1>
 <h2>Real essential for everyday life. Explore, create, build, conquer.</h2>
 <div class="btns"><a class="btn fill" href="#shop">Коллекция</a><a class="btn" href="#about">О нас</a></div>
</div><span class="scroll">scroll</span></section>
<section class="sec"><div class="wrap"><div class="sec-head"><h2>каталог</h2><a class="more" href="#shop">Весь каталог</a></div><div class="grid">${P.slice(0,4).map(card).join("")}</div></div></section>
${band("r_zip_mtn","explore · create","build · conquer")}
<section class="sec"><div class="wrap"><div class="sec-head"><h2>лукбук grid set</h2><a class="more" href="#shop">Купить образ</a></div>${slider("home",LOOK)}</div></section>
<section class="sec"><div class="wrap"><div class="sec-head"><h2>новости</h2></div><div class="news">${NEWS.map(n=>`<article class="nw"><div class="ph"><img src="${IMG[n.img]}" alt="" loading="lazy"></div><time>${n.d}</time><h3>${n.t}</h3><p>${n.p}</p></article>`).join("")}</div></div></section>
<section class="sec"><div class="wrap split"><div class="txt"><h2>индивидуальный пошив</h2><h3>Это процесс создания одежды, сумок и аксессуаров, полностью соответствующий вашим индивидуальным требованиям и желаниям.</h3><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn fill" href="#services">Подробнее</a><a class="btn" href="#contacts">Контакты</a></div></div><div class="pics"><img src="${IMG.tags}" alt="Бирки Shmitt" loading="lazy"><img src="${IMG.redtag}" alt="Красная бирка Shmitt" loading="lazy"></div></div></section>
${band("ant","built by everyone","real essential for everyday life")}
<section class="sec"><div class="wrap split rev"><div class="txt"><h2>корпоративный пошив</h2><h3>Серьёзный подход к делу? Вы опытная и сплочённая команда? На проектах вы должны выглядеть блестяще. Поможем вас приодеть.</h3><a class="btn fill" href="#services">Подробнее</a></div><div class="pics"><img src="${IMG.r_crew}" alt="Команда в штанах ARZYSHMIT" loading="lazy"><img src="${IMG.patches}" alt="Нашивки и стикеры Shmitt" loading="lazy"></div></div></section>
<section class="sec"><div class="wrap"><div class="sec-head"><h2>услуги</h2><a class="more" href="#services">Полный список на странице «Услуги»</a></div><div class="svc">
 <a class="sv" href="#services"><img src="${IMG.mtn}" alt="" loading="lazy"><h3>индивидуальный пошив</h3><p>Создание вещей, сумок и аксессуаров по вашим требованиям.</p><span class="more">Подробнее</span></a>
 <a class="sv" href="#services"><img src="${IMG.r_zip_studio}" alt="" loading="lazy"><h3>продакшн</h3><p>Опытная команда и собственное оборудование. Полный цикл продюсирования медиаконтента.</p><span class="more">Подробнее</span></a>
</div></div></section>
<section class="sec"><div class="wrap"><div class="sec-head"><h2>видео</h2><a class="more" href="#about">Больше о нас</a></div>${videos()}</div></section>
${contacts()}`}

function contacts(){return `<section class="contacts"><div class="wrap"><div><h2>контакты:</h2><p style="opacity:.7;max-width:34ch;margin-top:14px">Пишите в любое время, отвечаем в течение дня.</p></div><div class="clist"><div><span>Адрес</span><b>Бишкек, Кыргызстан</b></div><div><span>Телефон</span><b>+996 (000) 00-00-00</b></div><div><span>Почта</span><b>hello@shmitt.kg</b></div><div><span>Сайт</span><b>shmitt.kg</b></div></div></div></section>`}

const F={cat:"Все",col:null,q:"",min:PMIN,max:PMAX,sort:"def",colOpen:false};
function shop(){return `<section class="sec shop"><div class="wrap shop-grid">
<aside class="side" id="side"><h1>Каталог</h1>
 <div class="cats" role="list">${["Все",...CATS].map(c=>`<button type="button" role="listitem" data-cat="${c}" class="${F.cat===c&&!F.col?"on":""}">${c}</button>`).join("")}
 <button type="button" class="colbtn${F.colOpen?" open":""}" data-colt aria-expanded="${F.colOpen}">Коллекции <svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></button>
 <div class="colsub"${F.colOpen?"":" hidden"}>${COLS.map(c=>`<button type="button" data-col="${c}" class="${F.col===c?"on":""}">${c}</button>`).join("")}</div></div>
 <div class="price-f"><div class="pt">Цена</div>
  <div class="range"><div class="rtrack"><i id="rfill"></i></div><input type="range" id="rMin" min="${PMIN}" max="${PMAX}" step="100" value="${F.min}" aria-label="Цена от"><input type="range" id="rMax" min="${PMIN}" max="${PMAX}" step="100" value="${F.max}" aria-label="Цена до"></div>
  <div class="pin"><input type="text" inputmode="numeric" id="pMin" value="${sp(F.min)}" aria-label="Цена от"><span>—</span><input type="text" inputmode="numeric" id="pMax" value="${sp(F.max)}" aria-label="Цена до"></div></div>
 <button type="button" class="reset" data-reset>Сбросить фильтры</button>
</aside>
<div class="shop-main">
 <h2 class="m-title">Каталог</h2>
 <div class="toolbar"><button type="button" class="ftoggle" data-side>Фильтры</button>
  <label class="search"><input type="search" id="q" placeholder="Поиск" value="${F.q}"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg></label>
  <label class="sort"><select id="sort" aria-label="Порядок">${[["def","Порядок: по умолчанию"],["asc","Цена: по возрастанию"],["desc","Цена: по убыванию"],["az","Название: А–Я"],["za","Название: Я–А"],["new","Сначала новые"]].map(o=>`<option value="${o[0]}"${F.sort===o[0]?" selected":""}>${o[1]}</option>`).join("")}</select></label></div>
 <div class="found" id="found"></div>
 <div class="grid g3" id="pgrid"></div>
</div></div></section>`}
const sp=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");
function list(){let l=P.filter(p=>(F.col?p.col===F.col:(F.cat==="Все"||p.cat===F.cat))&&p.price>=F.min&&p.price<=F.max&&(!F.q||(p.name+" "+p.cat).toLowerCase().includes(F.q.toLowerCase())));
 const s={asc:(a,b)=>a.price-b.price,desc:(a,b)=>b.price-a.price,az:(a,b)=>a.name.localeCompare(b.name,"ru"),za:(a,b)=>b.name.localeCompare(a.name,"ru"),new:(a,b)=>b.n-a.n}[F.sort];if(s)l=[...l].sort(s);return l}
function drawGrid(){const g=$("#pgrid");if(!g)return;const l=list();
 $("#found").textContent=(F.col||F.cat)+" · "+l.length+" "+(l.length%10===1&&l.length%100!==11?"товар":[2,3,4].includes(l.length%10)&&![12,13,14].includes(l.length%100)?"товара":"товаров");
 g.innerHTML=l.length?l.map(card).join(""):`<div class="nores"><span class="ant-img"></span><b>Ничего не нашлось</b><p>Попробуйте другую категорию, цену или запрос.</p><button class="btn" type="button" data-reset>Сбросить фильтры</button></div>`;
 const a=(F.min-PMIN)/(PMAX-PMIN)*100,b=(F.max-PMIN)/(PMAX-PMIN)*100;const f=$("#rfill");if(f){f.style.left=a+"%";f.style.right=(100-b)+"%"}}
function shopSync(){document.querySelectorAll("[data-cat]").forEach(b=>b.classList.toggle("on",!F.col&&b.dataset.cat===F.cat));document.querySelectorAll("[data-col]").forEach(b=>b.classList.toggle("on",b.dataset.col===F.col));drawGrid()}
document.addEventListener("input",e=>{const id=e.target.id;
 if(id==="q"){F.q=e.target.value.trim();drawGrid()}
 else if(id==="rMin"||id==="rMax"){let a=+$("#rMin").value,b=+$("#rMax").value;if(a>b-500){if(id==="rMin")a=b-500;else b=a+500;$("#rMin").value=a;$("#rMax").value=b}F.min=a;F.max=b;$("#pMin").value=sp(a);$("#pMax").value=sp(b);drawGrid()}});
document.addEventListener("change",e=>{const id=e.target.id;
 if(id==="sort"){F.sort=e.target.value;drawGrid()}
 else if(id==="pMin"||id==="pMax"){const v=n=>Math.min(PMAX,Math.max(PMIN,parseInt(String(n).replace(/\D/g,""))||0));let a=v($("#pMin").value),b=v($("#pMax").value);if(a>b)[a,b]=[b,a];F.min=a;F.max=b;$("#rMin").value=a;$("#rMax").value=b;$("#pMin").value=sp(a);$("#pMax").value=sp(b);drawGrid()}});

let size="M";
function product(id){const p=P.find(x=>x.id===id);if(!p)return shop();const acc=["Аксессуары","Сумки","Рюкзаки","Фото/Видео","Головные уборы","Разгрузки"].includes(p.cat);
 return `<div class="wrap"><div class="crumbs" style="margin-top:28px"><a href="#home">Главная</a> / <a href="#shop">Каталог</a> / ${p.name}</div>
 <div class="pd"><div class="gal"><div class="thumbs">${p.img.map((k,i)=>`<button type="button" class="${i?"":"on"}" data-th="${k}"><img src="${IMG[k]}" alt=""></button>`).join("")}</div><div class="main-ph"><img id="mainImg" src="${IMG[p.img[0]]}" alt="${p.name}"></div></div>
 <div class="pinfo"><div class="crumbs" style="margin:0">${p.cat}</div><h1>${p.name}</h1><div class="price">${fmt(p.price)}</div><p style="margin:0;color:var(--muted)">${p.desc}</p>
 ${acc?"":`<div><div class="lbl">Размер</div><div class="sizes">${(p.sizes||["XS","S","M","L","XL"]).map(s=>`<button type="button" class="${s===size?"on":""}" data-sz="${s}">${s}</button>`).join("")}</div></div>`}
 <button class="btn fill" type="button" data-add="${p.id}" style="width:100%">Добавить в корзину</button>
 <div><details open><summary>Состав и уход</summary><p>${p.comp||(acc?"PVC, вышивка, плотный пластик.":"100% хлопок. Стирка при 30°, не отбеливать, гладить с изнанки.")}</p></details><details><summary>Доставка</summary><p>По Бишкеку 1–2 дня, по Кыргызстану 2–5 дней.</p></details><details><summary>Возврат</summary><p>14 дней на обмен и возврат при сохранённых бирках.</p></details></div></div></div>
 <div class="sec-head"><h2 style="font-size:clamp(24px,3vw,34px)">вам может понравиться</h2></div><div class="grid" style="margin-bottom:80px">${P.filter(x=>x.id!==p.id).slice(0,4).map(card).join("")}</div></div>`}

function render(){const r=(location.hash||"#home").slice(1)||"home";let html;
 if(r==="home")html=home();else if(r==="shop")html=shop();else if(r.startsWith("cat-")){const c=decodeURIComponent(r.slice(4));F.cat=c;F.col=null;html=shop()}else if(r.startsWith("p-"))html=product(r.slice(2));else if(CL[r])html=client(r);else if(r==="about")html=about();
 else if(PAGES[r])html=head(PAGES[r].t,["showroom","delivery","refund","warranty","payment"].includes(r)?"Клиентам / "+PAGES[r].t:null)+`<section class="sec"><div class="wrap">${PAGES[r].body}</div></section>`;else html=home();
 app.innerHTML=`<div class="page">${html}</div>`;
 document.querySelectorAll(".nav a[data-r]").forEach(a=>a.classList.toggle("on",a.dataset.r===r||(r.startsWith("p-")&&a.dataset.r==="shop")));
 if(r==="services")tab(0);initSliders();if(r==="shop")drawGrid();closeMenu();window.scrollTo({top:0,behavior:"instant"});}
function tab(i){const s=SVC[i];document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("on",+b.dataset.tab===i));
 $("#tabBody").innerHTML=`<div class="split page"><div class="txt"><h2>${s.t}</h2><h3>${s.d}</h3><a class="btn fill" href="#contacts">Обсудить проект</a></div><div class="pics">${s.img.map(k=>`<img src="${IMG[k]}" alt="">`).join("")}</div></div>`}

/* cart */
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("on"),1800)}
function add(id){const p=P.find(x=>x.id===id),sz=["Аксессуары","Сумки","Рюкзаки","Фото/Видео","Головные уборы","Разгрузки"].includes(p.cat)?"—":size;const ex=cart.find(c=>c.id===id&&c.sz===sz);ex?ex.q++:cart.push({id,sz,q:1});save();badge();const b=$("#cartBtn");b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump");toast("Добавлено: "+p.name)}
function badge(){const n=cart.reduce((a,c)=>a+c.q,0);const e=$("#cartN");e.textContent=n;e.hidden=!n}
function drawer(done){const d=$("#drawer");const sum=cart.reduce((a,c)=>a+P.find(p=>p.id===c.id).price*c.q,0);
 if(done){d.innerHTML=`<div class="drawer-h"><h2>заказ</h2><button type="button" data-close aria-label="Закрыть">×</button></div><div class="done"><span class="ant-img"></span><h2 style="font-size:22px">спасибо!</h2><p style="color:var(--muted);margin:0">Это демо-версия сайта: заявка никуда не отправлена. В рабочей версии менеджер свяжется с вами для подтверждения.</p><button class="btn fill" data-close type="button">Вернуться</button></div>`;return}
 d.innerHTML=`<div class="drawer-h"><h2>ваш заказ</h2><button type="button" data-close aria-label="Закрыть">×</button></div>`+
 (cart.length?cart.map((c,i)=>{const p=P.find(x=>x.id===c.id);return `<div class="ci"><img src="${IMG[p.img[0]]}" alt=""><div><b>${p.name}</b><small>${c.sz!=="—"?"Размер "+c.sz+" · ":""}${fmt(p.price)}</small></div><div class="qty"><button type="button" data-q="${i}" data-d="-1" aria-label="Меньше">−</button>${c.q}<button type="button" data-q="${i}" data-d="1" aria-label="Больше">+</button></div></div>`}).join("")+
 `<div class="total"><span>Итого</span><span>${fmt(sum)}</span></div>
 <form class="form" id="orderForm"><h3>Информация</h3><input type="text" id="fName" placeholder="Имя" required><input type="tel" id="fPhone" placeholder="Телефон" required><input type="text" id="fAddr" placeholder="Адрес доставки">
 <h3>Способ оплаты</h3><label class="r"><input type="radio" name="pay" id="payCard" checked> Банковской картой</label><label class="r"><input type="radio" name="pay" id="payTr"> Переводом (MBank, О!Деньги)</label><label class="r"><input type="radio" name="pay" id="payCash"> Наличными при получении</label>
 <label class="r ok"><input type="checkbox" id="fOk" required> Я даю согласие на обработку моих&nbsp;<a href="#privacy">персональных данных</a></label>
 <button class="btn fill" type="submit">Купить</button></form>`:`<p class="empty">Корзина пуста.</p><a class="btn fill" href="#shop">Перейти в каталог</a>`)}
function openCart(){drawer();$("#drawer").classList.add("on");$("#veil").classList.add("on")}
function closeCart(){$("#drawer").classList.remove("on");$("#veil").classList.remove("on")}
function closeMenu(){$("#menu").classList.remove("open");$("#menu").setAttribute("aria-hidden","true")}

document.addEventListener("click",e=>{const t=e.target.closest("[data-add],[data-cat],[data-col],[data-colt],[data-reset],[data-side],[data-sz],[data-th],[data-tab],[data-q],[data-close],[data-sl],[data-vid],[data-lb],[data-lbm],[data-lbx]");if(!t){if(e.target.id==="lb")e.target.remove();const sd=$("#side");if(sd&&sd.classList.contains("open")&&!sd.contains(e.target))sd.classList.remove("open");return}
 if(t.dataset.cat){F.cat=t.dataset.cat;F.col=null;shopSync();$("#side")?.classList.remove("open");return}
 if(t.dataset.col){F.col=t.dataset.col;shopSync();$("#side")?.classList.remove("open");return}
 if(t.hasAttribute("data-colt")){F.colOpen=!F.colOpen;t.classList.toggle("open",F.colOpen);t.setAttribute("aria-expanded",F.colOpen);t.nextElementSibling.hidden=!F.colOpen;return}
 if(t.hasAttribute("data-reset")){Object.assign(F,{cat:"Все",col:null,q:"",min:PMIN,max:PMAX,sort:"def"});render();return}
 if(t.hasAttribute("data-side")){$("#side").classList.toggle("open");return}
 if(t.dataset.sl){slide(t.dataset.sl,+t.dataset.dir,true);return}
 if(t.hasAttribute("data-vid")){toast("Видео будет добавлено позже");return}
 if(t.dataset.lb){lb(+t.dataset.lb);return}
 if(t.dataset.lbm){lb(lbI+ +t.dataset.lbm);return}
 if(t.hasAttribute("data-lbx")){$("#lb").remove();return}
 if(t.dataset.add){e.preventDefault();add(t.dataset.add)}
 else if(t.dataset.sz){size=t.dataset.sz;document.querySelectorAll("[data-sz]").forEach(b=>b.classList.toggle("on",b===t))}
 else if(t.dataset.th){$("#mainImg").src=IMG[t.dataset.th];document.querySelectorAll("[data-th]").forEach(b=>b.classList.toggle("on",b===t))}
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
window.addEventListener("hashchange",render);badge();render();
