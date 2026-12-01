import renderStylish from './stylish.js'
import renderPlain from './plain.js'
import renderJson from './json.js'

const formatters = {
  stylish: renderStylish,
  plain: renderPlain,
  json: renderJson,
}

const format = (diff, formatName = 'stylish') => {
  const render = formatters[formatName]

  if (!render) {
    throw new Error(`Unknown format: ${formatName}`)
  }

  return render(diff)
}

export default format
