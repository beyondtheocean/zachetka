import { serve } from './server.js'
import { once } from 'node:events'
import assert from 'node:assert/strict'

const server = serve(0)
await once(server, 'listening')
try {
  for (const [path, marker] of Object.entries({'/':'План сдачи','/style.css':'#ring','/app.js':'render()','/plan.js':'function task','/package.json':null})) {
    const response = await fetch('http://127.0.0.1:' + server.address().port + path)
    assert.equal(response.status, marker ? 200 : 404)
    if (marker) assert.ok((await response.text()).includes(marker))
    console.log(response.status, path)
  }
} finally { server.close() }
