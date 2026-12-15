import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_CARD, normalizeCard, normalizeImage, validateCard, makeShareUrl, readShareHash } from '../src/utils/card.js';
const card = { ...DEFAULT_CARD, recipient: 'João 🎉', sender: 'Duda', message: 'Parabéns!\nQue seu dia seja feliz 💜' };
test('o link preserva acentos, emoji e quebras de linha', () => {
    const url = new URL(makeShareUrl(card, 'https://example.com/cardnuv/?old=1#x'));
    assert.equal(url.pathname, '/cardnuv/');
    assert.equal(url.search, '');
    assert.deepEqual(readShareHash(url.hash), { card, error: false });
});
test('rejeita links corrompidos e versões desconhecidas', () => {
    assert.equal(readShareHash('#card=not-json').error, true);
    assert.equal(readShareHash('#card=' + encodeURIComponent(JSON.stringify({ ...card, v: 5 }))).error, true);
    assert.deepEqual(readShareHash('#main'), { card: null, error: false });
});
test('valida destinatário e mensagem obrigatórios', () => {
    assert.deepEqual(Object.keys(validateCard({ ...card, recipient: '  ', message: '' })), ['recipient', 'message']);
    assert.deepEqual(validateCard(card), {});
});
test('normaliza valores inválidos e limita tamanho', () => {
    const result = normalizeCard({ occasion: '__proto__', palette: 'oops', recipient: 'x'.repeat(1000), message: 42 });
    assert.equal(result.occasion, 'birthday');
    assert.equal(result.palette, 'lavender');
    assert.equal(result.recipient.length, 60);
    assert.equal(result.message, '');
});
test('descarta imagens externas de versões anteriores sem carregar URLs', () => {
    const old = {...card, image: {kind:'commons', url:'https://upload.wikimedia.org/a.png'}};
    assert.deepEqual(normalizeImage(old.image), {kind:'none'});
    const received = readShareHash('#card=' + encodeURIComponent(JSON.stringify({...old,v:1})));
    assert.equal(received.error, false);
    assert.deepEqual(received.card.image, {kind:'none'});
    assert.equal(received.card.message, card.message);
});
