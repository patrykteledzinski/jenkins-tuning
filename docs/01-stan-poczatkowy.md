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
1. Flagi JVM — `systemd/jenkins-tuning.conf`
2. Poprawny Jenkins URL
3. 0 executorów na kontrolerze + agent
4. Konfiguracja jako kod (JCasC) + `plugins.txt`
5. Aktualizacja / porządki we wtyczkach
