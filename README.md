# CedarLoom brand

The CedarLoom name and logos, the social previews, the palette and font tokens and the list of the CedarLoom products. Every CedarLoom site installs them as the npm package `@cedarloom/brand` at an exact version, with npm or pnpm alike:

```sh
npm install --save-exact @cedarloom/brand@<version>
```

The package exports `tokens.css`, `tokens.json`, `products.json`, the logos `cedarloom-icon.svg`, `cedarloom-light.svg`, `cedarloom-dark.svg` and `cedarloom-light-1280x640.png`, and `fonts/*`, each under its own path, as in `@cedarloom/brand/tokens.css`. A newer brand reaches a site when it moves to a later version. A README or social preview links the file on `main`.

<img src="cedarloom-light.svg" width="400" alt="CedarLoom">

## Tokens

`tokens.json` is the token source, in the [Design Tokens Format](https://www.designtokens.org/): fonts, text styles, spacing, radii, sizes, and the colors and shadow for light and dark. The description of each text, border, focus and mark color holds its contrast ratios.

`node build-tokens.mjs` writes every token to `tokens.css` as a `--cl-` custom property; CI runs it with `--check` and fails while `tokens.css` is stale. The dark values apply under `[data-theme="dark"]` (Docusaurus) and `[data-mantine-color-scheme="dark"]` (Mantine), and under a dark system scheme unless either attribute is `light`. `tokens.css` loads Albert Sans from `fonts/` by relative path, so a bundler serves both from the site's own origin. `fonts/` holds its Latin and Latin Extended subsets with its license, `OFL.txt`.

## Products

`products.json` lists every user-facing CedarLoom repository except `.github` and the hub itself, in the order the sites show them. Each product has its `name`, its `repo` and its `docs` URL: its own docs site, or its page on the hub, built from its README at its newest release. `status: "experimental"` tags a product that is not stable yet, and `program` names the program it plugs into, one of `programs`, which maps each program to its URL.

The hub at https://cedarloom.github.io/ shows a card for each product. Every CedarLoom site reads the list for the product switcher in its navbar, opens each link in the same tab and marks its own entry as active. The logo links to the hub on every site. `products.test.mjs` checks the shape. Keep its path and shape stable: the site builds name them.

## Release

release-please keeps one release pull request open; merging it tags `v<version>` and creates the GitHub Release. The job `publish` of `.github/workflows/release.yml` then publishes the package of that tag to npm with provenance, by trusted publishing from the environment `npm`, with no npm token. The owner publishes the package's first version by hand, from a clone of its release tag: `npm publish --access public --provenance=false`, since provenance comes only from CI. Until then the job skips the package with a warning.

## License

The repository follows the [REUSE](https://reuse.software/) specification: `REUSE.toml` gives the license of every file and `LICENSES/` holds the texts.

| Files | License |
|---|---|
| Tokens, their generator, the product list and the docs | MIT |
| The CedarLoom name, the logos and the social previews (`*.svg`, `*.png`) | no open license: `LicenseRef-Brand` lets you show the unmodified logo to refer to the project |
| The Albert Sans fonts in `fonts/` | SIL Open Font License 1.1 (`fonts/OFL.txt`) |
