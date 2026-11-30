import parse from './src/parsers.js'
import buildDiff from './src/buildDiff.js'
import renderStylish from './src/renderStylish.js'

const genDiff = (filepath1, filepath2) => {
  const data1 = parse(filepath1)
  const data2 = parse(filepath2)
  const diff = buildDiff(data1, data2)
  return renderStylish(diff)
}

export default genDiff
