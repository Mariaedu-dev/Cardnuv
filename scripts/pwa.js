import { readdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, relative, sep } from 'node:path';
import { createHash } from 'node:crypto';
async function walk(dir) {
    const entries = await readdir(dir, { withFileTypes: true });
    return (await Promise.all(entries.map(e => e.isDirectory() ? walk(resolve(dir, e.name)) : resolve(dir, e.name)))).flat();
}
export async function writeServiceWorker(outDir) {
    const files = (await walk(outDir)).filter(f => !f.endsWith(`${sep}sw.js`)).sort();
    const paths = files.map(f => './' + relative(outDir, f).split(sep).map(encodeURIComponent).join('/'));
    const hash = createHash('sha256');
    for (const file of files) { hash.update(relative(outDir, file)); hash.update(await readFile(file)); }
    const version = hash.digest('hex').slice(0, 16);
    const source = `// Gerado automaticamente pelo build Vite.\nconst PREFIX = 'cardnuv-' + self.registration.scope + '-';\nconst CACHE = PREFIX + '${version}';\nconst FILES = ${JSON.stringify(paths)};\nconst URLS = new Set(FILES.map(path => new URL(path, self.registration.scope).href));\nconst SHELL = new URL('./index.html', self.registration.scope).href;\nself.addEventListener('install', event => {\n  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));\n});\nself.addEventListener('activate', event => {\n  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));\n});\nself.addEventListener('fetch', event => {\n  const request = event.request;\n  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;\n  if (request.mode === 'navigate') {\n    event.respondWith(fetch(request).catch(async () => (await caches.open(CACHE)).match(SHELL)));\n  } else if (URLS.has(request.url)) {\n    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(request)) || fetch(request)));\n  }\n});\n`;
    await writeFile(resolve(outDir, 'sw.js'), source);
    return { version, paths };
}
export function cardnuvPwa() {
    let outDir;
    return { name: 'cardnuv-pwa', apply: 'build', configResolved(config) { outDir = resolve(config.root, config.build.outDir); }, async closeBundle() { await writeServiceWorker(outDir); } };
}
