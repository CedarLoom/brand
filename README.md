# CedarLoom brand

The CedarLoom logos, design tokens, product list and Albert Sans fonts that every CedarLoom site shares, published as `@cedarloom/brand`.

![CedarLoom](cedarloom-light-1280x640.png)

## Install

```sh
npm install --save-exact @cedarloom/brand
```

With pnpm: `pnpm add --save-exact @cedarloom/brand`.

## Quick start

Load the tokens and fonts once, in the site's global CSS (with a bundler that resolves package imports):

```css
@import "@cedarloom/brand/tokens.css";

body {
  font-family: var(--cl-font-family);
  color: var(--cl-ink);
  background: var(--cl-page);
}
```

## What is in the package

| Import from `@cedarloom/brand/` | Content |
|---|---|
| `tokens.css` | Every token as a `--cl-` custom property, light, dark and three more color themes, and the font faces |
| `tokens.json` | The same tokens in the Design Tokens Format |
| `docusaurus.css` | The styling the CedarLoom Docusaurus sites share; it loads `tokens.css` |
| `products.json` | The CedarLoom products, which of them are main ones, and their docs URLs |
| `cedarloom-icon.svg`, `cedarloom-icon-dark.svg` | The icon for light and dark grounds |
| `cedarloom-light.svg`, `cedarloom-dark.svg` | The logo for light and dark grounds |
| `cedarloom-light-1280x640.png` | The social preview |
| `fonts/albert-sans-latin-wght-normal.woff2`, `fonts/albert-sans-latin-wght-italic.woff2`, `fonts/albert-sans-latin-ext-wght-normal.woff2`, `fonts/albert-sans-latin-ext-wght-italic.woff2` | Albert Sans: Latin and Latin Extended, upright and italic |
| `fonts/OFL.txt` | The fonts' license |

## Documentation

[Reference](https://github.com/CedarLoom/brand/blob/main/docs/reference.md): tokens and color themes, the product list and releases.

## License

MIT for the tokens, their generator, the Docusaurus stylesheet, the product list and the docs; SIL Open Font License 1.1 for the fonts. The CedarLoom name, logos and social previews have no open license: `LicenseRef-Brand` lets you show the unmodified logo to refer to the project. `REUSE.toml` gives the license of every file and `LICENSES/` holds the texts.
