// American English only, on every website (owner 2026-11-27: color, never the British form). Fails the
// build on a British spelling in the words our source can put on a page: strings and JSX text in code
// (comments, property names and import paths are not read), plus JSON, Markdown, HTML and text files.
//   node scripts/verify-spelling.mjs
// Word list: ./british.mjs (copied from luziq-site).
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { resolve, join, relative } from 'node:path'
import { createRequire } from 'node:module'
import { britishIn } from './british.mjs'

const ts = createRequire(import.meta.url)('typescript')
const root = resolve(import.meta.dirname, '..')
const DIRS = ["src", "public"]
// official names that keep their own spelling: removed from the text before it is read
const ALLOW = []
const SKIP = []

const walk = (d) => existsSync(d) ? (statSync(d).isDirectory() ? readdirSync(d).flatMap((n) => walk(join(d, n))) : [d]) : []
const found = []
let read = 0
const check = (where, text) => {
  const t = ALLOW.reduce((s, name) => s.split(name).join(' '), String(text))
  for (const h of britishIn(t)) found.push(`${where}: "${h.word}" in …${h.near}…`)
}
for (const file of DIRS.flatMap((d) => walk(join(root, d)))) {
  const rel = relative(root, file)
  if (SKIP.some((re) => re.test(rel))) continue
  if (/\.(m?[jt]sx?|cjs)$/.test(file)) {
    read++
    const src = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true)
    const visit = (n) => {
      if (ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) return
      const isName = n.parent && n.parent.name === n
      if (!isName && (ts.isStringLiteralLike(n) || ts.isJsxText(n) || [ts.SyntaxKind.TemplateHead, ts.SyntaxKind.TemplateMiddle, ts.SyntaxKind.TemplateTail].includes(n.kind))) {
        check(`${rel}:${src.getLineAndCharacterOfPosition(n.getStart()).line + 1}`, n.text.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, ' '))
      }
      ts.forEachChild(n, visit)
    }
    visit(src)
  } else if (/\.(json|mdx?|html|txt|xml|webmanifest)$/.test(file)) {
    read++
    check(rel, readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->|<style[\s\S]*?<\/style>|\/\*[\s\S]*?\*\//g, ' '))
  }
}
if (!read) { console.error('verify-spelling: nothing read'); process.exit(1) }
if (found.length) { console.error(`verify-spelling: British spelling in ${found.length} place(s). Use the American form.\n  ${found.slice(0, 60).join('\n  ')}`); process.exit(1) }
console.log(`verify-spelling: ${read} files, American spelling`)
