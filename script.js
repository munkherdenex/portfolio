/* ─────────────────────────────────────────────
   munkh-erdene · portfolio
   vanilla js, no build step
   ───────────────────────────────────────────── */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ───────── translations ───────── */
const i18n = {
  en: {
    "nav.work": "work",
    "nav.about": "about",
    "nav.play": "play",
    "nav.contact": "contact",

    "hero.location": "ulaanbaatar, mn",
    "hero.hey": "hey, i'm",
    "hero.prefix": "i build",
    "hero.suffix": "",
    "hero.words": ["web apps", "rest apis", "databases", "clean uis", "things that ship"],
    "hero.sub": "Full-stack developer & CS grad from MUST. I like shipping things end-to-end, from the database schema to the last pixel.",
    "hero.cta": "see my work",
    "hero.resume": "resume",

    "work.eyebrow": "work",
    "work.title": "Things I've built",
    "work.sub": "A few projects, from my diploma platform to small weekend experiments.",
    "work.diploma": "diploma project",
    "p1.title": "Mongolian Agricultural Trade Platform",
    "p1.desc": "A web platform that simplifies agricultural trade in Mongolia by connecting farmers and buyers directly. Built with React, Node.js and PostgreSQL, deployed on Vercel and Render.",
    "p2.title": "Dairy Product Web",
    "p2.desc": "A landing page for a Mongolian dairy business, showcasing its products with a traditional Mongolian feel.",
    "p3.title": "Essay v2",
    "p3.desc": "A lightweight site for reading essays in Mongolian. Search by topic, read, save time.",
    "p4.title": "Date?",
    "p4.desc": "A playful, interactive page that asks one very important question. Try clicking “no”.",
    "p5.title": "Tic Tac Toe",
    "p5.desc": "The classic game: win detection, turn logic and a clean responsive board.",

    "about.eyebrow": "about",
    "about.title": "A bit about me",
    "about.caption": "me, waiting for the build to finish",
    "about.p1": "I'm a full-stack developer based in Ulaanbaatar. I studied Computer Science at the Mongolian University of Science and Technology (class of 2025), and I mostly work with React on the front, Node.js on the back and PostgreSQL underneath.",
    "about.p2": "I've also spent two summers living and working in the US, so I'm fluent in English and comfortable working with people from anywhere. Off the clock: books, hiking and long walks in the forest.",
    "about.stack": "stack",
    "about.timeline": "timeline",
    "t1.title": "Graduated, Computer Science",
    "t1.desc": "Mongolian University of Science and Technology",
    "t2.title": "Software Engineering Intern · Ultimate Solutions",
    "t2.desc": "Built an accounts receivable balance report component in React.",
    "t3.title": "Responsive Web Design · freeCodeCamp",
    "t3.desc": "Where it all started.",

    "play.eyebrow": "play",
    "play.title": "Squash the bugs",
    "play.sub": "Every developer's daily routine, now as a game. You've got 15 seconds.",
    "play.score": "squashed",
    "play.time": "time",
    "play.best": "best",
    "play.start": "start debugging",
    "play.again": "play again",
    "play.result": (n) => `<b>${n}</b> ${n === 1 ? "bug" : "bugs"} squashed. `,
    "play.r0": "that's not a bug, it's a feature.",
    "play.r1": "junior energy. keep going.",
    "play.r2": "solid. ready for code review.",
    "play.r3": "senior bug hunter. now hire me 👀",
    "play.record": " new best!",

    "life.eyebrow": "off the clock",
    "life.title": "Touching grass, occasionally",

    "contact.eyebrow": "contact",
    "contact.title": "Let's build something.",
    "contact.sub": "Got a project, a role, or just want to say hi? My inbox is open.",
    "contact.copy": "click to copy",
    "contact.copied": "copied ✓",
    "contact.resume": "view resume",

    "footer.built": "Hand-built with HTML, CSS & vanilla JS. No templates.",
    "footer.top": "back to top ↑",
  },

  mn: {
    "nav.work": "төслүүд",
    "nav.about": "тухай",
    "nav.play": "тоглох",
    "nav.contact": "холбогдох",

    "hero.location": "улаанбаатар, мн",
    "hero.hey": "сайн уу, би",
    "hero.prefix": "би",
    "hero.suffix": "хийдэг",
    "hero.words": ["вэб апп", "rest api", "өгөгдлийн сан", "цэвэрхэн ui", "ажилладаг бүтээгдэхүүн"],
    "hero.sub": "ШУТИС-ийг Компьютерийн ухааны чиглэлээр төгссөн full-stack хөгжүүлэгч. Өгөгдлийн сангийн бүтцээс эхлээд сүүлийн пиксел хүртэл бүтээгдэхүүнийг бүрэн хийж гаргах дуртай.",
    "hero.cta": "төслүүдийг харах",
    "hero.resume": "CV",

    "work.eyebrow": "төслүүд",
    "work.title": "Миний бүтээсэн зүйлс",
    "work.sub": "Дипломын ажлаас эхлээд амралтын өдрөөр хийсэн жижиг туршилтууд хүртэлх зарим төслүүд.",
    "work.diploma": "дипломын ажил",
    "p1.title": "Хөдөө аж ахуйн худалдааны платформ",
    "p1.desc": "Фермерүүд болон худалдан авагчдыг шууд холбож, Монголын хөдөө аж ахуйн худалдааг хөнгөвчлөх вэб платформ. React, Node.js, PostgreSQL ашиглан бүтээж, Vercel болон Render дээр байршуулсан.",
    "p2.title": "Сүүн бүтээгдэхүүний вэб",
    "p2.desc": "Сүүний үйлдвэрийн бүтээгдэхүүнийг уламжлалт Монгол хэв маягаар танилцуулсан landing хуудас.",
    "p3.title": "Эссэ v2",
    "p3.desc": "Монгол хэл дээрх эссэ унших энгийн, хөнгөн вэбсайт. Сэдвээр хайж, уншаад, цаг хэмнээрэй.",
    "p4.title": "Болзох уу?",
    "p4.desc": "Нэг л чухал асуулт асуудаг хөгжилтэй, интерактив хуудас. “Үгүй” дээр дарж үзээрэй.",
    "p5.title": "Tic Tac Toe",
    "p5.desc": "Классик тоглоом: хожлыг шалгах, ээлжийн логик, цэвэрхэн responsive самбар.",

    "about.eyebrow": "тухай",
    "about.title": "Миний тухай",
    "about.caption": "build дуусахыг хүлээж буй би",
    "about.p1": "Би Улаанбаатарт амьдардаг full-stack хөгжүүлэгч. ШУТИС-д Компьютерийн ухааны чиглэлээр суралцаж, 2025 онд төгссөн. Ихэвчлэн frontend-д React, backend-д Node.js, өгөгдлийн санд PostgreSQL ашигладаг.",
    "about.p2": "АНУ-д хоёр зун амьдарч, ажилласан тул англиар чөлөөтэй ярьдаг бөгөөд хаанаас ч хамаагүй хүмүүстэй хамтран ажиллахад дуртай. Ажлын бус цагаар ном унших, явган аялал хийх, ойд зугаалах дуртай.",
    "about.stack": "технологи",
    "about.timeline": "замнал",
    "t1.title": "Төгссөн, Компьютерийн ухаан",
    "t1.desc": "Шинжлэх Ухаан, Технологийн Их Сургууль",
    "t2.title": "Програм хангамжийн инженер, дадлагажигч · Ultimate Solutions",
    "t2.desc": "React ашиглан авлагын үлдэгдлийн тайлангийн компонент хөгжүүлсэн.",
    "t3.title": "Responsive Web Design · freeCodeCamp",
    "t3.desc": "Бүх зүйл эндээс эхэлсэн.",

    "play.eyebrow": "тоглох",
    "play.title": "Bug-уудыг дар",
    "play.sub": "Хөгжүүлэгч бүрийн өдөр тутмын ажил, одоо тоглоом болж ирлээ. Танд 15 секунд байна.",
    "play.score": "дарсан",
    "play.time": "хугацаа",
    "play.best": "рекорд",
    "play.start": "дебаг эхлүүлэх",
    "play.again": "дахин тоглох",
    "play.result": (n) => `<b>${n}</b> bug дарлаа. `,
    "play.r0": "энэ bug биш, feature шүү дээ.",
    "play.r1": "junior түвшин. үргэлжлүүлээрэй.",
    "play.r2": "сайн байна. code review-д бэлэн.",
    "play.r3": "senior bug hunter! одоо намайг ажилд аваарай 👀",
    "play.record": " шинэ рекорд!",

    "life.eyebrow": "ажлын бус цагаар",
    "life.title": "Заримдаа гадаа гардаг",

    "contact.eyebrow": "холбогдох",
    "contact.title": "Хамтдаа бүтээе.",
    "contact.sub": "Төсөл, ажлын санал байна уу, эсвэл зүгээр л мэндлэх үү? Надад бичээрэй.",
    "contact.copy": "хуулах",
    "contact.copied": "хуулсан ✓",
    "contact.resume": "CV харах",

    "footer.built": "HTML, CSS, vanilla JS-ээр гараар бүтээв. Template ашиглаагүй.",
    "footer.top": "дээш буцах ↑",
  },
};

