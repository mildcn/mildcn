const { test } = require('node:test')
const assert = require('node:assert/strict')
const { mkdtempSync, rmSync, readFileSync, writeFileSync } = require('node:fs')
const { tmpdir } = require('node:os')
const { basename, join } = require('node:path')
const { spawnSync } = require('node:child_process')

function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'mildcn-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  const run = (...args) => spawnSync(process.execPath, [require.resolve('../bin/mildcn.js'), ...args], { cwd, encoding: 'utf8' })
  return { run, cwd, file: join(cwd, 'mildcn.json') }
}

for (const engine of ['postgres', 'turso']) {
  test('initialize and check ' + engine, t => {
    const { run, file, cwd } = fixture(t)
    assert.equal(run('init', ...engine === 'postgres' ? [] : ['--engine', engine]).status, 0)
    assert.equal(run('check').status, 0)
    assert.equal(run('init').status, 1)
    assert.deepEqual(JSON.parse(readFileSync(file, 'utf8')), { name: basename(cwd), engine })
  })
}

test('reject missing or invalid configurations and bad arguments', t => {
  const { run, file } = fixture(t)
  assert.equal(run('init', '--engine', 'other').status, 1)
  assert.match(run('check').stderr, /Missing/)
  for (const input of ['{', 'null', '{}', '{"name":" ","engine":"turso"}', '{"name":"a","engine":"x"}']) {
    writeFileSync(file, input)
    assert.equal(run('check').status, 1)
    assert.equal(readFileSync(file, 'utf8'), input)
  }
})
