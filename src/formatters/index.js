import renderStylish from './stylish.js'
import renderPlain from './plain.js'

const formatters = {
  stylish: renderStylish,
  plain: renderPlain,
}

const format = (diff, formatName = 'stylish') => {
  const render = formatters[formatName]

  if (!render) {
    throw new Error(`Unknown format: ${formatName}`)
  }

  return render(diff)
}

export default format
