import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';

const context = {};
vm.runInNewContext(await fs.readFile('tools.js', 'utf8'), Object.assign(context, { globalThis: context, URL }));
const { parseInput, fill, safeHTTPS } = context.PodpinTools;

test('feed finder classifies Apple links, IDs, Spotify, other URLs and search terms', () => {
  const id = value => JSON.parse(JSON.stringify(parseInput(value)));
  assert.deepEqual(id('https://podcasts.apple.com/us/podcast/hard-fork/id1528594034'), { type: 'id', id: '1528594034' });
  assert.deepEqual(id('https://podcasts.apple.com/us/podcast/hard-fork/id1528594034?i=1000650000000'), { type: 'id', id: '1528594034' });
  assert.deepEqual(id('podcasts.apple.com/es/podcast/x/id123456789'), { type: 'id', id: '123456789' });
  assert.deepEqual(id('https://itunes.apple.com/lookup?id=1528594034'), { type: 'id', id: '1528594034' });
  assert.deepEqual(id('id1528594034'), { type: 'id', id: '1528594034' });
  assert.deepEqual(id(' 1528594034 '), { type: 'id', id: '1528594034' });
  assert.equal(parseInput('https://open.spotify.com/show/abc').type, 'spotify');
  assert.equal(parseInput('https://spotify.link/xyz').type, 'spotify');
  assert.equal(parseInput('https://feeds.example.com/show.xml').type, 'url');
  assert.equal(parseInput('https://podcasts.apple.com/us/browse').type, 'url');
  assert.deepEqual(id('Hard Fork'), { type: 'search', term: 'Hard Fork' });
  assert.deepEqual(id('99% Invisible'), { type: 'search', term: '99% Invisible' });
  assert.equal(parseInput('   ').type, 'empty');
  assert.equal(parseInput('x'.repeat(500)).term.length, 200);
});

test('feed finder helpers only allow HTTPS and fill templates', () => {
  assert.equal(safeHTTPS('javascript:alert(1)'), null);
  assert.equal(safeHTTPS('http://a.com/x'), null);
  assert.equal(safeHTTPS('https://a.com/x'), 'https://a.com/x');
  assert.equal(fill('{n} shows for “{q}”', { n: '3', q: 'ai' }), '3 shows for “ai”');
});
