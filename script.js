const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// ===== Scene navigation =====
const scenes = $$('.scene');
function go(id){
  scenes.forEach(s => s.classList.toggle('active', s.id === id));
  window.scrollTo({top:0, behavior:'smooth'});
}

// ===== Starfield background (animated) =====
(function buildStarfield(){
  const root = $('#starfield');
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
$('#beginBtn').addEventListener('click', () => go('journey'));

// ===== Cinematic Zoom Sequence (FINAL with TN Zoom → Birth) =====
const zoomBtn = document.getElementById('zoomBtn');
if (zoomBtn) {
  zoomBtn.addEventListener('click', function () {
    console.log('✅ Zoom button clicked');

    const earthLayer  = document.getElementById('earthLayer');
    const indiaMapImg = document.getElementById('indiaMapImg');
    const tnDot       = document.getElementById('tnDot');
    const tnLabel     = document.getElementById('tnLabel');
    const tnBorder    = document.getElementById('tnBorder');
    const tnHighlight = document.getElementById('tnHighlight');
    const pin         = document.getElementById('pin');
    const stage       = document.getElementById('cosmosStage');
    const copy        = document.querySelector('#journey .journey-copy');

    if (!earthLayer) { console.error('❌ earthLayer not found'); return; }

    zoomBtn.disabled = true;
    zoomBtn.style.opacity = '.5';
    zoomBtn.style.pointerEvents = 'none';

    // STEP 1: Globe zoom out
    console.log('➡️ STEP 1: Globe zoom');
    earthLayer.style.transform = 'scale(4)';
    earthLayer.style.opacity = '0';

    // STEP 2: India map fade in
    setTimeout(function () {
      console.log('➡️ STEP 2: India map fade in');
      if (indiaMapImg) indiaMapImg.style.opacity = '1';
    }, 1200);

    // STEP 3: TN border + dot + label + highlight
    setTimeout(function () {
      console.log('➡️ STEP 3: TN border + dot + label');
      if (tnBorder)    tnBorder.setAttribute('opacity', '1');
      if (tnHighlight) tnHighlight.setAttribute('opacity', '1');
      if (tnDot)       tnDot.setAttribute('opacity', '1');
      if (tnLabel)     tnLabel.setAttribute('opacity', '1');
    }, 2600);

    // STEP 4: Pin drop
    setTimeout(function () {
      console.log('➡️ STEP 4: Pin drop');
      if (pin) pin.style.opacity = '1';
    }, 3200);

    // STEP 5: ZOOM INTO TAMIL NADU
    setTimeout(function () {
      console.log('➡️ STEP 5: Zoom into Tamil Nadu');
      if (stage) {
        stage.style.transition = 'transform 2s cubic-bezier(.6,0,.4,1), opacity 1.5s ease';
        stage.style.transformOrigin = '41% 85%';
        stage.style.transform = 'scale(4)';
      }
      if (tnLabel) {
        tnLabel.style.transition = 'opacity .5s ease';
        tnLabel.style.opacity = '0';
      }
      if (tnDot) {
        tnDot.setAttribute('r', '12');
        tnDot.style.filter = 'drop-shadow(0 0 25px #ffd47a)';
      }
      if (pin) {
        pin.style.transition = 'opacity .5s ease';
        pin.style.opacity = '0';
      }
      if (tnHighlight) {
        tnHighlight.style.transition = 'opacity .8s ease';
        tnHighlight.style.opacity = '0';
      }
    }, 3800);

    // STEP 6: Fade to black
    setTimeout(function () {
      console.log('➡️ STEP 6: Fade to black');
      if (stage) {
        stage.style.transition = 'opacity 1s ease';
        stage.style.opacity = '0';
      }
      if (copy) {
        copy.style.transition = 'opacity .8s ease';
        copy.style.opacity = '0';
      }
      document.body.style.transition = 'background 1s ease';
      document.body.style.background = '#000';
    }, 5200);

    // STEP 7: Birth scene
    setTimeout(function () {
      console.log('➡️ STEP 7: Birth scene');
      document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
      const birthScene = document.getElementById('birth');
      if (birthScene) birthScene.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Reset for replay
      setTimeout(function () {
        document.body.style.background = '';
        document.body.style.transition = '';
        if (earthLayer) {
          earthLayer.style.transform = '';
          earthLayer.style.opacity = '';
        }
        if (indiaMapImg) indiaMapImg.style.opacity = '0';
        if (tnDot) {
          tnDot.setAttribute('opacity', '0');
          tnDot.setAttribute('r', '6');
          tnDot.style.filter = 'drop-shadow(0 0 8px #ffd47a)';
        }
        if (tnLabel) {
          tnLabel.setAttribute('opacity', '0');
          tnLabel.style.opacity = '';
        }
        if (tnBorder)    tnBorder.setAttribute('opacity', '0');
        if (tnHighlight) {
          tnHighlight.setAttribute('opacity', '0');
          tnHighlight.style.opacity = '';
        }
        if (pin) {
          pin.style.opacity = '0';
          pin.style.transition = '';
        }
        if (stage) {
          stage.style.opacity = '';
          stage.style.transform = '';
          stage.style.transition = '';
          stage.style.transformOrigin = '';
        }
        if (copy) {
          copy.style.opacity = '';
          copy.style.transition = '';
        }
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

// ===== Cake logic (UPDATED — 3 sec candle off, crackers, hearts) =====
const cakePrompt = $('#cakePrompt');
const flame = $('#flame');
const cakeWrap = $('#cakeWrap');
const crackersBg = $('#crackersBg');
const heartsBg = $('#heartsBg');
let blowTimer = null;
let candleTimer = null;
let crackerInterval = null;
let heartInterval = null;

function startCakeSequence(){
  clearTimeout(blowTimer);
  clearTimeout(candleTimer);
  clearInterval(crackerInterval);
  clearInterval(heartInterval);
  
  if (!cakePrompt) return;
  cakePrompt.textContent = 'Close your eyes, make a wish…';
  
  // 3 seconds tarvata candle off + crackers + hearts
  candleTimer = setTimeout(() => {
    // Candle flame off
    if (flame) {
      flame.style.transition = 'opacity .5s ease, transform .5s ease';
      flame.style.opacity = '0';
      flame.style.transform = 'scale(0)';
    }
    
    // Crackers start
    if (crackersBg) {
      crackersBg.classList.add('active');
      createCrackers();
    }
    
    // Hearts start
    if (heartsBg) {
      heartsBg.classList.add('active');
      createHearts();
    }
    
    // Change prompt
    if (cakePrompt) cakePrompt.textContent = 'Now, please cut the cake.';
  }, 3000);
}

// Create crackers
function createCrackers(){
  if (!crackersBg) return;
  crackersBg.innerHTML = '';
  
  const colors = ['#d9bd80', '#f4d995', '#e2a7a6', '#b9a2d7', '#ff6b6b', '#4ecdc4', '#ffe66d', '#ff9f1c'];
  
  for (let i = 0; i < 30; i++) {
    const cracker = document.createElement('i');
    const angle = (Math.PI * 2 / 30) * i;
    const distance = 150 + Math.random() * 200;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;
    
    cracker.style.left = '50%';
    cracker.style.top = '50%';
    cracker.style.background = colors[Math.floor(Math.random() * colors.length)];
    cracker.style.setProperty('--tx', tx + 'px');
    cracker.style.setProperty('--ty', ty + 'px');
    cracker.style.animationDelay = (Math.random() * 0.5) + 's';
    
    crackersBg.appendChild(cracker);
  }
  
  // Repeat crackers every 2 seconds
  crackerInterval = setInterval(createCrackers, 2000);
}

// Create hearts
function createHearts(){
  if (!heartsBg) return;
  heartsBg.innerHTML = '';
  
  const heartColors = ['#ffb6c1', '#ffc0cb', '#ff69b4', '#ff1493', '#db7093', '#d9bd80'];
  
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement('i');
    heart.textContent = '❤';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.bottom = '-50px';
    heart.style.fontSize = (15 + Math.random() * 25) + 'px';
    heart.style.color = heartColors[Math.floor(Math.random() * heartColors.length)];
    heart.style.animationDelay = (Math.random() * 4) + 's';
    heart.style.animationDuration = (3 + Math.random() * 3) + 's';
    
    heartsBg.appendChild(heart);
  }
  
  // Repeat hearts every 4 seconds
  heartInterval = setInterval(createHearts, 4000);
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

    // 3 seconds tarvata timeline ki vellu
    setTimeout(() => {
      go('timeline');
      // Reset crackers + hearts
      if (crackersBg) crackersBg.classList.remove('active');
      if (heartsBg) heartsBg.classList.remove('active');
      clearInterval(crackerInterval);
      clearInterval(heartInterval);
    }, 3000);
  });
}

// ===== Photo Reveal Canvas =====
function triggerPhotoReveal(){
  const canvas = $('#photoReveal');
  if (!canvas) return;
  canvas.classList.remove('hidden');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const maxR = Math.min(canvas.width, canvas.height) * 0.3;

  const dots = [];
  const totalDots = 400;
  for(let i = 0; i < totalDots; i++){
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.sqrt(Math.random()) * maxR;
    dots.push({
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
      targetX: cx + Math.cos(angle) * radius,
      targetY: cy + Math.sin(angle) * radius,
      startX: Math.random() * canvas.width,
      startY: Math.random() * canvas.height,
      size: 1.5 + Math.random() * 2.5,
      color: ['#d9bd80','#f4d995','#e2a7a6','#fff','#b9a2d7'][Math.floor(Math.random()*5)],
      progress: 0
    });
  }

  let startTime = performance.now();
  const duration = 2000;

  function animate(now){
    const t = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    dots.forEach(d => {
      d.progress = eased;
      const x = d.startX + (d.targetX - d.startX) * eased;
      const y = d.startY + (d.targetY - d.startY) * eased;
      ctx.beginPath();
      ctx.arc(x, y, d.size, 0, Math.PI * 2);
      ctx.fillStyle = d.color;
      ctx.globalAlpha = 0.9;
      ctx.fill();
    });

    if(t < 1) requestAnimationFrame(animate);
    else {
      setTimeout(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.classList.add('hidden');
      }, 600);
    }
  }
  requestAnimationFrame(animate);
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
