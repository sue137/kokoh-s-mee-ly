
/* =========================================================
   ✏️  EDIT THIS PART — make it yours!
   ========================================================= */
const CONFIG = {
  names: ["Ko Ko", "Mee"],
  startDate: "2026-07-13T00:00:00",          // the day you got together
  tagline: "Every moment with you is my favorite memory.",

  moments: [
    // photo: put your image path, e.g. "photos/first-date.jpg"
    // or leave "" and just click the frame on the page to upload one.
    { date: "", title: "",   text: "", photo: "IMG_3261.JPG" },
    { date: "",    title: "",       text: "",       photo: "IMG_6618.JPG" },
    { date: "",      title: "",    text: "",                  photo: "IMG_4537.JPG" },
    { date: "",      title: "",     text: "",   photo: "IMG_4609.JPG" },
    { date: "",   title: "",      text: "",           photo: "IMG_4647.JPG" },
    { date: "",         title: "",     text: "",                   photo: "IMG_4659.JPG" }
  ],

  letter:
`Helloo chiksone Koko,           
 I will love you forever pr Koko.
 Thank you for always putting efforts and making me feel special.
 My friendzone surviver lyyy a myal tannn ta youk nae ta youk a pyan a hlan narr la pyy p chik twr chin pr tl.
 Sate kout ll a myal chort pyy pr. Koko ka a ynnn chikfoh kgg p tw tae thu moh bawa mr kgg tr twy a myr g phik lr hmr.
 A ynn ll nwayy htwayy tae thu mo kokoh nrr hmr shi ny yin ko lu twy ka pyor ny hmr.R kyunt a myl koh koko chik pyyy pr.
 Ta youk htl ll isolate loke p m ny pr nk .Mee ka tok a myl kokoh byy mr shi pyyy chin tl a myal shi pyy naing ag kyoe sr mr.
 aynnn ll chik tl. Bl chain phik” ko koh ko a kgg sone lu ta youk a ny nk pyor ny tr lyy pl twae chin pr tl.
 Bawa htl mr a myl shi sy chin tt lu ta youk moh a ynn chik p a yn tan phoe htr pr tl chiksone lyyy.
 Ilusm muaaaa`,

  surpriseMessage: "I love you to the moon & back! 🌙💖"
};
/* ========================================================= */

const $ = (s) => document.querySelector(s);

/* ---------- Names & tagline ---------- */
$("#names").innerHTML = `${CONFIG.names[0]} <span class="amp">&amp;</span> ${CONFIG.names[1]}`;
$("#tagline").textContent = CONFIG.tagline;

/* ---------- Floating hearts ---------- */
const heartEmojis = ["💖", "💕", "💗", "💘", "❤️", "🌸", "✨"];
function spawnHeart() {
  const h = document.createElement("span");
  h.className = "float-heart";
  h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 14 + Math.random() * 26 + "px";
  h.style.animationDuration = 7 + Math.random() * 7 + "s";
  $("#hearts").appendChild(h);
  setTimeout(() => h.remove(), 15000);
}
let heartTimer = null;
function startHearts() {
  if (heartTimer) return;
  for (let i = 0; i < 8; i++) setTimeout(spawnHeart, i * 250);
  heartTimer = setInterval(spawnHeart, 700);
}

/* ---------- Cursor sparkles ---------- */
let lastSparkle = 0;
function sparkle(x, y) {
  const now = Date.now();
  if (now - lastSparkle < 70) return;
  lastSparkle = now;
  const s = document.createElement("span");
  s.className = "sparkle";
  s.textContent = ["✨", "💗", "⭐"][Math.floor(Math.random() * 3)];
  s.style.left = x + "px";
  s.style.top = y + "px";
  s.style.fontSize = 10 + Math.random() * 12 + "px";
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 900);
}
window.addEventListener("pointermove", (e) => sparkle(e.clientX, e.clientY));

/* ---------- Intro envelope ---------- */
$("#envelope").addEventListener("click", () => {
  $("#envelope").classList.add("open");
  confettiBurst(30);
  setTimeout(() => {
    $("#intro").classList.add("gone");
    $("#site").classList.remove("hidden");
    startHearts();
    initReveal();
    startCounter();
  }, 1400);
});

