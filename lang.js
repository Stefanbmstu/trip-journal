/* Язык страницы, RU / EN. Общий для главной и всех поездок; подключается в <head> обычным скриптом, без defer.
   Русский текст живёт в разметке, английский в словаре страницы: LANG.init({dict:{'Манила':'Manila'}, …}).
   Без этого файла страница остаётся русской и рабочей.

   Язык: ?lang=en|ru в ссылке, затем выбор читателя, затем язык Telegram, затем язык браузера. Русский для ru, остальным английский.
   Кнопка: любой <button data-lang-switch>; подпись для чтения с экрана ставится сама.

   init(o):
     dict    {русский: английский}; пробелы и &nbsp; в ключе равны одному пробелу
     rules   [[RegExp, замена]] для однотипных строк, применяются, если строки нет в словаре
     pinned  селектор закреплённых блоков: по ним не держим место чтения
     change  function(lang): перерисовать то, что собрано скриптом страницы
     play    function(swap): своя анимация; swap() меняет текст, вызвать один раз */
(function(){
  var root=document.documentElement,KEY='journal-lang',cfg={},recs=[],lang,ready=false;
  function ok(v){return v==='ru'||v==='en'?v:''}
  function read(s){try{return ok(window[s].getItem(KEY))}catch(e){return ''}}
  function write(s,v){try{if(v)window[s].setItem(KEY,v);else window[s].removeItem(KEY)}catch(e){}}
  function telegram(){ /* SDK Telegram грузится позже, поэтому берём язык там же, где он сам: из адреса или из его записи в sessionStorage */
    try{
      var raw=new URLSearchParams(location.hash.slice(1)).get('tgWebAppData');
      if(!raw)raw=(JSON.parse(sessionStorage.getItem('__telegram__initParams')||'{}')||{}).tgWebAppData;
      return raw?JSON.parse(new URLSearchParams(raw).get('user')||'{}').language_code||'':'';
    }catch(e){return ''}
  }
  function detect(){
    var q=ok((location.search.match(/[?&]lang=(\w+)/)||[])[1]);
    if(q)write('sessionStorage',q);
    return q||read('sessionStorage')||read('localStorage')||(/^ru\b/i.test(telegram()||navigator.language||'')?'ru':'en');
  }
  function key(s){return s.replace(/[\s\u00a0]+/g,' ').trim()}
  function find(k){
    var d=cfg.dict||{},r=cfg.rules||[];
    if(Object.prototype.hasOwnProperty.call(d,k))return d[k];
    for(var i=0;i<r.length;i++)if(r[i][0].test(k))return k.replace(r[i][0],r[i][1]);
    return null;
  }
  function t(ru){var en=lang==='en'?find(key(ru)):null;return en===null?ru:en}

  var ATTR=['aria-label','alt','title','content','data-cap','data-alt','data-title'];
  function collect(){
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n,en,s;
    while(n=w.nextNode()){
      if(/^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.parentNode.nodeName))continue;
      s=n.nodeValue;if(!s.trim())continue;en=find(key(s));
      if(en!==null)recs.push({n:n,ru:s,en:s.match(/^[ \t\r\n]*/)[0]+en+s.match(/[ \t\r\n]*$/)[0]});
    }
    ATTR.forEach(function(a){document.querySelectorAll('['+a+']').forEach(function(el){
      var v=el.getAttribute(a),e=find(key(v));if(e!==null)recs.push({n:el,a:a,ru:v,en:e})})});
  }
  function paint(){
    root.lang=lang;root.dataset.lang=lang;
    recs.forEach(function(r){if(r.a)r.n.setAttribute(r.a,r[lang]);else r.n.nodeValue=r[lang]});
    document.querySelectorAll('[data-lang-switch]').forEach(function(b){b.setAttribute('aria-label',lang==='ru'?'RU / EN. Switch to English':'RU / EN. Переключить на русский')});
    if(cfg.change)cfg.change(lang);
  }
  function near(top){ /* первая видимая строка: её и держим на месте, пока текст вокруг меняет длину */
    for(var i=0;i<recs.length;i++){var r=recs[i],p=r.n.parentNode;
      if(r.a||!p||!p.getBoundingClientRect||cfg.pinned&&p.closest(cfg.pinned))continue;
      var b=p.getBoundingClientRect();if(b.height&&b.top>=top&&b.top<innerHeight)return p}
  }
  function swap(){
    var a=scrollY>8?near(90):null,y=a&&a.getBoundingClientRect().top;
    paint();
    if(a&&a.isConnected){var d=a.getBoundingClientRect().top-y;if(d)scrollBy({top:d,behavior:'instant'})}
  }
  function set(l,quiet){
    if(!ok(l)||l===lang)return;
    lang=l;
    if(quiet||!cfg.play||matchMedia('(prefers-reduced-motion:reduce)').matches)swap();else cfg.play(swap);
  }
  function choose(l){
    write('localStorage',l);write('sessionStorage','');
    if(/[?&]lang=/.test(location.search))try{var u=new URL(location.href);u.searchParams.delete('lang');history.replaceState(history.state,'',u)}catch(e){}
    try{var tg=window.Telegram&&Telegram.WebApp;if(tg&&tg.initData)tg.HapticFeedback.selectionChanged()}catch(e){}
    set(l);
  }
  function seen(sel){ /* видимые на экране элементы: переведённые строки или то, что подходит под селектор */
    var out=[],from=sel?[].slice.call(document.querySelectorAll(sel)):recs.filter(function(r){return !r.a}).map(function(r){return r.n.parentNode});
    from.forEach(function(p){if(!p||!p.getBoundingClientRect||out.indexOf(p)>-1)return;
      var b=p.getBoundingClientRect();if(b.width&&b.height&&b.bottom>0&&b.top<innerHeight)out.push(p)});
    return out;
  }

  lang=detect();root.dataset.lang=lang; /* сразу, чтобы кнопка не проигрывала поворот при загрузке */
  /* английскому читателю не показываем русский текст, пока страница разбирается; через 3 секунды открываем в любом случае */
  if(lang==='en'){
    var st=document.createElement('style');st.textContent='html.lang-wait body{visibility:hidden}';document.head.appendChild(st);
    root.classList.add('lang-wait');setTimeout(function(){root.classList.remove('lang-wait')},3000);
  }
  window.LANG={
    get now(){return lang},t:t,seen:seen,
    link:function(){var u=new URL(location.href);u.hash='';u.searchParams.delete('lang');return u.href},
    init:function(o){
      cfg=o||{};ready=true;collect();
      try{paint()}finally{root.classList.remove('lang-wait')}
      document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-lang-switch]'))choose(lang==='ru'?'en':'ru')});
    }
  };
  /* вернулись «назад» на страницу из памяти браузера, а язык тем временем сменили */
  addEventListener('pageshow',function(e){if(e.persisted&&ready)set(detect(),true)});
})();
