const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// ===== Scene navigation =====
const scenes = $$('.scene');
function go(id){
  scenes.forEach(s => s.classList.toggle('active', s.id === id));
  window.scrollTo({top:0, behavior:'smooth'});
}

// ===== Starfield background =====
(function buildStarfield(){
  const root = $('#starfield');
  if (!root) return;
  for(let i = 0; i < 120; i++){
    const s = document.createElement('i');
    s.style.cssText = `
      position:absolute;
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      width:${Math.random()<.15?3:1}px;
      height:${Math.random()<.15?3:1}px;
      border-radius:50%;
      background:#fff;
      opacity:${.15 + Math.random()*.65};
      animation:twinkle ${2 + Math.random()*5}s ease-in-out infinite alternate;
    `;
    root.append(s);
  }
})();
const styleEl = document.createElement('style');
styleEl.textContent = '@keyframes twinkle{to{opacity:.08;transform:scale(.5)}}';
document.head.append(styleEl);

// ===== BEGIN → Journey =====
const beginBtn = $('#beginBtn');
if (beginBtn) beginBtn.addEventListener('click', () => go('journey'));

// ===== Zoom sequence (MAP — SAME) =====
const zoomBtn = document.getElementById('zoomBtn');
if (zoomBtn) {
  zoomBtn.addEventListener('click', function () {
    const earthLayer  = document.getElementById('earthLayer');
    const indiaMapImg = document.getElementById('indiaMapImg');
    const tnDot       = document.getElementById('tnDot');
    const tnLabel     = document.getElementById('tnLabel');
    const tnBorder    = document.getElementById('tnBorder');
    const tnHighlight = document.getElementById('tnHighlight');
    const pin         = document.getElementById('pin');
    const stage       = document.getElementById('cosmosStage');
    const copy        = document.querySelector('#journey .journey-copy');

    if (!earthLayer) return;

    zoomBtn.disabled = true;
    zoomBtn.style.opacity = '.5';
    zoomBtn.style.pointerEvents = 'none';

    earthLayer.style.transform = 'scale(4)';
    earthLayer.style.opacity = '0';

    setTimeout(function () {
      if (indiaMapImg) indiaMapImg.style.opacity = '1';
    }, 1200);

    setTimeout(function () {
      if (tnBorder)    tnBorder.setAttribute('opacity', '1');
      if (tnHighlight) tnHighlight.setAttribute('opacity', '1');
      if (tnDot)       tnDot.setAttribute('opacity', '1');
      if (tnLabel)     tnLabel.setAttribute('opacity', '1');
    }, 2600);

    setTimeout(function () {
      if (pin) pin.style.opacity = '1';
    }, 3200);

    setTimeout(function () {
      if (stage) {
        stage.style.transition = 'transform 2s cubic-bezier(.6,0,.4,1), opacity 1.5s ease';
        stage.style.transformOrigin = '41% 85%';
        stage.style.transform = 'scale(4)';
      }
      if (tnLabel) tnLabel.style.opacity = '0';
      if (tnDot) {
        tnDot.setAttribute('r', '12');
        tnDot.style.filter = 'drop-shadow(0 0 25px #ffd47a)';
      }
      if (pin) pin.style.opacity = '0';
      if (tnHighlight) tnHighlight.style.opacity = '0';
    }, 3800);

    setTimeout(function () {
      if (stage) {
        stage.style.transition = 'opacity 1s ease';
        stage.style.opacity = '0';
      }
      if (copy) copy.style.opacity = '0';
      document.body.style.background = '#000';
    }, 5200);

    setTimeout(function () {
      document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
      const birthScene = document.getElementById('birth');
      if (birthScene) birthScene.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      setTimeout(function () {
        document.body.style.background = '';
        if (earthLayer) { earthLayer.style.transform = ''; earthLayer.style.opacity = ''; }
        if (indiaMapImg) indiaMapImg.style.opacity = '0';
        if (tnDot) { tnDot.setAttribute('opacity', '0'); tnDot.setAttribute('r', '6'); }
        if (tnLabel) tnLabel.setAttribute('opacity', '0');
        if (tnBorder) tnBorder.setAttribute('opacity', '0');
        if (tnHighlight) tnHighlight.setAttribute('opacity', '0');
        if (pin) pin.style.opacity = '0';
        if (stage) { stage.style.opacity = ''; stage.style.transform = ''; stage.style.transition = ''; stage.style.transformOrigin = ''; }
        if (copy) copy.style.opacity = '';
        zoomBtn.disabled = false;
        zoomBtn.style.opacity = '';
        zoomBtn.style.pointerEvents = '';
      }, 1500);
    }, 6300);
  });
}

