import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash, randomBytes } from 'node:crypto';
import { setFlagsFromString } from 'node:v8';
import { runInNewContext } from 'node:vm';
import { buildApp } from './app.ts';

const PART = 1024 * 1024;

async function setup(t: { after: (fn: () => Promise<void>) => void }) {
  const app = await buildApp({ dbPath: ':memory:', testHooks: true });
  t.after(async () => {
    await app.close();
  });
  const sandbox = (await app.inject({ method: 'POST', url: '/api/sandboxes' })).json().id;
  const url = `/api/s/${sandbox}/video-uploads`;
  return {
    start: async (name: string, size: number) => (await app.inject({ method: 'POST', url, payload: { name, size } })).json().id as string,
    send: (id: string, offset: number, payload: Buffer) =>
      app.inject({ method: 'PATCH', url: `${url}/${id}`, headers: { 'content-type': 'application/offset+octet-stream', 'upload-offset': String(offset) }, payload }),
    files: async () => (await app.inject({ url })).json().files as { name: string; size: number; sha256: string }[],
  };
}

test('a video sent in parts is listed with the hash of the whole file', async (t) => {
  const { start, send, files } = await setup(t);
  const video = randomBytes(2 * PART + 100);
  const id = await start('trip.mp4', video.length);
  assert.equal((await send(id, 0, video.subarray(0, PART))).statusCode, 200);
  assert.equal((await send(id, 0, video.subarray(0, PART))).statusCode, 409, 'a part sent again does not count twice');
  assert.equal((await send(id, PART, video.subarray(PART, 2 * PART))).statusCode, 200);
  assert.deepEqual(await files(), [], 'an unfinished video is not listed');
  assert.equal((await send(id, 2 * PART, video.subarray(2 * PART))).statusCode, 200);
  const expected = [{ name: 'trip.mp4', size: video.length, sha256: createHash('sha256').update(video).digest('hex') }];
  assert.deepEqual(await files(), expected);
  assert.equal((await send(id, video.length, Buffer.alloc(0))).statusCode, 200, 'an empty part at the end is still fine');
  assert.deepEqual(await files(), expected, 'the list gives the same answer again');
});

test('the server does not keep the bytes of an uploaded video in memory', async (t) => {
  setFlagsFromString('--expose_gc');
  const gc = runInNewContext('gc') as () => void;
  const { start, send, files } = await setup(t);
  const part = Buffer.alloc(PART, 7);
  const id = await start('long.mp4', 20 * PART);
  for (let n = 0; n < 20; n++) assert.equal((await send(id, n * PART, part)).statusCode, 200);
  assert.equal((await files()).length, 1);
  // Freed buffers leave the count only a moment after the collection. All buffers of this process together stay under the limit.
  const end = Date.now() + 5000;
  for (;;) {
    gc();
    const used = process.memoryUsage().arrayBuffers;
    if (used < 15 * PART) break;
    assert.ok(Date.now() < end, `${(used / PART).toFixed(1)} MB still in memory 5 s after a 20 MB video`);
    await new Promise(setImmediate);
  }
});
