const test = require('node:test')
const assert = require('node:assert/strict')
const path = require('node:path')
const fs = require('node:fs/promises')
const os = require('node:os')
const ts = require('typescript')

test('waitlist handles concurrency and fails closed on missing or corrupt storage', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'devi-waitlist-'))
  t.after(() => fs.rm(directory, { recursive: true, force: true }))
  const source = await fs.readFile(path.resolve(__dirname, '../app/api/waitlist/route.ts'), 'utf8')
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true }
  })
  const isolated = { cwd: () => directory, env: { NODE_ENV: 'development' } }
  const route = {}
  new Function('exports', 'require', 'process', outputText)(route, require, isolated)
  const post = email => route.POST(new Request('http://localhost/api/waitlist', {
    method: 'POST', body: JSON.stringify({ email })
  }))
  assert.equal((await post(42)).status, 400)
  assert.equal((await post('bad')).status, 400)
  assert.deepEqual(await (await route.GET()).json(), { count: 0 })
  const attempts = await Promise.all(['One@example.test', ' one@example.test ', 'two@example.test'].map(post))
  for (const attempt of attempts) assert.equal(attempt.status, 200)
  assert.deepEqual(await (await route.GET()).json(), { count: 2 })
  const file = path.join(directory, 'data/local-waitlist.json')
  await fs.writeFile(file, 'damaged')
  assert.equal((await post('three@example.test')).status, 503)
  assert.equal(await fs.readFile(file, 'utf8'), 'damaged')
  await fs.unlink(file)
  isolated.env.NODE_ENV = 'production'
  assert.equal((await post('prod@example.test')).status, 503)
  assert.equal((await route.GET()).status, 503)
  await assert.rejects(fs.readFile(file), { code: 'ENOENT' })
})