// ===== Data-next buttons =====
$$('[data-next]').forEach(btn => {
  btn.addEventListener('click', () => go(btn.dataset.next));
});

// ===== Cake logic (FINAL) =====
const cakePrompt = $('#cakePrompt');
const flame = $('#flame');
const crackersBg = $('#crackersBg');
const heartsBg = $('#heartsBg');
const roseGoldOverlay = $('#roseGoldOverlay');
const friendQuote = $('#friendQuote');
let candleTimer = null;
let crackerInterval = null;
let heartInterval = null;
let quoteInterval = null;

const friendQuotes = [
  "Some friendships are written in the stars.",
  "A true friend is a gift you give yourself.",
  "Friendship is the golden thread that ties hearts together.",
  "Good friends are like stars — you don't always see them, but you know they're there.",
  "A friend is someone who knows the song in your heart.",
  "Better late than never — our friendship is proof.",
  "Here's to laughter, memories, and forever friends."
];
let quoteIndex = 0;

function startCakeSequence(){
  clearTimeout(candleTimer);
  clearInterval(crackerInterval);
  clearInterval(heartInterval);
  clearInterval(quoteInterval);
  
  if (!cakePrompt) return;
  cakePrompt.textContent = 'Close your eyes, make a wish…';
  
  candleTimer = setTimeout(() => {
    if (flame) {
      flame.style.transition = 'opacity .5s ease, transform .5s ease';
      flame.style.opacity = '0';
      flame.style.transform = 'scale(0)';
    }
    if (cakePrompt) cakePrompt.textContent = 'Now, please cut the cake.';
  }, 3000);
}

function createCrackers(){
  if (!crackersBg) return;
  crackersBg.innerHTML = '';
  
  const colors = ['#d9bd80', '#f4d995', '#e2a7a6', '#b9a2d7', '#ff6b6b', '#4ecdc4', '#ffe66d', '#ff9f1c', '#ff1493', '#fff'];
  
  for (let i = 0; i < 40; i++) {
    const cracker = document.createElement('i');
    const angle = (Math.PI * 2 / 40) * i;
    const distance = 300 + Math.random() * 400;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;
    
    cracker.style.left = '50%';
    cracker.style.top = '50%';
    cracker.style.background = colors[Math.floor(Math.random() * colors.length)];
    cracker.style.setProperty('--tx', tx + 'px');
    cracker.style.setProperty('--ty', ty + 'px');
    cracker.style.animationDelay = (Math.random() * 0.3) + 's';
    cracker.style.width = (10 + Math.random() * 12) + 'px';
    cracker.style.height = (10 + Math.random() * 12) + 'px';
    
    crackersBg.appendChild(cracker);
  }
}

function createHearts(){
  if (!heartsBg) return;
  heartsBg.innerHTML = '';
  
  const heartColors = ['#ffb6c1', '#ffc0cb', '#ff69b4', '#ff1493', '#db7093', '#d9bd80'];
  
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement('i');
    heart.textContent = '❤';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.bottom = '-50px';
    heart.style.fontSize = (20 + Math.random() * 30) + 'px';
    heart.style.color = heartColors[Math.floor(Math.random() * heartColors.length)];
    heart.style.animationDelay = (Math.random() * 4) + 's';
    heart.style.animationDuration = (3 + Math.random() * 3) + 's';
    
    heartsBg.appendChild(heart);
  }
}

function startQuotes(){
  if (!friendQuote || !roseGoldOverlay) return;
  roseGoldOverlay.classList.add('active');
  quoteIndex = 0;
  
  friendQuote.textContent = friendQuotes[0];
  friendQuote.classList.add('show');
  
  quoteInterval = setInterval(() => {
    friendQuote.classList.remove('show');
    setTimeout(() => {
      quoteIndex = (quoteIndex + 1) % friendQuotes.length;
      friendQuote.textContent = friendQuotes[quoteIndex];
      friendQuote.classList.add('show');
    }, 600);
  }, 3500);
}

const cakeEl = $('#cake');
if (cakeEl) {
  const cakeObserver = new MutationObserver(() => {
    if(cakeEl.classList.contains('active')) startCakeSequence();
  });
  cakeObserver.observe(cakeEl, {attributes: true, attributeFilter: ['class']});
}

