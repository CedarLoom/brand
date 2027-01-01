# Reference

Install and quick start: [README](../README.md). A newer brand reaches a site when it moves to a later version. A README or social preview links the file on `main`.

## Tokens

`tokens.json` is the token source, in the [Design Tokens Format](https://www.designtokens.org/): fonts, text styles, spacing, radii, sizes, and the colors and shadow of each theme. The description of each text, border, focus and mark color holds its target and contrast ratios; `node contrast.mjs` computes them, and CI fails when one is wrong or below its target.

`node build-tokens.mjs` writes every token to `tokens.css` as a `--cl-` custom property; CI runs it with `--check` and fails while `tokens.css` is stale. The dark values apply under `[data-theme="dark"]` (Docusaurus) and `[data-mantine-color-scheme="dark"]` (Mantine), and under a dark system scheme unless either attribute is `light` or a named theme is set. `tokens.css` loads Albert Sans from `fonts/` by relative path, so a bundler serves both from the site's own origin.

### Themes

| Theme | Scheme | Applies under |
| --- | --- | --- |
| `light` | light | the default |
| `dark` | dark | a dark system scheme, `[data-theme="dark"]` or `[data-mantine-color-scheme="dark"]` |
| `midnight` | dark, blue | `[data-cl-theme="midnight"]` |
| `contrast` | dark, high contrast: all text at 7:1 or more | `[data-cl-theme="contrast"]` |
| `paper` | light, warm | `[data-cl-theme="paper"]` |

Set `data-cl-theme` on the root element, beside the attribute of Docusaurus or Mantine. A named theme wins over the light and dark rules whatever that attribute or the system says; without `data-cl-theme`, or with another value, they apply as before. `tokens.css` sets no `color-scheme`, so set the page's own scheme to the one in the table, and form controls and scrollbars match.

## Docusaurus sites

`docusaurus.css` holds the rules that every CedarLoom Docusaurus site has in common: Infima's variables read from the tokens, the focus ring, the top bar, the footer, inline code, the product lines of the Products menu and the Sponsor link. It imports `tokens.css`, so a site imports this one file first in its custom CSS and adds its own rules after it. A rule that only some sites have stays in those sites.

## Products

`products.json` lists every user-facing CedarLoom repository except `.github` and the hub itself, in the order the sites show them. Each product has its `name`, its `repo` and its `docs` URL: its own docs site, or its page on the hub, built from its README at its newest release. A product that ships inside another product's repository, as Skills does in CedarLoom/cedarloom, names that `repo`, and its `docs` is its page of that product's docs site, without a trailing slash. `status: "experimental"` tags a product that is not stable yet, and `program` names the program it plugs into, one of `programs`, which maps each program to its URL.

A main product has `main: true` and a `line`, at most six plain words that say what it is. `menu` is its name in the Products menu where that differs from `name`; everywhere else it keeps `name`. Any other product has a `label`, the plain name to show inside its program's group, with `name`, the repository name, beside it. `moved` is the address of the docs of a product that now ships inside another repository; `docs` keeps its old address on the hub, which redirects there. Its `line` is one sentence for its card on the hub, in place of the description of its old, archived repository.

Every CedarLoom site shows the main products alone, each with its `line`, in the order of the list, in the Products menu of its navbar, opens each link in the same tab and marks its own entry as active. The hub at https://cedarloom.github.io/ also shows a card for each main product, and lists the products with a program by program on its Integrations page. To change the menu of every site, change this file, release it and move each site to that version. The logo links to the hub on every site. `node --test products.test.mjs` checks the shape. Keep its path and fields stable, and only add optional ones: the site builds name them.

## Release

release-please keeps one release pull request open; merging it tags `v<version>` and creates the GitHub Release. The job `publish` of `.github/workflows/release.yml` then publishes the package of that tag to npm with provenance, by trusted publishing from the environment `npm`, with no npm token.
