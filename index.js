import { readFileSync } from 'node:fs'
import path from 'node:path'
import parse from './src/parsers.js'
import buildDiff from './src/buildDiff.js'
import renderStylish from './src/renderStylish.js'

const readData = (filepath) => {
  const absolutePath = path.resolve(process.cwd(), filepath)
  const content = readFileSync(absolutePath, 'utf-8')
  const format = path.extname(absolutePath).slice(1).toLowerCase()
  return parse(content, format)
}

const genDiff = (filepath1, filepath2) => {
  const data1 = readData(filepath1)
  const data2 = readData(filepath2)
  const diff = buildDiff(data1, data2)
  return renderStylish(diff)
}

export default genDiff
