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

// ===== Zoom sequence (MAP — SAME, NO CHANGE) =====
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

// ===== REAL DIWALI CRACKERS (Canvas) =====
const crackerCanvas = $('#crackerCanvas');
let crackerCtx = null;
let crackerParticles = [];
let crackerAnimationId = null;
let crackerActive = false;

function initCrackerCanvas(){
  if (!crackerCanvas) return;
  crackerCanvas.style.display = 'block';
  crackerCtx = crackerCanvas.getContext('2d');
  resizeCrackerCanvas();
  window.addEventListener('resize', resizeCrackerCanvas);
}

function resizeCrackerCanvas(){
  if (!crackerCanvas) return;
  crackerCanvas.width = window.innerWidth;
  crackerCanvas.height = window.innerHeight;
}

class CrackerParticle {
  constructor(x, y, color, type) {
    this.x = x; this.y = y; this.color = color; this.type = type;
    this.life = 1;
    
    if (type === 'rocket') {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.6;
      const speed = 7 + Math.random() * 4;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.gravity = 0.12;
      this.decay = 0.01;
      this.size = 2 + Math.random() * 2;
    } else if (type === 'spark') {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 7;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.gravity = 0.1;
      this.decay = 0.015 + Math.random() * 0.015;
      this.size = 1.5 + Math.random() * 2.5;
    } else if (type === 'fountain') {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.0;
      const speed = 5 + Math.random() * 5;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.gravity = 0.18;
      this.decay = 0.012;
      this.size = 2 + Math.random() * 2.5;
    } else if (type === 'chakra') {
      const angle = Math.random() * Math.PI * 2;
      this.vx = Math.cos(angle) * 3;
      this.vy = Math.sin(angle) * 3;
      this.gravity = 0.04;
      this.decay = 0.008;
      this.size = 2 + Math.random() * 2;
      this.angle = angle;
      this.spin = 0.08 + Math.random() * 0.08;
      this.radius = 3 + Math.random() * 3;
    }
  }
  
  update() {
    if (this.type === 'chakra') {
      this.angle += this.spin;
      this.vx = Math.cos(this.angle) * 3;
      this.vy = Math.sin(this.angle) * 3;
    }
    this.x += this.vx;
    this.y += this.vy;
    this.vy += this.gravity;
    this.life -= this.decay;
  }
  
  draw(ctx) {
    if (this.life <= 0) return;
    ctx.globalAlpha = Math.max(0, this.life);
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 12;
    ctx.shadowColor = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * this.life, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
  }
}

const crackerColors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#ff9f1c', '#ff1493', '#d9bd80', '#f4d995', '#e2a7a6', '#b9a2d7', '#fff', '#ff4500', '#00ff88', '#ff69b4'];

function spawnRocket(x, y) {
  const color = crackerColors[Math.floor(Math.random() * crackerColors.length)];
  for (let i = 0; i < 15; i++) {
    crackerParticles.push(new CrackerParticle(x, y, color, 'rocket'));
  }
  setTimeout(() => {
    burstAt(x + (Math.random() - 0.5) * 150, y - 250 - Math.random() * 150);
  }, 700);
}

function burstAt(x, y) {
  const color = crackerColors[Math.floor(Math.random() * crackerColors.length)];
  const count = 60 + Math.floor(Math.random() * 40);
  for (let i = 0; i < count; i++) {
    crackerParticles.push(new CrackerParticle(x, y, color, 'spark'));
  }
}

function spawnFountain(x, y) {
  const color = crackerColors[Math.floor(Math.random() * crackerColors.length)];
  for (let i = 0; i < 10; i++) {
    crackerParticles.push(new CrackerParticle(x + (Math.random() - 0.5) * 40, y, color, 'fountain'));
  }
}

function spawnChakra(x, y) {
  const color = crackerColors[Math.floor(Math.random() * crackerColors.length)];
  for (let i = 0; i < 25; i++) {
    crackerParticles.push(new CrackerParticle(x, y, color, 'chakra'));
  }
}

function animateCrackers() {
  if (!crackerCtx) return;
  crackerCtx.fillStyle = 'rgba(0,0,0,0.12)';
  crackerCtx.fillRect(0, 0, crackerCanvas.width, crackerCanvas.height);
  
  crackerParticles = crackerParticles.filter(p => p.life > 0);
  crackerParticles.forEach(p => { p.update(); p.draw(crackerCtx); });
  
  if (crackerActive && Math.random() < 0.1) {
    const rand = Math.random();
    const w = crackerCanvas.width, h = crackerCanvas.height;
    if (rand < 0.4) spawnRocket(w * (0.1 + Math.random() * 0.8), h);
    else if (rand < 0.7) spawnFountain(w * (0.1 + Math.random() * 0.8), h);
    else spawnChakra(w * (0.2 + Math.random() * 0.6), h * (0.2 + Math.random() * 0.5));
  }
  
  crackerAnimationId = requestAnimationFrame(animateCrackers);
}

function startCrackers() {
  initCrackerCanvas();
  crackerActive = true;
  if (!crackerAnimationId) animateCrackers();
}

function stopCrackers() {
  crackerActive = false;
}

// ===== Cake logic =====
const cakePrompt = $('#cakePrompt');
const flame = $('#flame');
const heartsBg = $('#heartsBg');
const roseGoldOverlay = $('#roseGoldOverlay');
const friendQuote = $('#friendQuote');
let candleTimer = null;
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

