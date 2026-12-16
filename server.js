import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const routes = new Map([['/','text/html'], ['/style.css','text/css'], ['/plan.js','text/javascript'], ['/app.js','text/javascript']])

export function serve(port) {
  return createServer(async (req, res) => {
    const type = routes.get(req.url)
    if (!type) return res.writeHead(404).end()
    try {
      const data = await readFile('dist' + (req.url === '/' ? '/index.html' : req.url))
      res.writeHead(200, {'Content-Type': type + '; charset=utf-8'}).end(data)
    } catch { res.writeHead(500).end() }
  }).listen(port, '127.0.0.1')
}

if (import.meta.url === pathToFileURL(process.argv[1]).href)
  serve(4173).on('listening', () => console.log('http://127.0.0.1:4173'))
