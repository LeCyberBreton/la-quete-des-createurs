// Tests of the guide, run on the built page: the script loads, every link,
// picture and quiz answer exists, and nothing is loaded from the network.
// The freshness of the built page is checked by test_build.py.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createContext, runInContext } from 'node:vm';
import { crc32, inflateSync } from 'node:zlib';

const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
const page = read('guide/la-quete-des-createurs.html');

// Splits the page around a mark that must appear exactly once.
function split(text, mark) {
  const parts = text.split(mark);
  assert.equal(parts.length, 2, `expected exactly one ${mark} in the page`);
  return parts;
}
const [beforeNoticeEnd, body] = split(page, '-->');
const [, notice] = split(beforeNoticeEnd, '<!--');
const [script] = split(split(body, '<script>')[1], '</script>');
const NAMES = ['WORLDS', 'GLOSS', 'CHEATS', 'SPRITES', 'DEMOS', 'PAGES', 'TAGS', 'BADGES', 'LEVELS',
  'S', 'allSessions', 'esc', 'tok', 'hash', 'level', 'code', 'spriteSVG', 'DEF_STATE', 'paysage',
  'NIVEAUX', 'TRAFIC', 'lireTrafic', 'reactionTrafic', 'SECRETS', 'nbSecrets', 'dessinValide',
  'fichiersDepart', 'zip', 'DEPART', 'SCHEMAS', 'CK_HEROS_1'];

// A browser reduced to what the script needs to load and to render its pages.
// Each call returns a new guide, so that no test depends on another.
function loadGuide(saved = {}, session = {}) {
  const storage = (values = {}) => ({
    getItem: (key) => values[key] ?? null,
    setItem: (key, value) => { values[key] = value; },
  });
  const element = () => ({ style: { setProperty() {} }, dataset: {} });
  const context = createContext({
    localStorage: storage({ 'quete-createurs-v1': JSON.stringify(saved) }),
    sessionStorage: storage(session),
    document: { addEventListener() {}, getElementById: element, querySelectorAll: () => [], documentElement: element() },
    window: { addEventListener() {} },
    setTimeout() {},
    clearTimeout() {},
    atob,
    btoa,
    TextEncoder,
  });
  return runInContext(`${script}\n;({${NAMES.join(', ')}})`, context);
}

const guide = loadGuide();
const sessions = guide.allSessions();
const sessionIds = new Set(sessions.map((s) => s.id));
const glossIds = new Set(guide.GLOSS.map((g) => g.id));
// Copied first: an array made by the guide script is never strictly equal to one made here.
const duplicates = (list) => [...list].filter((x, i) => list.indexOf(x) !== i);

// Every page, rendered with all the worlds open and every chest and hint shown.
function renderAll() {
  const all = Object.fromEntries(sessions.map((s) => [s.id, 1]));
  const g = loadGuide({ pseudo: 'Martin', jeu: 'Test', settings: { unlockAll: true }, chests: all, hints: all, done: all });
  const pages = new Map();
  const add = (name, arg) => pages.set(arg ? `${name}/${arg}` : name, g.tok(g.PAGES[name](arg)));
  for (const name of ['accueil', 'prologue', 'index', 'bestiaire', 'pense-betes', 'profil']) add(name);
  for (const w of g.WORLDS) {
    add('monde', String(w.id));
    if (w.quiz) add('quiz', String(w.id));
    for (const s of w.seances) add('seance', s.id);
  }
  // Parts shown only after a click.
  for (const s of sessions) if (s.defi) pages.set(`solution/${s.id}`, g.tok(s.defi.solution));
  return pages;
}
const pages = renderAll();

test('the number of worlds and sessions matches the README', () => {
  const [, worlds, count] = read('README.md').match(/(\d+) mondes et un chapitre bonus, soit (\d+) séances/);
  assert.equal(guide.WORLDS.filter((w) => !w.bonus).length, Number(worlds));
  assert.equal(sessions.length, Number(count));
});

test('identifiers are unique', () => {
  assert.deepEqual(duplicates(sessions.map((s) => s.id)), []);
  assert.deepEqual(duplicates(guide.GLOSS.map((g) => g.id)), []);
  assert.deepEqual(duplicates(guide.BADGES.map((b) => b[0])), []);
});

