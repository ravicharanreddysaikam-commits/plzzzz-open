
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

// ===== FIREWORKS + PHOTO DOT REVEAL =====

const crackerCanvas = $('#crackerCanvas');
let crackerCtx = null;
let crackerParticles = [];
let crackerAnimId = null;
let crackerActive = false;
let crackerStartTime = 0;

let portraitDots = [];
let portraitReady = false;
let portraitLoading = false;
let portraitNameY = 0;
let portraitStartTime = 0;

const fireworksColors = [
  '#ff3b81',
  '#ffd166',
  '#55e6ff',
  '#a78bfa',
  '#ffffff',
  '#ff914d',
  '#00ffcc'
];

function initCrackerCanvas(){
  if (!crackerCanvas) return;

  crackerCtx = crackerCanvas.getContext('2d');
  resizeCrackerCanvas();

  crackerCanvas.style.display = 'block';
  crackerCanvas.style.opacity = '1';
}

function resizeCrackerCanvas(){
  if (!crackerCanvas) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  crackerCanvas.width = window.innerWidth * dpr;
  crackerCanvas.height = window.innerHeight * dpr;

  crackerCanvas.style.width = window.innerWidth + 'px';
  crackerCanvas.style.height = window.innerHeight + 'px';

  if (crackerCtx) {
    crackerCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
}

window.addEventListener('resize', resizeCrackerCanvas);

class FireworkParticle {
  constructor(x, y, vx, vy, color, life, type = 'spark') {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.color = color;
    this.life = life;
    this.maxLife = life;
    this.type = type;
    this.gravity = type === 'rocket' ? 0.025 : 0.055;
    this.size = type === 'rocket' ? 2.5 : Math.random() * 2 + 1;
    this.targetY = y;
  }

  update(){
    this.x += this.vx;
    this.y += this.vy;
    this.vy += this.gravity;

    this.vx *= 0.992;
    this.vy *= 0.992;

    this.life--;
  }

  draw(){
    const alpha = Math.max(0, this.life / this.maxLife);

    crackerCtx.save();
    crackerCtx.globalAlpha = alpha;
    crackerCtx.fillStyle = this.color;
    crackerCtx.shadowBlur = 12;
    crackerCtx.shadowColor = this.color;

    crackerCtx.beginPath();
    crackerCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    crackerCtx.fill();

    crackerCtx.restore();
  }
}

function explodeFirework(x, y){
  const color = fireworksColors[
    Math.floor(Math.random() * fireworksColors.length)
  ];

  const count = 75 + Math.floor(Math.random() * 40);

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = Math.random() * 4.5 + 1.2;

    crackerParticles.push(
      new FireworkParticle(
        x,
        y,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        color,
        65 + Math.random() * 35
      )
    );
  }

  for (let i = 0; i < 20; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6;

    crackerParticles.push(
      new FireworkParticle(
        x,
        y,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        '#ffffff',
        35 + Math.random() * 30
      )
    );
  }
}

function spawnRocket(){
  const x = crackerCanvas.clientWidth * (0.12 + Math.random() * 0.76);
  const targetY = crackerCanvas.clientHeight * (0.12 + Math.random() * 0.42);

  const rocket = new FireworkParticle(
    x,
    crackerCanvas.clientHeight + 5,
    (Math.random() - 0.5) * 1.5,
    -(7 + Math.random() * 3),
    '#ffffff',
    120,
    'rocket'
  );

  rocket.targetY = targetY;
  crackerParticles.push(rocket);
}

function drawFireworks(now){
  const elapsed = now - crackerStartTime;
  const w = crackerCanvas.clientWidth;
  const h = crackerCanvas.clientHeight;

  // Fireworks display
  if (elapsed < 6500 && Math.random() < 0.075) {
    spawnRocket();
  }

  // Fade fireworks gradually
  if (elapsed >= 6500 && elapsed < 8000) {
    crackerCtx.fillStyle = 'rgba(0,0,0,0.18)';
    crackerCtx.fillRect(0, 0, w, h);
  }

  // Completely clear fireworks before portrait reveal
  if (elapsed >= 8000) {
    crackerParticles = [];
    crackerCtx.clearRect(0, 0, w, h);

    if (!portraitLoading && !portraitReady) {
      revealPhotoInDots();
    }

    if (portraitReady) {
      drawDotPortrait(now - portraitStartTime);
    }

    return;
  }

  crackerParticles = crackerParticles.filter(p => p.life > 0);

  for (let i = crackerParticles.length - 1; i >= 0; i--) {
    const p = crackerParticles[i];

    if (p.type === 'rocket' && p.y <= p.targetY) {
      explodeFirework(p.x, p.y);
      p.life = 0;
      continue;
    }

    p.update();
    p.draw();
  }
}

// ===== PHOTO FORMING WITH GLOWING DOTS =====

