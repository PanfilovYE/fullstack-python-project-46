const isObject = (value) => (
  value !== null && typeof value === 'object' && !Array.isArray(value)
)

const stringifyValue = (value) => {
  if (isObject(value) || Array.isArray(value)) {
    return '[complex value]'
  }
  if (typeof value === 'string') {
    return `'${value}'`
  }
  return String(value)
}

const renderNode = (node, path) => {
  const fullPath = path ? `${path}.${node.key}` : node.key

  switch (node.type) {
    case 'added':
      return `Property '${fullPath}' was added with value: ${stringifyValue(node.value)}`
    case 'removed':
      return `Property '${fullPath}' was removed`
    case 'updated':
      return `Property '${fullPath}' was updated. From ${stringifyValue(node.oldValue)} to ${stringifyValue(node.newValue)}`
    case 'nested': {
      const children = node.children
        .map((child) => renderNode(child, fullPath))
        .filter((line) => line !== '')
        .join('\n')
      return children
    }
    case 'unchanged':
      return ''
    default:
      throw new Error(`Unknown node type: ${node.type}`)
  }
}

const renderPlain = (diff) => {
  const lines = diff
    .map((node) => renderNode(node, ''))
    .filter((line) => line !== '')
    .join('\n')
  return lines
}

export default renderPlain
