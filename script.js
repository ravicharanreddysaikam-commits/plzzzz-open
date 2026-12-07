const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
async function loadIndiaMap() {
  const mount = $('#indiaMapGraphic');

  try {
    const response = await fetch('assets/india-states.svg');

    if (!response.ok) {
      throw new Error('India SVG could not be loaded');
    }

    const svgText = await response.text();
    const parsed = new DOMParser().parseFromString(
      svgText,
      'image/svg+xml'
    );

    const svg = parsed.querySelector('svg');

    if (!svg) throw new Error('Invalid SVG map');

    mount.replaceChildren(document.importNode(svg, true));

    const regions = mount.querySelectorAll('path, polygon');

    regions.forEach(shape => {
      const title = (
        shape.querySelector('title')?.textContent ||
        shape.getAttribute('id') ||
        shape.getAttribute('data-name') ||
        ''
      ).trim().toLowerCase();

      if (title === 'tamil nadu') {
        shape.classList.add('tn-highlight');
      } else {
        shape.classList.add('state-shape');
      }
    });

    if (!mount.querySelector('.tn-highlight')) {
      throw new Error('Tamil Nadu shape not found in SVG');
    }

  } catch (error) {
    console.error('India map loading error:', error);
  }
}

loadIndiaMap();
const scenes=$$('.scene');function go(id){scenes.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}

$('#beginBtn').addEventListener('click', () => go('journey'));

$('#zoomBtn').addEventListener('click', () => {
  const stage = $('#cosmosStage');
  const label = $('#zoomLabel');
  const status = $('#journeyStatus');
  const button = $('#zoomBtn');

  if (stage.classList.contains('journey-started')) return;

  stage.classList.add('journey-started');
  button.disabled = true;
  button.style.opacity = '.4';

  status.textContent = 'Leaving the galaxy… travelling towards Earth.';
  label.textContent = 'EARTH — OUR HOME';

  // 1. Zoom towards Earth
  setTimeout(() => {
    stage.classList.add('zoom-earth');
    status.textContent = 'A beautiful blue planet…';

  }, 500);

  // 2. Reveal India
  setTimeout(() => {
    stage.classList.add('show-india');
    label.textContent = 'INDIA';
    status.textContent = 'Across this vast world… one country shines.';

  }, 3200);

  // 3. Highlight Tamil Nadu
  setTimeout(() => {
    stage.classList.add('show-tn');
    label.textContent = 'TAMIL NADU';
    status.textContent = 'A little location, a beautiful beginning.';

  }, 5200);

  // 4. Zoom into Tamil Nadu
  setTimeout(() => {
    stage.classList.add('zoom-tn');
    label.textContent = 'THE STORY BEGINS HERE';

  }, 7200);

  // 5. Birth screen
  setTimeout(() => {
    go('birth');
  }, 9500);
});

