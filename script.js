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
    const stage      = document.getElementById('cosmosStage');
    const copy       = document.querySelector('#journey .journey-copy');

    if (!earthLayer) { console.error('❌ earthLayer not found'); return; }

    // Disable button to prevent double click
    zoomBtn.disabled = true;
    zoomBtn.style.opacity = '.5';
    zoomBtn.style.pointerEvents = 'none';

    // STEP 1: Globe zoom out (smooth)
    console.log('➡️ STEP 1: Globe zoom');
    earthLayer.style.transition = 'transform 1.6s cubic-bezier(.6,0,.4,1), opacity 1.6s ease';
    earthLayer.style.transform = 'scale(4)';
    earthLayer.style.opacity = '0';

    // STEP 2: India map draw
    setTimeout(function () {
      console.log('➡️ STEP 2: India map draw');
      if (indiaSvg) indiaSvg.style.opacity = '1';
      if (indiaPath) {
        indiaPath.style.transition = 'stroke-dashoffset 2.2s ease-in-out';
        indiaPath.style.strokeDashoffset = '0';
        indiaPath.style.filter = 'drop-shadow(0 0 12px #d9bd80)';
      }
    }, 1200);

    // STEP 3: TN dot + label
    setTimeout(function () {
      console.log('➡️ STEP 3: TN dot + label');
      if (tnDot) tnDot.setAttribute('opacity', '1');
      if (tnLabel) tnLabel.setAttribute('opacity', '1');
    }, 2600);

    // STEP 4: Pin drop
    setTimeout(function () {
      console.log('➡️ STEP 4: Pin drop');
      if (pin) pin.style.opacity = '1';
    }, 3200);

    // STEP 5: Fade out stage then go to Birth
    setTimeout(function () {
      console.log('➡️ STEP 5: Transition to Birth');
      if (stage) {
        stage.style.transition = 'opacity .8s ease';
        stage.style.opacity = '0';
      }
      if (copy) {
        copy.style.transition = 'opacity .8s ease';
        copy.style.opacity = '0';
      }

      setTimeout(function () {
        go('birth');

        // Reset journey for replay
        setTimeout(function () {
          if (earthLayer) {
            earthLayer.style.transform = '';
            earthLayer.style.opacity = '';
            earthLayer.style.transition = '';
          }
          if (indiaSvg) indiaSvg.style.opacity = '0';
          if (indiaPath) {
            indiaPath.style.strokeDashoffset = '1500';
            indiaPath.style.filter = 'drop-shadow(0 0 8px #d9bd80aa)';
          }
          if (tnDot) tnDot.setAttribute('opacity', '0');
          if (tnLabel) tnLabel.setAttribute('opacity', '0');
          if (pin) pin.style.opacity = '0';
          if (stage) {
            stage.style.opacity = '';
            stage.style.transition = '';
          }
          if (copy) {
            copy.style.opacity = '';
            copy.style.transition = '';
          }
          zoomBtn.disabled = false;
          zoomBtn.style.opacity = '';
          zoomBtn.style.pointerEvents = '';
        }, 1200);
      }, 900);
    }, 3800);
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
  if (!cakePrompt) return;
  cakePrompt.textContent = 'Close your eyes, make a wish…';
  blowTimer = setTimeout(() => {
    cakePrompt.textContent = 'Now, please cut the cake.';
  }, 2000);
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

    setTimeout(() => {
      go('timeline');
    }, 3000);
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
