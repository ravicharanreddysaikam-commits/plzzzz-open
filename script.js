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
  console.log('🏖️ Setting up beach background...');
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
  console.log('✅ Beach ready!');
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

const crackerCanvas = $('#crackerCanvas');
let crackerCtx = null;
let crackerParticles = [];
let crackerAnimId = null;
let crackerActive = false;
let crackerStartTime = 0;
let faceRevealDone = false;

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

// 🔥 Real Sky Cracker Particle
class CrackerParticle {
  constructor(x, y, color, type) {
    this.x = x; this.y = y; this.color = color; this.type = type;
    this.life = 1;
    if (type === 'rocket') {
      const a = -Math.PI/2 + (Math.random()-.5)*0.3;
      const sp = 12 + Math.random()*6;
      this.vx = Math.cos(a)*sp; this.vy = Math.sin(a)*sp;
      this.gravity = 0.2; this.decay = 0.006; this.size = 3 + Math.random()*2;
    } else if (type === 'spark') {
      const a = Math.random()*Math.PI*2;
      const sp = 3 + Math.random()*9;
      this.vx = Math.cos(a)*sp; this.vy = Math.sin(a)*sp;
      this.gravity = 0.12; this.decay = 0.008 + Math.random()*0.008; this.size = 2 + Math.random()*3;
    } else if (type === 'fountain') {
      const a = -Math.PI/2 + (Math.random()-.5)*0.7;
      const sp = 8 + Math.random()*7;
      this.vx = Math.cos(a)*sp; this.vy = Math.sin(a)*sp;
      this.gravity = 0.25; this.decay = 0.008; this.size = 2.5 + Math.random()*2.5;
    } else if (type === 'chakra') {
      const a = Math.random()*Math.PI*2;
      this.vx = Math.cos(a)*4; this.vy = Math.sin(a)*4;
      this.gravity = 0.04; this.decay = 0.006; this.size = 2.5 + Math.random()*2;
      this.angle = a; this.spin = 0.1 + Math.random()*0.1;
    } else if (type === 'face') {
      this.vx = 0; this.vy = 0;
      this.gravity = 0; this.decay = 0; this.size = 1.6;
      this.life = 0;
      this.delay = Math.random() * 1500;
      this.appearAt = performance.now() + this.delay;
    }
  }
  update(now) {
    if (this.type === 'face') {
      if (now >= this.appearAt && this.life === 0) this.life = 1;
      if (this.life === 0) return;
      this.life = Math.min(1, this.life + 0.03);
      return;
    }
    if (this.type === 'chakra') {
      this.angle += this.spin;
      this.vx = Math.cos(this.angle)*4;
      this.vy = Math.sin(this.angle)*4;
    }
    this.x += this.vx; this.y += this.vy; this.vy += this.gravity;
    this.life -= this.decay;
  }
  draw(ctx) {
    if (this.life <= 0) return;
    ctx.globalAlpha = Math.max(0, this.life);
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 15;
    ctx.shadowColor = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * this.life, 0, Math.PI*2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
  }
}

const crackerColors = ['#ff6b6b','#4ecdc4','#ffe66d','#ff9f1c','#ff1493','#d9bd80','#f4d995','#e2a7a6','#b9a2d7','#fff','#ff4500','#00ff88','#ff69b4','#00bfff','#ff00ff','#00ff00'];

// 🔥 Real Sky Cracker — Rocket goes up and bursts
function spawnRocket(x, y){
  const color = crackerColors[Math.floor(Math.random()*crackerColors.length)];
  // Rocket trail
  for(let i=0;i<15;i++) crackerParticles.push(new CrackerParticle(x, y, color, 'rocket'));
  // Burst after 800ms
  const burstX = x + (Math.random()-.5)*100;
  const burstY = y - 300 - Math.random()*200;
  setTimeout(() => {
    // Real burst — 80-120 sparks
    const burstColor = crackerColors[Math.floor(Math.random()*crackerColors.length)];
    for(let i=0;i<100;i++) crackerParticles.push(new CrackerParticle(burstX, burstY, burstColor, 'spark'));
  }, 800);
}

function spawnFountain(x, y){
  const color = crackerColors[Math.floor(Math.random()*crackerColors.length)];
  for(let i=0;i<12;i++) crackerParticles.push(new CrackerParticle(x+(Math.random()-.5)*50, y, color, 'fountain'));
}

