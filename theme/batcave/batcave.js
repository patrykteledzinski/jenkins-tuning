/* ===== Jaskinia — Alfred, nietoperze i żarty ===== */
(function () {
  "use strict";
  var BASE = "/userContent/batcave/";
  var PHOTO = BASE + "alfred.jpg";
  var FALLBACK = BASE + "alfred.svg";

  var JOKES = [
    "Święte sztabki, paniczu! Wypolerowałem cały skarbiec — build błyszczy jeszcze bardziej.",
    "Pipeline zielony. Pozwoliłem sobie podać herbatę wprost do kolejki buildów.",
    "Kolejka pusta, executory wolne. Zupełnie jak Gotham w niedzielę o piątej rano.",
    "BIFF! BAM! Zielony build! Proszę wybaczyć, znów oglądałem stare kroniki filmowe.",
    "Gdyby Joker wiedział, ile złota trzymamy pod dworem, śmiałby się jeszcze głośniej.",
    "Heap ustawiony na dwa gigabajty, paniczu. Skarbca na szczęście nikt nie ogranicza.",
    "Święty Garbage Collectorze! Pauza poniżej 200 milisekund — rekord jaskini!",
    "Nietoperze nakarmione, dublony ułożone, build w kolejce. Uwielbiam tę pracę.",
    "Czerwony build? Spokojnie, paniczu. Każdy bohater miewa gorszy wieczór.",
    "Mam jedną zasadę: nie deployujemy w piątek po zmroku. Wtedy ma pan nocną zmianę.",
    "Zaparzyłem Earl Grey, wyrównałem stosy monet i zrestartowałem kontroler. Kolejność przypadkowa.",
    "Ktoś znów zostawił pelerynę na serwerze. Przewiesiłem ją na wieszak obok agenta.",
    "Wtyczek do aktualizacji: trzydzieści dwie. Zanotowałem to w kajeciku, zaraz pod listą złoczyńców.",
    "KAPOW! Logi GC rotują się co dwadzieścia megabajtów. Porządek to podstawa, paniczu.",
    "Święta rotacjo buildów! Stare artefakty przeniosłem do piwnicy… tej niższej piwnicy.",
    "Pingwin pytał o hasło do Jenkinsa. Podałem mu przepis na zupę rybną.",
    "Paniczu, Batmobil zatankowany, a executor numer dwa nadal wolny. Mogę go wypożyczyć?",
    "Zapewniam, że złoto w jaskini jest w pełni zbackupowane. Dwa razy. W sejfie.",
    "ZOWIE! Strona załadowała się szybciej niż Riddler wymyśla zagadki.",
    "Ostatnią plamę z Jenkinsfile'a usunąłem jedwabną chusteczką. Wyprasowaną, rzecz jasna."
  ];
  var SOUNDS = ["POW!", "BAM!", "ZAP!", "KAPOW!", "BIFF!", "WHAM!", "ZOWIE!", "SOCK!", "BONK!"];
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function withFallback(img) { img.onerror = function () { img.onerror = null; img.src = FALLBACK; }; img.src = PHOTO; }

  /* 1. Logo: Alfred Pennyworth */
  function brand() {
    var logo = document.querySelector(".app-jenkins-logo");
    if (!logo || logo.dataset.bc) return;
    logo.dataset.bc = "1";
    var img = logo.querySelector("#jenkins-head-icon");
    if (img) { withFallback(img); img.alt = "Alfred Pennyworth"; img.removeAttribute("aria-hidden"); }
    var label = logo.querySelector("span");
    var b = document.createElement("span");
    b.className = "bc-brand jenkins-mobile-hide";
    b.innerHTML = "<b>Alfred Pennyworth</b><small>lokaj jaskini · do usług</small>";
    if (label) label.replaceWith(b); else logo.appendChild(b);
    logo.title = "Alfred — zawsze do usług, paniczu";
  }

  /* 2. Teksty */
  function texts() {
    document.title = document.title.replace(/Jenkins/g, "Jaskinia");
    var h = document.querySelector(".empty-state-block h1");
    if (h) h.textContent = "Witaj w jaskini, paniczu!";
    var f = document.querySelector(".page-footer__flex-row");
    if (f && !f.querySelector(".bc-footer-note")) {
      var n = document.createElement("div");
      n.className = "bc-footer-note";
      n.textContent = "Skarbiec pod dworem · obsługa: A. Pennyworth, lokaj";
      f.prepend(n);
    }
  }

  /* 3. Alfred z dymkiem */
  function alfred() {
    if (document.querySelector(".bc-alfred")) return;
    var box = document.createElement("div");
    box.className = "bc-alfred";
    if (store("bc-alfred-hidden") === "1") box.classList.add("bc-alfred--hidden");
    box.innerHTML =
      '<div class="bc-alfred__bubble" role="status" aria-live="polite"><b>Alfred mówi:</b><span></span>' +
      '<button class="bc-alfred__close" type="button" aria-label="Schowaj dymek">×</button></div>' +
      '<img class="bc-alfred__face" alt="Alfred Pennyworth — kliknij po kolejny żart">';
    document.body.appendChild(box);
    var span = box.querySelector(".bc-alfred__bubble span");
    var bubble = box.querySelector(".bc-alfred__bubble");
    var last = -1;
    function next() {
      var i; do { i = Math.floor(Math.random() * JOKES.length); } while (i === last && JOKES.length > 1);
      last = i; span.textContent = JOKES[i];
      bubble.style.animation = "none"; void bubble.offsetWidth; bubble.style.animation = "";
    }
    withFallback(box.querySelector(".bc-alfred__face"));
    box.querySelector(".bc-alfred__face").addEventListener("click", function () {
      store("bc-alfred-hidden", "0"); say();
    });
    box.querySelector(".bc-alfred__close").addEventListener("click", function () {
      box.classList.add("bc-alfred--hidden"); store("bc-alfred-hidden", "1");
    });
    var timer;
    function say() {
      if (store("bc-alfred-hidden") === "1") return;
      box.classList.remove("bc-alfred--hidden"); next();
      clearTimeout(timer); timer = setTimeout(function () { box.classList.add("bc-alfred--hidden"); }, 12000);
    }
    box.classList.add("bc-alfred--hidden");
    setTimeout(say, 1500);
    setInterval(function () { if (!document.hidden) say(); }, 60000);
  }

  /* 4. Nietoperze */
  function bats() {
    if (reduced) return;
    function fly() {
      if (document.hidden) return;
      var bat = document.createElement("div");
      bat.className = "bc-bat";
      var y0 = 70 + Math.random() * 160, y1 = 40 + Math.random() * 260, ltr = Math.random() < .5;
      var w = window.innerWidth, s = .6 + Math.random() * .7;
      bat.style.width = 46 * s + "px"; bat.style.height = 20 * s + "px";
      document.body.appendChild(bat);
      var a = bat.animate([
        { translate: (ltr ? -80 : w + 80) + "px " + y0 + "px" },
        { translate: w / 2 + "px " + (y0 + y1) / 2 * 0.6 + "px" },
        { translate: (ltr ? w + 80 : -80) + "px " + y1 + "px" }
      ], { duration: 5000 + Math.random() * 4000, easing: "ease-in-out" });
      a.onfinish = function () { bat.remove(); };
    }
    setTimeout(function () { fly(); setTimeout(fly, 400); }, 1200);
    setInterval(function () { if (Math.random() < .6) fly(); }, 14000);
  }

  /* 5. POW! przy kliknięciu w przycisk główny / „Build Now” */
  function pow() {
    document.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest(".jenkins-button--primary, a[href$='/build'], a[href*='/build?'], .task-link[href*='build']");
      if (!t || reduced) return;
      var p = document.createElement("div");
      p.className = "bc-pow"; p.textContent = pick(SOUNDS);
      p.style.left = e.clientX + "px"; p.style.top = e.clientY + "px";
      document.body.appendChild(p);
      setTimeout(function () { p.remove(); }, 950);
    }, true);
  }

  function init() {
    var hdr = document.getElementById("page-header");
    if (hdr) document.documentElement.style.setProperty("--bc-header-h", hdr.offsetHeight + "px");
    brand(); texts(); alfred(); bats(); pow();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
