// Konfiguruje Simple Theme: CSS, JS i favicon z /userContent/batcave/
import org.codefirst.SimpleThemeDecorator
import org.jenkinsci.plugins.simpletheme.*

def d = jenkins.model.Jenkins.get().getDescriptorByType(SimpleThemeDecorator)
d.setElements([
  new CssUrlThemeElement('/userContent/batcave/batcave.css'),
  new JsUrlThemeElement('/userContent/batcave/batcave.js'),
  new FaviconUrlThemeElement('/userContent/batcave/favicon.svg'),
])
d.save()
println "Motyw jaskini aktywny: " + d.elements*.class*.simpleName