$$('[data-next]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.next)));

let promptTimer;

const cakeObserver = new MutationObserver(() => {
  if ($('#cake').classList.contains('active')) {
    clearTimeout(promptTimer);

    $('#flame').classList.remove('blown');
    $('#cakePrompt').textContent = 'Close your eyes, make a wish…';

    promptTimer = setTimeout(() => {
      $('#flame').classList.add('blown');
      $('#cakePrompt').textContent =
        'Your wish is safe with the stars. Now, please cut the cake.';
    }, 2000);
  }
});

cakeObserver.observe($('#cake'), {
  attributes: true,
  attributeFilter: ['class']
});


let celebrationFrame = null;

$('#cutBtn').addEventListener('click', () => {
  if ($('#cake').classList.contains('cake-cut')) return;

  $('#cake').classList.add('cake-cut', 'celebration-on');
  $('#cakePrompt').textContent = 'A little universe is celebrating you!';

  $('#cutBtn').classList.add('hidden');
  $('.tiny-note').classList.add('hidden');

  const canvas = $('#celebrationCanvas');
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * devicePixelRatio;
    canvas.height = rect.height * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }

  resizeCanvas();

  const width = canvas.clientWidth;
  const height = canvas.clientHeight;

  let fireworks = [];
  let particles = [];
  let animationRunning = true;

  const colors = [
    '#ff5c8a', '#ffd166', '#70e1ff',
    '#c9a0ff', '#7dffb3', '#ff9f43'
  ];

  function launchFirework() {
    const x = Math.random() * width;
    const y = Math.random() * height * .45;
    const color = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 55; i++) {
      const angle = Math.PI * 2 * i / 55;
      const speed = 1 + Math.random() * 3;

      fireworks.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 700,
        color
      });
    }
  }

  function animate() {
    if (!animationRunning) return;

    ctx.clearRect(0, 0, width, height);

    if (Math.random() < .055) launchFirework();

    fireworks.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += .025;
      p.life--;

      ctx.globalAlpha = Math.max(0, p.life / 70);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fill();

      if (p.life <= 0) fireworks.splice(i, 1);
    });

    particles.forEach((p, i) => {
      p.life--;
      ctx.globalAlpha = Math.max(0, p.life / 1000);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();

      if (p.life <= 0) particles.splice(i, 1);
    });

    ctx.globalAlpha = 1;
    celebrationFrame = requestAnimationFrame(animate);
  }

  animate();

  // Turn the supplied photo into a glowing dot portrait.
  setTimeout(() => {
    const photo = new Image();
    photo.src = 'assets/photos/vishnu-portrait.jpg';

    photo.onload = () => {
      const offscreen = document.createElement('canvas');
      const octx = offscreen.getContext('2d');

      const portraitWidth = Math.min(width * .65, 280);
      const portraitHeight = portraitWidth * .95;

      offscreen.width = portraitWidth;
      offscreen.height = portraitHeight;

      octx.drawImage(photo, 0, 0, portraitWidth, portraitHeight);

      const pixels = octx.getImageData(
        0, 0, portraitWidth, portraitHeight
      ).data;

      particles = [];

      for (let y = 0; y < portraitHeight; y += 5) {
        for (let x = 0; x < portraitWidth; x += 5) {
          const index = (Math.floor(y) * Math.floor(portraitWidth)
            + Math.floor(x)) * 4;

          const r = pixels[index];
          const g = pixels[index + 1];
          const b = pixels[index + 2];
          const alpha = pixels[index + 3];

          if (alpha < 80) continue;

          particles.push({
            x: width / 2 - portraitWidth / 2 + x,
            y: height * .48 - portraitHeight / 2 + y,
            color: `rgb(${r},${g},${b})`,
            size: 1.7,
            life: 1000
          });
        }
      }

      $('#cake').classList.add('portrait-revealed');
      $('#cakePrompt').textContent = 'Made of a million little moments…';
    };

    photo.onerror = () => {
      $('#cakePrompt').textContent =
        'Your special moment deserves a beautiful picture.';
    };

  }, 2200);

  // Keep the celebration visible before continuing.
  setTimeout(() => {
    animationRunning = false;
    cancelAnimationFrame(celebrationFrame);
    go('timeline');
  }, 9500);
});

