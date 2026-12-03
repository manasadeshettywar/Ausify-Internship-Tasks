function normalizeText(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
}

function getTokenVariants(token) {
  const variants = [token]
  if (token.length > 4 && token.endsWith('es')) {
    variants.push(token.slice(0, -2))
  }
  if (token.length > 3 && token.endsWith('s')) {
    variants.push(token.slice(0, -1))
  }
  return variants
}

export function searchProducts(products, rawQuery) {
  const normalizedQuery = normalizeText(rawQuery)
  if (!normalizedQuery) return products

  const tokens = normalizedQuery.split(' ').filter(Boolean)

  return products.filter((product) => {
    const searchableText = normalizeText(
      `${product.name ?? ''} ${product.category ?? ''}`,
    )

    return tokens.every((token) =>
      getTokenVariants(token).some((variant) => searchableText.includes(variant)),
    )
  })
}

export function filterCatalogProducts(
  products,
  { category = 'all', query = '' } = {},
) {
  const normalizedQuery = normalizeText(query)
  if (normalizedQuery) {
    return searchProducts(products, normalizedQuery)
  }

  const normalizedCategory = normalizeText(category)
  if (!normalizedCategory || normalizedCategory === 'all') {
    return products
  }

  return products.filter(
    (product) => normalizeText(product.category) === normalizedCategory,
  )
}
