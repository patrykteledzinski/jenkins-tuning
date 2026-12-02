// Poranna rutyna Alfreda: obchód wszystkich aplikacji z panelu serwerka.
// Każda aplikacja: wejście, nagranie (wideo + trace + zrzut), porównanie z poprzednim obchodem,
// komentarz i żart Alfreda w dzienniku. Wyniki:
//   dziennik:            http://192.168.8.50:8135/dziennik/
//   nagrania i trace:    http://192.168.8.50:8135/  (portal raportów qa-framework)
//   dokumentacja:        http://192.168.8.50:8135/dokumentacja/<aplikacja>/
// Wymaga reguły sudo: jenkins ALL=(set) NOPASSWD: /home/set/apps/qa-framework/scripts/rutyna.sh
pipeline {
  agent any
  triggers { cron('TZ=Europe/Warsaw\n30 6 * * *') }
  parameters {
    string(name: 'ALFRED_NAME', defaultValue: 'Patryku', description: 'Jak Alfred ma się zwracać (imię w wołaczu)')
  }
  options {
    buildDiscarder(logRotator(numToKeepStr: '60'))
    timeout(time: 45, unit: 'MINUTES')
    disableConcurrentBuilds()
    timestamps()
  }
  stages {
    stage('Obchód posiadłości') {
      steps {
        script {
          def runId = sh(returnStdout: true, script: 'TZ=Europe/Warsaw date +%Y%m%d-%H%M%S').trim()
          currentBuild.description = "Dziennik: http://192.168.8.50:8135/dziennik/${runId}.html"
          def code = sh(returnStatus: true, script: "sudo -n -u set /home/set/apps/qa-framework/scripts/rutyna.sh \"\$ALFRED_NAME\" ${runId}")
          if (code == 1) { unstable('Alfred zastał zamknięte drzwi w części komnat') }
          else if (code != 0) { error("Obchód nie powiódł się (kod ${code})") }
        }
      }
    }
  }
}
