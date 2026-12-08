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

// ===== FIXED Cinematic Zoom Sequence =====
const zoomBtn = document.getElementById('zoomBtn');
if (zoomBtn) {
  zoomBtn.addEventListener('click', function () {
    console.log('✅ Zoom button clicked');

    const earthLayer = document.getElementById('earthLayer');
    const indiaSvg   = document.getElementById('indiaSvg');
    const indiaPath  = document.getElementById('indiaPath');
    const tnDot      = document.getElementById('tnDot');
    const tnLabel    = document.getElementById('tnLabel');
    const pin        = document.getElementById('pin');

    // SAFETY CHECK — null unte error ivvakunda return avvali
    if (!earthLayer) { console.error('❌ earthLayer not found'); return; }
    if (!indiaSvg)   { console.error('❌ indiaSvg not found');   return; }
    if (!indiaPath)  { console.error('❌ indiaPath not found');  return; }
    if (!tnDot)      { console.error('❌ tnDot not found');      return; }
    if (!tnLabel)    { console.error('❌ tnLabel not found');    return; }
    if (!pin)        { console.error('❌ pin not found');        return; }

    console.log('➡️ STEP 1: Globe zoom');
    earthLayer.style.transform = 'scale(3)';
    earthLayer.style.opacity = '0';

    setTimeout(function () {
      console.log('➡️ STEP 2: India map draw');
      indiaSvg.style.opacity = '1';
      indiaPath.style.strokeDashoffset = '0';
    }, 900);

    setTimeout(function () {
      console.log('➡️ STEP 3: TN dot + label');
      tnDot.setAttribute('opacity', '1');
      tnLabel.setAttribute('opacity', '1');
    }, 2200);

    setTimeout(function () {
      console.log('➡️ STEP 4: Pin drop');
      pin.style.opacity = '1';
    }, 2800);

    setTimeout(function () {
      console.log('➡️ STEP 5: Transition to Birth');
      document.querySelectorAll('.scene').forEach(function (s) {
        s.classList.toggle('active', s.id === 'birth');
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 4000);
  });
} else {
  console.error('❌ zoomBtn not found in DOM');
}


// ===== Data-next buttons =====
$$('[data-next]').forEach(btn => {
  btn.addEventListener('click', () => go(btn.dataset.next));
});

// ===== Cake logic =====
const cakePrompt = $('#cakePrompt');
let blowTimer = null;

function startCakeSequence(){
  clearTimeout(blowTimer);
  cakePrompt.textContent = 'Close your eyes, make a wish…';
  blowTimer = setTimeout(() => {
    cakePrompt.textContent = 'Now, please cut the cake.';
  }, 2000);
}

// Start timer when cake scene becomes active
const cakeObserver = new MutationObserver(() => {
  if($('#cake').classList.contains('active')) startCakeSequence();
});
cakeObserver.observe($('#cake'), {attributes: true, attributeFilter: ['class']});

// ===== Cut cake → confetti → photo reveal → timeline =====
$('#cutBtn').addEventListener('click', () => {
  if($('#cake').classList.contains('cake-cut')) return;
  $('#cake').classList.add('cake-cut');
  cakePrompt.textContent = 'A sweet new chapter begins!';

  // Confetti burst
  const confetti = $('#confetti');
  for(let i = 0; i < 70; i++){
    const p = document.createElement('i');
    p.style.left = Math.random()*100 + '%';
    p.style.top = (Math.random()*20) + '%';
    p.style.animationDelay = Math.random()*.6 + 's';
    p.style.background = ['#d9bd80','#f4d995','#e2a7a6','#b9a2d7','#fff'][Math.floor(Math.random()*5)];
    p.style.transform = `rotate(${Math.random()*180}deg)`;
    confetti.append(p);
  }

  // Photo reveal canvas (dots forming her photo)
  setTimeout(() => {
    triggerPhotoReveal();
  }, 400);

  // Go to timeline after reveal
  setTimeout(() => {
    go('timeline');
  }, 3400);
});

// ===== Photo Reveal Canvas =====
function triggerPhotoReveal(){
  const canvas = $('#photoReveal');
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
      // Fade out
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
  $('#pageNumber').textContent = String(page).padStart(2,'0') + ' / 20';
  $('#pageProgress').style.width = (page / 20 * 100) + '%';
  $('#pageCaption').textContent = captions[(page - 1) % captions.length];

  img.classList.remove('loaded');
  img.src = `assets/photos/${page}.jpg`;
  img.onload = () => {
    img.classList.add('loaded');
    placeholder.classList.add('hidden');
  };
  img.onerror = () => {
    img.classList.remove('loaded');
    placeholder.classList.remove('hidden');
  };

  $('#prevPage').disabled = page === 1;
  $('#nextPage').disabled = page === 20;
  $('#prevPage').style.opacity = page === 1 ? .35 : 1;
  $('#nextPage').style.opacity = page === 20 ? .35 : 1;
  $('#futureBtn').classList.toggle('hidden', page !== 20);
}

$('#openBook').addEventListener('click', () => {
  $('#openBook').classList.add('hidden');
  $('#bookView').classList.remove('hidden');
  showPage();
});

$('#prevPage').addEventListener('click', () => {
  if(page > 1){ page--; showPage(); }
});

$('#nextPage').addEventListener('click', () => {
  if(page < 20){ page++; showPage(); }
});

$('#futureBtn').addEventListener('click', () => go('future'));

// ===== Restart =====
$('#restart').addEventListener('click', () => {
  page = 1;
  $('#cake').classList.remove('cake-cut');
  $('#confetti').innerHTML = '';
  $('#openBook').classList.remove('hidden');
  $('#bookView').classList.add('hidden');
  $('#futureBtn').classList.add('hidden');
  $('#earth').classList.remove('zoomed');
  $('#indiaMap').classList.remove('show');
  $('#pin').classList.remove('show');
  go('welcome');
});

// ===== Audio =====
let audio = null;
let playing = false;
$('#soundToggle').addEventListener('click', async () => {
  if(!audio){
    audio = new Audio('assets/audio/ambient.mp3');
    audio.loop = true;
    audio.volume = .32;
  }
  try{
    if(!playing){
      await audio.play();
      playing = true;
      $('#soundToggle span').textContent = 'Sound on';
    } else {
      audio.pause();
      playing = false;
      $('#soundToggle span').textContent = 'Sound off';
    }
  } catch(e){
    $('#soundToggle span').textContent = 'Add ambient.mp3';
  }
});
