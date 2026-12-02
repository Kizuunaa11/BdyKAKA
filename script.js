/*
  A Little World of Ook Citra
  Edit the CONFIG object below to personalize photos, captions, music and text.
  Replace /music/birthday-song.mp3 with any local audio file in the public/music folder.
*/
const CONFIG = {
  name: "Ook Citra",
  date: "December 3rd",
  sender: "With love, your favorite person ♡",
  music: "./public/music/Tulus_-_Monokrom_(mp3.pm).mp3",
  memories: [
    { image: "./public/foto/WhatsApp%20Image%202026-12-02%20at%2017.57.03%20(1).jpeg", caption: "our litle moment", position: "65% center" },
    { image: "./public/foto/WhatsApp%20Image%202026-12-02%20at%2017.57.03.jpeg", caption: "our litle moment", position: "center" },
    { image: "./public/foto/WhatsApp%20Image%202026-12-02%20at%2017.57.04%20(1).jpeg", caption: "our litle moment", position: "center" },
    { image: "./public/foto/WhatsApp%20Image%202026-12-02%20at%2017.57.04.jpeg", caption: "our litle moment", position: "center" },
    { image: "./public/foto/WhatsApp%20Image%202026-12-02%20at%2017.57.07%20(1).jpeg", caption: "our litle moment", position: "center" },
    { image: "./public/foto/WhatsApp%20Image%202026-12-02%20at%2017.57.07.jpeg", caption: "our litle moment", position: "center" }
  ],
  gallery: [
    { image: "./public/foto/WhatsApp%20Image%202026-12-02%20at%2017.57.11.jpeg", caption: "a little celebration", position: "center" },
    { image: "./public/foto/WhatsApp%20Image%202026-12-02%20at%2017.57.13.jpeg", caption: "the people who make it bright", position: "center" },
    { image: "./public/foto/WhatsApp%20Image%202026-12-02%20at%2017.57.08.jpeg", caption: "That time when you were suffering", position: "center" },
    { image: "./public/foto/WhatsApp%20Image%202026-12-02%20at%2017.57.10.jpeg", caption: "save this feeling", position: "center" },
    { image: "./public/foto/WhatsApp%20Image%202026-12-02%20at%2017.57.10%20(1).jpeg", caption: "main character energy", position: "center" },
    { image: "./public/foto/WhatsApp%20Image%202026-12-02%20at%2017.57.11%20(2).jpeg", caption: "A moment you can't forget", position: "center" }
  ],
  letter: [
    "Dear Ook Citra,",
    "Happy Birthday!",
    "Another year, another chapter, and another collection of moments waiting to happen.",
    "I hope this new chapter brings you countless reasons to smile, unexpected happiness, wonderful adventures, and beautiful memories.",
    "May you always find little things that make your days brighter.",
    "Keep being yourself, keep chasing the things that make you happy, and never forget how special you are.",
    "You deserve all the beautiful things life has to offer.",
    "Happy Birthday, Kak!"
  ],
  secret: "Hey, you found a little secret! Just a reminder that you are appreciated more than words can explain."
};

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function imageFallback(image) {
  image.addEventListener("error", () => {
    image.removeAttribute("src");
    image.style.background = "linear-gradient(135deg, #e7dff7, #f6dde5 52%, #dceaf7)";
    image.alt = `${image.alt || "A"} placeholder image`;
  }, { once: true });
}

function renderMemories() {
  const board = $("#memoryBoard");
  CONFIG.memories.forEach((memory, index) => {
    const figure = document.createElement("figure");
    figure.className = "memory-card reveal";
    figure.style.transitionDelay = `${index * 70}ms`;
    figure.innerHTML = `<img src="${memory.image}" alt="${memory.caption}" loading="lazy" style="object-position:${memory.position || "center"}" /><figcaption>${memory.caption}</figcaption>`;
    board.append(figure);
    imageFallback($("img", figure));
  });
}