function revealPhotoInDots(){
  portraitLoading = true;

  const img = new Image();
  img.src = 'assets/photos/1.jpg';

  img.onload = () => {
    const w = crackerCanvas.clientWidth;
    const h = crackerCanvas.clientHeight;

    const maxWidth = Math.min(w * 0.65, 360);
    const maxHeight = Math.min(h * 0.53, 430);

    const scale = Math.min(
      maxWidth / img.width,
      maxHeight / img.height
    );

    const imageW = img.width * scale;
    const imageH = img.height * scale;

    const offsetX = (w - imageW) / 2;
    const offsetY = (h - imageH) / 2 - 25;

    const off = document.createElement('canvas');
    off.width = Math.max(1, Math.floor(imageW));
    off.height = Math.max(1, Math.floor(imageH));

    const octx = off.getContext('2d');

    octx.drawImage(
      img,
      0,
      0,
      off.width,
      off.height
    );

    const data = octx.getImageData(
      0,
      0,
      off.width,
      off.height
    ).data;

    portraitDots = [];

    const gap = 3;

    for (let y = 0; y < off.height; y += gap) {
      for (let x = 0; x < off.width; x += gap) {
        const i = (y * off.width + x) * 4;

        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];

        if (a < 80) continue;

        const brightness = (r + g + b) / 3;
        if (brightness < 20) continue;

        const color = `rgba(${r},${g},${b},${a / 255})`;

        portraitDots.push({
          x: Math.random() * w,
          y: Math.random() * h,
          targetX: offsetX + x,
          targetY: offsetY + y,
          color: color,
          size: 1.3 + Math.random() * 0.8
        });
      }
    }

    portraitNameY = offsetY + imageH + 48;
    portraitStartTime = performance.now();
    portraitReady = true;

    console.log('Photo dots created:', portraitDots.length);
  };

  img.onerror = () => {
    portraitLoading = false;
    console.error('Could not load assets/photos/1.jpg');
  };
}

function drawDotPortrait(elapsed){
  const duration = 3000;
  const progress = Math.min(elapsed / duration, 1);

  const eased = 1 - Math.pow(1 - progress, 3);

  const w = crackerCanvas.clientWidth;
  const h = crackerCanvas.clientHeight;

  crackerCtx.clearRect(0, 0, w, h);

  for (const dot of portraitDots) {
    const x = dot.x + (dot.targetX - dot.x) * eased;
    const y = dot.y + (dot.targetY - dot.y) * eased;

    crackerCtx.save();

    crackerCtx.globalAlpha = Math.min(1, progress + 0.15);
    crackerCtx.fillStyle = dot.color;
    crackerCtx.shadowBlur = progress < 1 ? 9 : 3;
    crackerCtx.shadowColor = dot.color;

    crackerCtx.beginPath();
    crackerCtx.arc(x, y, dot.size, 0, Math.PI * 2);
    crackerCtx.fill();

    crackerCtx.restore();
  }

  // VISHNU text appears after portrait formation
  if (progress > 0.65) {
    const nameProgress = Math.min((progress - 0.65) / 0.35, 1);

    crackerCtx.save();

    crackerCtx.globalAlpha = nameProgress;
    crackerCtx.textAlign = 'center';
    crackerCtx.textBaseline = 'middle';
    crackerCtx.font = 'bold 25px Arial';
    crackerCtx.fillStyle = '#ffffff';
    crackerCtx.shadowBlur = 16;
    crackerCtx.shadowColor = '#ff4f91';

    crackerCtx.fillText(
      'VISHNU',
      w / 2,
      portraitNameY
    );

    crackerCtx.restore();
  }
}

function animateCrackers(now){
  if (!crackerActive || !crackerCtx) return;

  drawFireworks(now);

  crackerAnimId = requestAnimationFrame(animateCrackers);
}

function startCrackers(){
  stopCrackers();

  initCrackerCanvas();

  crackerActive = true;
  crackerStartTime = 0;

  crackerParticles = [];
  portraitDots = [];
  portraitReady = false;
  portraitLoading = false;
  portraitStartTime = 0;

  crackerCanvas.style.display = 'block';
  crackerCanvas.style.opacity = '1';

  crackerAnimId = requestAnimationFrame(animateCrackers);
}

function stopCrackers(){
  crackerActive = false;

  if (crackerAnimId) {
    cancelAnimationFrame(crackerAnimId);
    crackerAnimId = null;
  }

  crackerParticles = [];
  portraitDots = [];
  portraitReady = false;
  portraitLoading = false;
  portraitStartTime = 0;
  crackerStartTime = 0;

  if (crackerCtx && crackerCanvas) {
    crackerCtx.clearRect(
      0,
      0,
      crackerCanvas.width,
      crackerCanvas.height
    );
  }

  if (crackerCanvas) {
    crackerCanvas.style.display = 'none';
    crackerCanvas.style.opacity = '0';
  }
}

const cakePrompt = $('#cakePrompt');
const flame = $('#flame');
let candleTimer = null;

function startCakeSequence(){
  clearTimeout(candleTimer);
  if (!cakePrompt) return;

  cakePrompt.textContent = 'Close your eyes, make a wish…';

  candleTimer = setTimeout(() => {
    if (flame) {
      flame.style.transition = 'opacity .5s ease, transform .5s ease';
      flame.style.opacity = '0';
      flame.style.transform = 'scale(0)';
    }

    if (cakePrompt) {
      cakePrompt.textContent = 'Now, please cut the cake.';
    }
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

  // 17s tarvata timeline
  setTimeout(() => {
    stopCrackers();
    go('timeline');
  }, 17000);
});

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
