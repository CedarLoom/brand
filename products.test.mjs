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

test('each product has a name, a CedarLoom repo and an https docs url, and optionally a status and a known program', () => {
  assert.ok(Array.isArray(products) && products.length > 0);
  for (const product of products) {
    const {name, repo, docs, status, program, ...extra} = product;
    const label = JSON.stringify(product);
    assert.deepEqual(Object.keys(extra), [], label);
    assert.ok(typeof name === 'string' && name.trim() !== '', label);
    assert.ok(typeof repo === 'string' && /^CedarLoom\/(?!\.\.?$)[A-Za-z0-9._-]+$/.test(repo), label);
    assert.ok(https(docs) && docs.endsWith('/'), label);
    assert.ok(status === undefined || status === 'experimental', label);
    assert.ok(program === undefined || (typeof program === 'string' && Object.hasOwn(programs, program)), label);
  }
  for (const key of ['name', 'repo', 'docs']) {
    assert.equal(new Set(products.map((product) => product[key])).size, products.length, `${key} twice`);
  }
});
