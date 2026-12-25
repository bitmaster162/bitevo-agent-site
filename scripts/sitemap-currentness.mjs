import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadProductionOverlayIfActive, productionUiVariantActive } from './production-currentness-overlay-r1.mjs';

const repoRoot = fileURLToPath(new URL('../', import.meta.url));
const distRoot = join(repoRoot, 'dist');
const registryPath = join(repoRoot, 'src/data/public-route-registry.json');
const manifestPath = join(repoRoot, 'src/data/sitemap-currentness.json');
const schema = 'bitevo.sitemap-currentness/v1';
const normalization = 'provider-envelope-v4';

function normalizeRenderedHtml(html) {
  return html
    .replaceAll('<script defer src="/ga4-consent.js"></script>', '')
    .replace(/<meta\b(?=[^>]*\bdata-cloudflare-csp="hash-bound")[^>]*>/gi, '')
    .replace(/<script\b(?=[^>]*\bsrc="\/_vercel\/insights\/script\.js")[^>]*><\/script>/gi, '')
    .replace(/data-scope-handoff-r1-activation="(?:disabled|isolated_staging_preview_r1|production_scope_review_r1)"/gi, 'data-scope-handoff-r1-activation="__SCOPE_HANDOFF_ACTIVATION__"')
    .replace(/data-build-sha="[0-9a-f]{40}"/gi, 'data-build-sha="__BUILD_SHA__"')
    .replace(/<meta name="bitevo-build-sha" content="[0-9a-f]{40}">/gi, '<meta name="bitevo-build-sha" content="__BUILD_SHA__">')
    .replace(/data-public-build-receipt="[0-9a-f]{40}"/gi, 'data-public-build-receipt="__BUILD_SHA__"')
    .replace(/>Build [0-9a-f]{9}</gi, '>Build __BUILD_SHORT__<')
    .replace(/\r\n/g, '\n');
}

function fingerprint(html) {
  return `sha256:${createHash('sha256').update(normalizeRenderedHtml(html)).digest('hex')}`;
}

function verifyVercelAnalyticsNormalization() {
  const base = fingerprint('<head></head>');
  const firstParty = fingerprint('<head><script defer src="/_vercel/insights/script.js"></script></head>');
  if (firstParty !== base) throw new Error('Vercel analytics provider envelope must normalize');
  const optIn = fingerprint('<head><script defer src="/ga4-consent.js"></script></head>');
  if (optIn !== base) throw new Error('reviewed first-party GA4 consent bootstrap must normalize');
  const changed = fingerprint('<head><script defer src="/ga4-consent.js?changed"></script></head>');
  if (changed === base) throw new Error('unreviewed GA4 envelope must remain significant');
  const external = fingerprint('<head><script defer src="https://cdn.vercel-insights.com/v1/script.js"></script></head>');
  if (external === base) throw new Error('external analytics script must not normalize');
}

function verifyActivationMarkerNormalization() {
  const variants = [
    'disabled',
    'isolated_staging_preview_r1',
    'production_scope_review_r1'
  ].map(value => fingerprint(`<main data-scope-handoff-r1-activation="${value}"></main>`));
  if (new Set(variants).size !== 1) throw new Error('scope handoff activation marker normalization drift');
  const unknown = fingerprint('<main data-scope-handoff-r1-activation="unexpected"></main>');
  if (unknown === variants[0]) throw new Error('unknown scope handoff activation marker must not normalize');
}

function routeFile(route) {
  if (route === '/') return join(distRoot, 'index.html');
  return join(distRoot, route.replace(/^\//, ''), 'index.html');
}

function validDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(value || ''));
}

async function readJson(path, fallback = null) {
  try {
    return JSON.parse((await readFile(path, 'utf8')).replace(/^\uFEFF/, ''));
  } catch (error) {
    if (fallback !== null && error?.code === 'ENOENT') return fallback;
    throw error;
  }
}

