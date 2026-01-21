const fs = require('fs')
const path = require('path')

const cfgPath = path.resolve(__dirname, '../publish-config.json')
if (!fs.existsSync(cfgPath)) {
  console.error('publish-config.json not found. Run `node ./scripts/generate-publish-config.cjs` to create it.')
  process.exit(1)
}
const cfg = JSON.parse(fs.readFileSync(cfgPath,'utf8'))
const entries = Object.entries(cfg.components || {})
if (!entries.length) {
  console.error('No components configured to publish.')
  process.exit(1)
}
const enabled = entries.filter(([_, v]) => v).map(([k]) => k)
const disabled = entries.filter(([_, v]) => !v).map(([k]) => k)
console.log('Components to publish:', enabled.join(', ') || '(none)')
if (disabled.length) console.log('Components excluded:', disabled.join(', '))
process.exit(0)
