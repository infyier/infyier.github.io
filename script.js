// Stars Background Generation
const sky = document.getElementById("sky");
if (sky) {
  const numberOfStars = 100;
  const starFragment = document.createDocumentFragment();

  for (let i = 0; i < numberOfStars; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.top = `${Math.random() * 100}%`;
    star.style.left = `${Math.random() * 100}%`;
    starFragment.appendChild(star);
  }
  sky.appendChild(starFragment);
}

// Header Wave Animation Setup
const porty = document.getElementById("porty");
if (porty) {
  const text = porty.textContent.trim();
  porty.textContent = "";

  text.split("").forEach((char, index) => {
    const span = document.createElement("span");
    span.textContent = char === " " ? "\u00A0" : char;
    span.style.animationDelay = `${index * 0.1}s`;
    porty.appendChild(span);
  });
}

// Shooting Stars Generator
function createShootingStar() {
  if (document.hidden) return;

  const shootingStar = document.createElement("div");
  shootingStar.className = "shooting-star";
  shootingStar.style.left = Math.random() * (window.innerWidth * 0.6) + "px";
  shootingStar.style.top = Math.random() * (window.innerHeight * 0.5) + "px";

  document.body.appendChild(shootingStar);

  setTimeout(() => {
    shootingStar.remove();
  }, 1000);
}

setInterval(createShootingStar, 2500);

// Typing Effect for Main Subtitle
const words = ["infy!", "a developer!"];
let currentWord = 0;
let charIndex = 0;
let isDeleting = false;
const speed = 200;
const pause = 1800;
const lastWordElement = document.getElementById("lastWord");

function typeEffect() {
  if (!lastWordElement) return;

  const current = words[currentWord];
  if (!isDeleting) {
    charIndex++;
    lastWordElement.textContent = current.substring(0, charIndex);
    lastWordElement.style.width = charIndex + "ch";
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeEffect, pause);
      return;
    }
  } else {
    charIndex--;
    lastWordElement.textContent = current.substring(0, charIndex);
    lastWordElement.style.width = charIndex + "ch";
    if (charIndex === 0) {
      isDeleting = false;
      currentWord = (currentWord + 1) % words.length;
    }
  }
  setTimeout(typeEffect, isDeleting ? 150 : speed);
}

typeEffect();

// Dialog Close Helper with Animation
function closeModalWithAnimation(dialogElement) {
  if (!dialogElement || !dialogElement.open) return;

  dialogElement.classList.add("closing");
  const handleAnimationEnd = () => {
    dialogElement.classList.remove("closing");
    dialogElement.close();
    dialogElement.removeEventListener("animationend", handleAnimationEnd);
  };
  dialogElement.addEventListener("animationend", handleAnimationEnd);

  // Fallback close in case animationend does not fire or is delayed
  setTimeout(() => {
    if (dialogElement.open && dialogElement.classList.contains("closing")) {
      dialogElement.classList.remove("closing");
      dialogElement.close();
    }
  }, 450);
}

// Setup Dialog Triggers and Closers
function setupDialog(openBtnId, dialogId, closeBtnId) {
  const openBtn = document.getElementById(openBtnId);
  const dialog = document.getElementById(dialogId);
  const closeBtn = document.getElementById(closeBtnId);

  if (openBtn && dialog) {
    openBtn.addEventListener("click", () => {
      dialog.showModal();
    });
  }

  if (closeBtn && dialog) {
    closeBtn.addEventListener("click", () => {
      if (dialogId === "skills-dialog") {
        stopGame();
      }
      closeModalWithAnimation(dialog);
    });
  }

  if (dialog) {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        if (dialogId === "skills-dialog") {
          stopGame();
        }
        closeModalWithAnimation(dialog);
      }
    });

    makeDraggable(dialog);
  }
}

