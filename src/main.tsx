import { createRoot } from "react-dom/client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { content } from "./content"
import "./style.css"

const org = "https://github.com/openhealth-fhir"
const korean = document.documentElement.lang === "ko"
const copy = content[korean ? "ko" : "en"]

function App() {
  return <>
    <header>
      <a className="brand" href={korean ? "ko.html" : "./"}><img src="/logo.png" alt="" />OpenHealth</a>
      <nav>
        <a href={korean ? "./" : "ko.html"} lang={korean ? "en" : "ko"}>{korean ? "English" : "한국어"}</a>
        <a href={org}>GitHub ↗</a>
      </nav>
    </header>
    <main>
      <section className="hero">
        <div>
          <small>HL7 FHIR &nbsp; / &nbsp; DICOM</small>
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
          <div className="actions">
            <Button size="lg" asChild><a href="/openhealth-web/">{copy.demo} →</a></Button>
            <Button variant="link" asChild><a href="#projects">{copy.browse} ↓</a></Button>
          </div>
        </div>
        <figure>
          <a href="/openhealth-web/#imaging"><img src="/imaging.png" width="1440" height="930" alt={copy.alt} /></a>
          <figcaption>{copy.caption}</figcaption>
        </figure>
      </section>
      <section id="projects">
        <h2>{copy.projects}</h2>
        <div className="grid">
          {copy.cards.map(({repo, title, description}) =>
            <a key={repo} href={org + "/" + repo}>
              <Card className="h-full gap-0 border-slate-200 px-6">
                <h3><span aria-hidden="true">↗</span>{title}</h3>
                <p>{description}</p>
              </Card>
            </a>
          )}
        </div>
      </section>
    </main>
    <footer>
      <p>{copy.notice}</p>
      <a href={org + "/openhealth-dev-rules"}>{copy.contribute} ↗</a>
    </footer>
  </>
}

createRoot(document.getElementById("root")!).render(<App />)
