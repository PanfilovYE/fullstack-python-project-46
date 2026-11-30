#!/usr/bin/env node
import { parseArgs } from 'node:util'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import genDiff from '../index.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const pkg = JSON.parse(
  readFileSync(path.join(__dirname, '..', 'package.json'), 'utf-8'),
)

const helpText = `Usage: gendiff [options] <filepath1> <filepath2>

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -f, --format <type>  output format
  -h, --help           display help for command`

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    help: { type: 'boolean', short: 'h' },
    version: { type: 'boolean', short: 'V' },
    format: { type: 'string', short: 'f' },
  },
})

if (values.help) {
  console.log(helpText)
  process.exit(0)
}

if (values.version) {
  console.log(pkg.version)
  process.exit(0)
}

const [filepath1, filepath2] = positionals

if (!filepath1 || !filepath2) {
  console.error('Error: two file paths are required')
  process.exit(1)
}

const format = values.format ?? 'stylish'

const diff = genDiff(filepath1, filepath2, format)
console.log(diff)
