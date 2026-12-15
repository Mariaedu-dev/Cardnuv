import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Script } from 'node:vm';
import { writeServiceWorker } from '../scripts/pwa.js';
test('gera service worker com arquivos do build e versão que muda com conteúdo', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'cardnuv-'));
    try {
        await mkdir(join(dir, 'assets'));
        await writeFile(join(dir, 'index.html'), '<html>v1</html>');
        await writeFile(join(dir, 'assets', 'index-abc.js'), 'console.log(1)');
        const first = await writeServiceWorker(dir);
        assert.deepEqual(first.paths, ['./assets/index-abc.js', './index.html']);
        const source = await readFile(join(dir, 'sw.js'), 'utf8');
        assert.doesNotThrow(() => new Script(source));
        assert.match(source, /cache\.addAll/);
        await writeFile(join(dir, 'index.html'), '<html>v2</html>');
        const second = await writeServiceWorker(dir);
        assert.notEqual(first.version, second.version);
        assert.deepEqual(first.paths, second.paths);
    } finally { await rm(dir, { recursive: true, force: true }); }
});
test('manifesto contém escopo relativo, modo standalone e ícones obrigatórios', async () => {
    const manifest = JSON.parse(await readFile(new URL('../public/manifest.webmanifest', import.meta.url), 'utf8'));
    assert.equal(manifest.scope, './'); assert.equal(manifest.start_url, './'); assert.equal(manifest.display, 'standalone');
    for (const icon of manifest.icons) {
        const png = await readFile(new URL('../public/' + icon.src, import.meta.url));
        const [w,h] = icon.sizes.split('x').map(Number);
        assert.equal(png.readUInt32BE(16), w); assert.equal(png.readUInt32BE(20), h);
    }
});
