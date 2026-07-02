/* ================================================================================
   FOR SWETHA, WITH LOVE — SCRIPT.JS
   ================================================================================
   Everything you are most likely to want to change lives in the
   CUSTOMIZE HERE block below. Scroll past it for the site logic.
=================================================================================== */

// ===== CUSTOMIZE HERE =====
const CONFIG = {

  // ----- Names -----
  girlfriendName: "Swetha",
  boyfriendName: "Gopi",

  // ----- The date you first met, format DD/MM/YYYY -----
  firstMeetingDate: "29/09/2025",

  // ----- Background music -----
  // Replace with any mp3 link or local file path (e.g. "music/our-song.mp3")
  musicSrc: "https://cdn.pixabay.com/download/audio/2022/03/10/audio_1e2c3a5a4a.mp3",

  // ----- Sweet memory game -----
  // 6 cards total. One is "correct" (winningIndex, 0-based). The rest show cute
  // wrong-answer messages. When the correct card is found, the memoryPhoto and
  // memoryMessage are revealed in a big popup.
  memoryGame: {
    winningIndex: 3, // which of the 6 cards (0-5) is the sweet memory
    wrongMessages: ["unnala mudiyum chello 😂", "thirumba try pannu thango ❤️", "kitta vandhuta pattu 💕", "So Close 😅", "Keep Looking 💗"],
    memoryPhoto: "https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80",
    memoryMessage:
      "Our sweetest memory began with a simple moment... and slowly became the most beautiful chapter of my life. Every smile, every laugh, every second with you is my favorite memory. Thank you for making my world brighter. I love you endlessly, Swetha ❤️",
  },

  // ----- Love Gallery photos -----
  // Add / remove / replace as many as you like.
  gallery: [
    { src: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=500&q=80", caption: "Our Smile ❤️" },
    { src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=500&q=80", caption: "Our Happiness" },
    { src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=500&q=80", caption: "Forever Together" },
    { src: "https://images.unsplash.com/photo-1516589091380-5d8e21ee69f8?w=500&q=80", caption: "Sweet Moments" },
    { src: "https://images.unsplash.com/photo-1495434942214-9b525bb35917?w=500&q=80", caption: "Endless Love" },
    { src: "https://images.unsplash.com/photo-1465101162946-4377e57745c3?w=500&q=80", caption: "My Favorite Person" },
    { src: "https://images.unsplash.com/photo-1521543387303-9f0b5c3c1d3a?w=500&q=80", caption: "Golden Days" },
    { src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=500&q=80", caption: "Us, Always" },
  ],

  // ----- Love Letter -----
  loveLetter:
`My Dearest Swetha,

swetha ma nee en life varadhuku munnadi romba hopeless ah naa enna life la irundha, enna ivlo porupa mathunadhu needhan
nee illana gopi la onnume illa, ippo vara naa unna meet panna adha oru oru nodi nenachi paakum
podhu avlo happy ah irukum, ippo namba neraiya sanda podalam aana nee en nalladhukudhan sanda poduva,
en life lucky charm needhan chello, enakum unna evlo pidikum ennala sollave mudiyadhu, enaku eppodhum romba special
un kuda ipdiye life travel pannanum enaku, enaku nee mattum podhum neraiya sollanum but text limit avlodhan desgin
panni irukan maa i love so much swetha maaa.....

Thank you for being my home.

Forever yours,
❤️ Gopi ❤️`,

  // ----- Final couple photo -----
  finalPhoto: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=900&q=80",
};
// ===== END CUSTOMIZE HERE =====


/* ================================================================================
   SCREEN NAVIGATION
=================================================================================== */
const screenOrder = [
  "screen-welcome",
  "screen-question",
  "screen-memory",
  "screen-love-question",
  "screen-gallery",
  "screen-letter",
  "screen-final",
];

function goToScreen(id){
  screenOrder.forEach(sid=>{
    document.getElementById(sid).classList.remove("active");
  });
  const target = document.getElementById(id);
  target.classList.add("active");
  window.scrollTo({top:0, behavior:"smooth"});
  target.querySelectorAll(".glass-card, .content-wrap").forEach(el=>{
    el.style.animation = "none";
    void el.offsetWidth; // restart animation
    el.style.animation = "";
  });
}

function nextScreen(currentId){
  const idx = screenOrder.indexOf(currentId);
  if(idx > -1 && idx < screenOrder.length - 1){
    goToScreen(screenOrder[idx+1]);
  }
}

/* ================================================================================
   FLOATING BACKGROUND PARTICLES (hearts + sparkles, continuous)
=================================================================================== */
const floatingLayer = document.getElementById("floating-layer");
const heartSymbols = ["❤","💗","💕","💖"];

function spawnFloatingParticle(){
  const el = document.createElement("div");
  const isSparkle = Math.random() < 0.35;
  el.className = "floating-item" + (isSparkle ? " sparkle" : "");
  el.textContent = isSparkle ? "✦" : heartSymbols[Math.floor(Math.random()*heartSymbols.length)];
  const size = isSparkle ? (8 + Math.random()*8) : (14 + Math.random()*18);
  el.style.fontSize = size + "px";
  el.style.left = Math.random()*100 + "vw";
  el.style.color = isSparkle ? "#f3d98b" : ["#ff6f91","#e6cbf5","#ffb3c6"][Math.floor(Math.random()*3)];
  const duration = 8 + Math.random()*8;
  el.style.animationDuration = duration + "s";
  el.style.setProperty("--drift", (Math.random()*80 - 40) + "px");
  floatingLayer.appendChild(el);
  setTimeout(()=> el.remove(), duration*1000 + 500);
}
setInterval(spawnFloatingParticle, 550);
for(let i=0;i<10;i++) setTimeout(spawnFloatingParticle, i*150);

/* ================================================================================
   MUSIC PLAYER
=================================================================================== */
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-toggle");
music.src = CONFIG.musicSrc;
let musicStarted = false;
let isMuted = false;

function tryAutoplay(){
  music.play().then(()=>{
    musicStarted = true;
    musicBtn.classList.add("playing");
  }).catch(()=>{
    // Autoplay blocked — will start on first interaction
  });
}
tryAutoplay();

document.body.addEventListener("click", function firstInteraction(){
  if(!musicStarted){
    music.play().then(()=>{
      musicStarted = true;
      musicBtn.classList.add("playing");
    }).catch(()=>{});
  }
  document.body.removeEventListener("click", firstInteraction);
}, { once:true });

musicBtn.addEventListener("click", (e)=>{
  e.stopPropagation();
  if(music.paused){
    music.play();
    musicBtn.classList.add("playing");
  } else {
    music.pause();
    musicBtn.classList.remove("playing");
  }
});

// double-tap style: long press to mute (optional convenience) -- click toggles play/pause above.
// Simple mute toggle via right-click / long-press for desktop & mobile friendliness:
musicBtn.addEventListener("contextmenu", (e)=>{
  e.preventDefault();
  isMuted = !isMuted;
  music.muted = isMuted;
  musicBtn.classList.toggle("muted", isMuted);
});

/* ================================================================================
   NAME PLACEHOLDERS (auto-fill any [Name] spots if present)
=================================================================================== */
document.querySelectorAll("[data-girlfriend]").forEach(el=> el.textContent = CONFIG.girlfriendName);
document.querySelectorAll("[data-boyfriend]").forEach(el=> el.textContent = CONFIG.boyfriendName);

/* ================================================================================
   WELCOME SCREEN
=================================================================================== */
document.getElementById("start-journey-btn").addEventListener("click", ()=>{
  nextScreen("screen-welcome");
});

/* ================================================================================
   SCREEN 1 — DATE QUESTION
=================================================================================== */
const dateInput = document.getElementById("date-input");
const dateSubmit = document.getElementById("date-submit");
const dateFeedback = document.getElementById("date-feedback");
const dateSuccessOverlay = document.getElementById("date-success-overlay");

// Auto-format as DD/MM/YYYY while typing
dateInput.addEventListener("input", ()=>{
  let digits = dateInput.value.replace(/\D/g,"").slice(0,8);
  let formatted = digits;
  if(digits.length > 4){
    formatted = digits.slice(0,2) + "/" + digits.slice(2,4) + "/" + digits.slice(4);
  } else if(digits.length > 2){
    formatted = digits.slice(0,2) + "/" + digits.slice(2);
  }
  dateInput.value = formatted;
});

function checkDateAnswer(){
  const value = dateInput.value.trim();
  if(value === CONFIG.firstMeetingDate){
    dateFeedback.textContent = "";
    dateSuccessOverlay.classList.add("active");
    launchConfetti();
    launchHeartExplosion(window.innerWidth/2, window.innerHeight/2);
    setTimeout(()=>{
      dateSuccessOverlay.classList.remove("active");
      nextScreen("screen-question");
    }, 2400);
  } else {
    dateFeedback.textContent = "Oops... Try again, my love ❤️";
    dateFeedback.classList.add("wrong");
    dateInput.classList.remove("shake");
    void dateInput.offsetWidth;
    dateInput.classList.add("shake");
  }
}
dateSubmit.addEventListener("click", checkDateAnswer);
dateInput.addEventListener("keydown", (e)=>{ if(e.key === "Enter") checkDateAnswer(); });

/* ================================================================================
   SCREEN 2 — MEMORY FLIP CARDS
=================================================================================== */
const memoryGrid = document.getElementById("memory-grid");
const attemptsCountEl = document.getElementById("attempts-count");
const memorySuccessOverlay = document.getElementById("memory-success-overlay");
let attemptsLeft = 3;
let memorySolved = false;

function buildMemoryCards(){
  memoryGrid.innerHTML = "";
  for(let i=0;i<6;i++){
    const card = document.createElement("div");
    card.className = "flip-card";
    card.dataset.index = i;
    card.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-front">❤</div>
        <div class="flip-back"></div>
      </div>`;
    card.addEventListener("click", ()=> handleCardClick(card, i));
    memoryGrid.appendChild(card);
  }
}
buildMemoryCards();

function handleCardClick(card, index){
  if(memorySolved || card.classList.contains("flipped") || attemptsLeft <= 0) return;

  card.classList.add("flipped");

  if(index === CONFIG.memoryGame.winningIndex){
    memorySolved = true;
    card.querySelector(".flip-back").textContent = "❤";
    document.getElementById("memory-photo").src = CONFIG.memoryGame.memoryPhoto;
    document.getElementById("memory-text").textContent = CONFIG.memoryGame.memoryMessage;
    setTimeout(()=>{
      memorySuccessOverlay.classList.add("active");
      launchHeartExplosion(window.innerWidth/2, window.innerHeight/2);
    }, 500);
  } else {
    attemptsLeft--;
    attemptsCountEl.textContent = Math.max(attemptsLeft,0);
    const msg = CONFIG.memoryGame.wrongMessages[Math.floor(Math.random()*CONFIG.memoryGame.wrongMessages.length)];
    card.querySelector(".flip-back").textContent = msg;
    if(attemptsLeft <= 0 && !memorySolved){
      setTimeout(()=>{
        // reveal the correct answer gently after attempts run out
        const winCard = memoryGrid.querySelector(`[data-index="${CONFIG.memoryGame.winningIndex}"]`);
        if(winCard && !winCard.classList.contains("flipped")){
          winCard.classList.add("flipped");
          winCard.querySelector(".flip-back").textContent = "❤";
        }
        memorySolved = true;
        document.getElementById("memory-photo").src = CONFIG.memoryGame.memoryPhoto;
        document.getElementById("memory-text").textContent = CONFIG.memoryGame.memoryMessage;
        setTimeout(()=>{
          memorySuccessOverlay.classList.add("active");
          launchHeartExplosion(window.innerWidth/2, window.innerHeight/2);
        }, 600);
      }, 700);
    }
  }
}

document.getElementById("memory-continue-btn").addEventListener("click", ()=>{
  memorySuccessOverlay.classList.remove("active");
  nextScreen("screen-memory");
});

/* ================================================================================
   SCREEN 3 — DO YOU STILL LOVE ME (dodging NO button)
=================================================================================== */
const loveWrap = document.getElementById("love-buttons-wrap");
const noBtn = document.getElementById("no-btn");
const yesBtn = document.getElementById("yes-btn");

function moveNoButtonRandomly(){
  const wrapRect = loveWrap.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  const maxX = Math.max(wrapRect.width - btnRect.width, 20);
  const maxY = Math.max(wrapRect.height - btnRect.height, 20);
  const x = Math.random()*maxX;
  const y = Math.random()*maxY;
  const rotate = (Math.random()*30 - 15).toFixed(1);
  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
  noBtn.style.transform = `rotate(${rotate}deg)`;
}

function dodgeIfClose(clientX, clientY){
  const btnRect = noBtn.getBoundingClientRect();
  const btnCenterX = btnRect.left + btnRect.width/2;
  const btnCenterY = btnRect.top + btnRect.height/2;
  const dist = Math.hypot(clientX - btnCenterX, clientY - btnCenterY);
  if(dist < 130){
    moveNoButtonRandomly();
  }
}

document.addEventListener("mousemove", (e)=>{
  if(document.getElementById("screen-love-question").classList.contains("active")){
    dodgeIfClose(e.clientX, e.clientY);
  }
});
document.addEventListener("touchstart", (e)=>{
  if(document.getElementById("screen-love-question").classList.contains("active")){
    const t = e.touches[0];
    dodgeIfClose(t.clientX, t.clientY);
  }
}, {passive:true});
noBtn.addEventListener("mouseenter", moveNoButtonRandomly);
noBtn.addEventListener("click", (e)=>{ e.preventDefault(); moveNoButtonRandomly(); });

yesBtn.addEventListener("click", ()=>{
  launchHeartExplosion(window.innerWidth/2, window.innerHeight/2);
  launchConfetti();
  launchFireworks();
  document.getElementById("screen-love-question").style.transition = "transform .6s ease";
  document.getElementById("screen-love-question").style.transform = "scale(1.06)";
  setTimeout(()=>{
    document.getElementById("screen-love-question").style.transform = "scale(1)";
    nextScreen("screen-love-question");
  }, 900);
});

/* ================================================================================
   SCREEN 4 — LOVE GALLERY
=================================================================================== */
const galleryGrid = document.getElementById("gallery-grid");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

function buildGallery(){
  galleryGrid.innerHTML = "";
  CONFIG.gallery.forEach(item=>{
    const div = document.createElement("div");
    div.className = "gallery-item";
    div.innerHTML = `<img src="${item.src}" alt="${item.caption}"><div class="gallery-caption">${item.caption}</div>`;
    div.addEventListener("click", ()=>{
      lightboxImg.src = item.src;
      lightboxCaption.textContent = item.caption;
      lightbox.classList.add("active");
    });
    galleryGrid.appendChild(div);
  });
}
buildGallery();

document.getElementById("lightbox-close").addEventListener("click", ()=> lightbox.classList.remove("active"));
lightbox.addEventListener("click", (e)=>{ if(e.target === lightbox) lightbox.classList.remove("active"); });

document.getElementById("gallery-continue-btn").addEventListener("click", ()=>{
  nextScreen("screen-gallery");
});

/* ================================================================================
   SCREEN 5 — LOVE LETTER (typing animation)
=================================================================================== */
let letterTyped = false;
const letterTextEl = document.getElementById("letter-text");
const typingCursor = document.getElementById("typing-cursor");
const letterContinueBtn = document.getElementById("letter-continue-btn");

function typeLetter(){
  if(letterTyped) return;
  letterTyped = true;
  const fullText = CONFIG.loveLetter;
  let i = 0;
  letterTextEl.textContent = "";
  const speed = 22; // ms per character
  const interval = setInterval(()=>{
    letterTextEl.textContent += fullText[i];
    i++;
    if(i >= fullText.length){
      clearInterval(interval);
      typingCursor.style.display = "none";
      letterContinueBtn.classList.remove("hidden");
    }
  }, speed);
}

letterContinueBtn.addEventListener("click", ()=>{
  nextScreen("screen-letter");
});

/* ================================================================================
   FINAL SCREEN — stars, fireflies, forever button
=================================================================================== */
function buildStars(){
  const starsLayer = document.getElementById("stars-layer");
  starsLayer.innerHTML = "";
  for(let i=0;i<80;i++){
    const s = document.createElement("div");
    s.className = "star";
    s.style.left = Math.random()*100 + "%";
    s.style.top = Math.random()*100 + "%";
    s.style.animationDelay = (Math.random()*2.6) + "s";
    starsLayer.appendChild(s);
  }
}
function buildFireflies(){
  const layer = document.getElementById("fireflies-layer");
  layer.innerHTML = "";
  for(let i=0;i<18;i++){
    const f = document.createElement("div");
    f.className = "firefly";
    f.style.left = Math.random()*100 + "%";
    f.style.top = (30 + Math.random()*60) + "%";
    f.style.animationDelay = (Math.random()*6) + "s";
    layer.appendChild(f);
  }
}
document.getElementById("final-photo").src = CONFIG.finalPhoto;

document.getElementById("forever-btn").addEventListener("click", ()=>{
  launchHeartExplosion(window.innerWidth/2, window.innerHeight/2);
  launchConfetti();
  launchFireworks();
  document.getElementById("thank-you-text").classList.remove("hidden");
  // gentle continuous heart shower
  let count = 0;
  const shower = setInterval(()=>{
    spawnFloatingParticle();
    count++;
    if(count > 40) clearInterval(shower);
  }, 80);
});

/* ================================================================================
   SCREEN CHANGE HOOKS (trigger per-screen setup the first time they appear)
=================================================================================== */
const observer = new MutationObserver(()=>{
  if(document.getElementById("screen-letter").classList.contains("active")) typeLetter();
  if(document.getElementById("screen-final").classList.contains("active")){
    if(!document.getElementById("stars-layer").dataset.built){
      buildStars();
      buildFireflies();
      document.getElementById("stars-layer").dataset.built = "1";
    }
  }
});
screenOrder.forEach(id=>{
  observer.observe(document.getElementById(id), { attributes:true, attributeFilter:["class"] });
});

/* ================================================================================
   FX CANVAS — confetti, fireworks, heart explosion
=================================================================================== */
const canvas = document.getElementById("fx-canvas");
const ctx = canvas.getContext("2d");
function resizeCanvas(){ canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particles = [];
let fxRunning = false;

function fxLoop(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p=>{
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity || 0.05;
    p.life -= 1;
    p.rotation = (p.rotation || 0) + (p.vr || 0);

    ctx.save();
    ctx.globalAlpha = Math.max(p.life / p.maxLife, 0);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    if(p.type === "heart"){
      drawHeart(ctx, 0, 0, p.size, p.color);
    } else if(p.type === "confetti"){
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size*0.6);
    } else if(p.type === "spark"){
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(0,0,p.size,0,Math.PI*2);
      ctx.fill();
    }
    ctx.restore();
  });
  particles = particles.filter(p=> p.life > 0 && p.y < canvas.height + 50);

  if(particles.length > 0){
    requestAnimationFrame(fxLoop);
  } else {
    fxRunning = false;
    ctx.clearRect(0,0,canvas.width,canvas.height);
  }
}
function ensureLoop(){
  if(!fxRunning){
    fxRunning = true;
    requestAnimationFrame(fxLoop);
  }
}

function drawHeart(ctx, x, y, size, color){
  ctx.fillStyle = color;
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(x, y + topCurveHeight);
  ctx.bezierCurveTo(x, y, x - size/2, y, x - size/2, y + topCurveHeight);
  ctx.bezierCurveTo(x - size/2, y + (size+topCurveHeight)/2, x, y + (size+topCurveHeight)/1.4, x, y + size);
  ctx.bezierCurveTo(x, y + (size+topCurveHeight)/1.4, x + size/2, y + (size+topCurveHeight)/2, x + size/2, y + topCurveHeight);
  ctx.bezierCurveTo(x + size/2, y, x, y, x, y + topCurveHeight);
  ctx.closePath();
  ctx.fill();
}

const loveColors = ["#ff6f91","#e6cbf5","#ffb3c6","#f3d98b","#c9a4e8","#ffdab9"];

function launchConfetti(){
  for(let i=0;i<80;i++){
    particles.push({
      type:"confetti",
      x: Math.random()*canvas.width,
      y: -20 - Math.random()*100,
      vx: (Math.random()-0.5)*3,
      vy: 2 + Math.random()*3,
      gravity: 0.03,
      size: 6 + Math.random()*6,
      color: loveColors[Math.floor(Math.random()*loveColors.length)],
      rotation: Math.random()*Math.PI,
      vr: (Math.random()-0.5)*0.3,
      life: 220, maxLife: 220,
    });
  }
  ensureLoop();
}

function launchHeartExplosion(x, y){
  for(let i=0;i<36;i++){
    const angle = (Math.PI*2/36)*i + Math.random()*0.2;
    const speed = 3 + Math.random()*5;
    particles.push({
      type:"heart",
      x, y,
      vx: Math.cos(angle)*speed,
      vy: Math.sin(angle)*speed,
      gravity: 0.12,
      size: 10 + Math.random()*10,
      color: loveColors[Math.floor(Math.random()*loveColors.length)],
      rotation: Math.random()*Math.PI,
      vr: (Math.random()-0.5)*0.2,
      life: 90, maxLife: 90,
    });
  }
  ensureLoop();
}

function launchFireworks(){
  const bursts = 4;
  for(let b=0; b<bursts; b++){
    setTimeout(()=>{
      const cx = canvas.width * (0.2 + Math.random()*0.6);
      const cy = canvas.height * (0.2 + Math.random()*0.35);
      for(let i=0;i<45;i++){
        const angle = (Math.PI*2/45)*i;
        const speed = 2 + Math.random()*4;
        particles.push({
          type:"spark",
          x: cx, y: cy,
          vx: Math.cos(angle)*speed,
          vy: Math.sin(angle)*speed,
          gravity: 0.05,
          size: 2 + Math.random()*2,
          color: loveColors[Math.floor(Math.random()*loveColors.length)],
          life: 70, maxLife: 70,
        });
      }
      ensureLoop();
    }, b*350);
  }
}
