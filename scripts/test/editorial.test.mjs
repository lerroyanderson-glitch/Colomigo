import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {additionalSources} from '../../assets/insights-sources.mjs';
import {currentFieldPoll} from '../../poll-api/worker.mjs';

test('additional headlines exclude represented articles, tracking variants, duplicates and invalid sources', () => {
  const article = url => ({url, title:'A sourced headline',source:'Publisher',published:'2026-11-03',category:'power'});
  const selected = additionalSources([
    article('https://www.publisher.example/story/?utm_source=newsletter'),
    article('https://publisher.example/other'),
    article('https://publisher.example/other#summary'),
    article('javascript:alert(1)'),
    article('https://publisher.example/third')
  ], ['https://publisher.example/story']);
  assert.deepEqual(selected.map(story => story.url), ['https://publisher.example/other','https://publisher.example/third']);
});

test('the published Field Note question and ballot match the issue window', async () => {
  const page = await readFile(new URL('../../insights/index.html', import.meta.url), 'utf8');
  const form = page.match(/<form id="field-poll-form"[^>]*>/)?.[0];
  assert.ok(form, 'Field Note ballot form');
  const closeTime = Date.parse(form.match(/\bdata-closes-at="([^"]+)"/)?.[1]);
  assert.ok(Number.isFinite(closeTime), 'closing time');
  const poll = currentFieldPoll(closeTime - 1);
  assert.equal(form.match(/\bdata-poll-id="([^"]+)"/)?.[1], poll.id);
  assert.equal(page.match(/id="field-poll-title"[^>]*>([^<]+)<\/p>/)?.[1], poll.question);
  assert.equal(page.match(/id="field-issue-number">(\d+)</)?.[1], String(poll.cycle + 1).padStart(3, '0'));
  assert.equal(Date.parse(poll.endsAt), closeTime);
});
