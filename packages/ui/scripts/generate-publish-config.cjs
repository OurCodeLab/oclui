const fs = require('fs')
const path = require('path')

const componentsDir = path.resolve(__dirname, '../src/components')
const outFile = path.resolve(__dirname, '../publish-config.json')

const comps = fs.readdirSync(componentsDir).filter((n) => !n.startsWith('.'))
const config = { components: {} }
comps.forEach((c) => {
  config.components[c] = true
})
fs.writeFileSync(outFile, JSON.stringify(config, null, 2))
console.log('Generated publish-config.json with components:', comps.join(', '))
