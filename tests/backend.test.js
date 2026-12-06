import test from 'node:test';
import assert from 'node:assert/strict';
import { createRateServer, listenOptions } from '../server/rates.js';
const sample = { base: 'USD', quote: 'EUR', date: '2026-11-15', rate: 0.90285 };
async function run(t, options = {}) {
  const server = createRateServer({ now: () => new Date('2026-11-16T12:00:00Z'), ...options });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => { server.close(resolve); server.closeAllConnections(); }));
  return (path = '/api/rates?base=USD&target=EUR', init) => fetch(`http://127.0.0.1:${server.address().port}${path}`, init);
}
test('backend returns only validated rate metadata from the fixed upstream', async t => {
  let call;
  const request = await run(t, { fetchImpl: async (...args) => { call = args; return { ok: true, json: async () => ({ ...sample, private: 'excluded' }) }; } });
  const response = await request();
  assert.equal(response.status, 200); assert.deepEqual(await response.json(), sample);
  assert.equal(call[0], 'https://api.frankfurter.dev/v2/rate/usd/eur');
  assert.equal(call[1].redirect, 'error'); assert.equal(response.headers.get('cache-control'), 'no-store');
});
test('rejects unsupported, duplicate, missing, equal and extra parameters without upstream access', async t => {
  let calls = 0; const request = await run(t, { fetchImpl: async () => { calls++; } });
  for (const query of ['base=HKD&target=EUR', 'base=USD&target=XYZ', 'base=USD&target=USD', 'base=USD', 'base=USD&target=EUR&amount=128', 'base=USD&base=GBP&target=EUR', 'base=https://evil.example&target=EUR']) {
    assert.equal((await request('/api/rates?'+query)).status,400);
  }
  assert.equal((await request('/api/rates?base=USD&target=EUR',{method:'POST',body:'private'})).status,405);
  assert.equal((await request('/other')).status,404); assert.equal(calls,0);
});
for (const [status, expected] of [[404,404],[422,404],[429,429],[500,502]]) {
  test(`maps upstream ${status} honestly`,async t=>{
    const request=await run(t,{fetchImpl:async()=>({ok:false,status})});
    const res=await request();assert.equal(res.status,expected);assert.equal(typeof (await res.json()).error,'string');
  });
}
for (const data of [null,{...sample,rate:0},{...sample,rate:'0.9'},{...sample,base:'GBP'},{...sample,date:'2026-02-30'},{...sample,date:'2099-01-01'}]) {
  test(`rejects invalid upstream ${JSON.stringify(data)}`,async t=>{
    const request=await run(t,{fetchImpl:async()=>({ok:true,json:async()=>data})});assert.equal((await request()).status,502);
  });
}
test('handles network failures and unreadable responses without leaking upstream errors',async t=>{
  for(const fetchImpl of [async()=>{throw new Error('private upstream error');},async()=>({ok:true,json:async()=>{throw new Error('bad json');}})]){
    const request=await run(t,{fetchImpl});const res=await request();assert.equal(res.status,502);assert.doesNotMatch(await res.text(),/private upstream/);
  }
});
test('deadline bounds hanging fetch and response bodies',async t=>{
  for(const fetchImpl of [()=>new Promise(()=>{}),async()=>({ok:true,json:()=>new Promise(()=>{})})]){
    const request=await run(t,{fetchImpl,timeoutMs:10});assert.equal((await request()).status,504);
  }
});
test('allows configured production origin and rejects other origins',async t=>{
  const request=await run(t,{allowedOrigin:'https://building-with-ai-f26.github.io',fetchImpl:async()=>({ok:true,json:async()=>sample})});
  const good=await request(undefined,{headers:{Origin:'https://building-with-ai-f26.github.io'}});
  assert.equal(good.status,200);assert.equal(good.headers.get('access-control-allow-origin'),'https://building-with-ai-f26.github.io');
  assert.equal((await request(undefined,{headers:{Origin:'https://other.example'}})).status,403);
});

test('the private preview can read the rate only when its exact origin is enabled', async t => {
  const allowedOrigin = 'https://building-with-ai-f26.github.io';
  const preview = 'https://utility-suite-catalog-jd.tinklingchub2.chatgpt.site';
  const quote = { ...sample, base: 'EUR', quote: 'HKD' };
  const options = { allowedOrigin, fetchImpl: async () => Response.json(quote) };
  const path = '/api/rates?base=EUR&target=HKD';
  const from = origin => ({ headers: { Origin: origin } });
  const baseline = await run(t, { ...options, previewOrigin: '' });
  assert.equal((await baseline(path, from(preview))).status, 403);

  const review = await run(t, { ...options, previewOrigin: preview });
  for (const origin of [allowedOrigin, preview]) {
    const response = await review(path, from(origin));
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('Access-Control-Allow-Origin'), origin);
    assert.equal(response.headers.get('Vary'), 'Origin');
    assert.deepEqual(await response.json(), quote);
  }
  const unrelated = await review(path, from('https://another-preview.example'));
  assert.equal(unrelated.status, 403);
  assert.equal(unrelated.headers.get('Access-Control-Allow-Origin'), null);
});

