const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const scenes = $$('.scene');
function go(id){
  scenes.forEach(s => s.classList.toggle('active', s.id === id));
  window.scrollTo({top:0, behavior:'smooth'});
  if (['timeline','book','future','letter','finale'].includes(id)) {
    document.body.classList.add('royal-bg-active');
    startPetals();
  } else {
    document.body.classList.remove('royal-bg-active');
    stopPetals();
  }
  if (id === 'book') {
    setTimeout(() => setupBeachBackground(), 100);
  }
}

(function buildStarfield(){
  const root = $('#starfield');
  if (!root) return;
  for(let i = 0; i < 120; i++){
    const s = document.createElement('i');
    s.style.cssText = `position:absolute;left:${Math.random()*100}%;top:${Math.random()*100}%;width:${Math.random()<.15?3:1}px;height:${Math.random()<.15?3:1}px;border-radius:50%;background:#fff;opacity:${.15 + Math.random()*.65};animation:twinkle ${2 + Math.random()*5}s ease-in-out infinite alternate;`;
    root.append(s);
  }
})();
const styleEl = document.createElement('style');
styleEl.textContent = '@keyframes twinkle{to{opacity:.08;transform:scale(.5)}}';
document.head.append(styleEl);

const petalsBg = $('#petalsBg');
let petalInterval = null;

function startPetals(){
  if (!petalsBg) return;
  petalsBg.classList.add('active');
  if (petalInterval) return;
  for (let i = 0; i < 20; i++) createRose(true);
  petalInterval = setInterval(() => createRose(false), 800);
}
function stopPetals(){
  if (!petalsBg) return;
  petalsBg.classList.remove('active');
  if (petalInterval) { clearInterval(petalInterval); petalInterval = null; }
  petalsBg.innerHTML = '';
}
function createRose(initial){
  if (!petalsBg) return;
  const rose = document.createElement('div');
  rose.className = 'rose';
  rose.style.left = Math.random() * 100 + '%';
  const size = 14 + Math.random() * 22;
  rose.style.width = size + 'px';
  rose.style.height = size + 'px';
  rose.style.animationDuration = (8 + Math.random() * 8) + 's';
  rose.style.animationDelay = initial ? (Math.random() * 6) + 's' : '0s';
  petalsBg.appendChild(rose);
  setTimeout(() => rose.remove(), 16000);
}

function setupBeachBackground(){
  const bookScene = document.getElementById('book');
  if (!bookScene) return;
  bookScene.style.background = 'linear-gradient(180deg, #87CEEB 0%, #B0E0E6 25%, #F0E68C 50%, #FFE4B5 60%, #4682B4 70%, #2E5C8A 100%)';
  bookScene.style.backgroundColor = '#87CEEB';
  
  const drops = document.getElementById('waterDrops');
  if (drops && drops.children.length === 0) {
    for (let i = 0; i < 30; i++) {
      const drop = document.createElement('i');
      drop.style.left = Math.random() * 100 + '%';
      drop.style.animationDuration = (3 + Math.random() * 4) + 's';
      drop.style.animationDelay = Math.random() * 5 + 's';
      drop.style.width = (2 + Math.random() * 4) + 'px';
      drop.style.height = (6 + Math.random() * 10) + 'px';
      drops.appendChild(drop);
    }
  }
  
  const screenDrops = document.getElementById('screenDrops');
  if (screenDrops && screenDrops.children.length === 0) {
    for (let i = 0; i < 6; i++) {
      const drop = document.createElement('i');
      drop.style.left = (10 + i * 15 + Math.random() * 8) + '%';
      drop.style.animationDuration = (4 + Math.random() * 3) + 's';
      drop.style.animationDelay = (i * 0.8) + 's';
      screenDrops.appendChild(drop);
    }
  }
}