/* ---------- Live counter ---------- */
function startCounter() {
  const start = new Date(CONFIG.startDate);
  function tick() {
    const now = new Date();
    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    let days = now.getDate() - start.getDate();
    let hours = now.getHours() - start.getHours();
    let mins = now.getMinutes() - start.getMinutes();
    let secs = now.getSeconds() - start.getSeconds();

    if (secs < 0)   { secs += 60;  mins--; }
    if (mins < 0)   { mins += 60;  hours--; }
    if (hours < 0)  { hours += 24; days--; }
    if (days < 0)   { days += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); months--; }
    if (months < 0) { months += 12; years--; }

    $("#cYears").textContent = Math.max(years, 0);
    $("#cMonths").textContent = months;
    $("#cDays").textContent = days;
    $("#cHours").textContent = hours;
    $("#cMins").textContent = mins;
    $("#cSecs").textContent = secs;
  }
  tick();
  setInterval(tick, 1000);
}

/* ---------- Moments / photos ---------- */
function storageGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
function storageSet(k, v) { try { localStorage.setItem(k, v); } catch { alert("Photo is too big to save in this browser, but it will show until you refresh."); } }

function resizeImage(file, maxSize, cb) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = img.width * scale;
      c.height = img.height * scale;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      cb(c.toDataURL("image/jpeg", 0.8));
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function setPhoto(btn, src) {
  let img = btn.querySelector("img");
  if (!img) {
    img = document.createElement("img");
    img.alt = "Our moment";
    btn.prepend(img);
  }
  img.src = src;
  btn.classList.add("filled");
}

function buildTimeline() {
  const box = $("#timeline");
  CONFIG.moments.forEach((m, i) => {
    const card = document.createElement("article");
    card.className = "moment";
    card.style.setProperty("--tilt", (i % 2 ? 2 : -2) + "deg");
    card.style.transitionDelay = (i % 3) * 0.12 + "s";
    card.innerHTML = `
      <button class="photo" aria-label="Add photo for ${m.title}">
        <span class="ph-icon">📷</span>
        <span class="ph-text">Add our photo</span>
      </button>
      <input type="file" accept="image/*" hidden />
      <div class="date">${m.date}</div>
      <h3>${m.title}</h3>
      <p>${m.text}</p>`;
    box.appendChild(card);

    const btn = card.querySelector(".photo");
    const input = card.querySelector("input");
    const saved = storageGet("anniv-photo-" + i);
    if (m.photo) setPhoto(btn, m.photo);
    else if (saved) setPhoto(btn, saved);

    btn.addEventListener("click", () => input.click());
    input.addEventListener("change", () => {
      const file = input.files[0];
      if (!file) return;
      resizeImage(file, 900, (data) => {
        setPhoto(btn, data);
        storageSet("anniv-photo-" + i, data);
        confettiBurst(12);
      });
    });
  });
}
buildTimeline();

/* ---------- Reveal on scroll + typewriter ---------- */
let typed = false;
function typeLetter() {
  if (typed) return;
  typed = true;
  const el = $("#letterText");
  const text = CONFIG.letter;
  let i = 0;
  (function step() {
    el.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(step, 45);
  })();
}

function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("show");
      if (e.target.contains($("#letter"))) typeLetter();
      io.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  document.querySelectorAll(".reveal, .moment").forEach((el) => io.observe(el));
}

/* ---------- Confetti & surprise ---------- */
function confettiBurst(n = 40) {
  const items = ["💖", "💕", "🌸", "✨", "💗", "🎉", "🌹"];
  for (let i = 0; i < n; i++) {
    const c = document.createElement("span");
    c.className = "confetti";
    c.textContent = items[Math.floor(Math.random() * items.length)];
    c.style.left = Math.random() * 100 + "vw";
    c.style.fontSize = 16 + Math.random() * 24 + "px";
    c.style.animationDuration = 2.5 + Math.random() * 2.5 + "s";
    c.style.animationDelay = Math.random() * 0.6 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 6500);
  }
}

$("#surprise").addEventListener("click", () => {
  $("#surpriseMsg").textContent = CONFIG.surpriseMessage;
  confettiBurst(70);
});
