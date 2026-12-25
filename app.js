
const R=document.documentElement,$=s=>document.querySelector(s);
$('#th').onclick=()=>{const t=R.dataset.theme==='light'?'dark':'light';R.dataset.theme=t;try{localStorage.setItem('t',t)}catch(e){}};
$('#menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>$('nav').classList.remove('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
if($('#calc')){
// [вопрос, [[ответ, значение]]]; 1-й вопрос — база в рублях, дальше — надбавки (доля от базы)
const Q=[
['Что нужно сделать?',[['Лендинг',15000],['Сайт или магазин',40000],['Telegram-бот',7000],['Discord-бот',6000],['Backend / API',25000],['Программа или скрипт',4000],['База данных',8000],['Mini App',15000]]],
['Какой объём?',[['Небольшой',0],['Средний',.5],['Большой',1.2]]],
['Дизайн?',[['Не нужен или есть свой',0],['Простой',.15],['Индивидуальный',.4]]],
['Вход и аккаунты?',[['Не нужны',0],['Обычный вход',.15],['Роли, OAuth, 2FA',.35]]],
['Приём оплаты?',[['Не нужен',0],['Нужен',.2]]],
['Интеграции с другими сервисами?',[['Нет',0],['1–2',.15],['3 и больше',.35]]],
['Админ-панель?',[['Не нужна',0],['Простая',.2],['Расширенная',.45]]],
['Срок?',[['Не горит',0],['Обычный',.1],['Срочно',.4]]]];
let i=0,a=[];const box=$('#calc'),money=n=>(Math.round(n/500)*500).toLocaleString('ru-RU')+' ₽';
function draw(){
 $('#bar').style.width=(i/Q.length*100)+'%';
 if(i<Q.length){
  box.innerHTML=`<h3>${i+1}/${Q.length}. ${Q[i][0]}</h3><div class="opts">${Q[i][1].map((o,k)=>`<button type="button" data-k="${k}" aria-pressed="${a[i]===k}">${o[0]}</button>`).join('')}</div>`+(i?'<button type="button" class="btn" id="bk">Назад</button>':'');
  box.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{a[i]=+b.dataset.k;i++;draw()});
 }else{
  const base=Q[0][1][a[0]][1],sum=base*(1+a.slice(1).reduce((s,k,j)=>s+Q[j+1][1][k][1],0));
  const msg='Здравствуйте! Хочу заказать проект.\n'+Q.map((q,j)=>q[0]+' '+q[1][a[j]][0]).join('\n')+'\nОценка на сайте: от '+money(sum);
  box.innerHTML=`<p>Ориентировочная стоимость</p><p class="price" id="sum">от ${money(sum)}</p><p>Точную цену назову после обсуждения задачи.</p><div class="acts"><a class="btn y" target="_blank" rel="noopener" href="https://t.me/Nol_project?text=${encodeURIComponent(msg)}">Отправить в Telegram</a><button type="button" class="btn" id="ord">Оформить в кабинете</button><button type="button" class="btn" id="re">Заново</button></div>`;
  $('#ord').onclick=()=>window.nolOrder&&window.nolOrder({kind:Q[0][1][a[0]][0],task:msg.split('\n').slice(1).join('\n'),est:'от '+money(sum)});
  $('#re').onclick=()=>{i=0;a=[];draw()};
 }
 if($('#bk'))$('#bk').onclick=()=>{i--;draw()};
}
draw();}
