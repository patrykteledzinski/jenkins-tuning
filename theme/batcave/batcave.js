/* ===== Jaskinia — Alfred, nietoperze i żarty ===== */
(function () {
  "use strict";
  var BASE = "/userContent/batcave/";
  var PHOTO = BASE + "alfred.jpg";
  var FALLBACK = BASE + "alfred.svg";

  var JOKES = [
    "Święte sztabki, paniczu{N}! Wypolerowałem cały skarbiec — złoto błyszczy jaśniej niż zielony build.",
    "Paniczu{N}, przeliczyłem dublony w zachodniej grocie. Zabrakło mi liczb, więc zacząłem od nowa. Z przyjemnością.",
    "Pipeline zielony, paniczu{N}. Herbatę podałem w filiżance z czystego złota — srebrne są w praniu.",
    "BIFF! BAM! Kolejna skrzynia klejnotów odkryta pod stalaktytem numer siedem! Paniczu{N}, to już czternasta w tym tygodniu.",
    "Gdyby Joker wiedział, ile złota trzyma panicz pod dworem, przestałby się śmiać i zaczął liczyć.",
    "Heap ustawiony na dwa gigabajty, paniczu{N}. Fortuny panicza na szczęście nic nie ogranicza.",
    "Święty Garbage Collectorze! Pauza poniżej 200 ms — szybciej niż panicz zarabia kolejny milion.",
    "Nietoperze nakarmione kawiorem, monety ułożone w piramidy, build w kolejce. Uwielbiam służyć tak zamożnemu domowi, paniczu{N}.",
    "Czerwony build? Spokojnie, paniczu{N}. Z takim majątkiem kupimy sobie nowy, zielony.",
    "Paniczu{N}, bank dzwonił, że skończył im się sejf. Zaproponowałem, że pożyczymy im kawałek jaskini.",
    "Zaparzyłem Earl Grey, odkurzyłem sztabki i zrestartowałem kontroler. Sztabek było więcej, paniczu{N}.",
    "Pingwin znów pytał o hasło do skarbca. Dałem mu złotą monetę na otarcie łez — paniczowi i tak nie ubędzie.",
    "KAPOW! Wtyczek do aktualizacji: trzydzieści dwie. Diamentów w szufladzie: nie zdążyłem policzyć, paniczu{N}.",
    "Święta rotacjo buildów! Stare artefakty przeniosłem do piwnicy… tej ze złotymi ścianami, paniczu{N}.",
    "Paniczu{N}, Batmobil zatankowany. Bak ma pozłacany — pozwoliłem sobie na drobny luksus.",
    "Zapewniam, że skarbiec jest zbackupowany, paniczu{N}. Dwa razy. W drugim skarbcu. Z diamentowymi drzwiami.",
    "ZOWIE! Strona załadowała się szybciej, niż rosną odsetki na kontach panicza. Prawie.",
    "Ostatnią plamę z Jenkinsfile'a usunąłem jedwabną chusteczką haftowaną złotą nicią, paniczu{N}.",
    "Paniczu{N}, Riddler zadał mi zagadkę: co ma tysiąc kluczy i żadnych zamków? Odpowiedziałem: kolekcja Rolexów panicza.",
    "Mam jedną zasadę, paniczu{N}: nie deployujemy w piątek po zmroku. Wtedy liczymy złoto.",
    "WHAM! Rubiny posegregowane kolorami, szmaragdy alfabetycznie. Porządek w skarbcu to podstawa, paniczu{N}.",
    "Kolejka pusta, executory wolne. Idealny moment, paniczu{N}, żeby przejść się po jaskini i popodziwiać nasze bogactwo.",
    "Paniczu{N}, kupiłem nowy odkurzacz do jaskini. Ze złota, oczywiście — stary nie pasował do wystroju.",
    "Proszę się nie martwić awarią, paniczu{N}. W najgorszym razie kupimy całe centrum danych. I bank obok, na wszelki wypadek.",
    "Paniczu{N}, portfel panicza znowu się nie domyka. Zamówiłem większy. Ze skóry krokodyla, wypchany banknotami.",
    "Święte odsetki! Konto panicza urosło przez noc bardziej niż kolejka buildów w poniedziałek.",
    "Paniczu{N}, złoto znów sypie się ze sklepienia. Rozłożyłem parasole — też pozłacane.",
    "Księgowy zemdlał przy podsumowaniu roku, paniczu{N}. Ocuciłem go sztabką. Delikatnie.",
    "POW! Inflacja chciała zjeść oszczędności panicza. Udławiła się po pierwszym milionie.",
    "Paniczu{N}, zamówiłem nowe regały na pieniądze. Stare uginały się pod banknotami jak build pod ciężarem testów.",
    "Kurs złota znowu w górę, paniczu{N}. Policzyłem zysk z samej porannej kawy — wystarczy na drugą jaskinię.",
    "Pozwoliłem sobie wymienić żarówki na złote, paniczu{N}. Prąd płynie teraz z większą klasą.",
    "Paniczu{N}, skarbonka w kształcie świnki poprosiła o urlop. Przepracowana — za dużo monet na zmianę.",
    "BAM! Sejf się nie zamyka, paniczu{N}. Dokupiłem drugi sejf, żeby trzymać w nim nadwyżkę z pierwszego.",
    "Banknoty wyprasowane, monety wypolerowane, diamenty odkurzone. Dzień jak co dzień w majątku panicza.",
    "Paniczu{N}, urząd skarbowy przysłał kwiaty. Napisali, że jest pan ich ulubionym klientem.",
    "Złota rybka chciała spełnić trzy życzenia panicza. Odesłałem ją — panicz ma już wszystko. W trzech kopiach.",
    "ZAP! Dwa executory wolne, trzy skarbce pełne. Proporcje idealne, paniczu{N}.",
    "Paniczu{N}, pieniądze same się rozmnażają. Kazałem im robić to po cichu, żeby nie budzić nietoperzy.",
    "Gotham ma Bank Centralny, paniczu{N}. My mamy Bank Centralny w lewej kieszeni szlafroka panicza.",
    "Kupiłem kalkulator, paniczu{N}. Wyświetlacz okazał się za krótki na saldo panicza. Oddałem do reklamacji.",
    "WHAM! Ktoś zgubił w jaskini milion. Sprawdziłem — to drobne z kieszeni panicza.",
    "Paniczu{N}, przelew przyszedł tak duży, że bank zadzwonił z gratulacjami i prośbą o pożyczkę.",
    "Na śniadanie: jajka po benedyktyńsku, sok i garść dukatów do kontemplacji, paniczu{N}.",
    "Monety spadają w jaskini jak deszcz, paniczu{N}. Prognoza na jutro: przelotne sztabki.",
    "Paniczu{N}, Kot przyszedł ukraść klejnoty. Zobaczyła ich ilość i zrezygnowała — nie miałaby gdzie ich zmieścić.",
    "Policzyłem pieniądze panicza trzy razy. Za każdym razem wychodziło więcej. Chyba rosną od patrzenia.",
    "KAPOW! Inwestycja w dobre wtyczki zwróciła się tysiąckrotnie, paniczu{N}. Jak wszystko, czego panicz dotknie.",
    "Paniczu{N}, piwnica na wino zamieniła się w piwnicę na złoto. Wino przeniosłem do piwnicy na diamenty.",
    "Moja pensja wypłacana jest w złotych monetach, paniczu{N}. Dlatego zawsze się uśmiecham, nosząc tacę."
  ];
  var SOUNDS = ["POW!", "BAM!", "ZAP!", "KAPOW!", "BIFF!", "WHAM!", "ZOWIE!", "SOCK!", "BONK!"];
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  /* Imię w wołaczu podaje użytkownik; trzymane tylko w jego przeglądarce */
  function name() { return (store("bc-name") || "").trim(); }
  function addr() { return "paniczu" + (name() ? " " + name() : ""); }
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
    logo.title = "Alfred — zawsze do usług, " + addr();
  }

  /* 2. Teksty */
  function texts() {
    document.title = document.title.replace(/Jenkins/g, "Jaskinia");
    var lg = document.querySelector(".app-jenkins-logo"); if (lg && lg.dataset.bc) lg.title = "Alfred — zawsze do usług, " + addr();
    var h = document.querySelector(".empty-state-block h1");
    if (h) h.textContent = "Witaj w skarbcu, " + addr() + "!";
    var f = document.querySelector(".page-footer__flex-row");
    if (f && !f.querySelector(".bc-footer-note")) {
      var n = document.createElement("div");
      n.className = "bc-footer-note";
      n.textContent = "Skarbiec panicza · obsługa: A. Pennyworth, lokaj";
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
      '<div class="bc-alfred__bubble" role="status" aria-live="polite"><b>Alfred mówi:</b><span></span><form class="bc-alfred__ask" hidden><label>Jak mam się do pana zwracać? Proszę podać imię w wołaczu.</label><div><input name="n" maxlength="30" placeholder="np. Tomaszu" autocomplete="off"><button type="submit">Zapisz</button></div></form><button class="bc-alfred__rename" type="button" title="Zmień imię" aria-label="Zmień imię">✎</button>' +
      '<button class="bc-alfred__close" type="button" aria-label="Schowaj dymek">×</button></div>' +
      '<img class="bc-alfred__face" alt="Alfred Pennyworth — kliknij po kolejny żart">';
    document.body.appendChild(box);
    var span = box.querySelector(".bc-alfred__bubble span");
    var bubble = box.querySelector(".bc-alfred__bubble");
    var last = -1;
    function next() {
      var i; do { i = Math.floor(Math.random() * JOKES.length); } while (i === last && JOKES.length > 1);
      last = i; span.textContent = JOKES[i].replace(/\{N\}/g, name() ? " " + name() : "");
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

    var form = box.querySelector(".bc-alfred__ask");
    function askName() {
      clearTimeout(timer);
      box.classList.remove("bc-alfred--hidden");
      span.hidden = true; form.hidden = false;
      form.n.value = name(); form.n.focus();
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = form.n.value.replace(/[<>{}]/g, "").trim().slice(0, 30);
      store("bc-name", v);
      form.hidden = true; span.hidden = false;
      texts(); say(); goldRain(30);
    });
    box.querySelector(".bc-alfred__rename").addEventListener("click", askName);
    box.classList.add("bc-alfred--hidden");
    setTimeout(function () { if (store("bc-name") === null) askName(); else say(); }, 1500);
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
