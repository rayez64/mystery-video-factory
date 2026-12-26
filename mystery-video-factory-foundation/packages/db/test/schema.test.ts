import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';

test('schema loads and enforces the video format', async () => {
  const db = new PGlite();
  await db.exec(readFileSync(new URL('../schema.sql', import.meta.url), 'utf8'));
  const add = (format: string) =>
    db.query("INSERT INTO projects (title, mode, format, stage) VALUES ('t','topic',$1,'research')", [format]);
  await add('9:16');
  await assert.rejects(add('4:3'));
  await db.close();
});