// The sealed provider-envelope-v4 manifests include the generator version.
// Require the reviewed build and map only that head tag to its historical
// spelling for hashing. Served HTML, content dates and manifest bytes stay intact.
const generatorTag = '<meta name="generator" content="Astro v7.4.14">';
const sealedTag = '<meta name="generator" content="Astro v7.2.10">';
function forSealedManifest(html) {
  const end = html.indexOf('</head>');
  const tag = html.indexOf(generatorTag);
  if (tag < 0 || tag >= end || html.lastIndexOf(generatorTag) !== tag) {
    throw new Error('missing, misplaced or duplicate reviewed Astro generator tag');
  }
  return html.replace(generatorTag, sealedTag);
}

// Vite renamed eight local bindings in the RU workspace chunk. Check the
// exact emitted asset before comparing its URL with the sealed page.
const workspaceFile = 'workspace.astro_astro_type_script_index_0_lang.DRTBsEqz.js';
const workspaceSha = '43310e4cea670f49084f3f343fb78e17183ba0d5a50a17ae667cc35c403cde35';
const workspaceTag = `<script type="module" src="/_astro/${workspaceFile}"></script>`;
function workspaceForManifest(html, asset) {
  const digest = createHash('sha256').update(asset).digest('hex');
  if (digest !== workspaceSha || html.split(workspaceTag).length !== 2) {
    throw new Error('unexpected RU workspace script reference or contents');
  }
  return html.replace(workspaceTag, workspaceTag.replace('DRTBsEqz', 'fjYoAYPD'));
}

async function checkedWorkspace(html) {
  const asset = await readFile(join(distRoot, '_astro', workspaceFile));
  return workspaceForManifest(html, asset);
}

function verifyGeneratorMetadata() {
  const current = `<head>${generatorTag}</head><main>approved</main>`;
  const sealed = current.replace(generatorTag, sealedTag);
  if (fingerprint(forSealedManifest(current)) !== fingerprint(sealed) ||
      fingerprint(forSealedManifest(current.replace('approved', 'changed'))) === fingerprint(sealed)) {
    throw new Error('generator mapping changed content checks');
  }
  for (const other of [sealed, current.replace(generatorTag, ''), current + generatorTag,
    `<head></head><main>${generatorTag}</main>`]) {
    let rejected = false;
    try { forSealedManifest(other); } catch { rejected = true; }
    if (!rejected) throw new Error('unreviewed generator metadata accepted');
  }
}

async function currentRows() {
  const registry = await readJson(registryPath);
  const routes = registry.routes.filter(route => route.indexable).map(route => route.path);
  const rows = [];
  for (const path of routes) {
    const html = await readFile(routeFile(path), 'utf8');
    const page = path === '/ru/workspace' ? await checkedWorkspace(html) : html;
    rows.push({ path, fingerprint: fingerprint(forSealedManifest(page)) });
  }
  return rows;
}

