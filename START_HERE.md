# Start here

Welcome to the Resume Builder UI Lab. You do not need access to any other Training10x repository.

## 1. Confirm your assignment

Open your TaskPilot task and use the matching brief:

- [`DEV-RESUME-01`](tasks/DEV-RESUME-01-shanghai-preview.md)
- [`DEV-RESUME-02`](tasks/DEV-RESUME-02-template-gallery.md)

Complete only that task.

## 2. Prepare the project

Requirements:

- Git
- Node.js 20.19 or newer
- npm 10 or newer

```bash
git clone https://github.com/Training10x/resume-builder-ui-lab.git
cd resume-builder-ui-lab
npm ci
npm run check
```

The starter checks must pass before you edit anything. If they do not, include the complete command output when asking for help.

## 3. Create your branch

Use the exact branch pattern from your task brief:

```bash
git switch -c submission/<your-name>/<task-slug>
```

Use lowercase letters and hyphens for `<your-name>`.

## 4. Work within the scope

- Change only the allowed files listed in your brief.
- Use the supplied data from `src/dummy/dummy.jsx`.
- Do not add dependencies unless the brief explicitly allows it.
- Do not include generated `dist/` files or `node_modules/`.
- Keep the application usable at 375 px and at desktop width.

## 5. Verify and submit

```bash
npm run check
```

Open one pull request and include:

- your TaskPilot task code;
- a short summary;
- the requested screenshots;
- confirmation that `npm run check` passes.

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the pull-request checklist.
