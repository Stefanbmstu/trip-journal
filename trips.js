// @ts-check
/* Журнал поездок: данные для главной (index.html). Страницы самих поездок этот файл не читают.

   Новая поездка = один объект в trips (+ новые места в places, новая страна в countries).
   Не забыть ссылку в <noscript> в index.html.

   Типы ниже проверяются без сборки: редактор подсвечивает ошибки сразу,
   из терминала — `npx -p typescript tsc -p jsconfig.json`. */
(function(){
  /** @typedef {keyof typeof countries} CountryKey */
  var countries=/** @type {const} */ ({ph:{ru:'Филиппины',en:'Philippines'}});

  /**
   * @typedef {object} Place
   * @property {number} lat
   * @property {number} lon
   * @property {string} name
   * @property {string} en название по-английски
   * @property {'r'|'l'|'t'|'b'} side предпочтительная сторона подписи на карте
   */
  /** @typedef {keyof typeof places} PlaceKey */
  var places=/** @satisfies {Record<string,Place>} */ ({
    manila:{lat:14.60,lon:120.98,name:'Манила',en:'Manila',side:'r'},
    cebu:{lat:10.32,lon:123.89,name:'Себу',en:'Cebu',side:'l'},
    puerto:{lat:9.74,lon:118.74,name:'Пуэрто-Принсеса',en:'Puerto Princesa',side:'r'},
    elnido:{lat:11.18,lon:119.39,name:'Эль-Нидо',en:'El Nido',side:'l'},
    coron:{lat:12.00,lon:120.20,name:'Корон',en:'Coron',side:'t'},
    panglao:{lat:9.55,lon:123.77,name:'Панглао',en:'Panglao',side:'r'},
    boracay:{lat:11.97,lon:121.92,name:'Боракай',en:'Boracay',side:'r'}
  });

  /**
   * @typedef {object} TripText те же строки по-английски
   * @property {string} title
   * @property {string} period
   * @property {string} length
   * @property {string} desc
   */
  /**
   * @typedef {object} Trip
   * @property {string} id папка страницы поездки (ссылка id + '/'); после публикации не менять
   * @property {string} title
   * @property {string} period как показывать даты
   * @property {`${number}-${'01'|'02'|'03'|'04'|'05'|'06'|'07'|'08'|'09'|'10'|'11'|'12'}`} date 'YYYY-MM': год и порядок
   * @property {string} length например '13 дней'
   * @property {string} desc показывается, пока поездок до 4
   * @property {TripText} en
   * @property {'plan'|'past'} status
   * @property {CountryKey} country
   * @property {PlaceKey[]} places места в порядке маршрута
   * @property {boolean} route соединить места линией
   * @property {'var(--c-jan)'|'var(--c-spring)'|'var(--c-3)'|'var(--c-4)'|'var(--c-5)'|'var(--c-6)'|'var(--c-7)'|'var(--c-8)'} hue цвет поездки (переменные в index.html)
   */
  /** @type {Trip[]} */
  var trips=[
    {id:'ph-2027-jan',title:'Корон — Эль-Нидо',period:'Январь 2027',date:'2027-01',length:'14 дней',country:'ph',
     desc:'Две гавани: лагуны, паром через пролив и неспешная жизнь в Эль-Нидо.',
     en:{title:'Coron — El Nido',period:'January 2027',length:'14 days',desc:'Two harbours: lagoons, a ferry across the strait and unhurried life in El Nido.'},
     status:'plan',
     places:['coron','elnido'],route:true,hue:'var(--c-jan)'},
    {id:'ph-2026-spring',title:'Филиппины. Весна 2026',period:'23 апреля — 20 мая 2026',date:'2026-04',length:'28 дней',country:'ph',
     desc:'Манила, Себу, Пуэрто-Принсеса, Эль-Нидо, Панглао (Бохол), Боракай.',
     en:{title:'Philippines. Spring 2026',period:'23 April – 20 May 2026',length:'28 days',desc:'Manila, Cebu, Puerto Princesa, El Nido, Panglao (Bohol), Boracay.'},
     status:'past',
     places:['manila','cebu','puerto','elnido','panglao','boracay'],route:false,hue:'var(--c-spring)'}
  ];

  /** @type {any} */ (window).JOURNAL={countries:countries,places:places,trips:trips};
})();