async function verify() {
  verifyVercelAnalyticsNormalization();
  verifyActivationMarkerNormalization();
  verifyGeneratorMetadata();
  const manifestRaw = await readFile(manifestPath, 'utf8');
  const manifest = JSON.parse(manifestRaw.replace(/^\uFEFF/, ''));
  const overlayByPath = await loadProductionOverlayIfActive(manifestRaw, process.env);
  if (manifest.schema !== schema) throw new Error(`sitemap currentness schema mismatch: ${manifest.schema || 'missing'}`);
  if (manifest.normalization !== normalization) throw new Error(`sitemap currentness normalization mismatch: ${manifest.normalization || 'missing'}`);
  if (!Array.isArray(manifest.routes)) throw new Error('sitemap currentness routes must be an array');

  const rows = await currentRows();
  const byPath = new Map(manifest.routes.map(row => [row.path, row]));
  const expectedPaths = new Set(rows.map(row => row.path));
  const manifestPaths = new Set(manifest.routes.map(row => row.path));
  const failures = [];

  if (byPath.size !== manifest.routes.length) failures.push('duplicate route paths in sitemap currentness manifest');
  for (const path of expectedPaths) if (!manifestPaths.has(path)) failures.push(`missing route in sitemap currentness manifest: ${path}`);
  for (const path of manifestPaths) if (!expectedPaths.has(path)) failures.push(`stale route in sitemap currentness manifest: ${path}`);

  for (const row of rows) {
    const saved = byPath.get(row.path);
    if (!saved) continue;
    if (!validDate(saved.lastmod)) failures.push(`invalid lastmod for ${row.path}: ${saved.lastmod || 'missing'}`);
    if (!/^sha256:[0-9a-f]{64}$/.test(String(saved.fingerprint || ''))) failures.push(`invalid fingerprint for ${row.path}`);
    else if ((overlayByPath.get(row.path) ?? saved.fingerprint) !== row.fingerprint) failures.push(`rendered fingerprint drift for ${row.path}: expected=${overlayByPath.get(row.path) ?? saved.fingerprint} observed=${row.fingerprint}`);
  }

  if (failures.length) {
    console.error(`SITEMAP_CURRENTNESS_VERIFY_FAIL count=${failures.length}`);
    for (const failure of failures) console.error(`- ${failure}`);
    process.exitCode = 1;
    return;
  }
  console.log(`SITEMAP_CURRENTNESS_VERIFY_PASS routes=${rows.length} normalization=${normalization} production_overlay=${overlayByPath.size}`);
}

async function update() {
  if (productionUiVariantActive(process.env)) throw new Error('Production scope overlay must not update the historical base sitemap manifest');
  const date = String(process.env.SITEMAP_CURRENTNESS_DATE || new Date().toISOString().slice(0, 10));
  if (!validDate(date)) throw new Error(`invalid SITEMAP_CURRENTNESS_DATE: ${date}`);
  const existing = await readJson(manifestPath, { schema, normalization, routes: [] });
  const registry = await readJson(registryPath);
  const routeByPath = new Map(registry.routes.map(route => [route.path, route]));
  const oldByPath = new Map(Array.isArray(existing.routes) ? existing.routes.map(row => [row.path, row]) : []);
  const rows = await currentRows();
  let changed = 0;
  const nextRoutes = rows.map(row => {
    const old = oldByPath.get(row.path);
    const stable = old && old.fingerprint === row.fingerprint && validDate(old.lastmod);
    const route = routeByPath.get(row.path);
    const reviewedDate = route?.generatedBy === 'research-notes' && validDate(route.reviewed) ? route.reviewed : null;
    // Preserve later, already-reviewed editorial lastmod dates for research notes;
    // a source metadata date must never silently backdate a published correction.
    // A changed published research page receives the actual editorial-change date.
    // Stable research pages retain their independently reviewed/publication dates.
    const changedEditorial = Boolean(reviewedDate && old && old.fingerprint !== row.fingerprint);
    const generatedLastmod = reviewedDate
      ? (changedEditorial ? date : (old && validDate(old.lastmod) && old.lastmod <= date && old.lastmod > reviewedDate ? old.lastmod : reviewedDate))
      : date;
    if (!stable) changed += 1;
    return { path: row.path, lastmod: stable ? old.lastmod : generatedLastmod, fingerprint: row.fingerprint };
  });
  const next = { schema, normalization, routes: nextRoutes };
  const serialized = `${JSON.stringify(next, null, 2)}\n`;
  const prior = await readFile(manifestPath, 'utf8').catch(() => '');
  if (serialized !== prior) await writeFile(manifestPath, serialized, 'utf8');
  console.log(`SITEMAP_CURRENTNESS_UPDATE_PASS routes=${rows.length} changed=${changed} date=${date}`);
}

const mode = process.argv[2] || 'verify';
if (mode === 'verify') await verify();
else if (mode === 'update') await update();
else throw new Error(`unsupported sitemap currentness mode: ${mode}`);
