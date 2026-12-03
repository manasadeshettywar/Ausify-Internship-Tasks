import { useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import ProductCard from '../components/ui/ProductCard.jsx'
import { ALL_PRODUCTS, CATEGORIES } from '../data/catalog.js'
import { useStore } from '../hooks/useStore.js'
import { filterCatalogProducts } from '../utils/searchProducts.js'
import './ShopPage.css'

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Pieces' },
  ...CATEGORIES.map((category) => ({
    id: category.id,
    label: category.name,
  })),
]

function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { searchQuery, setSearchQuery } = useStore()

  const activeCategory = (searchParams.get('category') || 'all').toLowerCase()
  const urlQuery = searchParams.get('q')

  useEffect(() => {
    if (urlQuery !== null) {
      setSearchQuery(urlQuery)
    }
  }, [urlQuery, setSearchQuery])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [activeCategory])

  const trimmedQuery = searchQuery.trim()
  const isSearching = Boolean(trimmedQuery)

  const filteredProducts = useMemo(
    () =>
      filterCatalogProducts(ALL_PRODUCTS, {
        category: activeCategory,
        query: searchQuery,
      }),
    [activeCategory, searchQuery],
  )

  const activeCategoryLabel =
    FILTER_OPTIONS.find((opt) => opt.id === activeCategory)?.label ||
    'Collection'

  const updateParams = (nextCategory, nextQuery) => {
    const params = {}
    if (nextCategory && nextCategory !== 'all') {
      params.category = nextCategory
    }
    if (nextQuery && nextQuery.trim()) {
      params.q = nextQuery.trim()
    }
    setSearchParams(params)
  }

  const handleCategoryChange = (categoryId) => {
    setSearchQuery('')
    updateParams(categoryId, '')
  }

  const handleShopSearchChange = (value) => {
    setSearchQuery(value)
    if (urlQuery !== null) {
      updateParams(activeCategory, value)
    }
  }

  const handleClearSearch = () => {
    setSearchQuery('')
    updateParams(activeCategory, '')
  }

  const handleResetAll = () => {
    setSearchQuery('')
    setSearchParams({})
  }

  return (
    <div className="container shop-page">
      <div className="shop-header">
        <div className="shop-header-title">
          <span className="eyebrow">
            {isSearching ? 'Global Search' : 'NOVA Collection'}
          </span>
          <h1 id="shop-heading">
            {isSearching
              ? `Results for "${trimmedQuery}"`
              : activeCategoryLabel}
          </h1>
          {isSearching && activeCategory !== 'all' ? (
            <p className="shop-search-scope">
              Searching across all categories. Clear search to return to{' '}
              {activeCategoryLabel}.
            </p>
          ) : null}
        </div>
        <span className="shop-count">
          {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'product' : 'products'}
        </span>
      </div>

      <div className="shop-controls">
        <search>
          <form
            className="shop-search-form"
            role="search"
            onSubmit={(e) => {
              e.preventDefault()
              updateParams(activeCategory, searchQuery)
            }}
          >
            <label htmlFor="shop-search-input" className="sr-only">
              Search all products
            </label>
            <Search size={18} strokeWidth={1.75} aria-hidden="true" />
            <input
              id="shop-search-input"
              name="q"
              type="text"
              inputMode="search"
              className="shop-search-input"
              placeholder="Search all products by name or category..."
              value={searchQuery}
              onChange={(e) => handleShopSearchChange(e.target.value)}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
            />
            {searchQuery ? (
              <button
                type="button"
                className="shop-search-clear"
                aria-label="Clear search"
                onClick={handleClearSearch}
              >
                <X size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Clear</span>
              </button>
            ) : null}
          </form>
        </search>

        <div
          className="shop-filters"
          role="group"
          aria-label="Filter products by category"
        >
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              className="shop-filter-btn"
              aria-pressed={!isSearching && activeCategory === option.id}
              onClick={() => handleCategoryChange(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <section className="shop-empty" aria-labelledby="shop-empty-heading">
          <h2 id="shop-empty-heading">No products found</h2>
          <p>
            {isSearching
              ? `No products matched "${trimmedQuery}" across any category. Clear the search field or browse all pieces instead.`
              : 'No products matched the selected category. Browse all pieces instead.'}
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleResetAll}
          >
            Show All Products
          </button>
        </section>
      ) : (
        <section aria-labelledby="shop-heading">
          <div className="shop-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default ShopPage
