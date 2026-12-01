import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, it, expect } from 'vitest'
import genDiff from '../index.js'

const fixturesPath = path.join(import.meta.dirname, '..', '__fixtures__')

const expected = readFileSync(
  path.join(fixturesPath, 'expected.txt'),
  'utf-8',
).trim()

describe('genDiff', () => {
  it('compares two nested JSON files and returns stylish diff', () => {
    const filepath1 = path.join(fixturesPath, 'file1.json')
    const filepath2 = path.join(fixturesPath, 'file2.json')

    expect(genDiff(filepath1, filepath2)).toBe(expected)
  })

  it('compares two nested YAML files and returns stylish diff', () => {
    const filepath1 = path.join(fixturesPath, 'file1.yml')
    const filepath2 = path.join(fixturesPath, 'file2.yml')

    expect(genDiff(filepath1, filepath2)).toBe(expected)
  })
})
