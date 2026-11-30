const renderValue = (value) => {
  if (value === null) {
    return 'null'
  }
  return String(value)
}

const renderStylish = (diff) => {
  const lines = diff.map((node) => {
    switch (node.type) {
      case 'removed':
        return `  - ${node.key}: ${renderValue(node.value)}`
      case 'added':
        return `  + ${node.key}: ${renderValue(node.value)}`
      case 'updated':
        return [
          `  - ${node.key}: ${renderValue(node.oldValue)}`,
          `  + ${node.key}: ${renderValue(node.newValue)}`,
        ].join('\n')
      case 'unchanged':
        return `    ${node.key}: ${renderValue(node.value)}`
      default:
        throw new Error(`Unknown node type: ${node.type}`)
    }
  })

  return `{\n${lines.join('\n')}\n}`
}

export default renderStylish