$('#beginBtn').addEventListener('click', () => go('journey'));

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

    setTimeout(() => { if (indiaMapImg) indiaMapImg.style.opacity = '1'; }, 1200);
    setTimeout(() => {
      if (tnBorder)    tnBorder.setAttribute('opacity', '1');
      if (tnHighlight) tnHighlight.setAttribute('opacity', '1');
      if (tnDot)       tnDot.setAttribute('opacity', '1');
      if (tnLabel)     tnLabel.setAttribute('opacity', '1');
    }, 2600);
    setTimeout(() => { if (pin) pin.style.opacity = '1'; }, 3200);
    setTimeout(() => {
      if (stage) {
        stage.style.transition = 'transform 2s cubic-bezier(.6,0,.4,1), opacity 1.5s ease';
        stage.style.transformOrigin = '41% 85%';
        stage.style.transform = 'scale(4)';
      }
      if (tnLabel) tnLabel.style.opacity = '0';
      if (tnDot) { tnDot.setAttribute('r', '12'); tnDot.style.filter = 'drop-shadow(0 0 25px #ffd47a)'; }
      if (pin) pin.style.opacity = '0';
      if (tnHighlight) tnHighlight.style.opacity = '0';
    }, 3800);
    setTimeout(() => {
      if (stage) { stage.style.transition = 'opacity 1s ease'; stage.style.opacity = '0'; }
      if (copy) copy.style.opacity = '0';
      document.body.style.background = '#000';
    }, 5200);
    setTimeout(() => {
      document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
      const birthScene = document.getElementById('birth');
      if (birthScene) birthScene.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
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

$$('[data-next]').forEach(btn => {
  btn.addEventListener('click', () => go(btn.dataset.next));
});

// ===== FULL SCREEN HEAVY FIREWORKS SHOW =====
const crackerCanvas = $('#crackerCanvas');
let crackerCtx = null;
let crackerParticles = [];
let crackerRockets = [];
let crackerAnimId = null;
let crackerActive = false;
let crackerStartTime = 0;
let crackerWidth = window.innerWidth;
let crackerHeight = window.innerHeight;
let lastRocketTime = 0;
let lastBurstTime = 0;
const FIREWORK_DURATION = 6000;
let faceRevealDone = false;

function initCrackerCanvas(){
  if (!crackerCanvas) return;
  crackerCanvas.style.display = 'block';
  crackerCanvas.style.position = 'fixed';
  crackerCanvas.style.left = '0';
  crackerCanvas.style.top = '0';
  crackerCanvas.style.width = '100vw';
  crackerCanvas.style.height = '100vh';
  crackerCanvas.style.zIndex = '99999';
  crackerCanvas.style.pointerEvents = 'none';
  crackerCanvas.style.background = '#000';
  crackerCtx = crackerCanvas.getContext('2d');
  resizeCrackerCanvas();
  crackerCtx.fillStyle = '#000';
  crackerCtx.fillRect(0, 0, crackerWidth, crackerHeight);
}

function resizeCrackerCanvas(){
  if (!crackerCanvas) return;
  crackerWidth = window.innerWidth;
  crackerHeight = window.innerHeight;
  crackerCanvas.width = crackerWidth;
  crackerCanvas.height = crackerHeight;
}

window.addEventListener('resize', resizeCrackerCanvas);

const crackerColors = ['#ffffff','#ffe9a6','#ffd166','#ffb347','#ff5e7e','#ff1744','#c77dff','#70d6ff','#80ffdb','#ff9f1c','#f8f7ff','#ff00cc','#00e5ff','#adff2f','#ffea00'];

function randomFireworkColor(){
  return crackerColors[Math.floor(Math.random() * crackerColors.length)];
}

function spawnRocket(){
  const x = crackerWidth * (0.04 + Math.random() * 0.92);
  const targetY = crackerHeight * (0.08 + Math.random() * 0.55);
  const color = randomFireworkColor();
  crackerRockets.push({
    x: x,
    y: crackerHeight + 10,
    vx: (Math.random() - 0.5) * 2.5,
    vy: -(10 + Math.random() * 5),
    targetY: targetY,
    color: color,
    trail: [],
    life: 1
  });
}

function drawRocket(rocket){
  const ctx = crackerCtx;
  rocket.trail.push({ x: rocket.x, y: rocket.y });
  if (rocket.trail.length > 12) rocket.trail.shift();
  for (let i = 0; i < rocket.trail.length; i++) {
    const point = rocket.trail[i];
    const alpha = i / rocket.trail.length;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = rocket.color;
    ctx.shadowBlur = 14;
    ctx.shadowColor = rocket.color;
    ctx.beginPath();
    ctx.arc(point.x, point.y, 2 * alpha, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#ffffff';
  ctx.shadowBlur = 18;
  ctx.shadowColor = rocket.color;
  ctx.beginPath();
  ctx.arc(rocket.x, rocket.y, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
}

function createFireworkBurst(x, y, color){
  const count = 150 + Math.floor(Math.random() * 100);
  const angleOffset = Math.random() * Math.PI * 2;
  const speed = 3 + Math.random() * 5;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i / count) + angleOffset;
    const velocity = speed * (0.4 + Math.random() * 0.9);
    crackerParticles.push({
      x: x, y: y, oldX: x, oldY: y,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity,
      gravity: 0.035 + Math.random() * 0.055,
      drag: 0.982 + Math.random() * 0.012,
      color: Math.random() < 0.2 ? '#ffffff' : color,
      size: 1 + Math.random() * 2.2,
      life: 1,
      decay: 0.009 + Math.random() * 0.009,
      twinkle: Math.random() * Math.PI * 2
    });
  }
}

function createRingBurst(x, y, color){
  const count = 100 + Math.floor(Math.random() * 50);
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 4 + Math.random() * 2;
    crackerParticles.push({
      x: x, y: y, oldX: x, oldY: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      gravity: 0.025,
      drag: 0.985,
      color: Math.random() < 0.25 ? '#ffffff' : color,
      size: 1.2 + Math.random() * 1.5,
      life: 1,
      decay: 0.012 + Math.random() * 0.008,
      twinkle: Math.random() * Math.PI * 2
    });
  }
}

function createMultiBurst(){
  const numberOfBursts = 2 + Math.floor(Math.random() * 3);
  for (let i = 0; i < numberOfBursts; i++) {
    const x = crackerWidth * (0.05 + Math.random() * 0.9);
    const y = crackerHeight * (0.08 + Math.random() * 0.55);
    const color = randomFireworkColor();
    if (Math.random() < 0.35) createRingBurst(x, y, color);
    else createFireworkBurst(x, y, color);
  }
}

function updateFireworks(){
  const ctx = crackerCtx;
  const now = performance.now();

  if (now - lastRocketTime > 160) {
    spawnRocket();
    if (Math.random() < 0.7) spawnRocket();
    lastRocketTime = now;
  }

  if (now - lastBurstTime > 260) {
    createMultiBurst();
    lastBurstTime = now;
  }

  crackerRockets.forEach(rocket => {
    rocket.x += rocket.vx;
    rocket.y += rocket.vy;
    rocket.vy += 0.045;
    drawRocket(rocket);
    if (rocket.y <= rocket.targetY || rocket.vy >= -1) {
      if (Math.random() < 0.5) createRingBurst(rocket.x, rocket.y, rocket.color);
      else createFireworkBurst(rocket.x, rocket.y, rocket.color);
      rocket.life = 0;
    }
  });
  crackerRockets = crackerRockets.filter(rocket => rocket.life > 0);

  crackerParticles.forEach(p => {
    p.oldX = p.x;
    p.oldY = p.y;
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= p.drag;
    p.vy = p.vy * p.drag + p.gravity;
    p.life -= p.decay;
    p.twinkle += 0.18;
    if (p.life <= 0) return;
    const flicker = 0.65 + Math.sin(p.twinkle) * 0.35;
    ctx.globalAlpha = Math.max(0, p.life) * flicker;
    ctx.strokeStyle = p.color;
    ctx.lineWidth = Math.max(0.5, p.size * p.life);
    ctx.shadowBlur = 12;
    ctx.shadowColor = p.color;
    ctx.beginPath();
    ctx.moveTo(p.oldX, p.oldY);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(p.x, p.y, Math.max(0.5, p.size * p.life * 0.55), 0, Math.PI * 2);
    ctx.fill();
  });
  crackerParticles = crackerParticles.filter(p => p.life > 0);
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
}

// ===== PHOTO DOTS — NEAT =====
let faceParticles = [];
let faceStartTime = 0;

function revealPhotoInDots(){
  console.log('📸 revealPhotoInDots() called');
  const img = new Image();
  img.src = 'assets/photos/1.jpg';
  
  img.onload = () => {
    console.log('✅ 1.jpg loaded!');
    const w = crackerWidth, h = crackerHeight;
    const cx = w/2, cy = h/2;
    
    const off = document.createElement('canvas');
    off.width = 100;
    off.height = 100;
    const octx = off.getContext('2d');
    
    const aspect = img.width / img.height;
    let dw = 100, dh = 100;
    if (aspect > 1) { dw = 100; dh = 100 / aspect; }
    else { dh = 100; dw = 100 * aspect; }
    const dx = (100 - dw) / 2;
    const dy = (100 - dh) / 2;
    octx.drawImage(img, dx, dy, dw, dh);
    
    const data = octx.getImageData(0, 0, 100, 100).data;
    const maxSize = Math.min(w, h) * 0.85;
    let dotCount = 0;
    
    faceParticles = [];
    for (let y = 0; y < 100; y += 1) {
      for (let x = 0; x < 100; x += 1) {
        const i = (y * 100 + x) * 4;
        const r = data[i], g = data[i+1], b = data[i+2], a = data[i+3];
        const brightness = (r + g + b) / 3;
        if (a > 100 && brightness > 40) {
          const px = cx + (x / 100 - 0.5) * maxSize;
          const py = cy + (y / 100 - 0.5) * maxSize;
          const br = Math.min(255, Math.floor(r * 1.2));
          const bg = Math.min(255, Math.floor(g * 1.2));
          const bb = Math.min(255, Math.floor(b * 1.2));
          faceParticles.push({
            x: px,
            y: py,
            color: 'rgb(' + br + ',' + bg + ',' + bb + ')',
            size: 3.5
          });
          dotCount++;
        }
      }
    }
    faceStartTime = performance.now();
    console.log('📸 Neat dots created:', dotCount);
  };
  
  img.onerror = () => {
    console.error('❌ 1.jpg FAILED! Check assets/photos/1.jpg');
  };
}

function drawFaceDots(now){
  if (faceParticles.length === 0) return;
  const age = now - faceStartTime;
  const ctx = crackerCtx;
  let alpha = 1;
  if (age > 10000) alpha = Math.max(0, 1 - (age - 10000) / 1000);
  if (alpha <= 0) return;
  
  ctx.globalAlpha = alpha;
  faceParticles.forEach(p => {
    ctx.fillStyle = p.color;
    ctx.shadowBlur = 8;
    ctx.shadowColor = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.shadowBlur = 0;
  ctx.globalAlpha = 1;
}

function animateCrackers(now){
  if (!crackerCtx) return;
  
  crackerCtx.fillStyle = 'rgba(0,0,0,1)';
  crackerCtx.fillRect(0, 0, crackerWidth, crackerHeight);

  const elapsed = now - crackerStartTime;

  if (elapsed < FIREWORK_DURATION) {
    updateFireworks();
  } else if (!faceRevealDone) {
    faceRevealDone = true;
    revealPhotoInDots();
  }

  drawFaceDots(now);

  if (crackerActive) {
    crackerAnimId = requestAnimationFrame(animateCrackers);
  }
}

function startCrackers(){
  stopCrackers();
  if (!crackerCanvas) return;
  initCrackerCanvas();
  crackerActive = true;
  crackerParticles = [];
  crackerRockets = [];
  faceParticles = [];
  faceRevealDone = false;
  crackerStartTime = performance.now();
  lastRocketTime = 0;
  lastBurstTime = 0;
  crackerAnimId = requestAnimationFrame(animateCrackers);
}

function stopCrackers(){
  crackerActive = false;
  crackerParticles = [];
  crackerRockets = [];
  faceParticles = [];
  if (crackerAnimId) {
    cancelAnimationFrame(crackerAnimId);
    crackerAnimId = null;
  }
  if (crackerCtx && crackerCanvas) {
    crackerCtx.clearRect(0, 0, crackerWidth, crackerHeight);
  }
  if (crackerCanvas) crackerCanvas.style.display = 'none';
}

// ===== CANDLE BLOW =====
const cakePrompt = $('#cakePrompt');
const flame = $('#flame');
let candleTimer = null;

const smokeStyle = document.createElement('style');
smokeStyle.textContent = `
@keyframes candleSmokeRise {
  0% { opacity: 0.65; transform: translate(-50%, 0) scale(0.5); filter: blur(2px); }
  100% { opacity: 0; transform: translate(-50%, -55px) scale(2.2); filter: blur(9px); }
}
.candle-smoke-puff {
  position: fixed; width: 13px; height: 13px; border-radius: 50%;
  background: rgba(220,220,220,0.65); pointer-events: none;
  z-index: 1000; animation: candleSmokeRise 1.5s ease-out forwards;
}`;
document.head.append(smokeStyle);

function createCandleSmoke(){
  if (!flame) return;
  const rect = flame.getBoundingClientRect();
  for(let i = 0; i < 4; i++){
    const smoke = document.createElement('i');
    smoke.className = 'candle-smoke-puff';
    smoke.style.left = (rect.left + rect.width / 2 + (Math.random() - 0.5) * 8) + 'px';
    smoke.style.top = (rect.top + rect.height / 2) + 'px';
    smoke.style.animationDelay = (i * 0.13) + 's';
    document.body.appendChild(smoke);
    setTimeout(() => smoke.remove(), 1900);
  }
}

function startCakeSequence(){
  clearTimeout(candleTimer);
  if (!cakePrompt) return;
  if (flame){
    flame.style.transition = 'none';
    flame.style.opacity = '1';
    flame.style.transform = 'scale(1)';
  }
  cakePrompt.textContent = 'Close your eyes, make a wish…';
  candleTimer = setTimeout(() => {
    if (flame){
      createCandleSmoke();
      flame.style.transition = 'opacity .5s ease, transform .5s ease';
      flame.style.opacity = '0';
      flame.style.transform = 'scale(0)';
    }
    if (cakePrompt) cakePrompt.textContent = 'Now, please cut the cake.';
  }, 2000);
}

const cakeEl = $('#cake');
if (cakeEl) {
  new MutationObserver(() => {
    if (cakeEl.classList.contains('active')) startCakeSequence();
  }).observe(cakeEl, {attributes:true, attributeFilter:['class']});
}

$('#cutBtn').addEventListener('click', () => {
  if (cakeEl.classList.contains('cake-cut')) return;
  clearTimeout(candleTimer);
  cakeEl.classList.add('cake-cut');
  cakePrompt.textContent = 'A sweet new chapter begins!';

  const confetti = $('#confetti');
  for (let i = 0; i < 70; i++) {
    const p = document.createElement('i');
    p.style.left = Math.random()*100+'%';
    p.style.top = Math.random()*20+'%';
    p.style.animationDelay = Math.random()*.6+'s';
    p.style.background = ['#d9bd80','#f4d995','#e2a7a6','#b9a2d7','#fff'][Math.floor(Math.random()*5)];
    p.style.transform = 'rotate(' + (Math.random()*180) + 'deg)';
    confetti.append(p);
  }

  startCrackers();

  // 17s tarvata timeline (6s fireworks + 10s face + 1s transition)
  setTimeout(() => {
    stopCrackers();
    go('timeline');
  }, 17000);
});

// ===== BOOK =====
let page = 1;
const captions = [
  'A little moment, a forever memory.',
  'A smile worth saving.',
  'One more page of your story.',
  'A day to remember.',
  'A beautiful piece of you.'
];

function showPage(){
  const img = $('#bookImage');
  const placeholder = $('#bookImagePlaceholder');
  if (!img) return;
  $('#bookPageNum').textContent = String(page).padStart(2,'0') + ' / 20';
  $('#pageProgress').style.width = (page/20*100) + '%';
  $('#bookCaption').textContent = captions[(page-1) % captions.length];
  img.classList.remove('loaded');
  img.src = 'assets/photos/' + page + '.jpg';
  img.onload = () => { img.classList.add('loaded'); placeholder.style.display = 'none'; };
  img.onerror = () => { img.classList.remove('loaded'); placeholder.style.display = 'flex'; };
  $('#prevPage').disabled = page === 1;
  $('#nextPage').disabled = page === 20;
  $('#prevPage').style.opacity = page === 1 ? .35 : 1;
  $('#nextPage').style.opacity = page === 20 ? .35 : 1;

  const futureBtn = $('#futureBtn');
  if (futureBtn) {
    if (page === 20) {
      futureBtn.classList.remove('hidden');
      futureBtn.style.display = 'inline-block';
      futureBtn.style.visibility = 'visible';
      futureBtn.style.opacity = '1';
    } else {
      futureBtn.classList.add('hidden');
      futureBtn.style.display = 'none';
    }
  }
}

const bookHearts = $('#bookHearts');
const bookImageWrap = $('#bookImageWrap');
if (bookImageWrap) {
  bookImageWrap.addEventListener('click', (e) => {
    if (!bookHearts) return;
    const rect = bookHearts.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    for (let i = 0; i < 12; i++) {
      const heart = document.createElement('i');
      heart.textContent = '❤';
      heart.style.left = x+'px';
      heart.style.top = y+'px';
      heart.style.fontSize = (14+Math.random()*16)+'px';
      heart.style.color = ['#ff6b9d','#ff1493','#ffb6c1','#ff69b4','#d9bd80'][Math.floor(Math.random()*5)];
      heart.style.setProperty('--hx',(Math.random()-.5)*100+'px');
      bookHearts.appendChild(heart);
      setTimeout(()=>heart.remove(), 2500);
    }
  });
}

let autoHeartInterval = null;
const bookSceneEl = $('#book');
if (bookSceneEl) {
  new MutationObserver(() => {
    if (bookSceneEl.classList.contains('active')) {
      showPage();
      if (!autoHeartInterval) {
        autoHeartInterval = setInterval(() => {
          if (!bookHearts) return;
          const heart = document.createElement('i');
          heart.textContent = '❤';
          heart.style.left = Math.random()*100+'%';
          heart.style.bottom = '0';
          heart.style.top = 'auto';
          heart.style.fontSize = (12+Math.random()*12)+'px';
          heart.style.color = ['#ff6b9d','#ff1493','#ffb6c1','#ff69b4','#d9bd80'][Math.floor(Math.random()*5)];
          heart.style.setProperty('--hx',(Math.random()-.5)*40+'px');
          heart.style.animation = 'bookHeartFloat 3s ease-out forwards';
          bookHearts.appendChild(heart);
          setTimeout(()=>heart.remove(), 3000);
        }, 800);
      }
    } else {
      if (autoHeartInterval) { clearInterval(autoHeartInterval); autoHeartInterval = null; }
    }
  }).observe(bookSceneEl, {attributes:true, attributeFilter:['class']});
}

$('#prevPage').addEventListener('click', ()=>{ if(page>1){page--; showPage();} });
$('#nextPage').addEventListener('click', ()=>{ if(page<20){page++; showPage();} });
$('#futureBtn').addEventListener('click', ()=>go('future'));

// ===== LETTER HEARTS =====
const letterHearts = $('#letterHearts');
let letterHeartInterval = null;
const letterSceneEl = $('#letter');
if (letterSceneEl) {
  new MutationObserver(() => {
    if (letterSceneEl.classList.contains('active')) {
      if (!letterHeartInterval) {
        letterHeartInterval = setInterval(() => {
          if (!letterHearts) return;
          const heart = document.createElement('i');
          heart.textContent = '❤';
          heart.style.left = Math.random()*100+'%';
          heart.style.bottom = '0';
          heart.style.color = ['#ff6b9d','#ff1493','#ffb6c1','#ff69b4','#d9bd80'][Math.floor(Math.random()*5)];
          heart.style.animationDuration = (3+Math.random()*3)+'s';
          letterHearts.appendChild(heart);
          setTimeout(()=>heart.remove(), 4000);
        }, 600);
      }
    } else {
      if (letterHeartInterval) { clearInterval(letterHeartInterval); letterHeartInterval = null; }
    }
  }).observe(letterSceneEl, {attributes:true, attributeFilter:['class']});
}

// ===== RESTART =====
$('#restart').addEventListener('click', () => {
  page = 1;
  if (cakeEl) cakeEl.classList.remove('cake-cut');
  if ($('#confetti')) $('#confetti').innerHTML = '';
  $('#futureBtn').classList.add('hidden');
  $('#futureBtn').style.display = 'none';
  stopCrackers();
  stopPetals();
  document.body.classList.remove('royal-bg-active');
  go('welcome');
});

// ===== AUDIO =====
let audio = null, playing = false;
$('#soundToggle').addEventListener('click', async () => {
  if (!audio) {
    audio = new Audio('assets/audio/ambient.mp3');
    audio.loop = true;
    audio.volume = .32;
  }
  try {
    if (!playing) {
      await audio.play(); playing = true;
      $('#soundToggle span').textContent = 'Sound on';
    } else {
      audio.pause(); playing = false;
      $('#soundToggle span').textContent = 'Sound off';
    }
  } catch(e) {
    $('#soundToggle span').textContent = 'Add ambient.mp3';
  }
});
