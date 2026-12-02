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
    "Paniczu{N}, urząd skarbowy przysłał kwiaty. Napisali, że jest Pan ich ulubionym klientem.",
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
    "Moja pensja wypłacana jest w złotych monetach, paniczu{N}. Dlatego zawsze się uśmiecham, nosząc tacę.",
    "Święte dukaty, paniczu{N}! Skarbiec znowu się przepełnił. Musiałem dobudować skarbiec do skarbca.",
    "Święty sejfie! Szyfr ma już czternaście cyfr, paniczu{N}, bo przy dwunastu nie mieściło się saldo.",
    "Święte sztabki na sterydach! Złoto tak urosło, że zasłoniło mi widok na Batmobil, paniczu{N}.",
    "Święta dywidendo! Akcje panicza wzrosły szybciej, niż Joker zdążył dokończyć dowcip.",
    "Święty skarbcu Gotham! Panicz ma więcej monet niż Gotham ma kałuż po deszczu.",
    "Święte obligacje! Paniczu{N}, procent składany złożył się tak mocno, że trzeba go było rozprasować.",
    "Święta inflacjo! Ach nie, przepraszam, paniczu{N} — to tylko zysk tak hałasuje.",
    "Święty bilansie! Zgadza się co do grosza, paniczu{N}. A groszy mamy siedemnaście ton.",
    "Święta lokato! Bank wypłacił paniczowi odsetki w ciężarówkach. Kierowcy proszą o herbatę.",
    "Święte diamenty! Paniczu{N}, jeden był tak duży, że użyłem go jako przycisku do papieru. Papier też ze złota.",
    "Joker próbował obrabować skarbiec, paniczu{N}. Wyszedł po trzech dniach — zgubił się między stosami złota.",
    "Pingwin zaproponował wspólny interes, paniczu{N}. Odmówiłem — jego parasolka nie pomieściłaby naszych zysków.",
    "Człowiek-Zagadka pyta: co rośnie, choć nikt tego nie podlewa? Odpowiedziałem: majątek panicza.",
    "Kobieta-Kot zajrzała do skarbca, paniczu{N}. Zamiast kraść — poprosiła o oprowadzanie z przewodnikiem.",
    "Dwie Twarze rzucił monetą, czy nas obrabować, paniczu{N}. Wypadł orzeł. Monetę mu podarowałem — mamy ich miliony.",
    "Pan Freeze chciał zamrozić aktywa panicza. Niestety dla niego, złoto nie zamarza, paniczu{N}.",
    "Szalony Kapelusznik zażądał tylko kapelusza wypełnionego złotem. Dałem mu dwa, paniczu{N}. Z nadwyżki.",
    "Trujący Bluszcz chciała obrosnąć skarbiec, paniczu{N}. Złote pnącza wyglądają teraz zachwycająco.",
    "Killer Croc wypłynął w kanale pod jaskinią, paniczu{N}. Znalazł tam tylko nasze drobne. Odpłynął bogatszy.",
    "Strach na Wróble próbował nas przestraszyć, paniczu{N}. Ale co może przestraszyć kogoś, kto ma tyle złota?",
    "Joker podłożył bombę śmiechu w skarbcu, paniczu{N}. Wybuchła konfetti z banknotów. Posprzątałem z uśmiechem.",
    "Pingwin ma kolekcję parasoli, paniczu{N}. Panicz ma kolekcję pingwinów. Ze złota. Naturalnej wielkości.",
    "Człowiek-Zagadka ukrył zagadkę w naszym Jenkinsfile, paniczu{N}. Odpowiedź brzmiała: bogactwo. Jak zawsze.",
    "Dwie Twarze zapytał, która strona monety jest lepsza, paniczu{N}. Odpowiedziałem: obie, jeśli są ze złota.",
    "Złoczyńcy z całego Gotham złożyli się na wspólny skok, paniczu{N}. Zebrali tyle, ile panicz wydaje na herbatę.",
    "POW! Kolejny milion na koncie, paniczu{N}! Wybaczy Pan, że wykrzyknąłem — to z radości.",
    "BAM! Skrzynia ze złotem spadła mi na stopę, paniczu{N}. Nie bolało. Bogactwo nie boli.",
    "KAPOW! Monety same wskoczyły do skarbonki, paniczu{N}. Wiedzą, gdzie jest ich miejsce.",
    "ZOWIE! Inwestycja panicza wystrzeliła w górę jak Batsygnał nad Gotham.",
    "WHAM! Bankomat w jaskini wydał ostatnią wypłatę i poprosił o emeryturę, paniczu{N}.",
    "BIFF! Sztabka trafiła w kalkulator. Kalkulator przeprosił za zaniżanie wyników, paniczu{N}.",
    "SOCK! Saldo panicza uderzyło w sufit bankowego systemu. Bank dobudowuje piętro, paniczu{N}.",
    "ZAP! Prąd w jaskini idzie dziś na liczarkę do banknotów, paniczu{N}. Pracuje od świtu.",
    "BONK! Moneta spadła ze sklepienia prosto do mojej herbaty. Teraz to herbata z dodatkiem złota, paniczu{N}.",
    "THWACK! Zamknąłem sejf z takim rozmachem, że wypadły z niego trzy diamenty. Zebrane i wypolerowane, paniczu{N}.",
    "CRASH! Półka z rubinami nie wytrzymała, paniczu{N}. Zamówiłem nową, ze stali z domieszką platyny.",
    "ZLONK! Złota rybka wyskoczyła z akwarium, paniczu{N}. Wróciła, gdy zobaczyła, że w wodzie leżą dukaty.",
    "Paniczu{N}, Batmobil ma nowe felgi. Złote, oczywiście. Ze specjalną powłoką przeciw zazdrości.",
    "Zamówiłem do Bat-pasa nowy schowek, paniczu{N}. Na drobne. Mieści tylko pół miliona.",
    "Batsygnał świeci dziś na złoto, paniczu{N}. Komisarz pytał, czy to wezwanie, czy wyciąg z konta.",
    "Paniczu{N}, wymieniłem liny w jaskini na złote łańcuchy. Zjeżdżanie jest teraz dużo bardziej eleganckie.",
    "Bat-komputer zgłosił przepełnienie pamięci, paniczu{N}. Próbował policzyć nasze złoto.",
    "Paniczu{N}, nietoperze w jaskini nauczyły się liczyć monety. Biorą wynagrodzenie w owocach i komplementach.",
    "Kupiłem paniczowi nowy Bat-szlafrok, paniczu{N}. Kieszenie mają podwójne dno — na wypadek nadmiaru gotówki.",
    "Bat-łódź zatankowana, paniczu{N}. Kotwica wykonana z jednej sztabki. Ciężka, ale dystyngowana.",
    "Paniczu{N}, zamontowałem w jaskini schody ruchome ze złota. Bo windą jeździ się dziś zbyt pospolicie.",
    "Bat-komputer zapytał, czy może dostać podwyżkę, paniczu{N}. Dałem mu dodatkowy gigabajt i złotą obudowę.",
    "Wodospad w jaskini płynie dziś szczególnie ładnie, paniczu{N}. To pewnie od monet wrzucanych na szczęście.",
    "Paniczu{N}, pod jaskinią odkryłem drugą jaskinię. Też pełną złota. Chyba odziedziczył Pan po kimś jaskinię.",
    "Batmobil przejechał po kałuży i ochlapał ulicę monetami, paniczu{N}. Mieszkańcy Gotham dziękują.",
    "Bat-radar wykrył skarb w promieniu trzech kilometrów, paniczu{N}. To ten, na którym właśnie stoimy.",
    "Build zielony, paniczu{N}! Zielony jak dolary. Przypadek? Nie sądzę.",
    "Paniczu{N}, każdy udany build to kolejna złota moneta w skarbcu. Mamy dziś dobry dzień.",
    "Pipeline przeszedł wszystkie testy, paniczu{N}. Jak panicz przez życie: bezbłędnie i w złocie.",
    "Kolejka buildów pusta, paniczu{N}. Executory wypoczywają na złotych leżakach.",
    "Paniczu{N}, skonfigurowałem Jenkinsa tak, by każdy artefakt był wykuty w złocie. Tylko metaforycznie, niestety.",
    "Logi GC zrotowane, paniczu{N}. Gdyby tylko złoto rotowało się tak szybko jak logi — mielibyśmy go jeszcze więcej.",
    "Jenkins zapytał, czy może przechowywać artefakty w skarbcu, paniczu{N}. Zgodziłem się, ale tylko te zielone.",
    "Wtyczki zaktualizowane, paniczu{N}. Każda dostała złotą wizytówkę na powitanie.",
    "Paniczu{N}, restart kontrolera zajął czterdzieści siedem sekund. Wystarczyło, żeby przeliczyć jedną szufladę dukatów.",
    "Czerwony build, paniczu{N}? Nic straconego. Złoto też najpierw trzeba przetopić.",
    "Paniczu{N}, agent Jenkinsa poprosił o wypłatę w złocie. Jest z nami od rana i już chce awansu.",
    "Testy przeszły, paniczu{N}. Wszystkie. Przekupiłem je sztabką? Ależ skąd. One po prostu wiedzą, dla kogo pracują.",
    "Heap Jenkinsa: dwa gigabajty. Skarbiec panicza: wartość niepoliczalna, paniczu{N}. Zostawię heap w spokoju.",
    "Paniczu{N}, Jenkinsfile był tak elegancki, że oprawiłem go w złotą ramkę.",
    "Wdrożenie przebiegło gładko, paniczu{N}. Gładko jak polerowana sztabka.",
    "Paniczu{N}, executor numer jeden i executor numer dwa pokłócili się, który pierwszy zbuduje fortunę. Remis.",
    "Monitoring pokazuje stabilne obciążenie, paniczu{N}. Jedyne, co tu rośnie bez kontroli, to majątek panicza.",
    "Paniczu{N}, cron uruchamia się co godzinę. Co godzinę też przybywa nam złota. Synchronizacja doskonała.",
    "Kopia zapasowa ukończona, paniczu{N}. Złota kopii nie robię — mamy go i tak za dużo.",
    "Paniczu{N}, każdy commit podpisuję złotym piórem. Tak wypada w tym domu.",
    "Paniczu{N}, odkurzyłem dziś sto czterdzieści sztabek. Każda podziękowała mi błyskiem.",
    "Herbata podana, paniczu{N}. Cukier w kostkach, łyżeczka ze złota, filiżanka z porcelany wartej jak mała wyspa.",
    "Paniczu{N}, wyprasowałem banknoty, by leżały prosto. Krzywy banknot w tym domu to plama na honorze.",
    "Zamówiłem na kolację homara, paniczu{N}. Wydawał się zaskoczony, że płacimy złotem.",
    "Paniczu{N}, ogrodnik pyta, czy przyciąć złote drzewko. Ma już dukaty zamiast liści.",
    "Szofer przyprowadził limuzynę, paniczu{N}. Bagażnik pełny złota — na wypadek nagłego zakupu.",
    "Paniczu{N}, wypolerowałem sztućce, monety i panicza buty. W butach też odbija się złoto.",
    "Mam dziś wolny wieczór, paniczu{N}. Spędzę go na liczeniu Pańskich pieniędzy. To moje hobby.",
    "Paniczu{N}, odebrałem pocztę. Trzy listy z banków, dwa z prośbą o radę, jeden z prośbą o pożyczkę.",
    "Zakupy zrobione, paniczu{N}. Sprzedawca zemdlał przy płaceniu. Ocuciłem go dukatem.",
    "Paniczu{N}, wymieniłem dzwonki w dworze na złote. Teraz każdy gość brzmi jak bankier.",
    "Gosposia zgubiła pierścionek, paniczu{N}. Dałem jej garść innych z szuflady. Nie zauważyła różnicy.",
    "Paniczu{N}, sprzątając pod kanapą znalazłem dwa miliony. Odłożyłem do szuflady na drobne.",
    "Kominek w dworze grzeje dziś wyjątkowo, paniczu{N}. Polana z drzewa sandałowego. Pieniądze grzeją bardziej.",
    "Paniczu{N}, dworskie zegary wybiły północ. Każda godzina tutaj to kolejny procent.",
    "Lokaj z sąsiedniej rezydencji pytał, ile zarabiam, paniczu{N}. Powiedziałem, że wystarczająco, by mieć własnego lokaja.",
    "Paniczu{N}, poprawiłem obrazy w galerii. Rembrandt wisiał krzywo. Wybaczyłem mu, w końcu jest bezcenny.",
    "Podałem kolację na złotej zastawie, paniczu{N}. Srebrna jest na co dzień, ale dziś mamy dobry humor.",
    "Paniczu{N}, zrobiłem inwentaryzację skarbca. Zajęło to trzy dni i dwanaście filiżanek herbaty.",
    "Sprawdziłem prognozę, paniczu{N}: na rynkach słonecznie, w skarbcu złoto, w jaskini wilgotno. Wszystko po staremu.",
    "Pieniądze szczęścia nie dają, paniczu{N}. Ale za to dają złote łyżeczki, a to już coś.",
    "Mówią, że czas to pieniądz, paniczu{N}. W takim razie panicz ma go więcej niż ktokolwiek w Gotham.",
    "Paniczu{N}, mądry człowiek oszczędza. Bogaty człowiek ma lokaja, który oszczędza za niego.",
    "Grosz do grosza, a będzie kokosza, paniczu{N}. U nas kokosza już dawno zniosła złote jaja.",
    "Paniczu{N}, bogactwo to nie tylko złoto. To także diamenty, rubiny, szmaragdy i dobra herbata.",
    "Nie wszystko złoto, co się świeci, paniczu{N}. Ale u nas świeci się wyłącznie złoto. Sprawdziłem.",
    "Paniczu{N}, prawdziwy dżentelmen nie liczy pieniędzy. Od tego ma mnie. I dwóch księgowych.",
    "Pieniądz rodzi pieniądz, paniczu{N}. W skarbcu panicza mamy już całą rodzinę wielopokoleniową.",
    "Paniczu{N}, bogactwo zobowiązuje. Dlatego zobowiązałem się wypolerować je do połysku.",
    "Kto ma złoto, ten ma spokój, paniczu{N}. A kto ma Alfreda, ten ma jeszcze herbatę do złota."
  ];
  var SOUNDS = ["POW!", "BAM!", "ZAP!", "KAPOW!", "BIFF!", "WHAM!", "ZOWIE!", "SOCK!", "BONK!"];
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  /* Imię w wołaczu podaje użytkownik; trzymane tylko w jego przeglądarce */
  function name() { return (store("bc-name") || "").trim(); }
  function addr() { return "paniczu" + (name() ? " " + name() : ""); }

  /* Głos Alfreda: synteza mowy przeglądarki, domyślnie WYŁĄCZONA */
  var synth = window.speechSynthesis;
  function voiceOn() { return store("bc-voice") === "1"; }
  function plVoices() {
    if (!synth) return [];
    return synth.getVoices().filter(function (v) { return /^pl/i.test(v.lang); });
  }
  function pickVoice() {
    if (!synth) return null;
    var all = synth.getVoices(), want = store("bc-voice-name");
    var v = want && all.find(function (x) { return x.name === want; });
    if (v) return v;
    var pl = plVoices();
    return pl.find(function (x) { return /krzysztof|marek|adam|jacek|zbigniew|male|mężczy/i.test(x.name); })
        || pl.find(function (x) { return /google/i.test(x.name); })
        || pl[0] || null;
  }
  var TTS = location.protocol + "//" + location.hostname + ":8146/tts?text=";
  function usePiper() { var v = store("bc-voice-name"); return !v || v === "piper"; }
  function ttsUrl(text) { return TTS + encodeURIComponent(text.replace(/—/g, ",")); }
  function prefetch(text) { if (voiceOn() && usePiper()) { try { fetch(ttsUrl(text), { mode: "no-cors" }); } catch (e) {} } }
  var audio = null, pending = null;
  function hush() { if (audio) { audio.pause(); audio = null; } if (synth) synth.cancel(); }
  function speak(text, force) {
    if (!voiceOn() && !force) return;
    var ua = navigator.userActivation;
    if (ua && !ua.hasBeenActive) { pending = text; return; }   /* przeglądarka wymaga kliknięcia */
    hush();
    if (usePiper()) {
      audio = new Audio(ttsUrl(text));
      audio.play().catch(function () { pending = text; });      /* autoplay zablokowany → po kliknięciu */
      return;
    }
    if (!synth) return;
    var u = new SpeechSynthesisUtterance(text.replace(/—/g, ","));
    var v = pickVoice(); if (v) u.voice = v;
    u.lang = (v && v.lang) || "pl-PL";
    u.pitch = .72; u.rate = .9; u.volume = 1;     /* niżej i wolniej: dystyngowany lokaj */
    synth.speak(u);
  }
  ["pointerdown", "keydown"].forEach(function (ev) {
    document.addEventListener(ev, function () { if (pending && voiceOn()) { var t = pending; pending = null; setTimeout(function () { speak(t); }, 50); } }, true);
  });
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
      '<div class="bc-alfred__bubble" role="status" aria-live="polite"><b>Alfred mówi:</b><span></span><form class="bc-alfred__ask" hidden><label>Jak mam się do Pana zwracać? Proszę podać imię w wołaczu.</label><div><input name="n" maxlength="30" placeholder="np. Tomaszu" autocomplete="off"><button type="submit">Zapisz</button></div><label class="bc-alfred__vl">Głos Alfreda:</label><div><select name="v"></select><button type="button" class="bc-alfred__test">▶ Próba</button></div></form><button class="bc-alfred__rename" type="button" title="Zmień imię i głos" aria-label="Ustawienia Alfreda">✎</button><button class="bc-alfred__voice" type="button"></button>' +
      '<button class="bc-alfred__close" type="button" aria-label="Schowaj dymek">×</button></div>' +
      '<img class="bc-alfred__face" alt="Alfred Pennyworth — kliknij po kolejny żart">';
    document.body.appendChild(box);
    var span = box.querySelector(".bc-alfred__bubble span");
    var bubble = box.querySelector(".bc-alfred__bubble");
    var last = -1;
    var upcoming = -1;
    function render(i) { return JOKES[i].replace(/\{N\}/g, name() ? " " + name() : ""); }
    function draw() { var i; do { i = Math.floor(Math.random() * JOKES.length); } while (i === last && JOKES.length > 1); return i; }
    function next() {
      var i = upcoming >= 0 && upcoming !== last ? upcoming : draw();
      last = i; span.textContent = JOKES[i].replace(/\{N\}/g, name() ? " " + name() : "");
      speak(span.textContent);
      upcoming = draw(); setTimeout(function () { prefetch(render(upcoming)); }, 4000);
      bubble.style.animation = "none"; void bubble.offsetWidth; bubble.style.animation = "";
    }
    withFallback(box.querySelector(".bc-alfred__face"));
    box.querySelector(".bc-alfred__face").addEventListener("click", function () {
      store("bc-alfred-hidden", "0"); say(); goldRain(40);
    });
    box.querySelector(".bc-alfred__close").addEventListener("click", function () {
      box.classList.add("bc-alfred--hidden"); store("bc-alfred-hidden", "1"); hush();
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
      form.n.value = name(); fillVoices(); form.n.focus();
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = form.n.value.replace(/[<>{}]/g, "").trim().slice(0, 30);
      store("bc-name", v);
      if (form.v.value) store("bc-voice-name", form.v.value);
      form.hidden = true; span.hidden = false;
      texts(); say(); goldRain(30);
    });
    box.querySelector(".bc-alfred__rename").addEventListener("click", askName);

    var vbtn = box.querySelector(".bc-alfred__voice");
    function paintVoice() {
      var on = voiceOn();
      vbtn.textContent = on ? "🔊" : "🔇";
      vbtn.title = on ? "Wyłącz głos Alfreda" : "Włącz głos Alfreda";
      vbtn.setAttribute("aria-pressed", on);
    }
    vbtn.addEventListener("click", function () {
      store("bc-voice", voiceOn() ? "0" : "1"); paintVoice();
      if (voiceOn()) speak("Do usług, " + addr() + ". Od teraz będę mówił na głos.");
      else hush();
    });
    paintVoice();

    function fillVoices() {
      var all = synth ? synth.getVoices() : [], pl = plVoices(), cur = usePiper() ? null : pickVoice();
      var list = pl.concat(all.filter(function (x) { return pl.indexOf(x) < 0; }));
      form.v.innerHTML = "";
      var po = document.createElement("option");
      po.value = "piper"; po.textContent = "🎩 Alfred — Piper, serwer (polecany)"; po.selected = usePiper();
      form.v.appendChild(po);
      list.forEach(function (x) {
        var o = document.createElement("option");
        o.value = x.name; o.textContent = x.name + " (" + x.lang + ")";
        if (cur && x.name === cur.name) o.selected = true;
        form.v.appendChild(o);
      });
    }
    if (synth) synth.addEventListener("voiceschanged", function () { if (!form.hidden) fillVoices(); });
    box.querySelector(".bc-alfred__test").addEventListener("click", function () {
      if (form.v.value) store("bc-voice-name", form.v.value);
      speak("Herbata podana, " + addr() + ". Złoto wypolerowane.", true);
    });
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
