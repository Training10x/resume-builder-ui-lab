# Create a Responsive Resume Template Gallery

## Objective

Replace the basic template list with two accessible cards and connect the existing Berlin starter page.

## Branch

```text
submission/<your-name>/resume-gallery
```

## Allowed files

- `src/pages/templates/template-home.jsx`
- `src/route/main.routes.jsx`
- `src/templates/berlin.jsx`
- `src/styles.css` (gallery-related styles only)

Do not edit the Shanghai page, sample data or dependencies. Keep stylesheet changes limited to this gallery.

## Acceptance criteria

1. Show Shanghai and Berlin cards with a name, short description and preview action.
2. Shanghai opens `/templates/shanghai`.
3. Berlin opens `/templates/berlin`, including when the URL is opened directly.
4. Rename the Berlin component and export so they no longer refer to Toronto.
5. Keep the Berlin page simple but show its correct template name and sample summary.
6. Cards stack at 375 px and form a balanced layout on wider screens using existing styles or local class names.
7. Both actions are keyboard reachable with visible focus styling.
8. Do not add debug logs or index-based React keys.
9. `npm run check` passes without adding dependencies.

## Submission evidence

- Pull-request URL
- Gallery screenshot at desktop width
- Gallery screenshot at 375 px
- Berlin route screenshot
- Confirmation that both direct routes and `npm run check` pass
