import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, it, expect } from 'vitest'
import genDiff from '../index.js'

const fixturesPath = path.join(import.meta.dirname, '..', '__fixtures__')

const readFixture = (name) => readFileSync(
  path.join(fixturesPath, name),
  'utf-8',
).trim()

const expectedStylish = readFixture('expected.txt')
const expectedPlain = readFixture('expected-plain.txt')
const expectedJson = readFixture('expected-json.txt')

describe('genDiff', () => {
  it('compares two nested JSON files and returns stylish diff by default', () => {
    const filepath1 = path.join(fixturesPath, 'file1.json')
    const filepath2 = path.join(fixturesPath, 'file2.json')

    expect(genDiff(filepath1, filepath2)).toBe(expectedStylish)
  })

  it('compares two nested YAML files and returns stylish diff', () => {
    const filepath1 = path.join(fixturesPath, 'file1.yml')
    const filepath2 = path.join(fixturesPath, 'file2.yml')

    expect(genDiff(filepath1, filepath2, 'stylish')).toBe(expectedStylish)
  })

  it('compares two nested JSON files and returns plain diff', () => {
    const filepath1 = path.join(fixturesPath, 'file1.json')
    const filepath2 = path.join(fixturesPath, 'file2.json')

    expect(genDiff(filepath1, filepath2, 'plain')).toBe(expectedPlain)
  })

  it('compares two nested YAML files and returns plain diff', () => {
    const filepath1 = path.join(fixturesPath, 'file1.yml')
    const filepath2 = path.join(fixturesPath, 'file2.yml')

    expect(genDiff(filepath1, filepath2, 'plain')).toBe(expectedPlain)
  })

  it('compares two nested JSON files and returns json diff', () => {
    const filepath1 = path.join(fixturesPath, 'file1.json')
    const filepath2 = path.join(fixturesPath, 'file2.json')

    expect(genDiff(filepath1, filepath2, 'json')).toBe(expectedJson)
  })

  it('compares two nested YAML files and returns json diff', () => {
    const filepath1 = path.join(fixturesPath, 'file1.yml')
    const filepath2 = path.join(fixturesPath, 'file2.yml')

    expect(genDiff(filepath1, filepath2, 'json')).toBe(expectedJson)
  })
})
