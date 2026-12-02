// Free podcast tools. Progressive enhancement: the page reads fully without JS.
// Lookups go straight from the browser to Apple's public Search API (CORS enabled);
// Podpin stores nothing. API text is rendered with textContent only.
(() => {
  'use strict';

  /** Classifies the input: an Apple Podcasts show ID, a Spotify link, another URL, or a search term. */
  function parseInput(raw) {
    const value = String(raw ?? '').trim();
    if (!value) return { type: 'empty' };
    if (/^(?:id)?\d{5,12}$/i.test(value)) return { type: 'id', id: value.replace(/^id/i, '') };
    let url = null;
    if (/^[a-z][a-z0-9+.-]*:\/\//i.test(value) || /^(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)+\//i.test(value)) {
      try { url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? value : `https://${value}`); } catch { url = null; }
    }
    if (url) {
      const host = url.hostname.toLowerCase();
      if (/(^|\.)(podcasts|itunes)\.apple\.com$/.test(host)) {
        const match = url.pathname.match(/\/id(\d{5,12})(?:\/|$)/) || (url.searchParams.get('id') || '').match(/^(\d{5,12})$/);
        return match ? { type: 'id', id: match[1] } : { type: 'url' };
      }
      if (/(^|\.)spotify\.(com|link)$/.test(host)) return { type: 'spotify' };
      return { type: 'url' };
    }
    return { type: 'search', term: value.slice(0, 200) };
  }

  const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');
  const safeHTTPS = value => { try { const url = new URL(value); return url.protocol === 'https:' ? url.href : null; } catch { return null; } };

  globalThis.PodpinTools = { parseInput, fill, safeHTTPS };

  const root = typeof document !== 'undefined' && document.querySelector('[data-tool="feed-finder"]');
  if (!root) return;
  const strings = JSON.parse(document.getElementById('tool-strings').textContent);
  const { country, locale, appStoreUrl } = root.dataset;
  const form = root.querySelector('form');
  const input = form.querySelector('input');
  const status = root.querySelector('.tool-status');
  const list = root.querySelector('.tool-results');
  const output = root.querySelector('.tool-output');
  const track = (name, properties = {}) => window.dispatchEvent(new CustomEvent('podpin:tool', { detail: { name, properties: { tool: 'feed_finder', ...properties } } }));
  const el = (tag, className, text) => { const node = document.createElement(tag); if (className) node.className = className; if (text != null) node.textContent = text; return node; };
  const number = new Intl.NumberFormat(locale);
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium' });
  let request = 0;

  async function itunes(path, params) {
    const url = new URL(`https://itunes.apple.com/${path}`);
    for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
    const response = await fetch(url, { signal: AbortSignal.timeout(8000), credentials: 'omit', referrerPolicy: 'no-referrer' });
    if (!response.ok) throw new Error(`status ${response.status}`);
    const data = await response.json();
    return (data.results || []).filter(item => item.kind === 'podcast' || item.wrapperType === 'track' || item.collectionId);
  }
  // Local storefront first; fall back to the US directory, which lists most shows.
  async function withFallback(path, params) {
    const local = await itunes(path, { ...params, country });
    return local.length || country === 'US' ? local : itunes(path, { ...params, country: 'US' });
  }

  function say(message) { status.textContent = message; }
  function reset() { list.replaceChildren(); output.replaceChildren(); output.hidden = true; }

  function showResults(shows, term) {
    if (!shows.length) { say(fill(strings.noResults, { q: term })); return; }
    say(fill(strings.results, { n: number.format(shows.length) }));
    for (const show of shows) {
      const item = el('li');
      const button = el('button', 'tool-result');
      button.type = 'button';
      const art = safeHTTPS(show.artworkUrl100);
      if (art) { const img = el('img'); img.src = art; img.alt = ''; img.width = 56; img.height = 56; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer'; button.append(img); }
      const text = el('span', 'tool-result-text');
      text.append(el('strong', null, show.collectionName || show.trackName || ''), el('span', null, [show.artistName, show.trackCount ? `${strings.episodes}: ${number.format(show.trackCount)}` : ''].filter(Boolean).join(' · ')));
      button.append(text);
      button.addEventListener('click', () => { list.replaceChildren(); showShow(show); (output.querySelector('#tool-feed-url') || output.querySelector('h2'))?.focus(); });
      item.append(button);
      list.append(item);
    }
    list.querySelector('button')?.focus();
  }

  function showShow(show) {
    output.replaceChildren();
    output.hidden = false;
    const name = show.collectionName || show.trackName || '';
    const feed = safeHTTPS(show.feedUrl) || (/^http:\/\//i.test(show.feedUrl || '') ? show.feedUrl : null);
    const head = el('div', 'tool-show');
    const art = safeHTTPS(show.artworkUrl600 || show.artworkUrl100);
    if (art) { const img = el('img'); img.src = art; img.alt = ''; img.width = 120; img.height = 120; img.referrerPolicy = 'no-referrer'; head.append(img); }
    const meta = el('div');
    const title = el('h2', null, name);
    title.tabIndex = -1;
    meta.append(title);
    if (show.artistName) meta.append(el('p', 'tool-author', fill(strings.by, { author: show.artistName })));
    const facts = el('dl', 'tool-facts');
    const fact = (label, value) => { if (value) facts.append(el('dt', null, label), el('dd', null, value)); };
    fact(strings.episodes, show.trackCount ? number.format(show.trackCount) : '');
    const released = show.releaseDate ? new Date(show.releaseDate) : null;
    fact(strings.latest, released && !Number.isNaN(released.valueOf()) ? date.format(released) : '');
    fact(strings.genre, show.primaryGenreName || '');
    meta.append(facts);
    head.append(meta);
    output.append(head);
    if (feed) {
      const field = el('div', 'tool-feed');
      const id = 'tool-feed-url';
      const label = el('label', null, strings.feedLabel);
      label.htmlFor = id;
      const box = el('input');
      Object.assign(box, { id, type: 'url', readOnly: true, value: feed, spellcheck: false });
      box.addEventListener('focus', () => box.select());
      const copy = el('button', 'button button-primary', strings.copy);
      copy.type = 'button';
      copy.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(feed); } catch { box.focus(); box.select(); document.execCommand?.('copy'); }
        copy.textContent = strings.copied;
        say(strings.copied);
        track('tool_feed_copied');
        setTimeout(() => { copy.textContent = strings.copy; }, 2000);
      });
      const row = el('div', 'tool-feed-row');
      row.append(box, copy);
      field.append(label, row);
      output.append(field);
      say(`${strings.feedLabel}: ${feed}`);
      track('tool_feed_found', { has_feed: true });
    } else {
      output.append(el('p', 'tool-note', strings.noFeed));
      say(strings.noFeed);
      track('tool_feed_found', { has_feed: false });
    }
    const links = el('div', 'tool-links');
    const apple = safeHTTPS(show.collectionViewUrl);
    if (apple) { const a = el('a', 'text-link', `${strings.appleLink} ↗`); a.href = apple; a.rel = 'noopener noreferrer'; links.append(a); }
    const cta = el('a', 'button button-primary tool-cta', fill(strings.cta, { show: name }));
    cta.href = appStoreUrl;
    cta.dataset.event = 'app_store_clicked';
    cta.dataset.placement = 'tool_result';
    links.append(cta);
    output.append(links);
  }

  async function run() {
    const parsed = parseInput(input.value);
    const current = ++request;
    reset();
    if (parsed.type === 'empty') { input.focus(); return; }
    if (parsed.type === 'spotify') { say(strings.spotify); track('tool_search', { input: 'spotify' }); return; }
    if (parsed.type === 'url') { say(strings.otherUrl); track('tool_search', { input: 'other_url' }); return; }
    say(strings.searching);
    form.setAttribute('aria-busy', 'true');
    track('tool_search', { input: parsed.type });
    try {
      if (parsed.type === 'id') {
        const [show] = await withFallback('lookup', { id: parsed.id, entity: 'podcast' });
        if (current !== request) return;
        if (show) showShow(show); else say(fill(strings.noResults, { q: parsed.id }));
      } else {
        const shows = await withFallback('search', { term: parsed.term, media: 'podcast', entity: 'podcast', limit: '8' });
        if (current !== request) return;
        showResults(shows, parsed.term);
      }
    } catch {
      if (current === request) say(strings.error);
    } finally {
      if (current === request) form.removeAttribute('aria-busy');
    }
  }

  form.addEventListener('submit', event => { event.preventDefault(); run(); });
  // Deep link: /tools/podcast-rss-feed-finder/?q=… pre-fills and runs the lookup.
  const preset = new URLSearchParams(location.search).get('q');
  if (preset) { input.value = preset.slice(0, 300); run(); }
})();