let lang = localStorage.getItem("lang") === "mn" ? "mn" : "en";
const t = (key) => i18n[lang][key] ?? i18n.en[key];

function applyLang() {
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach((el) => {
    const val = t(el.dataset.i18n);
    if (typeof val === "string") el.textContent = val;
  });
  $("#lang-toggle").setAttribute("aria-label", lang === "en" ? "Монгол хэл рүү шилжих" : "Switch to English");
  typer.reset();
  game.refreshText();
}

$("#lang-toggle").addEventListener("click", () => {
  lang = lang === "en" ? "mn" : "en";
  localStorage.setItem("lang", lang);
  applyLang();
});

/* ───────── typing effect ───────── */
const typer = (() => {
  const el = $("#typer-word");
  let words = [], w = 0, c = 0, deleting = false, timer;

  function tick() {
    const word = words[w];
    c += deleting ? -1 : 1;
    el.textContent = word.slice(0, c);

    let delay = deleting ? 40 : 85;
    if (!deleting && c === word.length) { delay = 1600; deleting = true; }
    else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 300; }
    timer = setTimeout(tick, delay);
  }

  return {
    reset() {
      clearTimeout(timer);
      words = t("hero.words");
      w = 0;
      if (reduceMotion) { el.textContent = words[0]; return; }
      c = words[0].length;
      deleting = false;
      el.textContent = words[0];
      timer = setTimeout(() => { deleting = true; tick(); }, 2200);
    },
  };
})();

