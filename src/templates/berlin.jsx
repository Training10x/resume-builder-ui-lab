import resume from "../dummy/dummy"

const TemplateToronto = () => (
  <main className="page-shell">
    <section className="starter-panel">
      <p className="eyebrow">Berlin starter</p>
      <h1>Template Toronto</h1>
      <p>{resume.experience[0].summary}</p>
    </section>
  </main>
)

export default TemplateToronto
