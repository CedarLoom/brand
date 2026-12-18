# CedarLoom brand

The CedarLoom name and logos, the social previews, the palette and font tokens and the list of the CedarLoom sites. Every CedarLoom site installs them as the npm package `@cedarloom/brand` at an exact version, with npm or pnpm alike:

```sh
npm install --save-exact @cedarloom/brand@<version>
```

The package exports `tokens.css`, `tokens.json`, `sites.json`, the logos `cedarloom-icon.svg`, `cedarloom-light.svg`, `cedarloom-dark.svg` and `cedarloom-light-1280x640.png`, and `fonts/*`, each under its own path, as in `@cedarloom/brand/tokens.css`. A newer brand reaches a site when it moves to a later version. A README or social preview links the file on `main`.

<img src="cedarloom-light.svg" width="400" alt="CedarLoom">

## Tokens

`tokens.json` is the token source, in the [Design Tokens Format](https://www.designtokens.org/): fonts, text styles, spacing, radii, sizes, and the colors and shadow for light and dark. The description of each text, border, focus and mark color holds its contrast ratios.

`node build-tokens.mjs` writes every token to `tokens.css` as a `--cl-` custom property; CI runs it with `--check` and fails while `tokens.css` is stale. The dark values apply under `[data-theme="dark"]` (Docusaurus) and `[data-mantine-color-scheme="dark"]` (Mantine), and under a dark system scheme unless either attribute is `light`. `tokens.css` loads Albert Sans from `fonts/` by relative path, so a bundler serves both from the site's own origin. `fonts/` holds its Latin and Latin Extended subsets with its license, `OFL.txt`.

## Sites

`sites.json` lists the items of the top bar every CedarLoom site shares, each with its `label`, `url` and `order`, the order of its link in the bar: Home, Workflow, App, Directory and Integrations. The logo and title also link to Home on every site. Each site shows all items, its own entry as active, and opens each link in the same tab. `sites.test.mjs` checks its shape. Keep its path and shape stable: the site builds name them.

## Release

release-please keeps one release pull request open; merging it tags `v<version>` and creates the GitHub Release. The job `publish` of `.github/workflows/release.yml` then publishes the package of that tag to npm with provenance, by trusted publishing from the environment `npm`, with no npm token. The owner publishes the package's first version by hand, from a clone of its release tag: `npm publish --access public --provenance=false`, since provenance comes only from CI. Until then the job skips the package with a warning.

## License

The repository follows the [REUSE](https://reuse.software/) specification: `REUSE.toml` gives the license of every file and `LICENSES/` holds the texts.

| Files | License |
|---|---|
| Tokens, their generator, the site list and the docs | MIT |
| The CedarLoom name, the logos and the social previews (`*.svg`, `*.png`) | no open license: `LicenseRef-Brand` lets you show the unmodified logo to refer to the project |
| The Albert Sans fonts in `fonts/` | SIL Open Font License 1.1 (`fonts/OFL.txt`) |