/* ───────── ulaanbaatar clock ───────── */
const clockEl = $("#ub-time");
const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Ulaanbaatar", hour: "2-digit", minute: "2-digit" });
const updateClock = () => (clockEl.textContent = fmt.format(new Date()));
updateClock();
setInterval(updateClock, 15000);

/* ───────── nav: background on scroll + active link ───────── */
const nav = $(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const navLinks = $$(".nav-links a");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`));
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
$$("section[id]").forEach((s) => sectionObserver.observe(s));

/* ───────── reveal on scroll ───────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
$$(".reveal").forEach((el, i) => {
  // small stagger for siblings that enter together
  el.style.transitionDelay = `${(i % 3) * 70}ms`;
  revealObserver.observe(el);
});

/* ───────── cursor glow (hero + cards) ───────── */
if (window.matchMedia("(hover: hover)").matches && !reduceMotion) {
  const hero = $(".hero");
  const glow = $(".hero-glow");
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    glow.style.setProperty("--gx", `${e.clientX - r.left}px`);
    glow.style.setProperty("--gy", `${e.clientY - r.top}px`);
  });

  $$(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

/* ───────── photo marquee: duplicate for a seamless loop ───────── */
const track = $("#marquee-track");
if (!reduceMotion) {
  [...track.children].forEach((img) => {
    const clone = img.cloneNode(true);
    clone.alt = "";
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  });
}

/* ───────── copy email ───────── */
const copyBtn = $("#copy-email");
const copyHint = $("#copy-hint");
copyBtn.addEventListener("click", async () => {
  const email = copyBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyHint.textContent = t("contact.copied");
    setTimeout(() => (copyHint.textContent = t("contact.copy")), 1800);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

/* ───────── mini game: squash the bugs ───────── */
const game = (() => {
  const DURATION = 15000;
  const arena = $("#arena");
  const overlay = $("#g-overlay");
  const startBtn = $("#g-start");
  const resultEl = $("#g-result");
  const scoreEl = $("#g-score");
  const timeEl = $("#g-time");
  const bestEl = $("#g-best");

  const BUG_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
    <ellipse cx="12" cy="14" rx="5" ry="6" fill="currentColor" fill-opacity=".15"/>
    <circle cx="12" cy="6.5" r="2.5"/>
    <path d="M12 8.5v11.5M7 11 4 9M17 11l3-2M7 15H3.5M17 15h3.5M7.5 18.5 5 21M16.5 18.5 19 21M10.6 4.6 9 2.5M13.4 4.6 15 2.5"/>
  </svg>`;

  let best = Number(localStorage.getItem("bugBest")) || 0;
  let score = 0, running = false, endAt = 0, spawnTimer, frame, lastScore = null, lastRecord = false;
  bestEl.textContent = best;

  function spawn() {
    if (!running) return;
    const elapsed = 1 - (endAt - performance.now()) / DURATION; // 0 → 1
    const size = 52;
    const bug = document.createElement("button");
    bug.type = "button";
    bug.className = "bug";
    bug.setAttribute("aria-label", "bug");
    bug.innerHTML = BUG_SVG;
    bug.style.left = `${Math.random() * (arena.clientWidth - size)}px`;
    bug.style.top = `${Math.random() * (arena.clientHeight - size)}px`;
    bug.style.setProperty("--r", `${Math.floor(Math.random() * 360)}deg`);

    bug.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      if (!running || bug.classList.contains("squashed")) return;
      score++;
      scoreEl.textContent = score;
      bug.classList.add("squashed");
      popPlus(bug);
      setTimeout(() => bug.remove(), 300);
    });

    arena.appendChild(bug);

    // bugs live shorter and spawn faster as time goes on
    const life = 1150 - elapsed * 450;
    setTimeout(() => {
      if (!bug.classList.contains("squashed")) {
        bug.classList.add("gone");
        setTimeout(() => bug.remove(), 200);
      }
    }, life);

    spawnTimer = setTimeout(spawn, 540 - elapsed * 260 + Math.random() * 180);
  }

  function popPlus(bug) {
    const plus = document.createElement("span");
    plus.className = "plus";
    plus.textContent = "+1";
    plus.style.left = `${parseFloat(bug.style.left) + 14}px`;
    plus.style.top = `${parseFloat(bug.style.top)}px`;
    arena.appendChild(plus);
    setTimeout(() => plus.remove(), 700);
  }

  function loop() {
    const left = Math.max(0, endAt - performance.now());
    timeEl.textContent = (left / 1000).toFixed(1);
    timeEl.classList.toggle("low", left < 4000);
    if (left <= 0) return end();
    frame = requestAnimationFrame(loop);
  }

  function start() {
    $$(".bug, .plus", arena).forEach((n) => n.remove());
    score = 0;
    scoreEl.textContent = "0";
    running = true;
    endAt = performance.now() + DURATION;
    overlay.classList.add("hidden");
    spawn();
    loop();
  }

  function end() {
    running = false;
    clearTimeout(spawnTimer);
    cancelAnimationFrame(frame);
    $$(".bug", arena).forEach((b) => b.classList.add("gone"));
    lastRecord = score > best;
    if (lastRecord) {
      best = score;
      localStorage.setItem("bugBest", best);
      bestEl.textContent = best;
    }
    lastScore = score;
    refreshText();
    overlay.classList.remove("hidden");
    startBtn.focus({ preventScroll: true });
  }

  function refreshText() {
    if (lastScore === null) {
      resultEl.textContent = "";
      startBtn.textContent = t("play.start");
      return;
    }
    const n = lastScore;
    const msg = n === 0 ? t("play.r0") : n < 8 ? t("play.r1") : n < 16 ? t("play.r2") : t("play.r3");
    resultEl.innerHTML = t("play.result")(n) + msg + (lastRecord && n > 0 ? t("play.record") : "");
    startBtn.textContent = t("play.again");
  }

  startBtn.addEventListener("click", start);
  return { refreshText };
})();

/* ───────── init ───────── */
applyLang();
$("#year").textContent = new Date().getFullYear();

console.log(
  "%chey dev 👋%c\nreading my source? nice. say hi → munkherdenex@gmail.com",
  "font: 600 16px system-ui; color: #c4f25a",
  "font: 13px ui-monospace, monospace; color: #8e8e94"
);
