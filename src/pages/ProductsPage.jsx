import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products, categories, tempZones } from '../data/mockData'
import { Filter, Grid3X3, List, SlidersHorizontal, X } from 'lucide-react'

const brands = [...new Set(products.map(p => p.brand))]
const allSubCategories = categories.flatMap(c => c.children)

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const queryQ = searchParams.get('q') || ''
  const queryCategory = searchParams.get('category') || ''

  const [selectedCategory, setSelectedCategory] = useState(queryCategory)
  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedTemp, setSelectedTemp] = useState('')
  const [selectedStock, setSelectedStock] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const [viewMode, setViewMode] = useState('grid')
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    let result = [...products]

    if (queryQ) {
      const q = queryQ.toLowerCase()
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      )
    }

    if (selectedCategory) {
      result = result.filter(p => p.category.includes(selectedCategory))
    }

    if (selectedBrand) {
      result = result.filter(p => p.brand === selectedBrand)
    }

    if (selectedTemp) {
      result = result.filter(p => p.tempZone === selectedTemp)
    }

    if (selectedStock === 'in_stock') {
      result = result.filter(p => p.stockStatus !== 'out_of_stock')
    }

    switch (sortBy) {
      case 'price_asc': result.sort((a, b) => a.contractPrice - b.contractPrice); break
      case 'price_desc': result.sort((a, b) => b.contractPrice - a.contractPrice); break
      case 'name': result.sort((a, b) => a.name.localeCompare(b.name, 'zh-TW')); break
    }

    return result
  }, [queryQ, selectedCategory, selectedBrand, selectedTemp, selectedStock, sortBy])

  const clearFilters = () => {
    setSelectedCategory('')
    setSelectedBrand('')
    setSelectedTemp('')
    setSelectedStock('')
    setSortBy('default')
    setSearchParams({})
  }

  const activeFilterCount = [selectedCategory, selectedBrand, selectedTemp, selectedStock].filter(Boolean).length

  const categoryName = selectedCategory
    ? allSubCategories.find(c => c.id === selectedCategory)?.name
    : ''

  return (
    <div className="pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
        {/* Breadcrumb & Title */}
        <div className="mb-4">
          <h1 className="text-xl font-bold text-gray-900">
            {queryQ ? `搜尋「${queryQ}」` : categoryName ? categoryName : '全部商品'}
          </h1>
          <p className="text-sm text-gray-500 mt-1">共 {filtered.length} 件商品</p>
        </div>

        <div className="flex gap-6">
          {/* Sidebar filters - desktop */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-24 space-y-5">
              {/* Categories */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-2">商品分類</h3>
                {categories.map(cat => (
                  <div key={cat.id} className="mb-2">
                    <div className="text-xs text-gray-400 mb-1">{cat.icon} {cat.name}</div>
                    {cat.children.map(sub => (
                      <button key={sub.id}
                        onClick={() => { setSelectedCategory(selectedCategory === sub.id ? '' : sub.id) }}
                        className={`block w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                          selectedCategory === sub.id
                            ? 'bg-primary text-white'
                            : 'text-gray-600 hover:bg-warm'
                        }`}>
                        {sub.name}
                      </button>
                    ))}
                  </div>
                ))}
              </div>

              {/* Brands */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-2">品牌</h3>
                <div className="space-y-1">
                  {brands.map(brand => (
                    <button key={brand}
                      onClick={() => setSelectedBrand(selectedBrand === brand ? '' : brand)}
                      className={`block w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                        selectedBrand === brand
                          ? 'bg-primary text-white'
                          : 'text-gray-600 hover:bg-warm'
                      }`}>
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Temp zone */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-2">溫層</h3>
                <div className="space-y-1">
                  {Object.entries(tempZones).map(([key, val]) => (
                    <button key={key}
                      onClick={() => setSelectedTemp(selectedTemp === key ? '' : key)}
                      className={`block w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                        selectedTemp === key ? 'bg-primary text-white' : 'text-gray-600 hover:bg-warm'
                      }`}>
                      {val.icon} {val.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stock */}
              <div>
                <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                  <input type="checkbox" checked={selectedStock === 'in_stock'}
                    onChange={(e) => setSelectedStock(e.target.checked ? 'in_stock' : '')}
                    className="rounded border-gray-300 text-primary focus:ring-primary" />
                  僅顯示有貨商品
                </label>
              </div>

              {activeFilterCount > 0 && (
                <button onClick={clearFilters} className="w-full text-sm text-danger hover:text-red-700 py-2">
                  清除所有篩選
                </button>
              )}
            </div>
          </aside>

          {/* Product grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-4 bg-white rounded-xl p-3 border border-gray-100">
              <div className="flex items-center gap-2">
                <button onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-1 px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:border-primary text-gray-600">
                  <SlidersHorizontal size={14} />
                  篩選
                  {activeFilterCount > 0 && <span className="bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{activeFilterCount}</span>}
                </button>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-primary text-gray-600">
                  <option value="default">預設排序</option>
                  <option value="price_asc">價格低到高</option>
                  <option value="price_desc">價格高到低</option>
                  <option value="name">名稱排序</option>
                </select>
              </div>
              <div className="hidden sm:flex items-center gap-1">
                <button onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-gray-400 hover:text-gray-600'}`}>
                  <Grid3X3 size={16} />
                </button>
                <button onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-primary text-white' : 'text-gray-400 hover:text-gray-600'}`}>
                  <List size={16} />
                </button>
              </div>
            </div>

            {/* Mobile filters */}
            {showFilters && (
              <div className="lg:hidden bg-white rounded-xl p-4 mb-4 border border-gray-100 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm">篩選條件</span>
                  <button onClick={() => setShowFilters(false)}><X size={18} className="text-gray-400" /></button>
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">分類</label>
                  <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2">
                    <option value="">全部分類</option>
                    {categories.map(cat => (
                      <optgroup key={cat.id} label={cat.name}>
                        {cat.children.map(sub => (
                          <option key={sub.id} value={sub.id}>{sub.name}</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">品牌</label>
                  <select value={selectedBrand} onChange={e => setSelectedBrand(e.target.value)}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2">
                    <option value="">全部品牌</option>
                    {brands.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">溫層</label>
                  <select value={selectedTemp} onChange={e => setSelectedTemp(e.target.value)}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2">
                    <option value="">全部溫層</option>
                    {Object.entries(tempZones).map(([k, v]) => <option key={k} value={k}>{v.icon} {v.label}</option>)}
                  </select>
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={selectedStock === 'in_stock'}
                    onChange={(e) => setSelectedStock(e.target.checked ? 'in_stock' : '')}
                    className="rounded border-gray-300 text-primary" />
                  僅顯示有貨
                </label>
                {activeFilterCount > 0 && (
                  <button onClick={clearFilters} className="w-full text-sm text-danger py-2 border-t border-gray-100">
                    清除篩選
                  </button>
                )}
              </div>
            )}

            {/* Results */}
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-gray-400">
                <Filter size={48} className="mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">找不到符合條件的商品</p>
                <p className="text-sm mt-1">試試調整篩選條件或搜尋其他關鍵字</p>
                <button onClick={clearFilters} className="mt-4 px-4 py-2 bg-primary text-white rounded-lg text-sm">
                  清除篩選
                </button>
              </div>
            ) : viewMode === 'list' ? (
              <div className="space-y-3">
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} compact />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
