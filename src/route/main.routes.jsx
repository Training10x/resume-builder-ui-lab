import { createBrowserRouter, Navigate } from "react-router-dom"

import TemplateHome from "../pages/templates/template-home"
import ShanghaiATSTemplate from "../pages/templates/template-shanghai"

const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/templates" replace /> },
  { path: "/templates", element: <TemplateHome /> },
  { path: "/templates/shanghai", element: <ShanghaiATSTemplate /> },
  // DEV-RESUME-02 registers the Berlin route here.
  {
    path: "*",
    element: (
      <main className="page-shell">
        <section className="starter-panel">
          <p className="eyebrow">Resume Builder UI Lab</p>
          <h1>Page not found</h1>
          <a className="text-link" href="/templates">
            Return to template gallery
          </a>
        </section>
      </main>
    ),
  },
])

export default router
