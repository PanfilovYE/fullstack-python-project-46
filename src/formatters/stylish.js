const indentSize = 4
const shift = 2

const stringifyValue = (value, depth) => {
  if (value === null) {
    return 'null'
  }
  if (typeof value !== 'object') {
    return String(value)
  }

  const indent = ' '.repeat(depth * indentSize)
  const closingIndent = ' '.repeat((depth - 1) * indentSize)
  const lines = Object.entries(value).map(([key, val]) => (
    `${indent}${key}: ${stringifyValue(val, depth + 1)}`
  ))

  return `{\n${lines.join('\n')}\n${closingIndent}}`
}

const renderNode = (node, depth) => {
  const indent = ' '.repeat(depth * indentSize - shift)

  switch (node.type) {
    case 'added':
      return `${indent}+ ${node.key}: ${stringifyValue(node.value, depth + 1)}`
    case 'removed':
      return `${indent}- ${node.key}: ${stringifyValue(node.value, depth + 1)}`
    case 'unchanged':
      return `${indent}  ${node.key}: ${stringifyValue(node.value, depth + 1)}`
    case 'updated':
      return [
        `${indent}- ${node.key}: ${stringifyValue(node.oldValue, depth + 1)}`,
        `${indent}+ ${node.key}: ${stringifyValue(node.newValue, depth + 1)}`,
      ].join('\n')
    case 'nested': {
      const children = node.children
        .map((child) => renderNode(child, depth + 1))
        .join('\n')
      const closingIndent = ' '.repeat(depth * indentSize)
      return `${indent}  ${node.key}: {\n${children}\n${closingIndent}}`
    }
    default:
      throw new Error(`Unknown node type: ${node.type}`)
  }
}

const renderStylish = (diff) => {
  const lines = diff.map((node) => renderNode(node, 1)).join('\n')
  return `{\n${lines}\n}`
}

export default renderStylish