// Draggable Dialog Utility
function makeDraggable(dialogEl) {
  const header = dialogEl.querySelector(
    "#header, #skills-header, #options-header, #text-header, #cert-header, #blogs-header"
  );
  const dragHandle = header || dialogEl;

  let pos1 = 0,
    pos2 = 0,
    pos3 = 0,
    pos4 = 0;

  dragHandle.onmousedown = dragMouseDown;
  dragHandle.ontouchstart = dragTouchStart;

  function dragMouseDown(e) {
    if (e.target.tagName === "BUTTON" || e.target.closest("button")) return;
    e.preventDefault();
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e.preventDefault();
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;

    const newTop = dialogEl.offsetTop - pos2;
    const newLeft = dialogEl.offsetLeft - pos1;

    // Keep within screen boundaries
    const margin = 20;
    const maxLeft = window.innerWidth - dialogEl.offsetWidth / 2 - margin;
    const minLeft = dialogEl.offsetWidth / 2 + margin;
    const maxTop = window.innerHeight - dialogEl.offsetHeight / 2 - margin;
    const minTop = dialogEl.offsetHeight / 2 + margin;

    if (newLeft >= minLeft && newLeft <= maxLeft) {
      dialogEl.style.left = `${newLeft}px`;
    }
    if (newTop >= minTop && newTop <= maxTop) {
      dialogEl.style.top = `${newTop}px`;
    }
  }

  function closeDragElement() {
    document.onmouseup = null;
    document.onmousemove = null;
  }

  function dragTouchStart(e) {
    if (e.target.tagName === "BUTTON" || e.target.closest("button")) return;
    const touch = e.touches[0];
    pos3 = touch.clientX;
    pos4 = touch.clientY;

    document.ontouchend = closeTouchDrag;
    document.ontouchmove = touchDrag;
  }

  function touchDrag(e) {
    const touch = e.touches[0];
    pos1 = pos3 - touch.clientX;
    pos2 = pos4 - touch.clientY;
    pos3 = touch.clientX;
    pos4 = touch.clientY;

    dialogEl.style.left = `${dialogEl.offsetLeft - pos1}px`;
    dialogEl.style.top = `${dialogEl.offsetTop - pos2}px`;
  }

  function closeTouchDrag() {
    document.ontouchend = null;
    document.ontouchmove = null;
  }
}

// Bind Dialogs
setupDialog("i", "main-dialog", "close-i-button");
setupDialog("Play", "options", "close-options-button");
setupDialog("dottxt", "text-dialog", "close-text-button");
setupDialog("dotcert", "cert-dialog", "close-cert-button");
setupDialog("Blogs", "blogs-dialog", "close-blogs-button");

const gameDialog = document.getElementById("skills-dialog");
const playGameBtn = document.getElementById("dotgame");
const closeGameBtn = document.getElementById("close-skills-button");

if (playGameBtn && gameDialog) {
  playGameBtn.addEventListener("click", () => {
    gameDialog.showModal();
    startGame();
  });
}

if (closeGameBtn && gameDialog) {
  closeGameBtn.addEventListener("click", () => {
    stopGame();
    closeModalWithAnimation(gameDialog);
  });
}

if (gameDialog) {
  makeDraggable(gameDialog);
}

