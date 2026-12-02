# Jenkins Tuning 🔧

Repozytorium poświęcone optymalizacji i strojeniu Jenkinsa — wydajność, stabilność i dobre praktyki.

## Cel projektu

- Strojenie JVM (pamięć, GC) pod Jenkinsa
- Konfiguracja executorów, agentów i kolejki buildów
- Optymalizacja pipeline'ów (Jenkinsfile)
- Porządki: rotacja buildów, czyszczenie workspace'ów, zarządzanie wtyczkami
- Monitoring i diagnostyka (metryki, thread dumpy, logi)

## Struktura

- `systemd/` — drop-in z flagami JVM dla `jenkins.service`
- `theme/` — motyw „Jaskinia” (Simple Theme): CSS, JS, grafiki SVG, `install.sh`
- `tts/` — „Głos Alfreda”: serwer Piper TTS (pl_PL darkman), port 8146
- `jobs/` — joby Jenkinsa: `poranna-rutyna` (obchód aplikacji z nagraniem i opowieścią Alfreda, codziennie 6:30)
- `docs/dziennik.md` — dziennik zmian i pomiarów (po polsku)

## Licencja

MIT
