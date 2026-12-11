// Rewrites in-guide links from ./x.md to ./x.html and wraps tables so they scroll on phones.
export function rehypeGuides() {
  return (tree) => {
    const walk = (node) => {
      if (!node.children) return
      node.children = node.children.map((child) => {
        if (child.type !== 'element') return child
        if (child.tagName === 'a' && typeof child.properties?.href === 'string')
          child.properties.href = child.properties.href.replace(/^(\.\/[^#?]+)\.md(?=$|[#?])/, '$1.html')
        walk(child)
        if (child.tagName === 'table')
          return { type: 'element', tagName: 'div', properties: { className: ['table-wrap'] }, children: [child] }
        return child
      })
    }
    walk(tree)
  }
}
