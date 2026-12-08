*{box-sizing:border-box;margin:0;padding:0}
html,body{min-height:100%;background:#05040e;color:#f7f0e4;font-family:Manrope,sans-serif;overflow-x:hidden}
body{position:relative}

/* Grain & Starfield */
.grain{position:fixed;inset:0;pointer-events:none;z-index:20;opacity:.08;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E")}
#stars{position:fixed;inset:0;pointer-events:none;background-image:radial-gradient(1px 1px at 12% 20%,#fff 90%,transparent),radial-gradient(1px 1px at 70% 12%,#d9c9ff 90%,transparent),radial-gradient(2px 2px at 82% 68%,#fff 90%,transparent),radial-gradient(1px 1px at 35% 78%,#fff 90%,transparent),radial-gradient(1px 1px at 55% 45%,#c5a9ff 90%,transparent);background-size:240px 220px;animation:stars 24s linear infinite;opacity:.65;z-index:0}
@keyframes stars{to{background-position:240px 220px}}
#starfield{position:fixed;inset:0;pointer-events:none;z-index:0}

/* Topbar */
.topbar{position:fixed;z-index:30;top:0;left:0;width:100%;height:72px;padding:0 5vw;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ffffff12;background:linear-gradient(#05040ec9,transparent);letter-spacing:.18em;font-size:9px}
.monogram{font:600 22px 'Cormorant Garamond';letter-spacing:.08em}
.monogram span{color:#d7b875;font-size:14px;margin:0 4px}
.top-note{color:#a9a1b8}
.sound-btn{background:none;border:1px solid #d7b87555;color:#e6d3a4;border-radius:30px;padding:9px 14px;font:10px Manrope;letter-spacing:.08em;cursor:pointer;transition:.3s}
.sound-btn:hover{background:#d7b87515}

/* Scene base */
.scene{position:relative;z-index:1;min-height:100svh;padding:120px 7vw 70px;display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;overflow:hidden}
.scene.active{display:flex;animation:sceneIn 1.1s cubic-bezier(.2,.7,.2,1) both}
@keyframes sceneIn{from{opacity:0;filter:blur(8px);transform:translateY(12px)}to{opacity:1;filter:blur(0);transform:none}}

.eyebrow{font-size:9px;letter-spacing:.32em;color:#c7ae78;margin-bottom:25px}

/* Typography */
.hero-title,.section-title,.birth-title,.greeting-title,.future-title,.final-title{font:400 clamp(42px,7vw,86px)/.98 'Cormorant Garamond',serif;letter-spacing:-.025em}
.hero-title em,.section-title em,.birth-title em,.greeting-title em,.future-title em,.final-title em,.letter-card h2 em{color:#d9bd80;font-weight:400;font-style:italic}
.subline,.muted{color:#aaa4b6;font-size:13px;line-height:1.8;margin:24px 0 30px}

/* Gold button */
.gold-btn{background:linear-gradient(120deg,#e4cc91,#b18b4f);color:#17121b;border:0;padding:15px 24px;letter-spacing:.15em;font:600 9px Manrope;cursor:pointer;transition:.35s;box-shadow:0 8px 30px #d4ad5a20}
.gold-btn span{margin-left:18px;font-size:14px}
.gold-btn:hover{transform:translateY(-3px);box-shadow:0 14px 38px #d4ad5a40}

/* Orbit art */
.orbit-art{position:relative;width:250px;height:250px;margin:55px auto 0}
.planet{position:absolute;width:84px;height:84px;left:83px;top:83px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#e5c98d,#8064a5 45%,#17142c 75%);box-shadow:0 0 60px #b69bdf66,inset -14px -12px 22px #05040e}
.orbit{position:absolute;border:1px solid #d9bd8050;border-radius:50%;inset:20px;transform:rotate(-24deg)}
.o2{inset:0;transform:rotate(55deg) scaleY(.42);border-color:#b9a2d777}
.orbit-dot{position:absolute;width:8px;height:8px;border-radius:50%;background:#f4d995;left:31px;top:58px;box-shadow:0 0 15px #f4d995}
.bottom-hint{position:absolute;bottom:32px;font-size:8px;letter-spacing:.25em;color:#797286}
.bottom-hint span{color:#d9bd80;margin-left:8px}

/* ===== Journey / Globe (SAME) ===== */
.journey-copy{position:relative;z-index:5;max-width:530px;transition:opacity .8s ease}
.cosmos-stage{position:relative;width:min(76vw,440px);height:min(76vw,440px);margin:25px auto 0;display:grid;place-items:center;overflow:hidden;transition:opacity .8s ease;z-index:1}
#earthLayer{position:absolute;inset:0;display:grid;place-items:center;z-index:2;transition:transform 1.6s cubic-bezier(.6,0,.4,1), opacity 1.6s ease}
.earth{width:66%;aspect-ratio:1;border-radius:50%;position:relative;overflow:hidden;background:radial-gradient(circle at 32% 27%,#8bc3cf 0,#27617b 28%,#10203c 68%,#050711 100%);box-shadow:0 0 50px #3c9acb66,0 0 130px #6541a866,inset -35px -22px 45px #030611}
.earth-land{position:absolute;inset:0;background:radial-gradient(ellipse at 32% 35%,#7d9d69 0 8%,transparent 9%),radial-gradient(ellipse at 60% 58%,#79936a 0 14%,transparent 15%),radial-gradient(ellipse at 43% 73%,#a3a078 0 5%,transparent 6%);filter:blur(5px);opacity:.9}
.earth-shine{position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,#ffffff22 48%,transparent 63%);animation:shine 5s infinite}
@keyframes shine{50%{transform:translateX(25%)}}
.earth-glow{position:absolute;width:80%;aspect-ratio:1;border-radius:50%;background:#5a8cdd25;filter:blur(35px);z-index:1}
#indiaMapImg{filter:drop-shadow(0 0 12px #d9bd80aa)}
#tnDot, #tnLabel{transition:opacity .8s ease}
#pin{position:absolute;top:40%;left:58%;font-size:8px;letter-spacing:.2em;color:#f4dfac;opacity:0;transition:opacity 1s ease;z-index:5;text-align:center}
#pin i{display:block;width:9px;height:9px;border-radius:50%;background:#f8d78e;box-shadow:0 0 0 8px #f8d78e22,0 0 25px #f8d78e}
.zoom-label{position:absolute;bottom:5%;font-size:9px;letter-spacing:.24em;color:#cdbb92;z-index:4}

/* Birth */
.birth{background:radial-gradient(ellipse at 50% 45%,#211b3b 0,#090713 62%)}
.date-large{font:400 clamp(48px,9vw,100px) 'Cormorant Garamond';letter-spacing:.06em}
.date-large span{color:#d9bd80}
.time-line{font-size:9px;letter-spacing:.3em;color:#b9a9d0;margin:14px 0 50px}
.time-line i{display:inline-block;width:28px;height:1px;background:#d9bd80;vertical-align:middle;margin:0 12px}
.birth-title{font-size:clamp(36px,6vw,65px)}
.birth-copy{font:18px/1.8 'Cormorant Garamond';color:#c7bfd0;margin:25px 0 35px}
.text-next,.restart{background:none;border:0;color:#d9bd80;font:9px Manrope;letter-spacing:.2em;cursor:pointer;padding:15px;transition:.3s}
.text-next:hover{letter-spacing:.3em}
.text-next span{margin-left:15px}

/* Greeting */
.greeting-orb{font-size:50px;color:#e5cb8c;text-shadow:0 0 40px #d9bd80;margin:10px}
.greeting-title{font-size:clamp(56px,9vw,100px)}
.name-reveal{display:inline-block;animation:namePop 1.4s cubic-bezier(.2,.8,.3,1) both;background:linear-gradient(120deg,#e4cc91,#b18b4f,#e4cc91);-webkit-background-clip:text;background-clip:text;color:transparent;font-style:italic}
@keyframes namePop{0%{opacity:0;transform:translateY(20px) scale(.8)}60%{opacity:1;transform:translateY(-4px) scale(1.05)}100%{transform:none}}
.birthday-line{font:26px 'Cormorant Garamond';margin:8px}
.happy{font-size:10px;letter-spacing:.35em;color:#d9bd80;margin:28px 0 35px}

/* ===== CAKE (UPDATED) ===== */
.cake-wrap{position:relative;width:230px;height:205px;margin:18px 0 28px;transition:1s}
.cake-plate{position:absolute;bottom:15px;left:10px;width:210px;height:25px;border-radius:50%;background:linear-gradient(#e8dfd4,#827b82);box-shadow:0 15px 25px #0008}
.cake-body{position:absolute;bottom:35px;left:35px;width:160px;height:95px;border-radius:15px 15px 24px 24px;background:linear-gradient(90deg,#8d4c68,#e2a7a6 45%,#a45676);box-shadow:inset -15px 0 22px #51243e;transition:1s;transform-origin:bottom center}
.cake-top{position:absolute;bottom:116px;left:35px;width:160px;height:32px;border-radius:50%;background:radial-gradient(ellipse,#ffe6c7,#d98c9e 70%);z-index:2;transition:1s}
.icing{position:absolute;top:0;left:0;width:100%;height:22px;border-radius:50%;background:#f6d8cf}
.cake-drips{position:absolute;top:12px;left:8px;width:14px;height:24px;border-radius:0 0 10px 10px;background:#f6d8cf;box-shadow:35px 5px #f6d8cf,75px -1px #f6d8cf,116px 4px #f6d8cf}
.candle{position:absolute;z-index:3;top:40px;left:111px;width:8px;height:48px;background:repeating-linear-gradient(135deg,#f4d9a5 0 5px,#a56d87 5px 9px);transition:.6s}
.flame{position:absolute;z-index:4;top:18px;left:109px;width:12px;height:21px;border-radius:70% 30% 60% 40%;background:#ffe69a;transform:rotate(10deg);box-shadow:0 0 18px 7px #ffb84c88;animation:flicker .15s infinite alternate;transition:.4s}
@keyframes flicker{to{transform:rotate(-8deg) scale(.88)}}
.cake-glow{position:absolute;top:0;left:65px;width:100px;height:100px;background:#e8b96a22;filter:blur(30px)}
.sparkles{position:absolute;bottom:0;width:100%;color:#e5c88b;letter-spacing:5px}
.tiny-note{font-size:9px;color:#797286}

/* Cake cut animation */
.cake-cut .cake-body{transform:rotate(-10deg) translateX(20px) translateY(5px);clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
.cake-cut .cake-top{transform:rotate(-10deg) translateX(20px) translateY(5px)}
.cake-cut .flame{opacity:0;transform:scale(0)}
.cake-cut .candle{transform:rotate(-10deg) translateX(20px) translateY(5px)}

/* Confetti */
.confetti{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:6}
.confetti i{position:absolute;width:6px;height:10px;background:#d9bd80;animation:fall 2.5s ease-out forwards}
@keyframes fall{to{transform:translateY(90vh) rotate(500deg);opacity:0}}

/* ===== CRACKERS BACKGROUND ===== */
.crackers-bg{position:fixed;inset:0;pointer-events:none;z-index:4;opacity:0;transition:opacity 1s ease}
.crackers-bg.active{opacity:1}
.crackers-bg i{position:absolute;width:8px;height:8px;border-radius:50%;animation:crackerBurst 2s ease-out infinite}
@keyframes crackerBurst{
  0%{transform:translate(0,0) scale(1);opacity:1}
  100%{transform:translate(var(--tx), var(--ty)) scale(0);opacity:0}
}

/* ===== HEARTS BACKGROUND ===== */
.hearts-bg{position:fixed;inset:0;pointer-events:none;z-index:5;opacity:0;transition:opacity 1s ease}
.hearts-bg.active{opacity:1}
.hearts-bg i{position:absolute;font-size:20px;color:#ffb6c1;animation:heartFloat 4s ease-in infinite}
@keyframes heartFloat{
  0%{transform:translateY(0) scale(.5);opacity:0}
  20%{opacity:1}
  100%{transform:translateY(-100vh) scale(1.2);opacity:0}
}

/* Photo Reveal Canvas */
.photo-reveal{position:fixed;inset:0;z-index:15;pointer-events:none;width:100%;height:100%}
.photo-reveal.hidden{display:none}

/* Timeline */
.timeline{width:min(900px,100%);display:grid;grid-template-columns:repeat(6,1fr);gap:12px;margin:45px 0 40px;position:relative}
.timeline-track{position:absolute;top:13px;left:5%;right:5%;height:1px;background:linear-gradient(90deg,transparent,#d9bd80,#d9bd80,transparent)}
.timeline article{position:relative;text-align:left;padding-top:36px}
.timeline article b{font:22px 'Cormorant Garamond';color:#d9bd80}
.tl-dot{position:absolute;top:8px;left:0;width:11px;height:11px;border-radius:50%;background:#e6ce9c;box-shadow:0 0 0 5px #d9bd8022}
.timeline h3{font:19px 'Cormorant Garamond';margin:14px 0 5px}
.timeline p{font-size:10px;line-height:1.7;color:#928b9d}

/* Book */
.book-cover{position:relative;width:min(310px,80vw);height:390px;margin:25px auto 0;border:1px solid #d9bd8077;background:radial-gradient(ellipse at 50% 45%,#342449,#171426 65%,#0d0b16);color:#f4ead8;box-shadow:18px 18px 0 #b38c5540,0 25px 80px #0008;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;transition:.8s}
.book-cover:hover{transform:perspective(800px) rotateY(-7deg) translateY(-5px)}
.cover-kicker,.cover-foot{font-size:8px;letter-spacing:.3em;color:#cbb98f}
.book-cover strong{font:58px/.9 'Cormorant Garamond';margin:22px 0}
.cover-rule{width:60px;height:1px;background:#d9bd80}
.cover-flower{font-size:26px;color:#d9bd80;margin:24px}
.open-label{position:absolute;bottom:-45px;font:9px Manrope;letter-spacing:.2em;color:#d9bd80}
.hidden{display:none!important}
.book-view{display:grid;grid-template-columns:40px minmax(220px,420px) 40px;align-items:center;gap:14px;margin:30px auto 0;width:min(600px,100%)}
.page{position:relative;min-height:370px;padding:22px;background:#eee6d8;color:#29212b;box-shadow:0 20px 50px #0008;display:flex;flex-direction:column;align-items:center}
.page img{width:100%;height:265px;object-fit:contain;background:#e0d7ca;display:none}
.page img.loaded{display:block}
.photo-placeholder{width:100%;height:265px;background:linear-gradient(135deg,#ddd0bf,#f5eee4);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#6d5964;gap:10px}
.photo-placeholder span{font-size:30px;color:#a77b54}
.photo-placeholder small{font-size:10px}
.page-number{align-self:flex-end;font:10px Manrope;letter-spacing:.15em;margin-bottom:12px}
.page-caption{font:20px 'Cormorant Garamond';margin-top:15px}
.page-arrow{border:1px solid #d9bd8066;background:#171323;color:#e7d19b;width:38px;height:38px;border-radius:50%;cursor:pointer;transition:.3s}
.page-arrow:hover{background:#d9bd8022}
.page-progress{grid-column:1/4;height:2px;background:#ffffff20}
.page-progress span{display:block;height:100%;width:5%;background:#d9bd80;transition:width .3s}
.book-help{grid-column:1/4;color:#8e879a;font-size:9px}

/* Future */
.future-star{font-size:48px;color:#d9bd80;text-shadow:0 0 40px #d9bd80;margin-bottom:25px;animation:pulse 2s infinite}
@keyframes pulse{50%{transform:scale(1.1);opacity:.7}}
.future-copy,.final-copy{font:19px/1.8 'Cormorant Garamond';color:#bdb4c7;margin:30px 0 38px}

/* Letter */
.letter-card{width:min(650px,100%);background:#eee6d8;color:#332936;text-align:left;padding:clamp(25px,5vw,55px);box-shadow:0 25px 90px #0008;position:relative}
.letter-top{font-size:8px;letter-spacing:.25em;color:#8e7350;border-bottom:1px solid #cbb99f;padding-bottom:15px}
.letter-top span{float:right}
.letter-card h2{font:42px 'Cormorant Garamond';margin:28px 0 18px}
.letter-card p{font:16px/1.8 'Cormorant Garamond';margin:0 0 15px}
.letter-sign{font:14px/1.6 'Cormorant Garamond';margin-top:25px;color:#6e5964}
.letter-sign em{color:#9b7547}
.letter-scene .gold-btn{margin-top:30px}

/* Finale */
.finale-halo{position:absolute;width:420px;height:420px;border-radius:50%;background:#9b78ca18;filter:blur(70px)}
.final-title,.final-copy,.final-wish,.signature,.finale .eyebrow,.restart{position:relative}
.final-wish{font:20px 'Cormorant Garamond';color:#d8c9a7;margin-bottom:40px}
.signature{font-size:9px;letter-spacing:.35em;color:#d9bd80}
.signature span{margin-left:10px}
.restart{margin-top:40px;color:#8e879a}

/* Mobile */
@media(max-width:700px){
  .topbar{height:60px;padding:0 20px}
  .top-note{font-size:7px}
  .scene{padding:100px 22px 55px}
  .hero-title{font-size:49px}
  .orbit-art{margin-top:30px}
  .journey-copy{margin-top:10px}
  .timeline{grid-template-columns:repeat(2,1fr);gap:22px 16px;margin:30px 0}
  .timeline-track{top:12px;bottom:15px;left:5px;width:1px;height:auto}
  .timeline article{padding:0 0 0 24px}
  .tl-dot{top:5px;left:0}
  .timeline article b{font-size:20px}
  .timeline h3{margin-top:5px}
  .book-cover{height:340px}
  .book-view{grid-template-columns:28px minmax(0,1fr) 28px;gap:6px}
  .page{min-height:315px;padding:14px}
  .page img,.photo-placeholder{height:220px}
  .page-caption{font-size:18px}
  .page-arrow{width:28px;height:28px}
  .letter-card p{font-size:15px}
  .birth-copy{font-size:17px}
  .cake-wrap{transform:scale(.9)}
}

@media(prefers-reduced-motion:reduce){
  *,*:before,*:after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
}
