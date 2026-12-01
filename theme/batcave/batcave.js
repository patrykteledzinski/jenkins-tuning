/* ===== Jaskinia — Alfred, nietoperze i żarty ===== */
(function () {
  "use strict";
  var BASE = "/userContent/batcave/";
  var PHOTO = BASE + "alfred.jpg";
  var FALLBACK = BASE + "alfred.svg";

  var JOKES = [
    "Święte sztabki, paniczu Patryku! Wypolerowałem cały skarbiec — złoto błyszczy jaśniej niż zielony build.",
    "Paniczu Patryku, przeliczyłem dublony w zachodniej grocie. Zabrakło mi liczb, więc zacząłem od nowa. Z przyjemnością.",
    "Pipeline zielony, paniczu Patryku. Herbatę podałem w filiżance z czystego złota — srebrne są w praniu.",
    "BIFF! BAM! Kolejna skrzynia klejnotów odkryta pod stalaktytem numer siedem! Paniczu Patryku, to już czternasta w tym tygodniu.",
    "Gdyby Joker wiedział, ile złota trzyma panicz Patryk pod dworem, przestałby się śmiać i zaczął liczyć.",
    "Heap ustawiony na dwa gigabajty, paniczu Patryku. Fortuny panicza na szczęście nic nie ogranicza.",
    "Święty Garbage Collectorze! Pauza poniżej 200 ms — szybciej niż panicz Patryk zarabia kolejny milion.",
    "Nietoperze nakarmione kawiorem, monety ułożone w piramidy, build w kolejce. Uwielbiam służyć tak zamożnemu domowi, paniczu Patryku.",
    "Czerwony build? Spokojnie, paniczu Patryku. Z takim majątkiem kupimy sobie nowy, zielony.",
    "Paniczu Patryku, bank dzwonił, że skończył im się sejf. Zaproponowałem, że pożyczymy im kawałek jaskini.",
    "Zaparzyłem Earl Grey, odkurzyłem sztabki i zrestartowałem kontroler. Sztabek było więcej, paniczu Patryku.",
    "Pingwin znów pytał o hasło do skarbca. Dałem mu złotą monetę na otarcie łez — paniczowi Patrykowi i tak nie ubędzie.",
    "KAPOW! Wtyczek do aktualizacji: trzydzieści dwie. Diamentów w szufladzie: nie zdążyłem policzyć, paniczu Patryku.",
    "Święta rotacjo buildów! Stare artefakty przeniosłem do piwnicy… tej ze złotymi ścianami, paniczu Patryku.",
    "Paniczu Patryku, Batmobil zatankowany. Bak ma pozłacany — pozwoliłem sobie na drobny luksus.",
    "Zapewniam, że skarbiec jest zbackupowany, paniczu Patryku. Dwa razy. W drugim skarbcu. Z diamentowymi drzwiami.",
    "ZOWIE! Strona załadowała się szybciej, niż rosną odsetki na kontach panicza Patryka. Prawie.",
    "Ostatnią plamę z Jenkinsfile'a usunąłem jedwabną chusteczką haftowaną złotą nicią, paniczu Patryku.",
    "Paniczu Patryku, Riddler zadał mi zagadkę: co ma tysiąc kluczy i żadnych zamków? Odpowiedziałem: kolekcja Rolexów panicza.",
    "Mam jedną zasadę, paniczu Patryku: nie deployujemy w piątek po zmroku. Wtedy liczymy złoto.",
    "WHAM! Rubiny posegregowane kolorami, szmaragdy alfabetycznie. Porządek w skarbcu to podstawa, paniczu Patryku.",
    "Kolejka pusta, executory wolne. Idealny moment, paniczu Patryku, żeby przejść się po jaskini i popodziwiać nasze bogactwo.",
    "Paniczu Patryku, kupiłem nowy odkurzacz do jaskini. Ze złota, oczywiście — stary nie pasował do wystroju.",
    "Proszę się nie martwić awarią, paniczu Patryku. W najgorszym razie kupimy całe centrum danych. I bank obok, na wszelki wypadek."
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
    logo.title = "Alfred — zawsze do usług, paniczu Patryku";
  }

  /* 2. Teksty */
  function texts() {
    document.title = document.title.replace(/Jenkins/g, "Jaskinia");
    var h = document.querySelector(".empty-state-block h1");
    if (h) h.textContent = "Witaj w skarbcu, paniczu Patryku!";
    var f = document.querySelector(".page-footer__flex-row");
    if (f && !f.querySelector(".bc-footer-note")) {
      var n = document.createElement("div");
      n.className = "bc-footer-note";
      n.textContent = "Skarbiec panicza Patryka · obsługa: A. Pennyworth, lokaj";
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
      '<div class="bc-alfred__bubble" role="status" aria-live="polite"><b>Alfred do panicza Patryka:</b><span></span>' +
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
