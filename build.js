import { mkdirSync, copyFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

mkdirSync('dist', { recursive: true })
for (const name of ['index.html', 'style.css', 'plan.js', 'app.js']) {
  if (name.endsWith('.js')) execFileSync(process.execPath, ['--check', 'src/' + name])
  copyFileSync('src/' + name, 'dist/' + name)
}
