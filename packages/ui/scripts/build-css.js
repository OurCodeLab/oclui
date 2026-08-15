import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import postcss from 'postcss'
import autoprefixer from 'autoprefixer'
import tailwindcss from 'tailwindcss'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const srcDir = join(__dirname, '../src/styles')
const distDir = join(__dirname, '../dist')
const themesDistDir = join(distDir, 'themes')

// Ensure dist directories exist
if (!existsSync(distDir)) {
  mkdirSync(distDir, { recursive: true })
}
if (!existsSync(themesDistDir)) {
  mkdirSync(themesDistDir, { recursive: true })
}

async function buildCSS(inputFile, outputFile) {
  const css = readFileSync(inputFile, 'utf-8')
  
  const result = await postcss([
    tailwindcss({
      config: join(__dirname, '../tailwind.config.js'),
    }),
    autoprefixer,
  ]).process(css, {
    from: inputFile,
    to: outputFile,
  })

  writeFileSync(outputFile, result.css)
  console.log(`Built: ${outputFile}`)
}

async function main() {
  try {
    // Build main styles
    await buildCSS(
      join(srcDir, 'globals.css'),
      join(distDir, 'styles.css')
    )

    // Build theme files
    const themesDir = join(srcDir, 'themes')
    const themes = [
      'default', 
      'corporate', 
      'minimal',
      'classic',
      'executive',
      'minimalist',
      'serenity',
      'vibrance',
      'omnireserve'
    ]
    
    for (const theme of themes) {
      const inputFile = join(themesDir, `${theme}.css`)
      const outputFile = join(themesDistDir, `${theme}.css`)
      
      if (existsSync(inputFile)) {
        // For theme files, we just copy them (they're CSS variable overrides)
        copyFileSync(inputFile, outputFile)
        console.log(`Copied theme: ${outputFile}`)
      }
    }

    console.log('CSS build complete!')
  } catch (error) {
    console.error('CSS build failed:', error)
    process.exit(1)
  }
}

main()
