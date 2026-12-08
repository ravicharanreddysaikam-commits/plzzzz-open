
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



// ===== REALISTIC FIREWORKS + WHITE FACE DOT REVEAL =====

const crackerCanvas = $('#crackerCanvas');

let crackerCtx = null;

let crackerParticles = [];

let crackerRockets = [];

let crackerAnimId = null;

let crackerActive = false;

let crackerStartTime = 0;

let faceRevealDone = false;

let faceSequenceFinished = false;

let faceRevealStart = 0;

let crackerWidth = window.innerWidth;

let crackerHeight = window.innerHeight;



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

}



function resizeCrackerCanvas(){

  if (!crackerCanvas) return;

  crackerWidth = window.innerWidth;

  crackerHeight = window.innerHeight;

  crackerCanvas.width = crackerWidth;

  crackerCanvas.height = crackerHeight;

}



window.addEventListener('resize', resizeCrackerCanvas);



const crackerColors = [

  '#ffffff',

  '#ffe9a6',

  '#ffd166',

  '#ffb347',

  '#ff5e7e',

  '#ff4d6d',

  '#c77dff',

  '#70d6ff',

  '#80ffdb',

  '#ff9f1c',

  '#f8f7ff'

];



function randomFireworkColor(){

  return crackerColors[Math.floor(Math.random() * crackerColors.length)];

}



// Rocket travelling into the sky

function spawnRocket(){

  const x = crackerWidth * (0.12 + Math.random() * 0.76);

  const targetY = crackerHeight * (0.12 + Math.random() * 0.38);

  const color = randomFireworkColor();

  const speed = 8 + Math.random() * 3;



  crackerRockets.push({

    x,

    y: crackerHeight + 10,

    vx: (Math.random() - 0.5) * 1.2,

    vy: -speed,

    targetY,

    color,

    trail: [],

    life: 1

  });

}



// Burst into a large spherical firework

function createFireworkBurst(x, y, color){

  const count = 115 + Math.floor(Math.random() * 65);

  const angleOffset = Math.random() * Math.PI * 2;

  const speed = 2.5 + Math.random() * 3.5;



  for(let i = 0; i < count; i++){

    const angle = (Math.PI * 2 * i / count) + angleOffset;

    const velocity = speed * (0.45 + Math.random() * 0.75);



    crackerParticles.push({

      type: 'spark',

      x,

      y,

      oldX: x,

      oldY: y,

      vx: Math.cos(angle) * velocity,

      vy: Math.sin(angle) * velocity,

      gravity: 0.045 + Math.random() * 0.055,

      drag: 0.982 + Math.random() * 0.012,

      color: Math.random() < 0.12 ? '#ffffff' : color,

      size: 1.1 + Math.random() * 1.8,

      life: 1,

      decay: 0.006 + Math.random() * 0.006,

      twinkle: Math.random() * Math.PI * 2

    });

  }



  // Small secondary sparkle bursts

  if (Math.random() > 0.45){

    for(let i = 0; i < 28; i++){

      const angle = Math.random() * Math.PI * 2;

      const velocity = 1.2 + Math.random() * 3;



      crackerParticles.push({

        type: 'spark',

        x,

        y,

        oldX: x,

        oldY: y,

        vx: Math.cos(angle) * velocity,

        vy: Math.sin(angle) * velocity,

        gravity: 0.07,

        drag: 0.98,

        color: '#ffffff',

        size: 0.8 + Math.random(),

        life: 1,

        decay: 0.014 + Math.random() * 0.01,

        twinkle: Math.random() * Math.PI * 2

      });

    }

  }

}



// Rocket and firework trail drawing

function drawRocket(rocket){

  const ctx = crackerCtx;



  rocket.trail.push({x:rocket.x, y:rocket.y});

  if (rocket.trail.length > 9) rocket.trail.shift();



  for(let i = 0; i < rocket.trail.length; i++){

    const point = rocket.trail[i];

    const alpha = i / rocket.trail.length;



    ctx.globalAlpha = alpha * 0.65;

    ctx.fillStyle = rocket.color;

    ctx.shadowBlur = 12;

    ctx.shadowColor = rocket.color;

    ctx.beginPath();

    ctx.arc(point.x, point.y, 1.5 * alpha, 0, Math.PI * 2);

    ctx.fill();

  }



  ctx.globalAlpha = 1;

  ctx.shadowBlur = 16;

  ctx.shadowColor = rocket.color;

  ctx.fillStyle = '#ffffff';

  ctx.beginPath();

  ctx.arc(rocket.x, rocket.y, 2.5, 0, Math.PI * 2);

  ctx.fill();

  ctx.shadowBlur = 0;

}



// Update and draw fireworks

