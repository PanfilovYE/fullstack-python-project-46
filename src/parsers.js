import { load } from 'js-yaml'

export const parse = (content, format) => {
  switch (format) {
    case 'json':
      return JSON.parse(content)
    case 'yml':
    case 'yaml':
      return load(content)
    default:
      throw new Error(`Unsupported file format: ${format}`)
  }
}

export default parse
