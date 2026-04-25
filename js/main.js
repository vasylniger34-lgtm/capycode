document.addEventListener('DOMContentLoaded',()=>{
  initCoffeeParticles();initNav();initAnimations();initCounters();initTyping();initChat();
});

/* COFFEE STEAM PARTICLES */
function initCoffeeParticles(){
  const c=document.getElementById('coffee-canvas');if(!c)return;
  const ctx=c.getContext('2d');let ps=[];
  const resize=()=>{c.width=c.offsetWidth;c.height=c.offsetHeight};
  resize();window.addEventListener('resize',resize);
  class P{
    constructor(){this.reset()}
    reset(){this.x=Math.random()*c.width;this.y=c.height+10;this.size=Math.random()*3+1;
      this.speedY=-(Math.random()*0.8+0.2);this.speedX=(Math.random()-0.5)*0.3;
      this.opacity=Math.random()*0.15+0.03;this.life=Math.random()*200+100;this.age=0;
      const colors=['196,149,106','107,143,94','232,168,124','139,111,78'];
      this.color=colors[Math.floor(Math.random()*colors.length)];}
    update(){this.x+=this.speedX+Math.sin(this.age*0.02)*0.2;this.y+=this.speedY;this.age++;
      if(this.age>this.life||this.y<-10)this.reset();}
    draw(){const fade=1-this.age/this.life;ctx.beginPath();ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
      ctx.fillStyle=`rgba(${this.color},${this.opacity*fade})`;ctx.fill();}
  }
  const count=Math.min(60,Math.floor(c.width*c.height/15000));
  for(let i=0;i<count;i++)ps.push(new P());
  (function loop(){ctx.clearRect(0,0,c.width,c.height);ps.forEach(p=>{p.update();p.draw()});requestAnimationFrame(loop)})();
}

/* NAV */
function initNav(){
  const nav=document.getElementById('nav'),b=document.getElementById('burger'),m=document.getElementById('navMenu');
  window.addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>50));
  b.addEventListener('click',()=>{b.classList.toggle('active');m.classList.toggle('active')});
  m.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{b.classList.remove('active');m.classList.remove('active')}));
}

/* SCROLL ANIMATIONS */
function initAnimations(){
  const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('vis')}),{threshold:0.1,rootMargin:'0px 0px -30px 0px'});
  document.querySelectorAll('.fade-up,.step').forEach(el=>obs.observe(el));
}

/* COUNTERS */
function initCounters(){
  const nums=document.querySelectorAll('.stat-num');let done=false;
  const obs=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!done){done=true;
    nums.forEach(n=>{const t=+n.dataset.to,start=performance.now();
      (function step(now){const p=Math.min((now-start)/2000,1);const e=1-Math.pow(1-p,3);
        n.textContent=Math.floor(e*t)+'+';if(p<1)requestAnimationFrame(step)})(start)})}},{threshold:0.5});
  if(nums.length)obs.observe(nums[0]);
}

/* TYPING */
function initTyping(){
  const el=document.getElementById('typing');if(!el)return;
  const ph=['> npm run create-bot','> Збираємо затишний сайт','> Деплоїмо ваш проєкт','> Автоматизуємо все ☕','> Код з любов\'ю 🦫'];
  let pi=0,ci=0,del=false;
  (function t(){const s=ph[pi];
    if(!del){el.innerHTML=s.substring(0,ci)+'<span class="caret">|</span>';ci++;if(ci>s.length){del=true;setTimeout(t,2200);return}setTimeout(t,65)}
    else{el.innerHTML=s.substring(0,ci)+'<span class="caret">|</span>';ci--;if(ci<0){del=false;pi=(pi+1)%ph.length;setTimeout(t,400);return}setTimeout(t,30)}
  })();
}