let galleryIndex = 0;
function renderGallery() {
  const grid = $("#galleryGrid");
  CONFIG.gallery.forEach((item, index) => {
    const button = document.createElement("button");
    button.className = "gallery-card reveal";
    button.type = "button";
    button.setAttribute("aria-label", `Open photo: ${item.caption}`);
    button.innerHTML = `<img src="${item.image}" alt="${item.caption}" loading="lazy" style="object-position:${item.position || "center"}" /><span class="gallery-card__caption">${item.caption}</span>`;
    button.addEventListener("click", () => openLightbox(index));
    grid.append(button);
    imageFallback($("img", button));
  });
}

function initReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window) || prefersReducedMotion) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, current) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); current.unobserve(entry.target); }
    });
  }, { threshold: .12, rootMargin: "0px 0px -7%" });
  items.forEach((item) => observer.observe(item));
}

function initOpening() {
  const screen = $("#openingScreen");
  const button = $("#exploreButton");
  document.body.classList.add("is-locked");
  button.addEventListener("click", () => {
    button.disabled = true;
    burstParticles(button);
    startMusic();
    window.setTimeout(() => { screen.classList.add("is-leaving"); document.body.classList.remove("is-locked"); }, prefersReducedMotion ? 0 : 550);
  });
}

function burstParticles(origin) {
  const rect = origin.getBoundingClientRect();
  for (let i = 0; i < 18; i += 1) {
    const particle = document.createElement("span");
    particle.textContent = i % 2 ? "✦" : "·";
    particle.className = "burst-particle";
    particle.style.left = `${rect.left + rect.width / 2}px`;
    particle.style.top = `${rect.top + rect.height / 2}px`;
    particle.style.setProperty("--x", `${(Math.random() - .5) * 190}px`);
    particle.style.setProperty("--y", `${(Math.random() - .5) * 150}px`);
    particle.style.color = i % 2 ? "#d9aebe" : "#b8a8d8";
    document.body.append(particle);
    window.setTimeout(() => particle.remove(), 850);
  }
}

