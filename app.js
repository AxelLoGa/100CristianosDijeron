
let questions=[];let index=0;let lockClicks=false;
let revealed=[];let roundPoints=0;let scoreA=0,scoreB=0;let strikes=0;
const qEl=document.getElementById('question');
const answersEl=document.getElementById('answers');
const roundEl=document.getElementById('roundPoints');
const scoreAEl=document.getElementById('scoreA');
const scoreBEl=document.getElementById('scoreB');

async function loadQuestions(){
 try{const res=await fetch('data/questions.json');questions=await res.json();}catch(e){questions=[];}
 render();
}

function render(){
 const q=questions[index]; if(!q){qEl.textContent="No hay preguntas"; return;}
 qEl.textContent=q.question; answersEl.innerHTML=''; revealed=Array(q.answers.length).fill(false);
 roundPoints=0;updateRound();strikes=0;paintStrikes();

 q.answers.forEach((a,i)=>{
  const li=document.createElement('li');li.className='card';li.dataset.idx=i;
  const left=document.createElement('div');left.className='left';left.textContent=a.text;
  const right=document.createElement('div');right.className='right';right.textContent=a.points;
  const mask=document.createElement('div');mask.className='mask';mask.textContent=i+1;
  mask.addEventListener('click',()=>{if(!lockClicks)reveal(i);});
  li.appendChild(left);li.appendChild(right);li.appendChild(mask);answersEl.appendChild(li);
 });

 const qbtns=document.getElementById('qbtns');qbtns.innerHTML='';
 q.answers.forEach((_,i)=>{const b=document.createElement('button');b.textContent=i+1;b.onclick=()=>reveal(i);qbtns.appendChild(b);});

 const peek=document.getElementById('peekList');peek.innerHTML='';
 q.answers.forEach((a,i)=>{const row=document.createElement('div');row.className='peek-item';row.innerHTML=`<div>${i+1}. ${a.text}</div><div>${a.points}</div>`;peek.appendChild(row);});
}

function reveal(i){if(revealed[i])return;revealed[i]=true;const card=[...answersEl.children][i];card.classList.add('revealed');
 document.getElementById('audio-ding').play();const pts=parseInt(card.querySelector('.right').textContent);roundPoints+=pts;updateRound();}

function updateRound(){roundEl.textContent=roundPoints;}
document.getElementById('next').onclick=()=>{index=(index+1)%questions.length;render();};
document.getElementById('prev').onclick=()=>{index=(index-1+questions.length)%questions.length;render();};
document.getElementById('random').onclick=()=>{index=Math.floor(Math.random()*questions.length);render();};
document.getElementById('reset').onclick=()=>render();

for(const btn of document.querySelectorAll('.award'))btn.onclick=e=>{const t=e.currentTarget.dataset.team;if(t==='A'){scoreA+=roundPoints;scoreAEl.textContent=scoreA;}else{scoreB+=roundPoints;scoreBEl.textContent=scoreB;}roundPoints=0;updateRound();};
for(const btn of document.querySelectorAll('.plus'))btn.onclick=e=>{const t=e.currentTarget.dataset.team;if(t==='A'){scoreA+=10;scoreAEl.textContent=scoreA;}else{scoreB+=10;scoreBEl.textContent=scoreB;}};
for(const btn of document.querySelectorAll('.minus'))btn.onclick=e=>{const t=e.currentTarget.dataset.team;if(t==='A'){scoreA=Math.max(0,scoreA-10);scoreAEl.textContent=scoreA;}else{scoreB=Math.max(0,scoreB-10);scoreBEl.textContent=scoreB;}};

const xEls=document.querySelectorAll('#xContainer .x');
function paintStrikes(){xEls.forEach((el,i)=>el.classList.toggle('active',i<strikes));}
document.getElementById('addX').onclick=()=>{strikes=Math.min(3,strikes+1);paintStrikes();document.getElementById('audio-buzz').play();};
document.getElementById('removeX').onclick=()=>{strikes=Math.max(0,strikes-1);paintStrikes();};
document.getElementById('clearX').onclick=()=>{strikes=0;paintStrikes();};
document.getElementById('buzz').onclick=()=>document.getElementById('audio-buzz').play();
document.getElementById('ding').onclick=()=>document.getElementById('audio-ding').play();

document.getElementById('lockClicks').onchange=e=>lockClicks=e.target.checked;
const modal=document.getElementById('modal');
document.getElementById('peek').onclick=()=>modal.classList.remove('hidden');
document.getElementById('closeModal').onclick=()=>modal.classList.add('hidden');
modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.add('hidden');});
//document.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='p'){modal.classList.toggle('hidden');}});
document.addEventListener('keydown', (e) => {
  // Si estás escribiendo en algo editable, NO usar atajos
  const target = e.target;
  const isTyping =
    target.isContentEditable ||
    ['INPUT','TEXTAREA','SELECT'].includes(target.tagName);

  if (isTyping) return;  // <-- evita que 'p', 'x', espacio, etc. hagan cosas

  // ... aquí deja tus atajos tal como estaban ...
  // if(key>='1' && key<='8') ...
  // else if (key === 'p') ...
  // etc.
});

loadQuestions();