test('sessions are numbered in order', () => {
  for (const w of guide.WORLDS) {
    assert.deepEqual([...w.seances].map((s) => s.num), [...w.seances].map((_, i) => i + 1), w.nom);
  }
});

test('every page renders without a missing value', () => {
  for (const [name, html] of pages) {
    assert.doesNotMatch(html, /\bundefined\b|\bNaN\b|\[object Object\]/, name);
    assert.doesNotMatch(html, /\{(PSEUDO|FEE|JEU)\}/, name);
  }
});

test('every internal link leads somewhere', () => {
  for (const [name, html] of pages) {
    for (const [, kind, id] of html.matchAll(/href="#([a-z-]+)(?:\/([^"/]+))?/g)) {
      const where = `${name}: #${kind}/${id ?? ''}`;
      assert.ok(Object.hasOwn(guide.PAGES, kind), where);
      if (kind === 'seance') assert.ok(sessionIds.has(id), where);
      if (kind === 'monde' || kind === 'quiz') assert.ok(guide.WORLDS.some((w) => String(w.id) === id), where);
      if (kind === 'bestiaire' && id && !id.startsWith('cat-')) assert.ok(glossIds.has(id), where);
    }
  }
});

test('every picture, theme and demo exists', () => {
  const pictures = [
    ...guide.WORLDS.flatMap((w) => [w.ico, w.bossIco]),
    ...sessions.map((s) => s.ico),
    ...guide.GLOSS.map((g) => g.ico),
  ].filter(Boolean);
  for (const ico of pictures) assert.ok(Object.hasOwn(guide.SPRITES, ico), `unknown sprite: ${ico}`);
  for (const s of sessions) {
    for (const tag of s.tags ?? []) assert.ok(Object.hasOwn(guide.TAGS, tag), `${s.id}: unknown tag ${tag}`);
  }
  for (const [name, html] of pages) {
    for (const [, demo] of html.matchAll(/data-demo="([^"]*)"/g)) {
      assert.ok(Object.hasOwn(guide.DEMOS, demo), `${name}: unknown demo ${demo}`);
    }
  }
});

test('every diagram is shown, with one sentence for each number', () => {
  const numbers = (html) => [...html.matchAll(/class="num">(\d+)</g)].map((m) => Number(m[1])).sort();
  const shown = new Set();
  for (const [page, html] of pages) {
    for (const part of html.split('data-schema="').slice(1)) {
      const name = part.slice(0, part.indexOf('"'));
      const [drawing, rest] = part.split('<div class="legend">');
      shown.add(name);
      const marks = numbers(guide.SCHEMAS[name]());
      if (marks.length === 0) continue;
      const sentences = rest.split('</div></div>')[0];
      assert.deepEqual(numbers(drawing), marks, `${page}, ${name}: the drawing is cut`);
      assert.deepEqual(numbers(sentences), marks, `${page}, ${name}: numbers and sentences differ`);
    }
  }
  assert.deepEqual(Object.keys(guide.SCHEMAS).filter((name) => !shown.has(name)), []);
});

test('the menu only uses known sprites', () => {
  const icons = [...body.matchAll(/data-ico="([^"]*)"/g)].map((m) => m[1]);
  assert.equal(icons.length, 5);
  for (const ico of icons) assert.ok(Object.hasOwn(guide.SPRITES, ico), `unknown sprite: ${ico}`);
});

test('every world has a complete landscape of 256 colors at most', () => {
  for (const { id } of guide.WORLDS) {
    const picture = guide.paysage(id);
    const colors = new Set();
    for (let y = 0; y < picture.h; y++) for (let x = 0; x < picture.w; x++) colors.add(picture.lire(x, y));
    assert.ok(colors.size <= 256, `world ${id}: ${colors.size} colors`);
    assert.ok(!colors.has('#000000'), `world ${id}: a pixel is not drawn`);
    const file = Buffer.from(picture.url().split(',')[1], 'base64');
    assert.equal(file.toString('latin1', 0, 2), 'BM');
    assert.equal(file.readUInt32LE(2), file.length);
  }
});