function updateFireworks(){

  const ctx = crackerCtx;



  // Launch rockets at regular intervals

  if (performance.now() - lastRocketTime > 320 && crackerActive){

    spawnRocket();

    lastRocketTime = performance.now();

  }



  // Update rockets

  crackerRockets.forEach(rocket => {

    rocket.x += rocket.vx;

    rocket.y += rocket.vy;

    rocket.vy += 0.035;



    drawRocket(rocket);



    if (rocket.y <= rocket.targetY || rocket.vy >= -1){

      createFireworkBurst(rocket.x, rocket.y, rocket.color);

      rocket.life = 0;

    }

  });



  crackerRockets = crackerRockets.filter(rocket => rocket.life > 0);



  // Update and draw firework sparks

  crackerParticles.forEach(p => {

    p.oldX = p.x;

    p.oldY = p.y;



    p.x += p.vx;

    p.y += p.vy;

    p.vx *= p.drag;

    p.vy = p.vy * p.drag + p.gravity;

    p.life -= p.decay;

    p.twinkle += 0.15;



    if (p.life <= 0) return;



    const flicker = 0.65 + Math.sin(p.twinkle) * 0.35;



    ctx.globalAlpha = Math.max(0, p.life) * flicker;

    ctx.strokeStyle = p.color;

    ctx.lineWidth = Math.max(0.5, p.size * p.life);

    ctx.shadowBlur = 13;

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



let lastRocketTime = 0;



// White face particles

function createFaceParticle(x, y, now){

  return {

    type: 'face',

    x: Math.random() * crackerWidth,

    y: Math.random() * crackerHeight,

    targetX: x,

    targetY: y,

    color: '#ffffff',

    size: 1.1 + Math.random() * 1.1,

    life: 0,

    startTime: now,

    formationDuration: 2200,

    fadeStart: 0

  };

}



// Draw the face using only white particles

function revealPhotoInDots(){

  const img = new Image();

  img.src = 'assets/photos/1.jpg';



  img.onload = () => {

    if (!crackerActive) return;



    const off = document.createElement('canvas');

    off.width = 180;

    off.height = 210;



    const octx = off.getContext('2d');



    // Crop a central upper portrait area to focus on the face

    const sourceWidth = img.width * 0.78;

    const sourceHeight = img.height * 0.76;

    const sourceX = (img.width - sourceWidth) / 2;

    const sourceY = img.height * 0.035;



    octx.drawImage(

      img,

      sourceX,

      sourceY,

      sourceWidth,

      sourceHeight,

      0,

      0,

      off.width,

      off.height

    );



    const imageData = octx.getImageData(0, 0, off.width, off.height).data;



    const maxWidth = Math.min(crackerWidth * 0.68, 440);

    const maxHeight = Math.min(crackerHeight * 0.68, 490);

    const scale = Math.min(maxWidth / off.width, maxHeight / off.height);



    const displayWidth = off.width * scale;

    const displayHeight = off.height * scale;



    const startX = (crackerWidth - displayWidth) / 2;

    const startY = (crackerHeight - displayHeight) / 2;



    const now = performance.now();

    faceRevealStart = now;



    // Elliptical mask keeps the reveal focused on the face

    for(let y = 3; y < off.height; y += 2){

      for(let x = 3; x < off.width; x += 2){

        const dx = (x - off.width / 2) / (off.width * 0.43);

        const dy = (y - off.height / 2) / (off.height * 0.48);



        if ((dx * dx) + (dy * dy) > 1) continue;



        const index = (y * off.width + x) * 4;

        const r = imageData[index];

        const g = imageData[index + 1];

        const b = imageData[index + 2];

        const alpha = imageData[index + 3];



        const brightness = (r + g + b) / 3;



        // Skip transparent and very dark background pixels

        if (alpha < 100 || brightness < 32) continue;



        const targetX = startX + x * scale;

        const targetY = startY + y * scale;



        crackerParticles.push(

          createFaceParticle(targetX, targetY, now)

        );

      }

    }



    if (crackerParticles.length === 0){

      finishCrackerSequence();

    }

  };



  img.onerror = () => {

    console.error('Could not load assets/photos/1.jpg');

    finishCrackerSequence();

  };

}



// Face particle formation, hold and fade

function updateFaceParticles(now){

  const ctx = crackerCtx;



  crackerParticles.forEach(p => {

    const elapsed = now - p.startTime;

    const progress = Math.min(1, elapsed / p.formationDuration);



    // Smooth movement from scattered particles to the face

    const eased = 1 - Math.pow(1 - progress, 3);



    const startX = p.x;

    const startY = p.y;



    p.x += (p.targetX - p.x) * Math.min(1, 0.055 + eased * 0.12);

    p.y += (p.targetY - p.y) * Math.min(1, 0.055 + eased * 0.12);



    if (progress >= 1){

      p.x = p.targetX;

      p.y = p.targetY;

    }



    // Hold the complete face for 10 seconds, then fade away

    const holdDuration = 10000;

    const fadeDuration = 1300;

    const fadeElapsed = elapsed - p.formationDuration - holdDuration;



    let opacity = 1;



    if (fadeElapsed > 0){

      opacity = Math.max(0, 1 - fadeElapsed / fadeDuration);

    }



    ctx.globalAlpha = opacity;

    ctx.fillStyle = '#ffffff';

    ctx.shadowBlur = 7;

    ctx.shadowColor = '#ffffff';



    ctx.beginPath();

    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

    ctx.fill();

  });



  ctx.globalAlpha = 1;

  ctx.shadowBlur = 0;



  const totalDuration = 2200 + 10000 + 1300;



  if (now - faceRevealStart >= totalDuration){

    finishCrackerSequence();

  }

}



// Called after the face disappears

function finishCrackerSequence(){

  if (faceSequenceFinished) return;



  faceSequenceFinished = true;

  crackerActive = false;



  if (crackerAnimId){

    cancelAnimationFrame(crackerAnimId);

    crackerAnimId = null;

  }



  crackerParticles = [];

  crackerRockets = [];



  if (crackerCtx){

    crackerCtx.clearRect(0, 0, crackerWidth, crackerHeight);

  }



  if (crackerCanvas){

    crackerCanvas.style.display = 'none';

  }



  setTimeout(() => go('timeline'), 500);

}



// Main animation loop

function animateCrackers(now){

  if (!crackerCtx || !crackerActive) return;



  // Keep the background completely dark

  crackerCtx.fillStyle = '#000000';

  crackerCtx.fillRect(0, 0, crackerWidth, crackerHeight);



  const elapsed = now - crackerStartTime;



  // First 6 seconds: fireworks only

  if (elapsed < 6000 && !faceRevealDone){

    updateFireworks();

  }



  // At exactly 6 seconds: stop all fireworks and reveal face

  if (elapsed >= 6000 && !faceRevealDone){

    faceRevealDone = true;

    crackerRockets = [];

    crackerParticles = [];

    revealPhotoInDots();

  }



  // After fireworks: only white face particles remain

  if (faceRevealDone && !faceSequenceFinished){

    updateFaceParticles(now);

  }



  if (crackerActive && !faceSequenceFinished){

    crackerAnimId = requestAnimationFrame(animateCrackers);

  }

}



function startCrackers(){

  stopCrackers();



  if (!crackerCanvas) return;



  initCrackerCanvas();



  crackerActive = true;

  faceRevealDone = false;

  faceSequenceFinished = false;

  crackerParticles = [];

  crackerRockets = [];

  crackerStartTime = performance.now();

  lastRocketTime = 0;



  crackerAnimId = requestAnimationFrame(animateCrackers);

}



function stopCrackers(){

  crackerActive = false;

  faceRevealDone = false;

  faceSequenceFinished = false;



  crackerParticles = [];

  crackerRockets = [];



  if (crackerAnimId){

    cancelAnimationFrame(crackerAnimId);

    crackerAnimId = null;

  }



  if (crackerCtx && crackerCanvas){

    crackerCtx.clearRect(0, 0, crackerWidth, crackerHeight);

  }



  if (crackerCanvas){

    crackerCanvas.style.display = 'none';

  }

}



// ===== CANDLE BLOW SEQUENCE =====

const cakePrompt = $('#cakePrompt');

const flame = $('#flame');

let candleTimer = null;



// Smoke effect styling

const smokeStyle = document.createElement('style');

smokeStyle.textContent = `

@keyframes candleSmokeRise {

  0% {

    opacity: 0.65;

    transform: translate(-50%, 0) scale(0.5);

    filter: blur(2px);

  }

  100% {

    opacity: 0;

    transform: translate(-50%, -55px) scale(2.2);

    filter: blur(9px);

  }

}

.candle-smoke-puff {

  position: fixed;

  width: 13px;

  height: 13px;

  border-radius: 50%;

  background: rgba(220,220,220,0.65);

  pointer-events: none;

  z-index: 1000;

  animation: candleSmokeRise 1.5s ease-out forwards;

}

`;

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



  // Candle burns for 2 seconds

  candleTimer = setTimeout(() => {



    if (flame){

      createCandleSmoke();



      flame.style.transition = 'opacity .5s ease, transform .5s ease';

      flame.style.opacity = '0';

      flame.style.transform = 'scale(0)';

    }



    if (cakePrompt){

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



  // Start the 6-second fireworks + face particle sequence

  startCrackers();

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