function initProgress() {
  const progress = $("#progressBar");
  const header = $("#siteHeader");
  const update = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
    header.classList.toggle("is-scrolled", window.scrollY > 16);
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initMemoryMatch() {
  const icons = ["♡", "✿", "☼", "✦", "☁", "♧"];
  const grid = $("#matchGrid");
  const moves = $("#movesCount");
  const pairs = $("#pairsCount");
  const message = $("#matchMessage");
  const reset = $("#matchReset");
  let first = null; let second = null; let locked = false; let moveCount = 0; let pairCount = 0;
  const shuffle = (array) => array.sort(() => Math.random() - .5);
  const setup = () => {
    grid.innerHTML = ""; first = null; second = null; locked = false; moveCount = 0; pairCount = 0;
    moves.textContent = "0"; pairs.textContent = "0/6"; message.textContent = "";
    shuffle([...icons, ...icons]).forEach((icon) => {
      const card = document.createElement("button"); card.type = "button"; card.className = "match-card"; card.dataset.icon = icon; card.innerHTML = `<span aria-hidden="true">${icon}</span>`; card.setAttribute("aria-label", "Hidden memory card");
      card.addEventListener("click", () => choose(card)); grid.append(card);
    });
  };
  const choose = (card) => {
    if (locked || card === first || card.classList.contains("is-matched")) return;
    card.classList.add("is-flipped");
    if (!first) { first = card; return; }
    second = card; locked = true; moveCount += 1; moves.textContent = String(moveCount);
    if (first.dataset.icon === second.dataset.icon) {
      first.classList.add("is-matched"); second.classList.add("is-matched"); pairCount += 1; pairs.textContent = `${pairCount}/6`; first = null; second = null; locked = false;
      if (pairCount === 6) message.textContent = `Perfect! You found all six pairs in ${moveCount} moves ✦`;
    } else {
      window.setTimeout(() => { first?.classList.remove("is-flipped"); second?.classList.remove("is-flipped"); first = null; second = null; locked = false; }, prefersReducedMotion ? 0 : 750);
    }
  };
  reset.addEventListener("click", setup); setup();
}

function initStarHunt() {
  const scene = $("#starScene"); const count = $("#starsCount"); const status = $("#starsStatus"); const message = $("#starsMessage"); const reset = $("#starsReset");
  const positions = [[12,20],[46,15],[75,30],[26,48],[63,54],[84,70],[42,74]]; let found = 0;
  const setup = () => {
    scene.innerHTML = ""; found = 0; count.textContent = "0/7"; status.textContent = "keep looking"; message.textContent = "";
    positions.forEach(([left, top], index) => { const star = document.createElement("button"); star.type = "button"; star.className = "hidden-star"; star.textContent = "✦"; star.style.left = `${left}%`; star.style.top = `${top}%`; star.style.animationDelay = `${index * 80}ms`; star.setAttribute("aria-label", `Hidden star ${index + 1}`); star.addEventListener("click", () => { if (star.classList.contains("is-found")) return; star.classList.add("is-found"); star.disabled = true; found += 1; count.textContent = `${found}/7`; status.textContent = found === 7 ? "all found!" : "keep looking"; if (found === 7) message.textContent = "You found every little star! But remember, you’re the brightest one here."; }); scene.append(star); });
  };
  reset.addEventListener("click", setup); setup();
}

const quizQuestions = [
  { question: "What’s the most special thing about today?", answers: ["A new adventure", "Someone wonderful was born", "There is extra cake"], correct: 1 },
  { question: "Who deserves an extra amount of happiness?", answers: ["Ook Citra", "The birthday cake", "Every sleepy cloud"], correct: 0 },
  { question: "What’s one thing you should never forget?", answers: ["How special you are", "Where the snacks are", "To make another wish"], correct: 0 }
];
function initQuiz() {
  const content = $("#quizContent"); const prompt = $("#quizPrompt"); const progress = $("#quizProgressBar"); const message = $("#quizMessage"); const reset = $("#quizReset"); let questionIndex = 0; let score = 0;
  const render = () => {
    const current = quizQuestions[questionIndex]; progress.style.width = `${(questionIndex / quizQuestions.length) * 100}%`; prompt.textContent = `Question ${questionIndex + 1} of ${quizQuestions.length}`; content.innerHTML = `<p class="quiz-question">${current.question}</p><div class="quiz-options"></div>`; const options = $(".quiz-options", content);
    current.answers.forEach((answer, index) => { const option = document.createElement("button"); option.className = "quiz-option"; option.type = "button"; option.textContent = answer; option.addEventListener("click", () => { $$("button", options).forEach((item) => { item.disabled = true; }); option.classList.add("is-picked"); if (index === current.correct) score += 1; window.setTimeout(() => { questionIndex += 1; if (questionIndex === quizQuestions.length) finish(); else render(); }, prefersReducedMotion ? 0 : 380); }); options.append(option); });
  };
  const finish = () => { progress.style.width = "100%"; prompt.textContent = "Quiz complete"; content.innerHTML = `<div class="quiz-result">${score === quizQuestions.length ? "You know the birthday magic by heart ✦" : "That was lovely! The best answer is always more joy."}<small>You scored ${score}/${quizQuestions.length}. Ook Citra gets an A+ for being wonderful.</small></div>`; reset.classList.remove("is-hidden"); message.textContent = "One more tiny surprise?"; };
  reset.addEventListener("click", () => { questionIndex = 0; score = 0; reset.classList.add("is-hidden"); message.textContent = ""; render(); }); render();
}

function initLetter() {
  const envelope = $("#envelope"); const paper = $("#birthdayLetter"); const copy = $("#letterCopy"); $("#letterSignature").textContent = CONFIG.sender;
  CONFIG.letter.forEach((paragraph) => { const p = document.createElement("p"); p.textContent = paragraph; copy.append(p); });
  envelope.addEventListener("click", () => { const isOpen = envelope.classList.toggle("is-open"); envelope.setAttribute("aria-expanded", String(isOpen)); if (isOpen) { window.setTimeout(() => { paper.hidden = false; paper.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" }); }, prefersReducedMotion ? 0 : 380); } else paper.hidden = true; });
}

function openLightbox(index) { galleryIndex = index; const item = CONFIG.gallery[galleryIndex]; const lightbox = $("#lightbox"); const image = $("#lightboxImage"); image.src = item.image; image.alt = item.caption; image.style.objectPosition = item.position || "center"; $("#lightboxCaption").textContent = item.caption; lightbox.hidden = false; document.body.classList.add("is-locked"); imageFallback(image); }
function closeLightbox() { $("#lightbox").hidden = true; document.body.classList.remove("is-locked"); }
function stepLightbox(direction) { galleryIndex = (galleryIndex + direction + CONFIG.gallery.length) % CONFIG.gallery.length; openLightbox(galleryIndex); }
function initLightbox() { $("#lightboxClose").addEventListener("click", closeLightbox); $("#lightboxPrev").addEventListener("click", () => stepLightbox(-1)); $("#lightboxNext").addEventListener("click", () => stepLightbox(1)); $("#lightbox").addEventListener("click", (event) => { if (event.target.id === "lightbox") closeLightbox(); }); }

let audio;
function initMusic() {
  audio = $("#birthdayAudio"); audio.src = CONFIG.music; audio.volume = Number($("#volumeControl").value); const player = $("#musicPlayer"); const toggle = $("#musicToggle"); const mute = $("#muteToggle");
  const update = () => { const playing = !audio.paused; player.classList.toggle("is-playing", playing); toggle.setAttribute("aria-pressed", String(playing)); toggle.setAttribute("aria-label", playing ? "Pause background music" : "Play background music"); toggle.querySelector(".music-icon").textContent = playing ? "Ⅱ" : "♪"; };
  audio.addEventListener("play", update); audio.addEventListener("pause", update); audio.addEventListener("error", () => { player.classList.add("has-error"); });
  toggle.addEventListener("click", () => { if (audio.paused) startMusic(); else audio.pause(); }); $("#volumeControl").addEventListener("input", (event) => { audio.volume = Number(event.target.value); if (audio.volume > 0) audio.muted = false; }); mute.addEventListener("click", () => { audio.muted = !audio.muted; mute.textContent = audio.muted ? "◗" : "◖"; mute.setAttribute("aria-label", audio.muted ? "Unmute music" : "Mute music"); });
}
function startMusic() { if (!audio) return; audio.play().catch(() => { $("#musicPlayer").classList.add("has-error"); }); }

function initSecret() { const modal = $("#secretModal"); $("#secretCopy").textContent = CONFIG.secret; const close = () => { modal.hidden = true; document.body.classList.remove("is-locked"); }; $("#secretStar").addEventListener("click", () => { modal.hidden = false; document.body.classList.add("is-locked"); }); $("#secretClose").addEventListener("click", close); modal.addEventListener("click", (event) => { if (event.target === modal) close(); }); }
function initReplay() { $("#replayButton").addEventListener("click", () => { window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" }); const screen = $("#openingScreen"); const button = $("#exploreButton"); const warning = $("#prankWarning"); document.body.classList.add("is-locked"); warning.hidden = false; window.setTimeout(() => { warning.hidden = true; screen.classList.remove("is-leaving"); button.disabled = false; }, prefersReducedMotion ? 500 : 1900); }); }
function initKeyboard() { document.addEventListener("keydown", (event) => { if (event.key === "Escape") { closeLightbox(); $("#secretModal").hidden = true; document.body.classList.remove("is-locked"); } const lightbox = $("#lightbox"); if (!lightbox || lightbox.hidden) return; if (event.key === "ArrowLeft") stepLightbox(-1); if (event.key === "ArrowRight") stepLightbox(1); }); }

renderMemories(); renderGallery(); initReveal(); initOpening(); initProgress(); initMemoryMatch(); initStarHunt(); initQuiz(); initLetter(); initLightbox(); initMusic(); initSecret(); initReplay(); initKeyboard();
