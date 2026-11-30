import { readFileSync } from 'node:fs'
import path from 'node:path'

export const parse = (filepath) => {
  const absolutePath = path.resolve(process.cwd(), filepath)
  const data = readFileSync(absolutePath, 'utf-8')
  const ext = path.extname(absolutePath).toLowerCase()

  if (ext === '.json') {
    return JSON.parse(data)
  }

  throw new Error(`Unsupported file format: ${ext}`)
}

export default parse