// Flappy Bird Tech Stack Game Logic
const canvas = document.getElementById("game-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;

const BIRD_IMG = new Image();
BIRD_IMG.src = `photos/circle2.png`;

const PIPE_TEXTS = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

let bird, pipes, score, frameCount, gameSpeed, gravity;
let animationFrameId;
let gameRunning = false;
let isAutoFlyActive = false;
let currentTextIndex;

function resizeCanvas() {
  if (!canvas) return;
  const container = canvas.parentElement;
  if (!container) return;

  const rect = container.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;

  canvas.width = (rect.width || 560) * dpr;
  canvas.height = (rect.height || 450) * dpr;

  if (ctx) {
    ctx.scale(dpr, dpr);
  }
}

function getCanvasLogicalWidth() {
  return canvas ? canvas.width / (window.devicePixelRatio || 1) : 600;
}

function getCanvasLogicalHeight() {
  return canvas ? canvas.height / (window.devicePixelRatio || 1) : 520;
}

function resetGame() {
  resizeCanvas();
  const h = getCanvasLogicalHeight();

  bird = {
    x: 100,
    y: h / 2,
    width: 44,
    height: 36,
    velocityY: 0,
  };
  pipes = [];
  score = 0;
  frameCount = 0;
  gameSpeed = 2;
  gravity = 0.35;
  isAutoFlyActive = false;
  currentTextIndex = 0;
}

function gameLoop() {
  if (!gameRunning) return;
  update();
  draw();
  animationFrameId = requestAnimationFrame(gameLoop);
}

function update() {
  const h = getCanvasLogicalHeight();
  const w = getCanvasLogicalWidth();

  bird.velocityY += gravity;
  bird.y += bird.velocityY;

  if (isAutoFlyActive) {
    if (bird.y + bird.height >= h) {
      birdJump();
    } else {
      let nextTopPipe = null;
      let nextBottomPipe = null;

      for (let i = 0; i < pipes.length; i += 2) {
        if (pipes[i].x + pipes[i].width > bird.x) {
          nextTopPipe = pipes[i];
          nextBottomPipe = pipes[i + 1];
          break;
        }
      }
      if (nextBottomPipe) {
        const gapTop = nextTopPipe.y + nextTopPipe.height;
        const gapBottom = nextBottomPipe.y;
        const gapCenter = gapTop + (gapBottom - gapTop) / 2;
        if (bird.y + bird.height / 2 > gapCenter && bird.velocityY >= 0) {
          birdJump();
        }
      } else if (
        bird.y + bird.height / 2 > h / 2 + 15 &&
        bird.velocityY >= 0
      ) {
        birdJump();
      }
    }
  }

  if (bird.y + bird.height > h) {
    bird.y = h - bird.height;
    bird.velocityY = 0;
    if (!isAutoFlyActive) activateAutoFly();
  }
  if (bird.y < 0) {
    bird.y = 0;
    bird.velocityY = 0;
    if (!isAutoFlyActive) activateAutoFly();
  }

  frameCount++;
  if (frameCount % 110 === 0) {
    const pipeGap = 180;
    const minPipe = 40;
    const maxPipe = h - pipeGap - minPipe;
    const pipeHeight = Math.floor(Math.random() * (maxPipe - minPipe)) + minPipe;
    const serialText = PIPE_TEXTS[currentTextIndex];
    currentTextIndex = (currentTextIndex + 1) % PIPE_TEXTS.length;

    pipes.push({
      x: w,
      y: 0,
      width: 55,
      height: pipeHeight,
      passed: false,
      text: serialText,
    });
    pipes.push({
      x: w,
      y: pipeHeight + pipeGap,
      width: 55,
      height: h - pipeHeight - pipeGap,
      passed: true,
    });
  }

  pipes.forEach((pipe) => (pipe.x -= gameSpeed));
  pipes = pipes.filter((pipe) => pipe.x + pipe.width > 0);

  if (!isAutoFlyActive) {
    checkCollisions();
  }
  checkScoring();
}

function draw() {
  if (!ctx || !canvas) return;
  const w = getCanvasLogicalWidth();
  const h = getCanvasLogicalHeight();

  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = "rgba(20, 25, 22, 1)";
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "#1e5c2d";
  pipes.forEach((pipe) => {
    ctx.fillRect(pipe.x, pipe.y, pipe.width, pipe.height);
    ctx.strokeStyle = "#2cff05";
    ctx.lineWidth = 2;
    ctx.strokeRect(pipe.x, pipe.y, pipe.width, pipe.height);
  });

  ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
  ctx.font = '20px "Special Elite", sans-serif';
  ctx.textAlign = "center";
  pipes.forEach((pipe) => {
    if (pipe.text) {
      const pipeGap = 180;
      const textX = pipe.x + pipe.width / 2;
      const textY = pipe.y + pipe.height + pipeGap / 2 + 6;
      ctx.fillText(pipe.text, textX, textY);
    }
  });

  ctx.save();
  if (isAutoFlyActive) {
    ctx.globalAlpha = 0.6;
  }
  ctx.translate(bird.x + bird.width / 2, bird.y + bird.height / 2);
  let angle = (Math.PI / 6) * (bird.velocityY / 10);
  if (angle > Math.PI / 4) angle = Math.PI / 4;
  if (angle < -Math.PI / 4) angle = -Math.PI / 4;
  ctx.rotate(angle);

  if (BIRD_IMG.complete && BIRD_IMG.naturalWidth !== 0) {
    ctx.drawImage(
      BIRD_IMG,
      -bird.width / 2,
      -bird.height / 2,
      bird.width,
      bird.height
    );
  } else {
    ctx.fillStyle = "#ffdb33";
    ctx.beginPath();
    ctx.arc(0, 0, bird.width / 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Score display
  ctx.fillStyle = "#2cff05";
  ctx.font = '18px "Special Elite", sans-serif';
  ctx.textAlign = "left";
  ctx.fillText(`Score: ${score}`, 15, 30);

  if (isAutoFlyActive) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.font = '16px "Special Elite", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("Auto-Fly Active (Click/Tap to Take Control)", w / 2, h - 20);
  }
}

function checkCollisions() {
  for (const pipe of pipes) {
    if (
      bird.x < pipe.x + pipe.width &&
      bird.x + bird.width > pipe.x &&
      bird.y < pipe.y + pipe.height &&
      bird.y + bird.height > pipe.y
    ) {
      activateAutoFly();
      return;
    }
  }
}

function checkScoring() {
  for (const pipe of pipes) {
    if (pipe.x + pipe.width < bird.x && !pipe.passed) {
      score++;
      pipe.passed = true;
      if (score > 0 && score % 5 === 0) gameSpeed += 0.2;
    }
  }
}

function birdJump() {
  if (gameRunning) {
    bird.velocityY = -6.5;
  }
}

function handleUserInput(e) {
  if (e && e.cancelable && e.type === "touchstart") {
    e.preventDefault();
  }
  if (isAutoFlyActive) {
    isAutoFlyActive = false;
  }
  birdJump();
}

function startGame() {
  if (gameRunning) return;
  resetGame();
  gameRunning = true;
  gameLoop();
  if (canvas) canvas.focus();
}

function activateAutoFly() {
  isAutoFlyActive = true;
}

function stopGame() {
  if (!gameRunning) return;
  gameRunning = false;
  cancelAnimationFrame(animationFrameId);
}

if (canvas) {
  canvas.addEventListener("mousedown", handleUserInput);
  canvas.addEventListener("touchstart", handleUserInput, { passive: false });
}

window.addEventListener("keydown", (e) => {
  if (e.code === "Space" && gameDialog && gameDialog.open) {
    e.preventDefault();
    handleUserInput(e);
  }
});

window.addEventListener("resize", () => {
  if (gameRunning) {
    resizeCanvas();
  }
});

// First Impression Dialog Handling
const portfolioRibbonImg = document.getElementById("rbbn");
const introPortfolioDialog = document.getElementById("FirstImpressionDialog");

if (introPortfolioDialog) {
  introPortfolioDialog.classList.add("first-load");

  const handleEnterEnd = () => {
    introPortfolioDialog.classList.remove("first-load");
    introPortfolioDialog.removeEventListener("animationend", handleEnterEnd);
  };
  introPortfolioDialog.addEventListener("animationend", handleEnterEnd);
}

if (portfolioRibbonImg && introPortfolioDialog) {
  portfolioRibbonImg.addEventListener("click", () => {
    closeModalWithAnimation(introPortfolioDialog);
  });
}

// Throttled Mousemove Comet Effect
let lastCometTime = 0;
document.addEventListener("mousemove", (e) => {
  const now = Date.now();
  if (now - lastCometTime < 45) return; // Throttle to ~22fps for smooth trail without lag
  lastCometTime = now;

  const comet = document.createElement("div");
  comet.className = "comet";
  comet.style.left = e.clientX + "px";
  comet.style.top = e.clientY + "px";
  document.body.appendChild(comet);

  setTimeout(() => comet.remove(), 250);
});

// Dynamic Rotating Quotes
const quotes = [
  "<how to center a div?>",
  "<error 404: failed to launch web>",
  "<messy code>",
  "<failed countless times>",
  "<brave don't give up>",
  "<copium + life support>",
  "<why is it not working?>",
  "<lost while debugging>",
  "<wow i don't recognise my own code>"
];

let quoteIndex = 0;
const quoteText = document.getElementById("quote-text");

function changeQuote() {
  if (!quoteText) return;

  quoteText.classList.remove("drop-in");
  quoteText.classList.add("drop-out");

  setTimeout(() => {
    quoteText.textContent = quotes[quoteIndex];
    quoteText.classList.remove("drop-out");
    quoteText.classList.add("drop-in");
    quoteIndex = (quoteIndex + 1) % quotes.length;
  }, 600);
}

if (quoteText) {
  quoteText.textContent = quotes[quoteIndex];
  quoteText.classList.add("drop-in");
  quoteIndex = (quoteIndex + 1) % quotes.length;
  setInterval(changeQuote, 3500);
}