let page=1;const captions=['A little moment, a forever memory.','A smile worth saving.','One more page of your story.','A day to remember.','A beautiful piece of you.'];
function showPage(){const img=$('#memoryPhoto'),placeholder=$('#photoPlaceholder');$('#pageNumber').textContent=String(page).padStart(2,'0')+' / 20';$('#pageProgress').style.width=(page/20*100)+'%';$('#pageCaption').textContent=captions[(page-1)%captions.length];img.classList.remove('loaded');img.src=`assets/photos/${page}.jpg`;img.onload=()=>{img.classList.add('loaded');placeholder.classList.add('hidden')};img.onerror=()=>{img.classList.remove('loaded');placeholder.classList.remove('hidden')};$('#prevPage').disabled=page===1;$('#nextPage').disabled=page===20;$('#prevPage').style.opacity=page===1?.35:1;$('#nextPage').style.opacity=page===20?.35:1;$('#futureBtn').classList.toggle('hidden',page!==20)}
$('#openBook').addEventListener('click',()=>{$('#openBook').classList.add('hidden');$('#bookView').classList.remove('hidden');showPage()});
$('#prevPage').addEventListener('click',()=>{if(page>1){page--;showPage()}});
$('#nextPage').addEventListener('click',()=>{if(page<20){page++;showPage()}});
$('#futureBtn').addEventListener('click',()=>go('future'));
$('#restart').addEventListener('click',()=>{page=1;$('#cake').classList.remove('cake-cut');$('#confetti').innerHTML='';$('#openBook').classList.remove('hidden');$('#bookView').classList.add('hidden');$('#futureBtn').classList.add('hidden');go('welcome')});$('#cake').classList.remove('celebration-on', 'portrait-revealed');
$('#flame').classList.remove('blown');
$('#cutBtn').classList.remove('hidden');
$('.tiny-note').classList.remove('hidden');
// A gentle, user-initiated ambient sound. Browsers require a click before audio can play.
let audio=null,playing=false;$('#soundToggle').addEventListener('click',async()=>{if(!audio){audio=new Audio('assets/audio/ambient.mp3');audio.loop=true;audio.volume=.32}try{if(!playing){await audio.play();playing=true;$('#soundToggle span').textContent='Sound on'}else{audio.pause();playing=false;$('#soundToggle span').textContent='Sound off'}}catch(e){$('#soundToggle span').textContent='Add ambient.mp3'}});
// Build a quiet field of stars without external libraries.
const starRoot=$('#stars');for(let i=0;i<75;i++){let s=document.createElement('i');s.style.cssText=`position:absolute;left:${Math.random()*100}%;top:${Math.random()*100}%;width:${Math.random()<.15?3:1}px;height:${Math.random()<.15?3:1}px;border-radius:50%;background:#fff;opacity:${.15+Math.random()*.65};animation:twinkle ${2+Math.random()*5}s ease-in-out infinite alternate`;starRoot.append(s)}
const style=document.createElement('style');style.textContent='@keyframes twinkle{to{opacity:.08;transform:scale(.5)}}';document.head.append(style);

async function loadIndiaMap() {
    const graphic = document.getElementById("indiaMapGraphic");
    const map = document.getElementById("indiaMap");
    const pin = map?.querySelector(".tn-pin");

    if (!graphic || !map || !pin) return;

    try {
        const response = await fetch("assets/maps/india.svg");
        if (!response.ok) throw new Error("SVG not found");

        const svgText = await response.text();
        const parsed = new DOMParser().parseFromString(
            svgText, "image/svg+xml"
        );

        const svg = parsed.documentElement;

        if (svg.tagName.toLowerCase() !== "svg") {
            throw new Error("Invalid SVG");
        }

        graphic.replaceChildren(document.importNode(svg, true));

        const tn = graphic.querySelector("#IN-TN");
        if (!tn) throw new Error("Tamil Nadu path missing");

        graphic.querySelectorAll("svg path").forEach(path => {
            path.classList.toggle("tn-highlight", path.id === "IN-TN");
            path.classList.toggle("state-shape", path.id !== "IN-TN");
        });

        function placePin() {
            const rect = map.getBoundingClientRect();
            const bounds = tn.getBBox();
            const point = new DOMPoint(
                bounds.x + bounds.width / 2,
                bounds.y + bounds.height / 2
            ).matrixTransform(tn.getScreenCTM());

            pin.style.left = `${point.x - rect.left}px`;
            pin.style.top = `${point.y - rect.top}px`;
            pin.style.transform = "translate(-50%, -50%)";
        }

        requestAnimationFrame(placePin);
        window.addEventListener("resize", placePin);

        console.log("India map loaded successfully!");

    } catch (error) {
        console.error("India map error:", error);
    }
}

loadIndiaMap();
