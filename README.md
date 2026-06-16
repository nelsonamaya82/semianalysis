# SemiAnalysis Theme

Custom WordPress block theme for [SemiAnalysis](https://semianalysis.com) — AI & semiconductor research.

- **WordPress:** 6.5+
- **PHP:** 8.1+
- **License:** Proprietary

## Setup

```bash
cd wp-content/themes/semianalysis
npm install
```

## Build

| Command | Purpose |
|---------|---------|
| `npm run build` | Compile SCSS and JS blocks once |
| `npm run start` | Watch mode — recompiles on save |
| `npm run lint:js` | Lint block JS |
| `npm run lint:scss` | Lint SCSS |

The build compiles:
- `sass/main.scss` → `assets/css/main.css`
- `sass/pages/_model-detail.scss` → `assets/css/model-detail.css`
- `sass/editor.scss` → `assets/css/editor-style.css`
- `blocks/<name>/src/index.js` → `blocks/<name>/build/index.js`

## Directory Structure

```
semianalysis/
├── blocks/              # Custom Gutenberg blocks
│   └── <name>/
│       ├── src/         # Source: index.js, edit.js, etc.
│       ├── build/       # Compiled output (index.js, index.asset.php, index.css)
│       ├── block.json   # Block metadata and asset references
│       └── editor.scss  # Editor-only styles (imported by src/index.js)
├── parts/               # Template parts
│   ├── header.html
│   └── footer.html
├── patterns/            # Block patterns
├── sass/                # SCSS source
│   ├── _tokens.scss     # Design tokens (colors, spacing, type)
│   ├── _base.scss       # Base element styles
│   ├── _reset.scss      # CSS reset
│   ├── components/      # Per-component partials
│   └── pages/           # Per-page partials
├── templates/           # Block templates
│   ├── front-page.html
│   ├── index.html
│   └── single-sa-model.html
├── theme.json           # Global settings and styles
├── functions.php        # Theme bootstrap
└── style.css            # Theme header
```

## Custom Blocks

Each block lives in `blocks/<name>/` with its source in `src/` and compiled output in `build/`. `block.json` declares the block metadata and points `editorScript`/`editorStyle` at the `build/` files. `webpack.config.js` runs a separate webpack compilation per block so each gets its own output directory.

| Block | Frontend SCSS partial |
|-------|-----------------------|
| `content-grid` | `sass/components/_cards.scss` |
| `faq` | `sass/components/_faq.scss` |
| `latest-research` | `sass/components/_research.scss` |
| `model-meta` | `sass/components/_model-detail.scss` |
| `model-video` | `sass/components/_model-detail.scss` |
| `nav` | `sass/components/_nav.scss` |

Frontend styles live in the SCSS pipeline above. Editor-only styles (`editor.scss`) are co-located with the block source and compiled by webpack into `build/index.css`.

## SCSS Conventions

All design tokens are defined in `sass/_tokens.scss`. Always reference variables — never hardcode raw values.

```scss
// Correct
color: $text-primary;
background: $bg-raised;
padding: $sp-6 $sp-8;

// Incorrect
color: #F0F0EE;
background: #161614;
```

Token categories: `$bg-*`, `$border*`, `$accent`, `$secondary`, `$text-*`, `$font`, `$fs-*`, `$r-*`, `$sp-*`, `$z-*`.

Nest `@media` rules inside their selector — never at file level:

```scss
// Correct
.hero {
    padding: 100px 52px;

    @media (max-width: 1023px) { padding: 64px 28px; }
    @media (max-width: 639px)  { padding: 48px 20px; }
}
```

## Custom Post Types

There are two custom post types:

| Post type | Label | URL slug |
|---|---|---|
| `sa-model` | **Models** | `/models/` |
| `sa-tool` | **Tools** | `/tools/` |

The "Model Details" ACF field group attaches to `sa-model` posts:

| Field | Type |
|-------|------|
| `update_cadence` | text |
| `data_range` | text |
| `customers_tracked` | text |
| `license_type` | text |
| `substack_url` | url |
| `demo_url` | url |
| `model_screenshot` | image |

Retrieve values with `get_field('field_name', $post_id)`.

## Local Development

This site runs in [WordPress Studio](https://developer.wordpress.com/studio/) with a SQLite backend. Use `studio wp` instead of `wp` for all WP-CLI commands.

```bash
studio site status          # Get local URL and credentials
studio site start --skip-browser
studio wp eval 'echo "OK";' # Verify PHP runtime
```
