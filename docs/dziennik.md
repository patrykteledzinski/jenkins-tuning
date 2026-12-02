# 01 — Stan początkowy (2026-12-02)

| Element | Wartość |
|---|---|
| Wersja | Jenkins 2.580.1, Java 21 (OpenJDK) |
| Uruchomienie | `jenkins.service` (systemd), `/opt/jenkins/jenkins.war`, port 8081 |
| JENKINS_HOME | `/var/lib/jenkins` |
| Host | 4 CPU, 15 GiB RAM (~12 GiB dostępne), swap 3.7 GiB |
| JVM | brak flag → heap ergonomiczny ~4 GiB, G1GC |
| Executory | 2 na Built-In Node, brak agentów |
| Port agentów | wyłączony (`-1`) |
| Jenkins URL | `http://192.168.8.105:8081/` (błędny — host to `192.168.8.50`) |
| Wtyczki | 93, z czego 32 z dostępną aktualizacją |
| Joby | 0 |

## Do zrobienia
1. ✅ Flagi JVM — `systemd/jenkins-tuning.conf`
2. ✅ Poprawny Jenkins URL
3. 0 executorów na kontrolerze + agent
4. Konfiguracja jako kod (JCasC) + `plugins.txt`
5. Aktualizacja / porządki we wtyczkach

---

# 02 — Wdrożenie tuningu JVM i Jenkins URL (2026-12-02)

- Drop-in `systemd/jenkins-tuning.conf` → `/etc/systemd/system/jenkins.service.d/tuning.conf`
- Jenkins URL: `192.168.8.105` → `192.168.8.50` (backup: `jenkins.model.JenkinsLocationConfiguration.xml.bak`)
- `SuccessExitStatus=143` — systemd nie zgłasza już błędu przy normalnym zatrzymaniu Javy
- Restart: Jenkins w pełni gotowy po ~47 s (`Jenkins is fully up and running`)
- Weryfikacja: flagi `-Xms1g -Xmx2g …` widoczne w procesie, `/var/log/jenkins/gc.log` się zapisuje

## Wycofanie
```bash
sudo rm /etc/systemd/system/jenkins.service.d/tuning.conf
sudo systemctl daemon-reload && sudo systemctl restart jenkins
```

---

# 03 — Aktualizacja bezpieczeństwa (2026-12-02)

- Jenkins **2.580.1 → 2.580.3 LTS** (wydana 2026-11-25), WAR zweryfikowany sumą SHA-256
- Wtyczki: 33 zaktualizowane (w tym Pipeline: Groovy, Script Security, Gradle — luki: sandbox bypass, XXE)
- Po restarcie: 0 ostrzeżeń bezpieczeństwa (core i wtyczki), 0 oczekujących aktualizacji
- Kopie: `/var/backups/jenkins/jenkins-2.580.1-*.war`, `/var/backups/jenkins/plugins-*.tgz`

## Wycofanie
```bash
sudo cp /var/backups/jenkins/jenkins-2.580.1-*.war /opt/jenkins/jenkins.war
sudo tar -C /var/lib/jenkins -xzf /var/backups/jenkins/plugins-*.tgz
sudo systemctl restart jenkins
```