function createHearts(){
  if (!heartsBg) return;
  heartsBg.innerHTML = '';
  const heartColors = ['#ffb6c1', '#ffc0cb', '#ff69b4', '#ff1493', '#db7093', '#d9bd80'];
  for (let i = 0; i < 20; i++) {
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

    // Real Diwali crackers
    startCrackers();
    
    // Hearts
    if (heartsBg) {
      heartsBg.classList.add('active');
      createHearts();
      heartInterval = setInterval(createHearts, 4000);
    }
    
    // Rose gold + quotes after 1.5s
    setTimeout(() => startQuotes(), 1500);

    // 5s tarvata timeline — royal mode
    setTimeout(() => {
      stopCrackers();
      if (heartsBg) heartsBg.classList.remove('active');
      if (roseGoldOverlay) roseGoldOverlay.classList.remove('active');
      if (friendQuote) friendQuote.classList.remove('show');
      clearInterval(heartInterval);
      clearInterval(quoteInterval);
      if (crackerCanvas) crackerCanvas.style.display = 'none';
      go('timeline');
    }, 5000);
  });
}

// ===== Book logic (side-by-side + hearts on click) =====
let page = 1;
const captions = [
  'A little moment, a forever memory.',
  'A smile worth saving.',
  'One more page of your story.',
  'A day to remember.',
  'A beautiful piece of you.'
];

const bookImageWrap = $('#bookImageWrap');
const bookHearts = $('#bookHearts');

function showPage(){
  const img = $('#bookImage');
  const placeholder = $('#bookImagePlaceholder');
  if (!img) return;
  $('#bookPageNum').textContent = String(page).padStart(2,'0') + ' / 20';
  $('#pageProgress').style.width = (page / 20 * 100) + '%';
  $('#bookCaption').textContent = captions[(page - 1) % captions.length];

  img.classList.remove('loaded');
  img.src = `assets/photos/${page}.jpg`;
  img.onload = () => {
    img.classList.add('loaded');
    if (placeholder) placeholder.style.display = 'none';
  };
  img.onerror = () => {
    img.classList.remove('loaded');
    if (placeholder) placeholder.style.display = 'flex';
  };

  $('#prevPage').disabled = page === 1;
  $('#nextPage').disabled = page === 20;
  $('#prevPage').style.opacity = page === 1 ? .35 : 1;
  $('#nextPage').style.opacity = page === 20 ? .35 : 1;
  $('#futureBtn').classList.toggle('hidden', page !== 20);
}

// Hearts on image click
function spawnBookHearts(e){
  if (!bookHearts) return;
  const rect = bookHearts.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const clickY = e.clientY - rect.top;
  
  for (let i = 0; i < 12; i++) {
    const heart = document.createElement('i');
    heart.textContent = '❤';
    heart.style.left = clickX + 'px';
    heart.style.top = clickY + 'px';
    heart.style.fontSize = (14 + Math.random() * 16) + 'px';
    heart.style.color = ['#ff6b9d','#ff1493','#ffb6c1','#ff69b4','#d9bd80'][Math.floor(Math.random()*5)];
    heart.style.setProperty('--hx', (Math.random() - 0.5) * 100 + 'px');
    bookHearts.appendChild(heart);
    setTimeout(() => heart.remove(), 2500);
  }
}

if (bookImageWrap) {
  bookImageWrap.addEventListener('click', spawnBookHearts);
}

// Auto hearts floating (even without click)
let autoHeartInterval = null;
function startAutoHearts(){
  if (!bookHearts) return;
  if (autoHeartInterval) return;
  autoHeartInterval = setInterval(() => {
    const heart = document.createElement('i');
    heart.textContent = '❤';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.bottom = '0';
    heart.style.top = 'auto';
    heart.style.fontSize = (12 + Math.random() * 12) + 'px';
    heart.style.color = ['#ff6b9d','#ff1493','#ffb6c1','#ff69b4','#d9bd80'][Math.floor(Math.random()*5)];
    heart.style.setProperty('--hx', (Math.random() - 0.5) * 40 + 'px');
    heart.style.animation = 'bookHeartFloat 3s ease-out forwards';
    bookHearts.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }, 800);
}

const bookSceneEl = $('#book');
if (bookSceneEl) {
  const bookObserver = new MutationObserver(() => {
    if (bookSceneEl.classList.contains('active')) {
      showPage();
      startAutoHearts();
    } else {
      if (autoHeartInterval) { clearInterval(autoHeartInterval); autoHeartInterval = null; }
    }
  });
  bookObserver.observe(bookSceneEl, {attributes: true, attributeFilter: ['class']});
}

$('#prevPage').addEventListener('click', () => { if(page > 1){ page--; showPage(); } });
$('#nextPage').addEventListener('click', () => { if(page < 20){ page++; showPage(); } });
$('#futureBtn').addEventListener('click', () => go('future'));

// ===== Restart =====
const restart = $('#restart');
if (restart) {
  restart.addEventListener('click', () => {
    page = 1;
    if (cakeEl) cakeEl.classList.remove('cake-cut');
    if ($('#confetti')) $('#confetti').innerHTML = '';
    if ($('#futureBtn')) $('#futureBtn').classList.add('hidden');
    stopCrackers();
    if (crackerCanvas) crackerCanvas.style.display = 'none';
    if (heartsBg) heartsBg.classList.remove('active');
    if (roseGoldOverlay) roseGoldOverlay.classList.remove('active');
    if (friendQuote) friendQuote.classList.remove('show');
    clearInterval(heartInterval);
    clearInterval(quoteInterval);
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
