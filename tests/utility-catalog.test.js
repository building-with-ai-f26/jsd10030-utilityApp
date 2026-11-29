import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { convertBase } from '../catalog/lib/number-base.js';

const catalog = new URL('../catalog/', import.meta.url);
const tools = JSON.parse(readFileSync(new URL('tools.json', catalog), 'utf8'));

test('the original 55 tools each have a unique, loadable catalog entry', () => {
  assert.equal(tools.length, 55);
  assert.equal(new Set(tools.map(tool => tool.id)).size, 55);
  for (const tool of tools) {
    const source = readFileSync(new URL(`components/calculators/${tool.module}.tsx`, catalog), 'utf8');
    assert.ok(source.includes(`export function ${tool.component}(`), tool.name);
  }
});

test('base conversion preserves whole numbers beyond JavaScript number precision', () => {
  assert.equal(convertBase('9007199254740993', 'dec', 'hex'), '20000000000001');
  assert.equal(convertBase('-00ff', 'hex', 'dec'), '-255');
  assert.equal(convertBase('0', 'bin', 'oct'), '0');
});

test('base conversion rejects the entire input if any digit is outside its base', () => {
  for (const text of ['102', '', '-', '0.1', '1e6']) {
    assert.equal(convertBase(text, 'bin', 'dec'), null, text);
  }
});

test('essential tools lead the catalog and every utility has its own icon', () => {
  assert.deepEqual(tools.slice(0, 6).map(tool => tool.id),
    ['tip', 'fx', 'tipping', 'unit', 'percentage', 'timezone']);
  assert.equal(tools.at(-1).id, 'age');
  const iconSource = readFileSync(new URL('tool-icons.ts', catalog), 'utf8');
  const names = [...iconSource.matchAll(/^  (\w+) as (\w+),$/gm)];
  assert.deepEqual(names.map(match => match[2]).sort(), tools.map(tool => tool.id).sort());
  assert.equal(new Set(names.map(match => match[1])).size, tools.length);
});
