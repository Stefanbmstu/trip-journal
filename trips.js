/* Журнал поездок: данные для главной (index.html). Страницы самих поездок этот файл не читают.

   Новая поездка = один объект в trips (+ новые места в places, новая страна в countries).
   Не забыть ссылку в <noscript> в index.html.

   Поля поездки:
     id       папка страницы поездки (ссылка id + '/'); после публикации не менять
     title, period (как показывать), date 'YYYY-MM' (год и порядок),
     length   '13 дней', desc (показывается, пока поездок до 4),
     status   'plan' | 'past', country (ключ countries),
     places   ключи places в порядке маршрута, route:true — соединить линией,
     hue      цвет поездки: var(--c-jan) … var(--c-8) (переменные в index.html)
   Место: lat, lon, name, side (предпочтительная сторона подписи r/l/t/b). */
window.JOURNAL={
  countries:{ph:'Филиппины'},
  places:{
    manila:{lat:14.60,lon:120.98,name:'Манила',side:'r'},
    cebu:{lat:10.32,lon:123.89,name:'Себу',side:'l'},
    puerto:{lat:9.74,lon:118.74,name:'Пуэрто-Принсеса',side:'r'},
    elnido:{lat:11.18,lon:119.39,name:'Эль-Нидо',side:'l'},
    coron:{lat:12.00,lon:120.20,name:'Корон',side:'t'},
    panglao:{lat:9.55,lon:123.77,name:'Панглао',side:'r'},
    boracay:{lat:11.97,lon:121.92,name:'Боракай',side:'r'}
  },
  trips:[
    {id:'ph-2027-jan',title:'Корон — Эль-Нидо',period:'Январь 2027',date:'2027-01',length:'14 дней',country:'ph',
     desc:'Две гавани: лагуны, паром через пролив и неспешная жизнь в Эль-Нидо.',status:'plan',
     places:['coron','elnido'],route:true,hue:'var(--c-jan)'},
    {id:'ph-2026-spring',title:'Филиппины. Весна 2026',period:'23 апреля — 20 мая 2026',date:'2026-04',length:'27 дней',country:'ph',
     desc:'Манила, Себу, Пуэрто-Принсеса, Эль-Нидо, Панглао (Бохол), Боракай.',status:'past',
     places:['manila','cebu','puerto','elnido','panglao','boracay'],route:false,hue:'var(--c-spring)'}
  ]
};
