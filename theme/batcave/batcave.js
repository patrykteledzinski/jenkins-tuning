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
    "Proszę się nie martwić awarią, paniczu Patryku. W najgorszym razie kupimy całe centrum danych. I bank obok, na wszelki wypadek.",
    "Paniczu Patryku, portfel panicza znowu się nie domyka. Zamówiłem większy. Ze skóry krokodyla, wypchany banknotami.",
    "Święte odsetki! Konto panicza Patryka urosło przez noc bardziej niż kolejka buildów w poniedziałek.",
    "Paniczu Patryku, złoto znów sypie się ze sklepienia. Rozłożyłem parasole — też pozłacane.",
    "Księgowy zemdlał przy podsumowaniu roku, paniczu Patryku. Ocuciłem go sztabką. Delikatnie.",
    "POW! Inflacja chciała zjeść oszczędności panicza Patryka. Udławiła się po pierwszym milionie.",
    "Paniczu Patryku, zamówiłem nowe regały na pieniądze. Stare uginały się pod banknotami jak build pod ciężarem testów.",
    "Kurs złota znowu w górę, paniczu Patryku. Policzyłem zysk z samej porannej kawy — wystarczy na drugą jaskinię.",
    "Pozwoliłem sobie wymienić żarówki na złote, paniczu Patryku. Prąd płynie teraz z większą klasą.",
    "Paniczu Patryku, skarbonka w kształcie świnki poprosiła o urlop. Przepracowana — za dużo monet na zmianę.",
    "BAM! Sejf się nie zamyka, paniczu Patryku. Dokupiłem drugi sejf, żeby trzymać w nim nadwyżkę z pierwszego.",
    "Banknoty wyprasowane, monety wypolerowane, diamenty odkurzone. Dzień jak co dzień w majątku panicza Patryka.",
    "Paniczu Patryku, urząd skarbowy przysłał kwiaty. Napisali, że jest pan ich ulubionym klientem.",
    "Złota rybka chciała spełnić trzy życzenia panicza Patryka. Odesłałem ją — panicz ma już wszystko. W trzech kopiach.",
    "ZAP! Dwa executory wolne, trzy skarbce pełne. Proporcje idealne, paniczu Patryku.",
    "Paniczu Patryku, pieniądze same się rozmnażają. Kazałem im robić to po cichu, żeby nie budzić nietoperzy.",
    "Gotham ma Bank Centralny, paniczu Patryku. My mamy Bank Centralny w lewej kieszeni szlafroka panicza.",
    "Kupiłem kalkulator, paniczu Patryku. Wyświetlacz okazał się za krótki na saldo panicza. Oddałem do reklamacji.",
    "WHAM! Ktoś zgubił w jaskini milion. Sprawdziłem — to drobne z kieszeni panicza Patryka.",
    "Paniczu Patryku, przelew przyszedł tak duży, że bank zadzwonił z gratulacjami i prośbą o pożyczkę.",
    "Na śniadanie: jajka po benedyktyńsku, sok i garść dukatów do kontemplacji, paniczu Patryku.",
    "Monety spadają w jaskini jak deszcz, paniczu Patryku. Prognoza na jutro: przelotne sztabki.",
    "Paniczu Patryku, Kot przyszedł ukraść klejnoty. Zobaczyła ich ilość i zrezygnowała — nie miałaby gdzie ich zmieścić.",
    "Policzyłem pieniądze panicza Patryka trzy razy. Za każdym razem wychodziło więcej. Chyba rosną od patrzenia.",
    "KAPOW! Inwestycja w dobre wtyczki zwróciła się tysiąckrotnie, paniczu Patryku. Jak wszystko, czego panicz dotknie.",
    "Paniczu Patryku, piwnica na wino zamieniła się w piwnicę na złoto. Wino przeniosłem do piwnicy na diamenty.",
    "Moja pensja wypłacana jest w złotych monetach, paniczu Patryku. Dlatego zawsze się uśmiecham, nosząc tacę."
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
      store("bc-alfred-hidden", "0"); say(); goldRain(40);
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


  /* 6. Deszcz złota: monety i drobinki sypią się w tle */
  function goldRain(n) {
    if (reduced || document.hidden) return;
    var w = window.innerWidth, h = window.innerHeight;
    for (var k = 0; k < n; k++) (function (k) {
      setTimeout(function () {
        var coin = Math.random() < .55;
        var el = document.createElement("div");
        el.className = coin ? "bc-coin" : "bc-flake";
        var size = coin ? 16 + Math.random() * 22 : 4 + Math.random() * 6;
        el.style.width = el.style.height = size + "px";
        document.body.appendChild(el);
        var x = Math.random() * w, drift = (Math.random() - .5) * 160;
        var spin = (Math.random() < .5 ? -1 : 1) * (360 + Math.random() * 720);
        var a = el.animate([
          { transform: "translate(" + x + "px,-50px) rotateY(0deg) rotate(0deg)", opacity: 0 },
          { opacity: 1, offset: .08 },
          { opacity: 1, offset: .85 },
          { transform: "translate(" + (x + drift) + "px," + (h + 40) + "px) rotateY(" + spin + "deg) rotate(" + spin / 3 + "deg)", opacity: 0 }
        ], { duration: 3200 + Math.random() * 3200, easing: "cubic-bezier(.35,.05,.65,1)" });
        a.onfinish = function () { el.remove(); };
      }, k * (60 + Math.random() * 90));
    })(k);
  }
  function rainLoop() {
    setTimeout(function () { goldRain(36); }, 2500);
    setInterval(function () { if (Math.random() < .7) goldRain(20 + Math.floor(Math.random() * 25)); }, 30000);
    setInterval(function () { if (!document.hidden) goldRain(3); }, 7000);   /* pojedyncze monety co chwilę */
  }

  function init() {
    var hdr = document.getElementById("page-header");
    if (hdr) document.documentElement.style.setProperty("--bc-header-h", hdr.offsetHeight + "px");
    brand(); texts(); alfred(); bats(); pow(); rainLoop();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