function spawnChakra(x, y){
  const color = crackerColors[Math.floor(Math.random()*crackerColors.length)];
  for(let i=0;i<30;i++) crackerParticles.push(new CrackerParticle(x, y, color, 'chakra'));
}

function animateCrackers(now){
  if (!crackerCtx) return;
  crackerCtx.fillStyle = 'rgba(0,0,0,0.15)';
  crackerCtx.fillRect(0,0,crackerCanvas.width, crackerCanvas.height);

  const elapsed = now - crackerStartTime;
  const w = crackerCanvas.width, h = crackerCanvas.height;

  // 🔥 REAL SKY CRACKERS (0-6s)
  if (crackerActive && elapsed < 6000) {
    if (Math.random() < 0.08) {
      const rand = Math.random();
      if (rand < 0.6) spawnRocket(w*(0.1+Math.random()*0.8), h); // Rocket from bottom
      else if (rand < 0.8) spawnFountain(w*(0.1+Math.random()*0.8), h);
      else spawnChakra(w*(0.3+Math.random()*0.4), h*(0.2+Math.random()*0.3));
    }
  }

  // 🔥 6s tarvata PHOTO DOTS
  if (crackerActive && elapsed >= 6000 && !faceRevealDone) {
    console.log('⏰ 6s elapsed — triggering photo dots!');
    faceRevealDone = true;
    revealPhotoInDots();
  }

  crackerParticles = crackerParticles.filter(p => p.life > 0 || (p.type === 'face' && now < p.appearAt));
  crackerParticles.forEach(p => { p.update(now); p.draw(crackerCtx); });

  crackerAnimId = requestAnimationFrame(animateCrackers);
}

// 🔥 PHOTO DOTS — 1.jpg use
function revealPhotoInDots(){
  console.log('📸 revealPhotoInDots() called');
  
  const img = new Image();
  img.src = 'assets/photos/1.jpg';
  
  img.onload = () => {
    console.log('✅ 1.jpg loaded! Creating dots...');
    const w = crackerCanvas.width, h = crackerCanvas.height;
    const off = document.createElement('canvas');
    off.width = 80; off.height = 80;
    const octx = off.getContext('2d');
    octx.drawImage(img, 0, 0, 80, 80);
    const data = octx.getImageData(0, 0, 80, 80).data;
    
    const cx = w/2, cy = h/2;
    const maxSize = Math.min(w, h) * 0.75;
    
    let dotCount = 0;
    for (let y = 0; y < 80; y += 2) {
      for (let x = 0; x < 80; x += 2) {
        const i = (y * 80 + x) * 4;
        const r = data[i], g = data[i+1], b = data[i+2], a = data[i+3];
        if (a > 100 && (r + g + b) > 100) {
          const px = cx + (x / 80 - 0.5) * maxSize;
          const py = cy + (y / 80 - 0.5) * maxSize;
          const color = 'rgb(' + r + ',' + g + ',' + b + ')';
          crackerParticles.push(new CrackerParticle(px, py, color, 'face'));
          dotCount++;
        }
      }
    }
    console.log('📸 Dots created:', dotCount);
  };
  
  img.onerror = () => {
    console.error('❌ 1.jpg FAILED! Check assets/photos/1.jpg');
    const w = crackerCanvas.width, h = crackerCanvas.height;
    const cx = w/2, cy = h/2;
    const radius = Math.min(w,h)*0.28;
    for (let i = 0; i < 350; i++) {
      const angle = Math.random()*Math.PI*2;
      const r = Math.sqrt(Math.random()) * radius;
      crackerParticles.push(new CrackerParticle(cx + Math.cos(angle)*r, cy + Math.sin(angle)*r, '#ffb6c1', 'face'));
    }
    console.log('🎨 Fallback dots created');
  };
}

function startCrackers(){
  initCrackerCanvas();
  crackerActive = true;
  faceRevealDone = false;
  crackerStartTime = performance.now();
  console.log('🎆 Crackers started at:', crackerStartTime);
  if (!crackerAnimId) animateCrackers(performance.now());
}
function stopCrackers(){
  crackerActive = false;
  setTimeout(() => {
    if (crackerCanvas) crackerCanvas.style.display = 'none';
    crackerParticles = [];
    if (crackerAnimId) { cancelAnimationFrame(crackerAnimId); crackerAnimId = null; }
  }, 3000);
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
    if (cakePrompt) cakePrompt.textContent = 'Now, please cut the cake.';
  }, 3000);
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

  setTimeout(() => {
    stopCrackers();
    go('timeline');
  }, 9000);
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