test('the map only loses the colors of the locked worlds', () => {
  const map = (state) => loadGuide(state).PAGES.accueil().match(/<image href="([^"]+)"/)[1];
  const all = { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1 };
  const [start, one, end] = [map({}), map({ quiz: { 1: 1 } }), map({ quiz: all })];
  assert.equal(new Set([start, one, end]).size, 3);
  assert.equal(map({ settings: { unlockAll: true } }), end);
});

test('every row of a sprite has the same width', () => {
  for (const [name, rows] of Object.entries(guide.SPRITES)) {
    assert.deepEqual([...new Set([...rows].map((row) => row.length))], [rows[0].length], name);
  }
});

test('every quiz question has one valid answer and an explanation', () => {
  for (const w of guide.WORLDS.filter((x) => x.quiz)) {
    for (const q of w.quiz) {
      assert.ok(Number.isInteger(q.ok) && q.ok >= 0 && q.ok < q.c.length, `${w.nom}: ${q.q}`);
      assert.deepEqual(duplicates(q.c), [], `${w.nom}: ${q.q}`);
      assert.ok(q.e, `${w.nom}: ${q.q}`);
    }
  }
});

test('the home page announces the end only once every boss is beaten', () => {
  const home = (saved) => {
    const g = loadGuide({ plan: 2, pseudo: 'Martin', ...saved });
    return g.tok(g.PAGES.accueil());
  };
  const finished = (list) => Object.fromEntries(list.map((s) => [s.id, 1]));
  const bosses = guide.WORLDS.filter((w) => w.quiz);
  const beaten = (list) => Object.fromEntries(list.map((w) => [w.id, 1]));

  for (const [i, w] of bosses.entries()) {
    const done = finished(sessions.filter((s) => !s.w.bonus && s.w.id <= w.id));
    const html = home({ done, quiz: beaten(bosses.slice(0, i)) });
    assert.doesNotMatch(html, /Tu as tout terminé/, w.nom);
    assert.ok(html.includes(`href="#quiz/${w.id}"`), w.nom);
    assert.ok(html.includes(w.boss), w.nom);
  }
  assert.match(home({ done: finished(sessions), quiz: beaten(bosses) }), /Tu as tout terminé/);
  assert.doesNotMatch(home({}), /href="#quiz\//);
});

test('session 0: every level has a start, rubies and known variables', () => {
  for (const n of guide.NIVEAUX) {
    assert.deepEqual([...new Set([...n.plan].map((row) => row.length))], [20], n.titre);
    assert.equal(n.plan.length, 11, n.titre);
    const cells = [...n.plan].join('');
    assert.match(cells, /^[#.HRS]+$/, n.titre);
    assert.equal(cells.split('H').length, 2, n.titre);
    if (!n.libre) assert.ok(cells.includes('R'), n.titre);
    for (const name of n.vars) assert.ok(Object.hasOwn(guide.TRAFIC, name), `${n.titre}: ${name}`);
    if (n.ici) assert.ok(n.vars.includes(n.ici), n.titre);
  }
});

test('session 0: secrets are unique and counted from the saved progress', () => {
  assert.deepEqual(duplicates([...guide.SECRETS].map((s) => s[0])), []);
  assert.equal(guide.nbSecrets({ prologue: 1, '1-1:0': 1 }), 0);
  const saved = loadGuide({ steps: { prologue: 1, 'secret-geant': 5 } });
  assert.equal(saved.nbSecrets(saved.S.steps), 1);
  assert.match(saved.PAGES.accueil(), new RegExp(`1/${guide.SECRETS.length}`));
});

test('session 0: only a drawing of 256 known colors is read back', () => {
  const drawing = '.k'.repeat(128);
  assert.equal(loadGuide({ dessin: drawing }).S.dessin, drawing);
  for (const bad of ['', 'k', '?'.repeat(256), '<'.repeat(256), 5, null]) assert.equal(loadGuide({ dessin: bad }).S.dessin, '', String(bad));
  assert.notEqual(loadGuide({ dessin: drawing }).PAGES.accueil(), loadGuide().PAGES.accueil());
});

test('session 0: typed values are read, limited or refused', () => {
  const read = (name, text) => ({ ...guide.lireTrafic(name, text) });
  assert.deepEqual(read('vitesse', ' 80 '), { ok: true, v: 80, trop: false });
  assert.equal(read('taille_du_slime', '0,5').v, 0.5);
  assert.equal(read('vitesse', '-80').v, -80);
  assert.deepEqual(read('nombre_de_slimes', '999999'), { ok: true, v: 150, trop: true });
  for (const text of ['', '-', 'vite', '1e9', '<b>']) assert.equal(read('vitesse', text).ok, false, text);
  assert.deepEqual(read('traverser_les_murs', 'true'), { ok: true, v: true });
  assert.equal(read('traverser_les_murs', 'oui').ok, false);
  assert.equal(read('cri_du_slime', 'a'.repeat(99)).v.length, 24);
  for (const name of Object.keys(guide.TRAFIC)) assert.ok(guide.reactionTrafic(name, guide.TRAFIC[name].v), name);
});

test('levels follow the experience points', () => {
  assert.equal(guide.level(0).i, 0);
  assert.equal(guide.level(149).i, 0);
  assert.equal(guide.level(150).i, 1);
  assert.equal(guide.level(1e9).i, guide.LEVELS.length - 1);
  assert.equal(guide.level(1e9).pct, 100);
});

test('text typed by the reader is escaped', () => {
  const g = loadGuide({ pseudo: '<img src=x onerror=alert(1)>', fee: '<b>', jeu: '<i>' });
  assert.equal(g.tok('{PSEUDO}'), '&lt;img src=x onerror=alert(1)&gt;');
  assert.equal(g.tok('{FEE} {JEU}'), '&lt;b&gt; &lt;i&gt;');
  assert.doesNotMatch(g.tok(g.PAGES.profil()), /<img src=x/);
});

test('text typed by the reader cannot leave an attribute', () => {
  const g = loadGuide({ pseudo: '" autofocus onfocus="alert(1)', jeu: "$'" });
  assert.equal(g.tok('<i title="{PSEUDO}">'), '<i title="&quot; autofocus onfocus=&quot;alert(1)">');
  assert.equal(g.tok('{JEU}'), '$&#39;');
});

test('a save made elsewhere cannot add HTML to the pages', () => {
  const bad = '<img src=x onerror=alert(1)>';
  const g = loadGuide({
    xp: bad,
    idees: [{ c: bad, t: bad }, null],
    settings: { vol: `">${bad}`, pauseMin: `">${bad}`, theme: bad },
    stats: { days: { [bad]: bad }, tr: bad, start: bad },
  }, { 'parent-ok': '1' });
  for (const name of ['accueil', 'profil', 'parent']) assert.doesNotMatch(g.tok(g.PAGES[name]()), /<img src=x/, name);
});

test('a normal save is read back unchanged', () => {
  const save = { ...guide.DEF_STATE(), pseudo: 'Martin', fee: 'Lumi', jeu: "L'Aventure", xp: 1450, steps: { '1-1:0': 5 }, done: { '1-1': 6 },
    hints: { '1-1': 7 }, chests: { '1-1': 8 }, quiz: { 1: 9 }, badges: { boss1: 10 }, idees: [{ c: '👾 Monstre', t: 'Dragon', d: 11 }], notes: 'Note',
    settings: { sound: false, vol: 0.3, theme: 'nuit', pause: false, unlockAll: true, pauseMin: 30 }, stats: { tr: 1, gl: 2, days: { '2026-01-02': 3 }, start: 12 } };
  assert.equal(JSON.stringify(loadGuide(save).S), JSON.stringify(save));
});

test('a damaged save does not prevent the guide from loading', () => {
  assert.deepEqual({ ...loadGuide({ settings: null, stats: null }).S.settings }, { ...guide.DEF_STATE().settings });
});

test('code samples are indented with tabs, as GDScript requires', () => {
  assert.match(guide.code('func a():\n    if b:\n        pass'), /\n\t<span[^\n]*\n\t\t<span/);
});

test('nothing is loaded from or sent to the network (GUI-001, GUI-010)', () => {
  const forbidden = [
    /\b(?:src|srcset|action|poster)\s*=\s*["']?(?:https?:)?\/\//i,
    /<link\b[^>]*href\s*=\s*["']?(?:https?:)?\/\//i,
    /url\(\s*["']?(?:https?:)?\/\//i,
    /@import\b/,
    /\b(?:fetch|importScripts)\s*\(/,
    /\b(?:XMLHttpRequest|WebSocket|EventSource|sendBeacon|RTCPeerConnection)\b/,
  ];
  for (const re of forbidden) assert.doesNotMatch(body, re);
});

test('the page carries its licenses and the address of its sources (GUI-043, GUI-044)', () => {
  for (const text of ['Copyright (C)', 'AGPL-3.0-only', 'CC BY-SA 4.0', 'CC0 1.0', 'SIL OPEN FONT LICENSE Version 1.1',
    'Godot Engine contributors', 'Orama Interactive', 'Permission is hereby granted, free of charge',
    'https://github.com/LeCyberBreton/la-quete-des-createurs']) {
    assert.ok(notice.includes(text), text);
  }
});

// The starter game, with names that try to leave their quotes and a hero drawn in session 0.
const NOMS = { jeu: 'Le "jeu" \\ $&', pseudo: 'Martin"\n', fee: 'Lumi' };
const starter = guide.fichiersDepart({ ...NOMS, dessin: 'r'.repeat(256) });

test('starter game: every file named in a scene or a script is in the archive', () => {
  for (const [file, content] of Object.entries(starter)) {
    if (typeof content !== 'string') continue;
    for (const [, path] of content.matchAll(/res:\/\/([\w/.]+\.\w+)/g)) assert.ok(starter[path], `${file}: ${path}`);
    assert.doesNotMatch(content, /NOM_D[UE]/, file);
  }
});

test('starter game: a name cannot close its quotes', () => {
  assert.match(starter['project.godot'], /^config\/name="Le jeu {2}\$&"$/m);
  for (const line of starter['scripts/histoire.gd'].match(/^\t\t.*$/gm)) assert.match(line, /^\t\t"[^"\\]+",$/);
});

test('starter game: every room has a story, a way out and rubies', () => {
  const rooms = Object.keys(starter).filter((f) => /salle_\d\.tscn$/.test(f));
  assert.equal(rooms.length, 3);
  for (const room of rooms) {
    const key = starter[room].match(/^cle = "(\w+)"$/m)[1];
    for (const moment of ['debut', 'fin']) assert.ok(starter['scripts/histoire.gd'].includes(`"${key}_${moment}": [`), key);
    assert.match(starter[room], /vers = "res:\/\/scenes\/carte\.tscn"/, room);
    assert.match(starter[room], /name="Rubis"/, room);
    assert.ok(starter['scenes/carte.tscn'].includes(`vers = "res://${room}"`), room);
  }
});

test('starter game: the pictures are valid and carry the drawing of session 0', () => {
  const sizes = { heros_marche: [32, 48], slime: [32, 16], rubis: [64, 16], passage: [48, 16], tuiles_plaine: [64, 32] };
  for (const [name, [width, height]] of Object.entries(sizes)) {
    const image = Buffer.from(starter[`art/${name}.png`]);
    assert.equal(image.subarray(1, 4).toString(), 'PNG', name);
    const chunks = {};
    for (let i = 8; i < image.length;) {
      const length = image.readUInt32BE(i);
      const body = image.subarray(i + 4, i + 8 + length);
      assert.equal(image.readUInt32BE(i + 8 + length), crc32(body), name);
      chunks[body.subarray(0, 4).toString()] = body.subarray(4);
      i += length + 12;
    }
    assert.deepEqual([chunks.IHDR.readUInt32BE(0), chunks.IHDR.readUInt32BE(4)], [width, height], name);
    const pixels = inflateSync(chunks.IDAT);
    assert.equal(pixels.length, height * (1 + width * 4), name);
    if (name === 'heros_marche') assert.deepEqual([...pixels.subarray(1, 5)], [255, 77, 94, 255]);
  }
});

test('starter game: the archive lists every file with the right checksum', () => {
  const archive = Buffer.from(guide.zip(starter));
  // Godot only imports an archive that lists its folders before their files.
  const files = ['art/', 'scenes/', 'scripts/', ...Object.keys(starter)];
  assert.ok(Object.keys(starter).every((f) => !f.includes('/') || files.includes(`${f.split('/')[0]}/`)));
  const end = archive.length - 22;
  assert.equal(archive.readUInt32LE(end), 0x06054b50);
  assert.equal(archive.readUInt16LE(end + 10), files.length);
  let i = archive.readUInt32LE(end + 16);
  for (const file of files) {
    const [checksum, size, nameLength, offset] = [archive.readUInt32LE(i + 16), archive.readUInt32LE(i + 24), archive.readUInt16LE(i + 28), archive.readUInt32LE(i + 42)];
    assert.equal(archive.subarray(i + 46, i + 46 + nameLength).toString(), file);
    const start = offset + 30 + nameLength;
    assert.equal(crc32(archive.subarray(start, start + size)), checksum, file);
    i += 46 + nameLength;
  }
});

test('starter game: the hero script is the one of the first checkpoint', () => {
  const bare = (script) => script.replace(/^ *#.*$|\s*#.*$/gm, '').replace(/\t/g, '    ').replace(/\n\s*\n+/g, '\n').trim();
  assert.equal(bare(guide.DEPART['scripts/heros.gd']), bare(guide.CK_HEROS_1));
});

test('a save from any former version keeps every finished session', () => {
  const old = { xp: 90, steps: { '1-1:0': 5, '1-2:0': 5, '2-1:0': 5, '3-1:0': 5, prologue: 6 }, done: { '1-1': 5, '2-1': 7 }, chests: { '1-1': 5 }, hints: { '1-2': 5 } };
  const { S } = loadGuide(old);
  assert.deepEqual([S.xp, { ...S.done }, { ...S.chests }, { ...S.hints }], [90, old.done, old.chests, old.hints]);
  // The ticks of an unfinished session that was redrawn no longer match its steps.
  assert.deepEqual({ ...S.steps }, { '1-1:0': 5, '2-1:0': 5, prologue: 6 });
  assert.deepEqual({ ...loadGuide({ ...old, plan: 2 }).S.steps }, { '1-1:0': 5, '1-2:0': 5, '2-1:0': 5, prologue: 6 });
  assert.deepEqual({ ...loadGuide({ ...old, plan: 3 }).S.steps }, old.steps);
});

test('sessions of the first world erased by a former version come back', () => {
  const done = (saved) => Object.keys(loadGuide(saved).S.done).sort();
  const days = { '2026-01-10': 2, '2026-01-11': 1 };
  assert.deepEqual(done({ plan: 3, stats: { days } }), ['1-1', '1-2', '1-3']);
  // One session finished since then, and a challenge for two, which no day counts.
  assert.deepEqual(done({ plan: 3, done: { '1-1': 5, duo1: 5 }, stats: { days: { ...days, '2026-01-12': 1 } } }), ['1-1', '1-2', '1-3', 'duo1']);
  // Nothing is made up when nothing is missing, or once the save is up to date.
  assert.deepEqual(done({ plan: 3, done: { '1-4': 5 }, stats: { days: { '2026-01-10': 1 } } }), ['1-4']);
  assert.deepEqual(done({ plan: 4, stats: { days } }), []);
});

test('escaped text is safe in an attribute too', () => {
  assert.equal(guide.esc(`<b a="1" b='2'>&`), '&lt;b a=&quot;1&quot; b=&#39;2&#39;&gt;&amp;');
});

test('names shared between files in biome.jsonc are still declared', () => {
  const list = read('biome.jsonc').match(/"globals": \[([\s\S]*?)\]/)[1];
  const names = [...list.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(names.length > 0);
  const sources = readdirSync(new URL('../../guide/src/', import.meta.url))
    .filter((file) => file.endsWith('.js'))
    .map((file) => read(`guide/src/${file}`)).join('\n');
  const declared = new Set([...sources.matchAll(/^(?:const|let|function)\s+([\w$]+)/gm)].map((m) => m[1]));
  for (const name of ['WORLDS', 'DEPART', 'DEPART_POLICE', 'CAPTURES', 'ICONES']) declared.add(name); // written by guide/build.py
  assert.deepEqual(names.filter((name) => !declared.has(name)), []);
});
