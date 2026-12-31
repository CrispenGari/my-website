import test from 'node:test';
import assert from 'node:assert/strict';
import { executeQuery } from '../src/console.mjs';

test('package query returns Axonella and dataloom', () => {
  const result = executeQuery('SELECT * FROM packages;');
  assert.equal(result.kind, 'table');
  assert.equal(result.rows.length, 4);
  assert.deepEqual(result.rows.slice(0, 2).map(r => r[0]), ['axonella', 'dataloom']);
});
test('case-insensitive query and column order', () => {
  const result = executeQuery('  SeLeCT category, name  FROM   PROJECTS; ');
  assert.deepEqual(result.columns, ['category', 'name']);
  assert.equal(result.rows.length, 7);
});
test('profile name-only query', () => {
  assert.deepEqual(executeQuery('select name from profile;').rows, [['Tinashe Crispen Garidzira']]);
});
test('unsupported and modifying commands are rejected', () => {
  for (const query of ['DROP TABLE profile;', 'SELECT * FROM constructor;', 'SELECT * FROM missing;', 'select * from profile; DELETE FROM profile', 'SELECT bad FROM projects;']) {
    assert.equal(executeQuery(query).kind, 'error');
  }
});
test('help, blank and clear', () => {
  assert.equal(executeQuery('help;').kind, 'message');
  assert.equal(executeQuery('  ').kind, 'message');
  assert.equal(executeQuery('CLEAR;').kind, 'clear');
});
