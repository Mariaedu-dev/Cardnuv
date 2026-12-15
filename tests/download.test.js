import test from 'node:test';
import assert from 'node:assert/strict';
import { downloadPng } from '../src/utils/download.js';
test('download solicita um único clique e libera URL posteriormente', () => {
    const events = [];
    const blob = new Blob(['png'], {type:'image/png'});
    const anchor = {click(){events.push('click');},remove(){events.push('remove');}};
    let cleanup;
    downloadPng(blob, {
        doc:{createElement(tag){assert.equal(tag,'a');return anchor;},body:{appendChild(a){assert.equal(a,anchor);events.push('append');}}},
        urls:{createObjectURL(b){assert.equal(b,blob);return 'blob:test';},revokeObjectURL(u){assert.equal(u,'blob:test');events.push('revoke');}},
        schedule(fn, delay){assert.ok(delay>0);cleanup=fn;}
    });
    assert.equal(anchor.href,'blob:test');assert.equal(anchor.download,'cardnuv-cartao.png');
    assert.deepEqual(events,['append','click','remove']);cleanup();assert.equal(events.at(-1),'revoke');
});
