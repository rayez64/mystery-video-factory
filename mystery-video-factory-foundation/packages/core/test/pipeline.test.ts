import test from 'node:test';
import assert from 'node:assert/strict';
import { PIPELINES, GATES, createProject, approve, advance, reopen, type Mode } from '../src/index.ts';

function runToPublish(mode: Mode) {
  let p = createProject(mode);
  while (p.stage !== 'publish') p = advance(GATES.has(p.stage) ? approve(p) : p);
  return p;
}

test('both modes reach publish only after review approval', () => {
  for (const mode of Object.keys(PIPELINES) as Mode[]) assert.ok(runToPublish(mode).approved.includes('review'));
});

test('an unapproved gate blocks progress', () => {
  assert.throws(() => advance(createProject('audio')), /not approved/);
});

test('editing an earlier stage revokes later approvals', () => {
  const p = reopen(runToPublish('topic'), 'storyboard');
  assert.deepEqual(p.approved, ['script']);
  assert.throws(() => advance(p), /not approved/);
});