// ===== Cut cake =====
const cutBtn = $('#cutBtn');
if (cutBtn) {
  cutBtn.addEventListener('click', () => {
    if(cakeEl.classList.contains('cake-cut')) return;
    cakeEl.classList.add('cake-cut');
    if (cakePrompt) cakePrompt.textContent = 'A sweet new chapter begins!';

    const confetti = $('#confetti');
    if (confetti) {
      for(let i = 0; i < 70; i++){
        const p = document.createElement('i');
        p.style.left = Math.random()*100 + '%';
        p.style.top = (Math.random()*20) + '%';
        p.style.animationDelay = Math.random()*.6 + 's';
        p.style.background = ['#d9bd80','#f4d995','#e2a7a6','#b9a2d7','#fff'][Math.floor(Math.random()*5)];
        p.style.transform = `rotate(${Math.random()*180}deg)`;
        confetti.append(p);
      }
    }

    if (crackersBg) {
      crackersBg.classList.add('active');
      createCrackers();
      crackerInterval = setInterval(createCrackers, 1800);
    }
    
    if (heartsBg) {
      heartsBg.classList.add('active');
      createHearts();
      heartInterval = setInterval(createHearts, 4000);
    }
    
    setTimeout(() => {
      startQuotes();
    }, 1000);

    setTimeout(() => {
      if (crackersBg) crackersBg.classList.remove('active');
      if (heartsBg) heartsBg.classList.remove('active');
      if (roseGoldOverlay) roseGoldOverlay.classList.remove('active');
      if (friendQuote) friendQuote.classList.remove('show');
      clearInterval(crackerInterval);
      clearInterval(heartInterval);
      clearInterval(quoteInterval);
      
      go('timeline');
    }, 5000);
  });
}

// ===== Book logic =====
let page = 1;
const captions = [
  'A little moment, a forever memory.',
  'A smile worth saving.',
  'One more page of your story.',
  'A day to remember.',
  'A beautiful piece of you.'
];

function showPage(){
  const img = $('#memoryPhoto');
  const placeholder = $('#photoPlaceholder');
  if (!img) return;
  $('#pageNumber').textContent = String(page).padStart(2,'0') + ' / 20';
  $('#pageProgress').style.width = (page / 20 * 100) + '%';
  $('#pageCaption').textContent = captions[(page - 1) % captions.length];

  img.classList.remove('loaded');
  img.src = `assets/photos/${page}.jpg`;
  img.onload = () => {
    img.classList.add('loaded');
    if (placeholder) placeholder.classList.add('hidden');
  };
  img.onerror = () => {
    img.classList.remove('loaded');
    if (placeholder) placeholder.classList.remove('hidden');
  };

  $('#prevPage').disabled = page === 1;
  $('#nextPage').disabled = page === 20;
  $('#prevPage').style.opacity = page === 1 ? .35 : 1;
  $('#nextPage').style.opacity = page === 20 ? .35 : 1;
  $('#futureBtn').classList.toggle('hidden', page !== 20);
}

const openBook = $('#openBook');
if (openBook) {
  openBook.addEventListener('click', () => {
    openBook.classList.add('hidden');
    $('#bookView').classList.remove('hidden');
    showPage();
  });
}

const prevPage = $('#prevPage');
if (prevPage) {
  prevPage.addEventListener('click', () => {
    if(page > 1){ page--; showPage(); }
  });
}

const nextPage = $('#nextPage');
if (nextPage) {
  nextPage.addEventListener('click', () => {
    if(page < 20){ page++; showPage(); }
  });
}

const futureBtn = $('#futureBtn');
if (futureBtn) {
  futureBtn.addEventListener('click', () => go('future'));
}

// ===== Restart =====
const restart = $('#restart');
if (restart) {
  restart.addEventListener('click', () => {
    page = 1;
    if (cakeEl) cakeEl.classList.remove('cake-cut');
    if ($('#confetti')) $('#confetti').innerHTML = '';
    if ($('#openBook')) $('#openBook').classList.remove('hidden');
    if ($('#bookView')) $('#bookView').classList.add('hidden');
    if ($('#futureBtn')) $('#futureBtn').classList.add('hidden');
    go('welcome');
  });
}

// ===== Audio =====
let audio = null;
let playing = false;
const soundToggle = $('#soundToggle');
if (soundToggle) {
  soundToggle.addEventListener('click', async () => {
    if(!audio){
      audio = new Audio('assets/audio/ambient.mp3');
      audio.loop = true;
      audio.volume = .32;
    }
    try{
      if(!playing){
        await audio.play();
        playing = true;
        soundToggle.querySelector('span').textContent = 'Sound on';
      } else {
        audio.pause();
        playing = false;
        soundToggle.querySelector('span').textContent = 'Sound off';
      }
    } catch(e){
      soundToggle.querySelector('span').textContent = 'Add ambient.mp3';
    }
  });
}
