import parse from './src/parsers.js'

const genDiff = (filepath1, filepath2) => {
  const data1 = parse(filepath1)
  const data2 = parse(filepath2)

  // пока заглушка — реальное сравнение появится на следующих шагах
  return JSON.stringify({ data1, data2 }, null, 2)
}

export default genDiff
