import { Link } from "react-router-dom"

const routes = [{ path: "/templates/shanghai", label: "Shanghai" }]

const TemplateHome = () => (
  <main className="page-shell">
    <section className="starter-panel" aria-labelledby="template-heading">
      <p className="eyebrow">Resume Builder UI Lab</p>
      <h1 id="template-heading">Resume templates</h1>
      <p className="lede">
        This starter intentionally uses a basic link list. Follow your assigned task brief
        to improve only the requested files.
      </p>
      <nav aria-label="Resume templates">
        {routes.map((route) => (
          <Link className="text-link" key={route.path} to={route.path}>
            Open {route.label}
          </Link>
        ))}
      </nav>
    </section>
  </main>
)

export default TemplateHome
