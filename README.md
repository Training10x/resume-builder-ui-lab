# Resume Builder UI Lab

A small React and Vite starter repository for two focused Training10x assignments. The project intentionally contains simple placeholders so students can practice building resume previews, routes and accessible template cards without navigating a production application.

## Available assignments

| Code | Assignment | Brief |
| --- | --- | --- |
| `DEV-RESUME-01` | Build a Professional Shanghai Resume Preview | [`tasks/DEV-RESUME-01-shanghai-preview.md`](tasks/DEV-RESUME-01-shanghai-preview.md) |
| `DEV-RESUME-02` | Create a Responsive Resume Template Gallery | [`tasks/DEV-RESUME-02-template-gallery.md`](tasks/DEV-RESUME-02-template-gallery.md) |

Start with [`START_HERE.md`](START_HERE.md). Complete only the assignment allocated to you in TaskPilot.

## Quick verification

```bash
npm ci
npm run check
npm run dev
```

`npm run check` runs lint and a production build. The same command runs in GitHub Actions.

## Project layout

```text
src/
  dummy/dummy.jsx                  Sample resume data
  pages/templates/
    template-home.jsx              Template gallery starter
    template-shanghai.jsx          Shanghai placeholder
  route/main.routes.jsx            Application routes
  templates/berlin.jsx             Berlin placeholder
tasks/                              Assignment briefs
```

## Submission

Create the branch named in your assigned brief, keep changes within the allowed files, run `npm run check`, and open one pull request. Do not combine both assignments in a single pull request.

## License

Released under the [MIT License](LICENSE).
