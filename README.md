# Cash Money Culture — Hustle Blueprint Generator

Embeddable, no-build, vanilla JS widget that generates a deterministic (no API calls) 700–1,100 word hustle blueprint.

## Embed

```html
<div id="cmc-blueprint"></div>
<link rel="stylesheet" href="cmc-blueprint.css" />
<script src="cmc-blueprint.js"></script>
<script>
  window.CMCBlueprint.mount('#cmc-blueprint', {
    brandName: 'Cash Money Culture',
    theme: 'light'
  });
</script>
```

## Files

- `dist/cmc-blueprint.js`: self-invoking bundle with `window.CMCBlueprint.mount(target, options)`.
- `dist/cmc-blueprint.css`: minimal host/page styling and print support.
- `demo/index.html`: open directly in browser (no server required).
- `src/templates.js`: data template banks and reusable scripts.
- `src/generator.js`: deterministic scoring and blueprint assembly logic.

## Public API

### `window.CMCBlueprint.mount(target, options)`

- `target`: CSS selector or DOM element.
- `options.brandName`: defaults to `Cash Money Culture`.
- `options.theme`: `light` (default) or `dark`.
- `options.onLeadCaptured(email, payload)`: optional callback only; no network calls are built in.
- `options.enableLLMPolish`: optional hook toggle (off by default). The hook is isolated and returns unchanged text unless you wire your own logic.

## Features

- Multi-step wizard (Basics → Skills & Preferences → Goals & Challenges → Results).
- Progress indicator and friendly required-field validation.
- Max selection limits (`skills` and `interests` capped at 3).
- Deterministic hustle scoring and ranking for 1 primary + 2 backups.
- Output structure A–I exactly as requested.
- Results actions: copy, download `.txt`, print, start over.
- LocalStorage persistence + clear option.
- Optional lead capture callback with local validation.
- Sanitization of user text before rendering.

## Notes

- No external API, no API keys, no frameworks.
- Shadow DOM is used for style isolation in modern browsers.
- Voice style is practical and realistic, including a brief disclaimer.
