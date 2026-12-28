// The shape of products.json, the product list every CedarLoom site shares.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';

const {programs, products, ...rest} = JSON.parse(readFileSync(new URL('products.json', import.meta.url), 'utf8'));
const https = (url) => typeof url === 'string' && URL.canParse(url) && new URL(url).protocol === 'https:';

test('products.json holds only programs and products', () => {
  assert.deepEqual(Object.keys(rest), []);
});

test('each program has an https url', () => {
  assert.ok(programs !== null && typeof programs === 'object' && !Array.isArray(programs), 'programs maps names to URLs');
  assert.ok(Object.keys(programs).length > 0);
  for (const [name, url] of Object.entries(programs)) assert.ok(name.trim() !== '' && https(url), name);
});

test('each product has a name, a CedarLoom repo and an https docs url, and optionally a status, a known program and a moved url', () => {
  assert.ok(Array.isArray(products) && products.length > 0);
  for (const product of products) {
    const {name, repo, docs, status, program, main, menu, line, label: shown, moved, ...extra} = product;
    const label = JSON.stringify(product);
    assert.deepEqual(Object.keys(extra), [], label);
    assert.ok(typeof name === 'string' && name.trim() !== '', label);
    assert.ok(typeof repo === 'string' && /^CedarLoom\/(?!\.\.?$)[A-Za-z0-9._-]+$/.test(repo), label);
    // A docs site ends with a slash; a product that ships inside another one has a page of that one's site, without one.
    assert.ok(https(docs) && (docs.endsWith('/') || products.some((other) => other.repo === repo && other.docs.endsWith('/') && new URL(docs).href.startsWith(other.docs))), label);
    assert.ok(status === undefined || status === 'experimental', label);
    assert.ok(program === undefined || (typeof program === 'string' && Object.hasOwn(programs, program)), label);
    assert.ok(moved === undefined || https(moved), label);
    // A main product has its line, and optionally a menu name, and no program; any other product has its display name,
    // and one that moved optionally a line, a sentence for its card.
    if (main !== undefined) {
      assert.ok(main === true && program === undefined && shown === undefined, label);
      assert.ok(typeof line === 'string' && /^[A-Za-z]+(:? [A-Za-z]+){0,5}$/.test(line), `${label}: at most 6 plain words`);
      assert.ok(menu === undefined || (typeof menu === 'string' && /^[A-Za-z]+$/.test(menu)), label);
    } else {
      assert.ok(typeof shown === 'string' && shown.trim() !== '' && menu === undefined, label);
      assert.ok(line === undefined || (moved !== undefined && typeof line === 'string' && line.trim() !== ''), label);
    }
  }
  for (const key of ['name', 'docs']) {
    assert.equal(new Set(products.map((product) => product[key])).size, products.length, `${key} twice`);
  }
  const sites = products.filter(({docs}) => docs.endsWith('/'));
  assert.equal(new Set(sites.map(({repo}) => repo)).size, sites.length, 'repo twice');
});

test('the main products are these five, in this order', () => {
  assert.deepEqual(
    products.filter(({main}) => main).map(({name, repo}) => `${name} ${repo}`),
    ['CedarLoom CedarLoom/cedarloom', 'Directory CedarLoom/directory', 'Vault CedarLoom/vault', 'Skills CedarLoom/cedarloom', 'Career CedarLoom/career'],
  );
});