test('health is independent of Frankfurter and available to platform probes', async t => {
  let calls = 0;
  const request = await run(t, { allowedOrigin: 'https://building-with-ai-f26.github.io', fetchImpl: async () => { calls++; throw new Error('offline'); } });
  const res = await request('/health');
  assert.equal(res.status, 200); assert.deepEqual(await res.json(), { status: 'ok' });
  assert.equal(calls, 0);
});
test('Render PORT and deployment binding preserve explicit local settings', () => {
  assert.deepEqual(listenOptions({}), { port: 3001, host: '127.0.0.1' });
  assert.deepEqual(listenOptions({ NODE_ENV: 'production', PORT: '10000' }), { port: 10000, host: '0.0.0.0' });
  assert.deepEqual(listenOptions({ RENDER: 'true', PORT: '12345' }), { port: 12345, host: '0.0.0.0' });
  assert.deepEqual(listenOptions({ NODE_ENV: 'production', HOST: '127.0.0.1', PORT: '3001' }), { port: 3001, host: '127.0.0.1' });
});
test('local same-origin proxy requests still work with production CORS configured', async t => {
  const request = await run(t, { allowedOrigin: 'https://building-with-ai-f26.github.io', fetchImpl: async () => ({ ok: true, json: async () => sample }) });
  const res = await request(); assert.equal(res.status, 200); assert.deepEqual(await res.json(), sample);
  assert.equal(res.headers.get('access-control-allow-origin'), null);
});

test('warm pairs reuse validated metadata and refresh after the cache window', async t => {
  let clock = new Date('2026-12-01T12:00:00Z');
  let calls = 0;
  const request = await run(t, { now: () => clock, fetchImpl: async () => {
    calls++;
    return Response.json({ ...sample, date: '2026-12-01', rate: 0.9 + calls / 100 });
  } });
  const first = await (await request()).json();
  assert.deepEqual(await (await request()).json(), first);
  assert.equal(calls, 1);
  clock = new Date('2026-12-01T12:16:00Z');
  assert.notEqual((await (await request()).json()).rate, first.rate);
  assert.equal(calls, 2);
});

test('failed and invalid quotes never seed the rate cache', async t => {
  let calls = 0;
  const request = await run(t, { fetchImpl: async () => Response.json(++calls === 1
    ? { ...sample, rate: -1 } : sample) });
  assert.equal((await request()).status, 502);
  assert.deepEqual(await (await request()).json(), sample);
  assert.deepEqual(await (await request()).json(), sample);
  assert.equal(calls, 2);
});

test('simultaneous requests share one provider lookup and refresh at midnight UTC', async t => {
  let clock = new Date('2026-12-01T23:59:00Z');
  let calls = 0;
  const request = await run(t, { now: () => clock, fetchImpl: async () => {
    calls++;
    await new Promise(resolve => setTimeout(resolve, 20));
    return Response.json(sample);
  } });
  const samePair = await Promise.all([request(), request(), request()]);
  assert.deepEqual(samePair.map(response => response.status), [200, 200, 200]);
  assert.equal(calls, 1);
  clock = new Date('2026-12-02T00:00:00Z');
  assert.equal((await request()).status, 200);
  assert.equal(calls, 2);
});

test('future latest quote uses one UTC-today request and caches its actual earlier date', async t => {
  const calls = [];
  const earlier = { ...sample, date: '2026-11-15' };
  const request = await run(t, { fetchImpl: async url => {
    calls.push(url);
    return Response.json(calls.length === 1 ? { ...sample, date: '2026-11-17' } : earlier);
  } });
  const response = await request();
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), earlier);
  assert.deepEqual(calls, ['https://api.frankfurter.dev/v2/rate/usd/eur',
    'https://api.frankfurter.dev/v2/rate/usd/eur?date=2026-11-16']);
  assert.equal((await request()).status, 200);
  assert.equal(calls.length, 2);
});

test('dated fallback accepts today, rejects another future date, and never loops', async t => {
  for (const date of ['2026-11-16', '2026-11-17']) {
    let calls = 0;
    const request = await run(t, { fetchImpl: async () => {
      calls++;
      return Response.json({ ...sample, date: calls === 1 ? '2026-11-17' : date });
    } });
    const result = await request();
    assert.equal(result.status, date === '2026-11-16' ? 200 : 502);
    assert.equal(calls, 2);
  }
});

test('a hanging dated fallback is bounded by the original lookup deadline', async t => {
  let calls = 0;
  const request = await run(t, { timeoutMs: 20, fetchImpl: async () => {
    if (++calls === 1) return Response.json({ ...sample, date: '2026-11-17' });
    return new Promise(() => {});
  } });
  assert.equal((await request()).status, 504);
  assert.equal(calls, 2);
});
