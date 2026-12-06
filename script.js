const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const scenes=$$('.scene');function go(id){scenes.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}
$('#beginBtn').addEventListener('click',()=>go('journey'));
$('#zoomBtn').addEventListener('click',()=>{const earth=$('.earth');earth.animate([{transform:'scale(1)'},{transform:'scale(2.4)',opacity:.0}],{duration:1500,easing:'ease-in'});setTimeout(()=>go('birth'),1100)});
$$('[data-next]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.next)));
let promptTimer=setTimeout(()=>{if($('#cake').classList.contains('active'))$('#cakePrompt').textContent='Your wish is safe with the stars. Now, please cut the cake.'},2000);
const cakeObserver=new MutationObserver(()=>{if($('#cake').classList.contains('active')){clearTimeout(promptTimer);promptTimer=setTimeout(()=>{$('#cakePrompt').textContent='Your wish is safe with the stars. Now, please cut the cake.'},2000)}});
cakeObserver.observe($('#cake'),{attributes:true,attributeFilter:['class']});
$('#cutBtn').addEventListener('click',()=>{if($('#cake').classList.contains('cake-cut'))return;$('#cake').classList.add('cake-cut');$('#cakePrompt').textContent='A sweet new chapter begins!';const c=$('#confetti');for(let i=0;i<65;i++){let p=document.createElement('i');p.style.left=Math.random()*100+'%';p.style.top=(Math.random()*20)+'%';p.style.animationDelay=Math.random()*.6+'s';p.style.transform=`rotate(${Math.random()*180}deg)`;c.append(p)}setTimeout(()=>go('timeline'),2600)});
let page=1;const captions=['A little moment, a forever memory.','A smile worth saving.','One more page of your story.','A day to remember.','A beautiful piece of you.'];
function showPage(){const img=$('#memoryPhoto'),placeholder=$('#photoPlaceholder');$('#pageNumber').textContent=String(page).padStart(2,'0')+' / 20';$('#pageProgress').style.width=(page/20*100)+'%';$('#pageCaption').textContent=captions[(page-1)%captions.length];img.classList.remove('loaded');img.src=`assets/photos/${page}.jpg`;img.onload=()=>{img.classList.add('loaded');placeholder.classList.add('hidden')};img.onerror=()=>{img.classList.remove('loaded');placeholder.classList.remove('hidden')};$('#prevPage').disabled=page===1;$('#nextPage').disabled=page===20;$('#prevPage').style.opacity=page===1?.35:1;$('#nextPage').style.opacity=page===20?.35:1;$('#futureBtn').classList.toggle('hidden',page!==20)}
$('#openBook').addEventListener('click',()=>{$('#openBook').classList.add('hidden');$('#bookView').classList.remove('hidden');showPage()});
$('#prevPage').addEventListener('click',()=>{if(page>1){page--;showPage()}});
$('#nextPage').addEventListener('click',()=>{if(page<20){page++;showPage()}});
$('#futureBtn').addEventListener('click',()=>go('future'));
$('#restart').addEventListener('click',()=>{page=1;$('#cake').classList.remove('cake-cut');$('#confetti').innerHTML='';$('#openBook').classList.remove('hidden');$('#bookView').classList.add('hidden');$('#futureBtn').classList.add('hidden');go('welcome')});
// A gentle, user-initiated ambient sound. Browsers require a click before audio can play.
let audio=null,playing=false;$('#soundToggle').addEventListener('click',async()=>{if(!audio){audio=new Audio('assets/audio/ambient.mp3');audio.loop=true;audio.volume=.32}try{if(!playing){await audio.play();playing=true;$('#soundToggle span').textContent='Sound on'}else{audio.pause();playing=false;$('#soundToggle span').textContent='Sound off'}}catch(e){$('#soundToggle span').textContent='Add ambient.mp3'}});
// Build a quiet field of stars without external libraries.
const starRoot=$('#stars');for(let i=0;i<75;i++){let s=document.createElement('i');s.style.cssText=`position:absolute;left:${Math.random()*100}%;top:${Math.random()*100}%;width:${Math.random()<.15?3:1}px;height:${Math.random()<.15?3:1}px;border-radius:50%;background:#fff;opacity:${.15+Math.random()*.65};animation:twinkle ${2+Math.random()*5}s ease-in-out infinite alternate`;starRoot.append(s)}
const style=document.createElement('style');style.textContent='@keyframes twinkle{to{opacity:.08;transform:scale(.5)}}';document.head.append(style);