/* CHAT */
function initChat(){
  const fab=document.getElementById('chatFab'),win=document.getElementById('chatWin'),
    xBtn=document.getElementById('chatX'),msgs=document.getElementById('chatMsgs'),
    opts=document.getElementById('chatOpts'),bub=document.getElementById('chatBubble'),
    bubX=document.getElementById('bubbleX');
  let open=false,started=false;

  setTimeout(()=>{if(!open)bub.classList.add('show')},5000);
  bub.addEventListener('click',e=>{if(e.target===bubX)return;bub.classList.remove('show');doOpen()});
  bubX.addEventListener('click',e=>{e.stopPropagation();bub.classList.remove('show')});

  const flow={
    start:{msg:'Привіт! 🦫 Я Capy — помічник студії CapyCode. Допоможу зрозуміти, що вам потрібно. Що вас цікавить?',
      opts:[{t:'🤖 Бот',n:'bot'},{t:'🌐 Сайт',n:'site'},{t:'📱 Веб-додаток',n:'app'},{t:'🤔 Не знаю',n:'help'}]},
    bot:{msg:'Боти — наша сила! Для чого вам потрібен бот?',
      opts:[{t:'🛒 Замовлення',n:'bot1'},{t:'📢 Розсилки',n:'bot2'},{t:'💬 Підтримка',n:'bot3'},{t:'🎮 Mini App',n:'bot4'}]},
    bot1:{msg:'Бот для замовлень: каталог, кошик, оплата, сповіщення. 3-7 днів, від 2000 грн ☕',
      opts:[{t:'☕ Написати',n:'tg'},{t:'← Назад',n:'start'}]},
    bot2:{msg:'Бот для розсилок: масові повідомлення, сегментація, кнопки. 2-5 днів, від 1000 грн.',
      opts:[{t:'☕ Написати',n:'tg'},{t:'← Назад',n:'start'}]},
    bot3:{msg:'Бот підтримки: FAQ, збір заявок, AI-інтеграція. Від 1500 грн.',
      opts:[{t:'☕ Написати',n:'tg'},{t:'← Назад',n:'start'}]},
    bot4:{msg:'Mini App — повноцінний додаток в Telegram з анімаціями та інтерактивом. Від 3000 грн 🎮',
      opts:[{t:'☕ Написати',n:'tg'},{t:'← Назад',n:'start'}]},
    site:{msg:'Який тип сайту вам потрібен?',
      opts:[{t:'📄 Візитівка',n:'s1'},{t:'🎯 Лендінг',n:'s2'},{t:'🏢 Корпоративний',n:'s3'},{t:'🛍️ Магазин',n:'s4'}]},
    s1:{msg:'Сайт-візитівка: сучасний дизайн, адаптивність. Від 1000 грн, 3-5 днів.',
      opts:[{t:'☕ Написати',n:'tg'},{t:'← Назад',n:'start'}]},
    s2:{msg:'Лендінг: конверсійний дизайн, фокус на продажах. Від 2000 грн, 5-7 днів.',
      opts:[{t:'☕ Написати',n:'tg'},{t:'← Назад',n:'start'}]},
    s3:{msg:'Корпоративний сайт: каталог, блог, контакти. Від 4000 грн, 7-14 днів.',
      opts:[{t:'☕ Написати',n:'tg'},{t:'← Назад',n:'start'}]},
    s4:{msg:'Інтернет-магазин: каталог, фільтри, кошик, оплата. Від 6000 грн.',
      opts:[{t:'☕ Написати',n:'tg'},{t:'← Назад',n:'start'}]},
    app:{msg:'Веб-додаток — серйозна розробка. Що потрібно?',
      opts:[{t:'📊 Дашборд',n:'a1'},{t:'🔧 Адмін-панель',n:'a2'},{t:'🔗 API',n:'a3'},{t:'💡 Інше',n:'a4'}]},
    a1:{msg:'Дашборд/CRM: графіки, таблиці, ролі. Від 5000 грн.',
      opts:[{t:'☕ Написати',n:'tg'},{t:'← Назад',n:'start'}]},
    a2:{msg:'Адмін-панель під ваші потреби. Від 3000 грн.',
      opts:[{t:'☕ Написати',n:'tg'},{t:'← Назад',n:'start'}]},
    a3:{msg:'REST API, інтеграції, парсери, автоматизація. Від 2000 грн.',
      opts:[{t:'☕ Написати',n:'tg'},{t:'← Назад',n:'start'}]},
    a4:{msg:'Нестандартна ідея? Це ще цікавіше! Напишіть — розберемось 🦫',
      opts:[{t:'☕ Написати',n:'tg'},{t:'← Назад',n:'start'}]},
    help:{msg:'Не хвилюйтесь! Для бізнесу чи персонально?',
      opts:[{t:'💼 Бізнес',n:'hb'},{t:'👤 Персональне',n:'hp'}]},
    hb:{msg:'Для бізнесу: сайт для клієнтів, бот для автоматизації, або система управління. Що ближче?',
      opts:[{t:'📣 Клієнти',n:'site'},{t:'🤖 Автоматизація',n:'bot'},{t:'📊 Управління',n:'app'}]},
    hp:{msg:'Персональний проєкт — портфоліо, блог, гра. Розкажіть нам — допоможемо! 🦫',
      opts:[{t:'☕ Написати',n:'tg'},{t:'← Назад',n:'start'}]},
    tg:{msg:'Чудово! Напишіть нам в Telegram — відповідаємо швидко! Дякуємо за довіру 🦫☕',
      opts:[{t:'🚀 Telegram',n:'go_tg'},{t:'← Спочатку',n:'start'}]}
  };

  function addMsg(t,type){const d=document.createElement('div');d.className='msg '+type;d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight}
  function showTyp(){const d=document.createElement('div');d.className='msg bot typing';d.id='typ';d.innerHTML='<div class="dots"><span></span><span></span><span></span></div>';msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight}
  function rmTyp(){const t=document.getElementById('typ');if(t)t.remove()}

  function goStep(id){
    if(id==='go_tg'){window.open('https://t.me/capy_code','_blank');return}
    const s=flow[id];if(!s)return;opts.innerHTML='';showTyp();
    setTimeout(()=>{rmTyp();addMsg(s.msg,'bot');
      if(s.opts)s.opts.forEach(o=>{const b=document.createElement('button');b.className='chat-opt';b.textContent=o.t;
        b.addEventListener('click',()=>{addMsg(o.t,'user');opts.innerHTML='';setTimeout(()=>goStep(o.n),300)});opts.appendChild(b)});
    },700+Math.random()*400);
  }

  function doOpen(){open=true;win.classList.add('open');fab.innerHTML='✕';fab.classList.add('close-mode');bub.classList.remove('show');if(!started){started=true;goStep('start')}}
  function doClose(){open=false;win.classList.remove('open');fab.innerHTML='<img src="assets/capycode_logo.png" alt="">';fab.classList.remove('close-mode')}
  fab.addEventListener('click',()=>open?doClose():doOpen());
  xBtn.addEventListener('click',doClose);
}
